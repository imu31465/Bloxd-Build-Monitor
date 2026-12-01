export const id = 276;
export const ids = [276, 281];
export const modules = {
  55501: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne
    });
    var Be = Pe(55434),
      fe = Pe(43001);
    let Ee = !1;

    function Ne() {
      Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((ee => {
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
  39666: (ee, Me, Pe) => {
    Pe.d(Me, {
      Color3: () => Be.b,
      d: () => Be.c
    });
    var Be = Pe(39674);
    (0, Be.e)()
  },
  40247: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(40253);
    class fe {
      static GetPlanes(ee) {
        const Me = [];
        for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
        return fe.GetPlanesToRef(ee, Me), Me
      }
      static GetNearPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
      }
      static GetFarPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
      }
      static GetLeftPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
      }
      static GetRightPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
      }
      static GetTopPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
      }
      static GetBottomPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
      }
      static GetPlanesToRef(ee, Me) {
        fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
      }
      static IsPointInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; Pe++)
          if (Me[Pe].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  40253: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe, fe) {
        this.normal = new Be.v(ee, Me, Pe), this.d = fe
      }
      GEe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Me = 0;
        return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
      }
      transform(ee) {
        const Me = fe._TmpMatrix;
        ee.invertToRef(Me);
        const Pe = Me.m,
          Be = this.normal.x,
          Ee = this.normal.y,
          Ne = this.normal.z,
          Qe = this.d,
          Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
          ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
          Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
          Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
        return new fe(Fe, ge, Ue, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Me, Pe) {
        const Be = Me.x - ee.x,
          fe = Me.y - ee.y,
          Ee = Me.z - ee.z,
          Ne = Pe.x - ee.x,
          Qe = Pe.y - ee.y,
          Fe = Pe.z - ee.z,
          ge = fe * Fe - Ee * Qe,
          Ue = Ee * Ne - Be * Fe,
          Ke = Be * Qe - fe * Ne,
          ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
        let ie;
        return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Me) {
        return Be.v.Dot(this.normal, ee) <= Me
      }
      signedDistanceTo(ee) {
        return Be.v.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new fe(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Me, Pe) {
        const Be = new fe(0, 0, 0, 0);
        return Be.copyFromPoints(ee, Me, Pe), Be
      }
      static FromPositionAndNormal(ee, Me) {
        const Pe = new fe(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Me, Pe)
      }
      static FromPositionAndNormalToRef(ee, Me, Pe) {
        return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
        const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
        return Be.v.Dot(Pe, Me) + fe
      }
    }
    fe._TmpMatrix = Be.e.Identity()
  },
  39545: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      Matrix: () => Be.e,
      Quaternion: () => Be.g,
      RegisterMathVector: () => Be.k,
      TmpVectors: () => Be.o,
      Vector2: () => Be.s,
      qd: () => Be.v,
      Vector4: () => Be.x
    });
    var Be = Pe(39549);
    (0, Be.k)()
  },
  40608: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    class Be {
      constructor(ee, Me, Pe, Be) {
        this.x = ee, this.y = Me, this.width = Pe, this.height = Be
      }
      toGlobal(ee, Me) {
        return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
      }
      toGlobalToRef(ee, Me, Pe) {
        return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
      }
      clone() {
        return new Be(this.x, this.y, this.width, this.height)
      }
    }
  },
  55434: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(42996),
      Ne = Pe(39558),
      Qe = Pe(39674);
    class Fe {
      constructor(ee, Me, Pe, Be) {
        this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
      }
    }
    class ge {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.oW()?.xd().flushFramebuffer();
        const Me = ee.getSize().width,
          Pe = ee._sphericalPolynomialTargetSize,
          Be = Pe > 0 ? this._NearestPow2Floor(Pe) : 0,
          fe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          Ee = Be > 0 && Be < Me && fe,
          Ne = Ee ? Math.max(0, Math.round(Math.log2(Me / Be))) : 0,
          Qe = Ee ? Math.max(1, Math.floor(Me / Math.pow(2, Ne))) : Me,
          Fe = ee.readPixels(0, Ne, void 0, !1),
          ge = ee.readPixels(1, Ne, void 0, !1);
        let Ue, Ke;
        ee.isRenderTarget ? (Ue = ee.readPixels(3, Ne, void 0, !1), Ke = ee.readPixels(2, Ne, void 0, !1)) : (Ue = ee.readPixels(2, Ne, void 0, !1), Ke = ee.readPixels(3, Ne, void 0, !1));
        const ke = ee.readPixels(4, Ne, void 0, !1),
          ie = ee.readPixels(5, Ne, void 0, !1),
          de = ee.gammaSpace,
          me = Be > 0 && Be < Me && !Ee;
        return new Promise((ee => {
          Promise.all([ge, Fe, Ue, Ke, ke, ie]).then((Pe => {
            let [fe, Ee, Ne, Fe, ge, Ue] = Pe, Ke = Qe;
            if (me) {
              const ee = 4;
              fe = this._DownsampleFace(fe, Me, Be, ee), Ee = this._DownsampleFace(Ee, Me, Be, ee), Ne = this._DownsampleFace(Ne, Me, Be, ee), Fe = this._DownsampleFace(Fe, Me, Be, ee), ge = this._DownsampleFace(ge, Me, Be, ee), Ue = this._DownsampleFace(Ue, Me, Be, ee), Ke = Be
            }
            const ke = {
              size: Ke,
              right: Ee,
              left: fe,
              up: Ne,
              down: Fe,
              front: ge,
              back: Ue,
              format: 5,
              type: fe instanceof Float32Array ? 1 : 0,
              gammaSpace: de
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ke))
          }))
        }))
      }
      static _AreaElement(ee, Me) {
        return Math.atan2(ee * Me, Math.sqrt(ee * ee + Me * Me + 1))
      }
      static _DownsampleFace(ee, Me, Pe, Be) {
        const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          Ee = Pe * Pe * Be,
          Ne = new Float32Array(Ee),
          Qe = Me / Pe,
          Fe = 1 / (Qe * Qe);
        for (let Ue = 0; Ue < Pe; Ue++) {
          const ee = Math.floor(Ue * Qe),
            Ee = Math.floor((Ue + 1) * Qe);
          for (let ge = 0; ge < Pe; ge++) {
            const Ke = Math.floor(ge * Qe),
              ke = Math.floor((ge + 1) * Qe),
              ie = (Ue * Pe + ge) * Be;
            for (let Pe = 0; Pe < Be; Pe++) {
              let Qe = 0;
              for (let Ne = ee; Ne < Ee; Ne++)
                for (let ee = Ke; ee < ke; ee++) Qe += fe[(Ne * Me + ee) * Be + Pe];
              Ne[ie + Pe] = Qe * Fe
            }
          }
        }
        if (ee instanceof Float32Array) return Ne;
        const ge = new(0, ee.constructor)(Ee);
        for (let Ue = 0; Ue < Ee; Ue++) ge[Ue] = Ne[Ue] + .5 | 0;
        return ge
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = Me > 0 ? this._NearestPow2Floor(Me) : 0;
        if (Pe > 0 && ee.size > Pe) {
          const Me = 5 === ee.format ? 4 : 3,
            Be = ["right", "left", "up", "down", "front", "back"],
            fe = {};
          for (const Ee of Be) fe[Ee] = this._DownsampleFace(ee[Ee], ee.size, Pe, Me);
          ee = {
            ...ee,
            ...fe,
            size: Pe
          }
        }
        const Be = new Ee.e;
        let Fe = 0;
        const ge = 2 / ee.size,
          Ue = ge,
          Ke = .5 * ge,
          ke = Ke - 1;
        for (let Ee = 0; Ee < 6; Ee++) {
          const Me = this._FileFaces[Ee],
            Pe = ee[Me.name];
          let ie = ke;
          const de = 5 === ee.format ? 4 : 3;
          for (let Ee = 0; Ee < ee.size; Ee++) {
            let me = ke;
            for (let Ue = 0; Ue < ee.size; Ue++) {
              const ke = Me.worldAxisForFileX.scale(me).add(Me.worldAxisForFileY.scale(ie)).add(Me.worldAxisForNormal);
              ke.normalize();
              const Oe = this._AreaElement(me - Ke, ie - Ke) - this._AreaElement(me - Ke, ie + Ke) - this._AreaElement(me + Ke, ie - Ke) + this._AreaElement(me + Ke, ie + Ke);
              let Re = Pe[Ee * ee.size * de + Ue * de + 0],
                ue = Pe[Ee * ee.size * de + Ue * de + 1],
                Ze = Pe[Ee * ee.size * de + Ue * de + 2];
              isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
              const Se = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Re, ue, Ze);
                if (ee > Se) {
                  const Me = Se / ee;
                  Re *= Me, ue *= Me, Ze *= Me
                }
              } else Re = (0, fe.Clamp)(Re, 0, Se), ue = (0, fe.Clamp)(ue, 0, Se), Ze = (0, fe.Clamp)(Ze, 0, Se);
              const re = new Qe.b(Re, ue, Ze);
              Be.addLight(ke, re, Oe), Fe += Oe, me += ge
            }
            ie += Ue
          }
        }
        const ie = 6 * (4 * Math.PI) / 6 / Fe;
        return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
      }
    }
    ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, -1)), new Fe("front", new Be.v(0, 0, 1), new Be.v(1, 0, 0), new Be.v(0, -1, 0)), new Fe("back", new Be.v(0, 0, -1), new Be.v(-1, 0, 0), new Be.v(0, -1, 0))], ge.MAX_HDRI_VALUE = 4096, ge.PRESERVE_CLAMPED_COLORS = !1
  },
  55312: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Be.i,
      e: () => Be.n
    });
    var Be = Pe(43056);
    (0, Be.r)()
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  55473: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(55465),
      fe = Pe(55475);
    class Ee {
      static ExpandRGBDTexture(ee) {
        const Me = ee._texture;
        if (!Me || !ee.isRGBD) return;
        const fe = Me.xd(),
          Ee = fe.getCaps(),
          Ne = Me.isReady;
        let Qe = !1;
        Ee.textureHalfFloatRender && Ee.textureHalfFloatLinearFiltering ? (Qe = !0, Me.type = 2) : Ee.textureFloatRender && Ee.textureFloatLinearFiltering && (Qe = !0, Me.type = 1), Qe && (Me.isReady = !1, Me._isRGBD = !1, Me.invertY = !1);
        const Fe = async () => {
          const Ee = fe.isWebGPU,
            Ne = Ee ? 1 : 0;
          Me.isReady = !1, Ee ? await Pe.e(676).then((() => Pe(66129))) : await Pe.e(658).then((() => Pe(66131)));
          const Qe = new Be.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, fe, !1, void 0, Me.type, void 0, null, !1, void 0, Ne);
          Qe.externalTextureSamplerBinding = !0;
          const Fe = fe.createRenderTargetTexture(Me.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: Me.samplingMode,
            type: Me.type,
            format: 5
          });
          Qe.onEffectCreatedObservable.addOnce((Pe => {
            Pe.executeWhenCompiled((() => {
              Qe.onApply = ee => {
                ee._bindTexture("textureSampler", Me), ee.setFloat2("scale", 1, 1)
              }, ee.oW()?.postProcessManager.directRender([Qe], Fe, !0), fe.restoreDefaultFramebuffer(), fe._releaseTexture(Me), Qe && Qe.dispose(), Fe._swapAndDie(Me), Me.isReady = !0
            }))
          }))
        };
        Qe && (Ne ? Fe() : ee.onLoadObservable.addOnce(Fe))
      }
      static async EncodeTextureToRGBD(ee, Me) {
        let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return Me.xd().isWebGPU ? await Pe.e(677).then((() => Pe(66151))) : await Pe.e(659).then((() => Pe(66142))), await (0, fe.c)("rgbdEncode", ee, Me, Be, 1, 5)
      }
    }
  },
  65983: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AsyncLoop: () => Be.b,
      RegisterTools: () => Be.c,
      Tools: () => Be.f,
      className: () => Be.g
    });
    var Be = Pe(43104);
    (0, Be.c)()
  },
  55520: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    class Be {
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
        for (const Me of this._workerInfos)
          if (Me.idle) return this._execute(Me, ee), !0;
        return !1
      }
      _execute(ee, Me) {
        ee.idle = !1, ee.workerPromise.then((Pe => {
          Me(Pe, (() => {
            const Me = this._pendingActions.shift();
            Me ? this._execute(ee, Me) : ee.idle = !0
          }))
        }))
      }
    }
    class fe extends Be {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.DefaultOptions;
        super([]), this._maxWorkers = ee, this._createWorkerAsync = Me, this._options = Pe
      }
      push(ee) {
        if (!this._executeOnIdleWorker(ee))
          if (this._workerInfos.length < this._maxWorkers) {
            const Me = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(Me), this._execute(Me, ee)
          } else this._pendingActions.push(ee)
      }
      _execute(ee, Me) {
        ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((Pe, Be) => {
          Me(Pe, (() => {
            Be(), ee.idle && (ee.timeoutId = setTimeout((() => {
              ee.workerPromise.then((ee => {
                ee.terminate()
              }));
              const Me = this._workerInfos.indexOf(ee); - 1 !== Me && this._workerInfos.splice(Me, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    fe.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  66018: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AbstractThreeMfSerializer: () => pQ,
      BVHExporter: () => AN,
      ContentTypeFileName: () => mQ,
      DefaultXmlSerializerFormatOptions: () => xN,
      DefaultXmlSerializerNumberOptions: () => TN,
      EXT_lights_area: () => Rf,
      EXT_mesh_gpu_instancing: () => LB,
      EXT_texture_avif: () => NN,
      EXT_texture_webp: () => PN,
      GLTF2Export: () => GB,
      GLTFData: () => ge,
      GetXmlFieldMeta: () => yN,
      GetXmlName: () => LN,
      IsQualifiedName: () => aN,
      KHR_draco_mesh_compression: () => sB,
      KHR_interactivity: () => gf,
      KHR_lights_punctual: () => Ef,
      KHR_materials_anisotropy: () => rf,
      KHR_materials_clearcoat: () => nf,
      KHR_materials_coat: () => Xf,
      KHR_materials_diffuse_roughness: () => LE,
      KHR_materials_diffuse_transmission: () => Cf,
      KHR_materials_dispersion: () => xf,
      KHR_materials_emissive_strength: () => pf,
      KHR_materials_fuzz: () => kE,
      KHR_materials_ior: () => tf,
      KHR_materials_iridescence: () => BE,
      KHR_materials_openpbr: () => TE,
      KHR_materials_sheen: () => QE,
      KHR_materials_specular: () => OE,
      KHR_materials_transmission: () => SE,
      KHR_materials_unlit: () => vE,
      KHR_materials_volume: () => oE,
      KHR_materials_volume_scatter: () => lE,
      KHR_texture_basisu: () => hE,
      KHR_texture_transform: () => zE,
      Known3mfRelationshipTypes: () => OQ,
      KnownI3mfContentType: () => UQ,
      Matrix3d: () => IQ,
      MatrixFormatter: () => DQ,
      ModelFileName: () => iQ,
      NumberFormatter: () => zN,
      OBJExport: () => Ne,
      Object3dDirName: () => kQ,
      OpenXmlContentTypesNamespace: () => FQ,
      OpenXmlRelationshipsNamespace: () => gQ,
      RegisterEXT_lights_area: () => Zf,
      RegisterEXT_mesh_gpu_instancing: () => WB,
      RegisterEXT_texture_avif: () => FN,
      RegisterEXT_texture_webp: () => fN,
      RegisterKHR_draco_mesh_compression: () => tB,
      RegisterKHR_interactivity: () => Kf,
      RegisterKHR_lights_punctual: () => Qf,
      RegisterKHR_materials_anisotropy: () => Df,
      RegisterKHR_materials_clearcoat: () => af,
      RegisterKHR_materials_coat: () => Gf,
      RegisterKHR_materials_diffuse_roughness: () => WE,
      RegisterKHR_materials_diffuse_transmission: () => Yf,
      RegisterKHR_materials_dispersion: () => qf,
      RegisterKHR_materials_emissive_strength: () => sf,
      RegisterKHR_materials_fuzz: () => dE,
      RegisterKHR_materials_ior: () => ME,
      RegisterKHR_materials_iridescence: () => EE,
      RegisterKHR_materials_openpbr: () => HE,
      RegisterKHR_materials_sheen: () => gE,
      RegisterKHR_materials_specular: () => uE,
      RegisterKHR_materials_transmission: () => IE,
      RegisterKHR_materials_unlit: () => AE,
      RegisterKHR_materials_volume: () => JE,
      RegisterKHR_materials_volume_scatter: () => VE,
      RegisterKHR_texture_basisu: () => eN,
      RegisterKHR_texture_transform: () => cE,
      RelationshipDirName: () => KQ,
      RelationshipFileName: () => dQ,
      ResolveFormatOptions: () => qN,
      ResolveNumberOptions: () => HN,
      STLExport: () => gN,
      ST_ObjectType: () => QQ,
      ST_Unit: () => NQ,
      StringXmlWriter: () => PQ,
      ThreeDimModelNamespace: () => fQ,
      ThreeMf: () => cQ,
      ThreeMfBase: () => LQ,
      ThreeMfBaseMaterials: () => yQ,
      ThreeMfBuild: () => CQ,
      ThreeMfComponent: () => VQ,
      ThreeMfComponents: () => GQ,
      ThreeMfComponentsBuilder: () => TQ,
      ThreeMfContentType: () => uQ,
      ThreeMfContentTypes: () => RQ,
      ThreeMfDocument: () => rQ,
      ThreeMfDocumentBuilder: () => zQ,
      ThreeMfItem: () => WQ,
      ThreeMfMaterialBuilder: () => HQ,
      ThreeMfMesh: () => oQ,
      ThreeMfMeshBuilder: () => xQ,
      ThreeMfMeta: () => vQ,
      ThreeMfMetadataGroup: () => nQ,
      ThreeMfModel: () => bQ,
      ThreeMfModelBuilder: () => qQ,
      ThreeMfObject: () => aQ,
      ThreeMfObjectBuilder: () => YQ,
      ThreeMfRelationship: () => SQ,
      ThreeMfRelationships: () => ZQ,
      ThreeMfResources: () => AQ,
      ThreeMfSerializer: () => hQ,
      ThreeMfSerializerGlobalConfiguration: () => jQ,
      ThreeMfTriangle: () => lQ,
      ThreeMfTriangles: () => XQ,
      ThreeMfVertex: () => JQ,
      ThreeMfVertices: () => wQ,
      ToQualifiedString: () => YN,
      TokenType: () => eQ,
      TriangleSetsNamespace: () => EQ,
      USDZExportAsync: () => vN,
      Utf8XmlWriterToBytes: () => BQ,
      XmlAttr: () => GN,
      XmlBuilder: () => MQ,
      XmlElem: () => VN,
      XmlIgnore: () => lN,
      XmlName: () => XN,
      XmlNameToParts: () => WN,
      XmlSerializer: () => hN,
      _ConvertToGLTFPBRMetallicRoughness: () => vP,
      _SolveMetallic: () => bP,
      __IGLTFExporterExtension: () => Qe
    });
    var Be = Pe(39545),
      fe = Pe(65983),
      Ee = Pe(43297);
    class Ne {
      static OBJ(ee, Me, Pe, Ne) {
        const Qe = [];
        let Fe = 1,
          ge = 1;
        Me && (Pe || (Pe = "mat"), Qe.push("mtllib " + Pe + ".mtl"));
        for (let Ue = 0; Ue < ee.length; Ue++) {
          const Pe = ee[Ue],
            Ke = Pe.name || `mesh${Ue}}`;
          Qe.push(`o ${Ke}`);
          let ke = null;
          if (Ne) {
            const ee = Pe.computeWorldMatrix(!0);
            ke = new Be.Matrix, ee.invertToRef(ke), Pe.bakeTransformIntoVertices(ee)
          }
          if (Me) {
            const ee = Pe.material;
            ee && Qe.push("usemtl " + ee.id)
          }
          const ie = Pe.geometry;
          if (!ie) {
            fe.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const de = ie.getVerticesData("position"),
            me = ie.getVerticesData("normal"),
            Oe = ie.getVerticesData("uv"),
            Re = ie.VEe();
          let ue = 0,
            Ze = 0;
          if (!de || !Re) {
            fe.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const Se = ee[0].oW().useRightHandedSystem ? 1 : -1;
          for (let ee = 0; ee < de.length; ee += 3) Qe.push("v " + de[ee] * Se + " " + de[ee + 1] + " " + de[ee + 2]), ue++;
          if (null != me)
            for (let ee = 0; ee < me.length; ee += 3) Qe.push("vn " + me[ee] * Se + " " + me[ee + 1] + " " + me[ee + 2]);
          if (null != Oe)
            for (let ee = 0; ee < Oe.length; ee += 2) Qe.push("vt " + Oe[ee] + " " + Oe[ee + 1]), Ze++;
          const re = ["", "", ""],
            Ie = (Pe.material || Pe.oW().defaultMaterial)._getEffectiveOrientation(Pe),
            [De, be] = Ie === Ee.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let ee = 0; ee < Re.length; ee += 3) {
            const Me = [String(Re[ee] + Fe), String(Re[ee + De] + Fe), String(Re[ee + be] + Fe)],
              Pe = [String(Re[ee] + ge), String(Re[ee + De] + ge), String(Re[ee + be] + ge)],
              Be = Me,
              fe = null != Oe ? Pe : re,
              Ee = null != me ? Me : re;
            Qe.push("f " + Be[0] + "/" + fe[0] + "/" + Ee[0] + " " + Be[1] + "/" + fe[1] + "/" + Ee[1] + " " + Be[2] + "/" + fe[2] + "/" + Ee[2])
          }
          Ne && ke && Pe.bakeTransformIntoVertices(ke), Fe += ue, ge += Ze
        }
        return Qe.join("\n")
      }
      static MTL(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const Pe = [],
          Be = ee.material;
        Pe.push("newmtl " + Me), Pe.push("  Ns " + Be.specularPower.toFixed(4)), Pe.push("  Ni 1.5000"), Pe.push("  d " + Be.alpha.toFixed(4)), Pe.push("  Tr 0.0000"), Pe.push("  Tf 1.0000 1.0000 1.0000"), Pe.push("  illum 2"), Pe.push("  Ka " + Be.ambientColor.r.toFixed(4) + " " + Be.ambientColor.g.toFixed(4) + " " + Be.ambientColor.b.toFixed(4)), Pe.push("  Kd " + Be.diffuseColor.r.toFixed(4) + " " + Be.diffuseColor.g.toFixed(4) + " " + Be.diffuseColor.b.toFixed(4)), Pe.push("  Ks " + Be.specularColor.r.toFixed(4) + " " + Be.specularColor.g.toFixed(4) + " " + Be.specularColor.b.toFixed(4)), Pe.push("  Ke " + Be.emissiveColor.r.toFixed(4) + " " + Be.emissiveColor.g.toFixed(4) + " " + Be.emissiveColor.b.toFixed(4));
        Be.ambientTexture && Pe.push("  map_Ka " + Be.ambientTexture.name), Be.diffuseTexture && Pe.push("  map_Kd " + Be.diffuseTexture.name), Be.specularTexture && Pe.push("  map_Ks " + Be.specularTexture.name), Be.bumpTexture && Pe.push("  map_bump -imfchan z " + Be.bumpTexture.name), Be.opacityTexture && Pe.push("  map_d " + Be.opacityTexture.name);
        return Pe.join("\n")
      }
    }
    var Qe = 0,
      Fe = Pe(55312);
    class ge {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const ee in this.files) {
          const Me = this.files[ee],
            Pe = new Blob([Me], {
              type: (0, Fe.c)(ee)
            });
          fe.Tools.Download(Pe, ee)
        }
      }
    }
    var Ue = Pe(43950),
      Ke = Pe(43903),
      ke = Pe(55300),
      ie = Pe(43913),
      de = Pe(42842),
      me = Pe(39574),
      Oe = Pe(39666),
      Re = Pe(39582);
    const ue = Re.HighestCommonFactor,
      Ze = {
        ...Re,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: ue
      };
    var Se = Pe(55475),
      re = Pe(43932),
      Ie = Pe(55256),
      De = Pe(55261),
      be = Pe(55493);
    (0, be.RegisterDumpTools)();
    var ve = Pe(43010),
      ne = Pe(43017),
      Ae = Pe(41287),
      ae = Pe(43112),
      oe = Pe(43489),
      we = Pe(55473);
    let Je = 0;
    const Xe = (ee, Me, Pe, Be) => {
        if (!ee[Pe]) {
          const fe = ee.useDelayedTextureLoading;
          ee.useDelayedTextureLoading = !1;
          const Ee = ee._blockEntityCollection;
          ee._blockEntityCollection = !1;
          const Ne = oe.d.CreateFromBase64String(Me, Be + Je++, ee, !0, !1, oe.d.BILINEAR_SAMPLINGMODE);
          ee._blockEntityCollection = Ee;
          const Qe = ee.xd().getLoadedTexturesCache(),
            Fe = Qe.indexOf(Ne.getInternalTexture()); - 1 !== Fe && Qe.splice(Fe, 1), Ne.isRGBD = !0, Ne.wrapU = oe.d.CLAMP_ADDRESSMODE, Ne.wrapV = oe.d.CLAMP_ADDRESSMODE, ee[Pe] = Ne, ee.useDelayedTextureLoading = fe, we.d.ExpandRGBDTexture(Ne);
          const ge = ee.xd().Td.add((() => {
            Ne.isRGBD = !0;
            const Me = ee.onBeforeRenderObservable.add((() => {
              Ne.isReady() && (ee.onBeforeRenderObservable.remove(Me), we.d.ExpandRGBDTexture(Ne))
            }))
          }));
          ee.zW.add((() => {
            ee.xd().Td.remove(ge)
          }))
        }
        return ee[Pe]
      },
      le = ee => Xe(ee, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      Ge = ee => Xe(ee, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      Ve = ee => Xe(ee, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var ye = Pe(43100),
      Le = Pe(39549),
      Ce = Pe(43146),
      We = Pe(43295),
      Ye = Pe(43365);
    class Te extends We.b {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let xe = (() => {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
      let Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze = Ye.d,
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [];
      return ee = class extends Ze {
        get useEnergyConservation() {
          return (0, ve.d)(this, Me, "f")
        }
        set useEnergyConservation(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, ve.d)(this, Pe, "f")
        }
        set useSmithVisibilityHeightCorrelated(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get useSphericalHarmonics() {
          return (0, ve.d)(this, Be, "f")
        }
        set useSphericalHarmonics(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, ve.d)(this, fe, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(ee) {
          (0, ve.g)(this, fe, ee, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, ve.d)(this, Ee, "f")
        }
        set mixIblRadianceWithIrradiance(ee) {
          (0, ve.g)(this, Ee, ee, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, ve.d)(this, Ne, "f")
        }
        set useLegacySpecularEnergyConservation(ee) {
          (0, ve.g)(this, Ne, ee, "f")
        }
        get baseDiffuseModel() {
          return (0, ve.d)(this, Qe, "f")
        }
        set baseDiffuseModel(ee) {
          (0, ve.g)(this, Qe, ee, "f")
        }
        get dielectricSpecularModel() {
          return (0, ve.d)(this, Fe, "f")
        }
        set dielectricSpecularModel(ee) {
          (0, ve.g)(this, Fe, ee, "f")
        }
        get conductorSpecularModel() {
          return (0, ve.d)(this, ge, "f")
        }
        set conductorSpecularModel(ee) {
          (0, ve.g)(this, ge, ee, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Ue) {
          let Ke = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ue, "PBRBRDF", 90, new Te, Ke), this._useEnergyConservation = ee.DEFAULT_USE_ENERGY_CONSERVATION, Me.set(this, (0, ve.m)(this, Se, ee.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, ve.m)(this, re), ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), Pe.set(this, (0, ve.m)(this, Ie, ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, ve.m)(this, De), ee.DEFAULT_USE_SPHERICAL_HARMONICS), Be.set(this, (0, ve.m)(this, be, ee.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, ve.m)(this, Ae), ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), fe.set(this, (0, ve.m)(this, ae, ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, ve.m)(this, oe), ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), Ee.set(this, (0, ve.m)(this, we, ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, ve.m)(this, Je), ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), Ne.set(this, (0, ve.m)(this, Xe, ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, ve.m)(this, le), ee.DEFAULT_DIFFUSE_MODEL), Qe.set(this, (0, ve.m)(this, Ge, ee.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, ve.m)(this, Ve), ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL), Fe.set(this, (0, ve.m)(this, ye, ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, ve.m)(this, Le), ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL), ge.set(this, (0, ve.m)(this, Ce, ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, ve.m)(this, We), this._internalMarkAllSubMeshesAsMiscDirty = Ue._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(ee) {
          ee.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, ee.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, ee.SPHERICAL_HARMONICS = this._useSphericalHarmonics, ee.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, ee.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, ee.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, ee.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, ee.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, ee.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ee = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, Fe = new WeakMap, ge = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ze[Symbol.metadata] ?? null) : void 0;
        Ue = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], Ke = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], ke = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], ie = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], de = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], me = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], Oe = [(0, ne.L)("baseDiffuseModel"), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], Re = [(0, ne.L)("dielectricSpecularModel"), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], ue = [(0, ne.L)("conductorSpecularModel"), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], (0, ve.j)(ee, null, Ue, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useEnergyConservation" in ee,
            get: ee => ee.useEnergyConservation,
            set: (ee, Me) => {
              ee.useEnergyConservation = Me
            }
          },
          metadata: Me
        }, Se, re), (0, ve.j)(ee, null, Ke, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSmithVisibilityHeightCorrelated" in ee,
            get: ee => ee.useSmithVisibilityHeightCorrelated,
            set: (ee, Me) => {
              ee.useSmithVisibilityHeightCorrelated = Me
            }
          },
          metadata: Me
        }, Ie, De), (0, ve.j)(ee, null, ke, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSphericalHarmonics" in ee,
            get: ee => ee.useSphericalHarmonics,
            set: (ee, Me) => {
              ee.useSphericalHarmonics = Me
            }
          },
          metadata: Me
        }, be, Ae), (0, ve.j)(ee, null, ie, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSpecularGlossinessInputEnergyConservation" in ee,
            get: ee => ee.useSpecularGlossinessInputEnergyConservation,
            set: (ee, Me) => {
              ee.useSpecularGlossinessInputEnergyConservation = Me
            }
          },
          metadata: Me
        }, ae, oe), (0, ve.j)(ee, null, de, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: ee => "mixIblRadianceWithIrradiance" in ee,
            get: ee => ee.mixIblRadianceWithIrradiance,
            set: (ee, Me) => {
              ee.mixIblRadianceWithIrradiance = Me
            }
          },
          metadata: Me
        }, we, Je), (0, ve.j)(ee, null, me, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLegacySpecularEnergyConservation" in ee,
            get: ee => ee.useLegacySpecularEnergyConservation,
            set: (ee, Me) => {
              ee.useLegacySpecularEnergyConservation = Me
            }
          },
          metadata: Me
        }, Xe, le), (0, ve.j)(ee, null, Oe, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseModel" in ee,
            get: ee => ee.baseDiffuseModel,
            set: (ee, Me) => {
              ee.baseDiffuseModel = Me
            }
          },
          metadata: Me
        }, Ge, Ve), (0, ve.j)(ee, null, Re, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "dielectricSpecularModel" in ee,
            get: ee => ee.dielectricSpecularModel,
            set: (ee, Me) => {
              ee.dielectricSpecularModel = Me
            }
          },
          metadata: Me
        }, ye, Le), (0, ve.j)(ee, null, ue, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: ee => "conductorSpecularModel" in ee,
            get: ee => ee.conductorSpecularModel,
            set: (ee, Me) => {
              ee.conductorSpecularModel = Me
            }
          },
          metadata: Me
        }, Ce, We), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.DEFAULT_USE_ENERGY_CONSERVATION = !0, ee.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, ee.DEFAULT_USE_SPHERICAL_HARMONICS = !0, ee.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, ee.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, ee.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, ee.DEFAULT_DIFFUSE_MODEL = 0, ee.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, ee.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, ee
    })();
    var He = Pe(43283),
      qe = Pe(39674),
      ze = Pe(43289),
      pe = Pe(43115),
      ce = Pe(43356),
      je = Pe(43347),
      se = Pe(43360),
      he = Pe(43331);
    class te extends We.b {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let eM = (() => {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge;
      let Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be = Ye.d,
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [],
        Ce = [],
        We = [],
        Te = [],
        xe = [],
        He = [],
        ze = [],
        pe = [],
        ce = [],
        se = [],
        eM = [],
        MM = [],
        PM = [],
        BM = [],
        fM = [],
        EM = [],
        NM = [],
        QM = [];
      return ee = class extends be {
        get isEnabled() {
          return (0, ve.d)(this, Me, "f")
        }
        set isEnabled(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get indexOfRefraction() {
          return (0, ve.d)(this, Pe, "f")
        }
        set indexOfRefraction(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get texture() {
          return (0, ve.d)(this, Be, "f")
        }
        set texture(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ve.d)(this, fe, "f")
        }
        set useRoughnessFromMainTexture(ee) {
          (0, ve.g)(this, fe, ee, "f")
        }
        get textureRoughness() {
          return (0, ve.d)(this, Ee, "f")
        }
        set textureRoughness(ee) {
          (0, ve.g)(this, Ee, ee, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, ve.d)(this, Ne, "f")
        }
        set remapF0OnInterfaceChange(ee) {
          (0, ve.g)(this, Ne, ee, "f")
        }
        get bumpTexture() {
          return (0, ve.d)(this, Qe, "f")
        }
        set bumpTexture(ee) {
          (0, ve.g)(this, Qe, ee, "f")
        }
        get isTintEnabled() {
          return (0, ve.d)(this, Fe, "f")
        }
        set isTintEnabled(ee) {
          (0, ve.g)(this, Fe, ee, "f")
        }
        get tintTexture() {
          return (0, ve.d)(this, ge, "f")
        }
        set tintTexture(ee) {
          (0, ve.g)(this, ge, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(Ue) {
          let Ke = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Ue, "PBRClearCoat", 100, new te, Ke), this._isEnabled = !1, Me.set(this, (0, ve.m)(this, Ae, !1)), this.intensity = ((0, ve.m)(this, ae), (0, ve.m)(this, oe, 1)), this.roughness = ((0, ve.m)(this, we), (0, ve.m)(this, Je, 0)), this._indexOfRefraction = ((0, ve.m)(this, Xe), ee._DefaultIndexOfRefraction), Pe.set(this, (0, ve.m)(this, le, ee._DefaultIndexOfRefraction)), this._texture = ((0, ve.m)(this, Ge), null), Be.set(this, (0, ve.m)(this, Ve, null)), this._useRoughnessFromMainTexture = ((0, ve.m)(this, ye), !0), fe.set(this, (0, ve.m)(this, Le, !0)), this._textureRoughness = ((0, ve.m)(this, Ce), null), Ee.set(this, (0, ve.m)(this, We, null)), this._remapF0OnInterfaceChange = ((0, ve.m)(this, Te), !0), Ne.set(this, (0, ve.m)(this, xe, !0)), this._bumpTexture = ((0, ve.m)(this, He), null), Qe.set(this, (0, ve.m)(this, ze, null)), this._isTintEnabled = ((0, ve.m)(this, pe), !1), Fe.set(this, (0, ve.m)(this, ce, !1)), this.tintColor = ((0, ve.m)(this, se), (0, ve.m)(this, eM, qe.b.White())), this.tintColorAtDistance = ((0, ve.m)(this, MM), (0, ve.m)(this, PM, 1)), this.tintThickness = ((0, ve.m)(this, BM), (0, ve.m)(this, fM, 1)), this._tintTexture = ((0, ve.m)(this, EM), null), ge.set(this, (0, ve.m)(this, NM, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ve.m)(this, QM), this._internalMarkAllSubMeshesAsTexturesDirty = Ue._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Me, Pe) {
          if (!this._isEnabled) return !0;
          const Be = this._material._disableBumpMap;
          if (ee._areTexturesDirty && Me.texturesEnabled) {
            if (this._texture && je.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && je.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (Pe.getCaps().standardDerivatives && this._bumpTexture && je.e.ClearCoatBumpTextureEnabled && !Be && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && je.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(Me, Pe) {
          this._isEnabled ? (Me.CLEARCOAT = !0, Me.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, Me.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, Me._areTexturesDirty && Pe.texturesEnabled && (this._texture && je.e.ClearCoatTextureEnabled ? (0, he.ab)(this._texture, Me, "CLEARCOAT_TEXTURE") : Me.CLEARCOAT_TEXTURE = !1, this._textureRoughness && je.e.ClearCoatTextureEnabled ? (0, he.ab)(this._textureRoughness, Me, "CLEARCOAT_TEXTURE_ROUGHNESS") : Me.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && je.e.ClearCoatBumpTextureEnabled ? (0, he.ab)(this._bumpTexture, Me, "CLEARCOAT_BUMP") : Me.CLEARCOAT_BUMP = !1, Me.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === ee._DefaultIndexOfRefraction, this._isTintEnabled ? (Me.CLEARCOAT_TINT = !0, this._tintTexture && je.e.ClearCoatTintTextureEnabled ? ((0, he.ab)(this._tintTexture, Me, "CLEARCOAT_TINT_TEXTURE"), Me.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : Me.CLEARCOAT_TINT_TEXTURE = !1) : (Me.CLEARCOAT_TINT = !1, Me.CLEARCOAT_TINT_TEXTURE = !1))) : (Me.CLEARCOAT = !1, Me.CLEARCOAT_TEXTURE = !1, Me.CLEARCOAT_TEXTURE_ROUGHNESS = !1, Me.CLEARCOAT_BUMP = !1, Me.CLEARCOAT_TINT = !1, Me.CLEARCOAT_TINT_TEXTURE = !1, Me.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, Me.CLEARCOAT_DEFAULTIOR = !1, Me.CLEARCOAT_TEXTUREDIRECTUV = 0, Me.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, Me.CLEARCOAT_BUMPDIRECTUV = 0, Me.CLEARCOAT_REMAP_F0 = !1, Me.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, Me.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(ee, Me, Pe, Be) {
          if (!this._isEnabled) return;
          const fe = Be.materialDefines,
            Ee = this._material.isFrozen,
            Ne = this._material._disableBumpMap,
            Qe = this._material._invertNormalMapX,
            Fe = this._material._invertNormalMapY;
          if (!ee.useUbo || !Ee || !ee.isSync) {
            (this._texture || this._textureRoughness) && je.e.ClearCoatTextureEnabled && (ee.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, he.y)(this._texture, ee, "clearCoat"), this._textureRoughness && !fe.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, he.y)(this._textureRoughness, ee, "clearCoatRoughness")), this._bumpTexture && Pe.getCaps().standardDerivatives && je.e.ClearCoatTextureEnabled && !Ne && (ee.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, he.y)(this._bumpTexture, ee, "clearCoatBump"), Me._mirroredCameraPosition ? ee.updateFloat2("vClearCoatTangentSpaceParams", Qe ? 1 : -1, Fe ? 1 : -1) : ee.updateFloat2("vClearCoatTangentSpaceParams", Qe ? -1 : 1, Fe ? -1 : 1)), this._tintTexture && je.e.ClearCoatTintTextureEnabled && (ee.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, he.y)(this._tintTexture, ee, "clearCoatTint")), ee.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const Be = 1 - this._indexOfRefraction,
              Ee = 1 + this._indexOfRefraction,
              ge = Math.pow(-Be / Ee, 2),
              Ue = 1 / this._indexOfRefraction;
            ee.updateFloat4("vClearCoatRefractionParams", ge, Ue, Be, Ee), this._isTintEnabled && (ee.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), ee.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          Me.texturesEnabled && (this._texture && je.e.ClearCoatTextureEnabled && ee.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !fe.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && je.e.ClearCoatTextureEnabled && ee.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && Pe.getCaps().standardDerivatives && je.e.ClearCoatBumpTextureEnabled && !Ne && ee.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && je.e.ClearCoatTintTextureEnabled && ee.setTexture("clearCoatTintSampler", this._tintTexture))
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
        addFallbacks(ee, Me, Pe) {
          return ee.CLEARCOAT_BUMP && Me.addFallback(Pe++, "CLEARCOAT_BUMP"), ee.CLEARCOAT_TINT && Me.addFallback(Pe++, "CLEARCOAT_TINT"), ee.CLEARCOAT && Me.addFallback(Pe++, "CLEARCOAT"), Pe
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
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ee = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, Fe = new WeakMap, ge = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(be[Symbol.metadata] ?? null) : void 0;
        Ue = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ke = [(0, ne.L)()], ke = [(0, ne.L)()], ie = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], de = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], me = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Re = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ue = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ze = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Se = [(0, ne.l)()], re = [(0, ne.L)()], Ie = [(0, ne.L)()], De = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], (0, ve.j)(ee, null, Ue, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Me
        }, Ae, ae), (0, ve.j)(ee, null, ie, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Me) => {
              ee.indexOfRefraction = Me
            }
          },
          metadata: Me
        }, le, Ge), (0, ve.j)(ee, null, de, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Me) => {
              ee.texture = Me
            }
          },
          metadata: Me
        }, Ve, ye), (0, ve.j)(ee, null, me, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMainTexture" in ee,
            get: ee => ee.useRoughnessFromMainTexture,
            set: (ee, Me) => {
              ee.useRoughnessFromMainTexture = Me
            }
          },
          metadata: Me
        }, Le, Ce), (0, ve.j)(ee, null, Oe, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRoughness" in ee,
            get: ee => ee.textureRoughness,
            set: (ee, Me) => {
              ee.textureRoughness = Me
            }
          },
          metadata: Me
        }, We, Te), (0, ve.j)(ee, null, Re, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: ee => "remapF0OnInterfaceChange" in ee,
            get: ee => ee.remapF0OnInterfaceChange,
            set: (ee, Me) => {
              ee.remapF0OnInterfaceChange = Me
            }
          },
          metadata: Me
        }, xe, He), (0, ve.j)(ee, null, ue, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpTexture" in ee,
            get: ee => ee.bumpTexture,
            set: (ee, Me) => {
              ee.bumpTexture = Me
            }
          },
          metadata: Me
        }, ze, pe), (0, ve.j)(ee, null, Ze, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isTintEnabled" in ee,
            get: ee => ee.isTintEnabled,
            set: (ee, Me) => {
              ee.isTintEnabled = Me
            }
          },
          metadata: Me
        }, ce, se), (0, ve.j)(ee, null, De, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintTexture" in ee,
            get: ee => ee.tintTexture,
            set: (ee, Me) => {
              ee.tintTexture = Me
            }
          },
          metadata: Me
        }, NM, QM), (0, ve.j)(null, null, Ke, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Me) => {
              ee.intensity = Me
            }
          },
          metadata: Me
        }, oe, we), (0, ve.j)(null, null, ke, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Me) => {
              ee.roughness = Me
            }
          },
          metadata: Me
        }, Je, Xe), (0, ve.j)(null, null, Se, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColor" in ee,
            get: ee => ee.tintColor,
            set: (ee, Me) => {
              ee.tintColor = Me
            }
          },
          metadata: Me
        }, eM, MM), (0, ve.j)(null, null, re, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColorAtDistance" in ee,
            get: ee => ee.tintColorAtDistance,
            set: (ee, Me) => {
              ee.tintColorAtDistance = Me
            }
          },
          metadata: Me
        }, PM, BM), (0, ve.j)(null, null, Ie, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintThickness" in ee,
            get: ee => ee.tintThickness,
            set: (ee, Me) => {
              ee.tintThickness = Me
            }
          },
          metadata: Me
        }, fM, EM), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee._DefaultIndexOfRefraction = 1.5, ee
    })();
    class MM extends We.b {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let PM = (() => {
      var ee, Me, Pe, Be;
      let fe, Ee, Ne, Qe, Fe, ge, Ue, Ke = Ye.d,
        ke = [],
        ie = [],
        de = [],
        me = [],
        Oe = [],
        Re = [],
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        Ae = [];
      return ee = class extends Ke {
        get isEnabled() {
          return (0, ve.d)(this, Me, "f")
        }
        set isEnabled(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get texture() {
          return (0, ve.d)(this, Pe, "f")
        }
        set texture(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get thicknessTexture() {
          return (0, ve.d)(this, Be, "f")
        }
        set thicknessTexture(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(fe) {
          let Ee = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(fe, "PBRIridescence", 110, new MM, Ee), this._isEnabled = !1, Me.set(this, (0, ve.m)(this, ke, !1)), this.intensity = ((0, ve.m)(this, ie), (0, ve.m)(this, de, 1)), this.minimumThickness = ((0, ve.m)(this, me), (0, ve.m)(this, Oe, ee._DefaultMinimumThickness)), this.maximumThickness = ((0, ve.m)(this, Re), (0, ve.m)(this, ue, ee._DefaultMaximumThickness)), this.indexOfRefraction = ((0, ve.m)(this, Ze), (0, ve.m)(this, Se, ee._DefaultIndexOfRefraction)), this._texture = ((0, ve.m)(this, re), null), Pe.set(this, (0, ve.m)(this, Ie, null)), this._thicknessTexture = ((0, ve.m)(this, De), null), Be.set(this, (0, ve.m)(this, be, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ve.m)(this, Ae), this._internalMarkAllSubMeshesAsTexturesDirty = fe._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Me) {
          if (!this._isEnabled) return !0;
          if (ee._areTexturesDirty && Me.texturesEnabled) {
            if (this._texture && je.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && je.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Me) {
          this._isEnabled ? (ee.IRIDESCENCE = !0, ee._areTexturesDirty && Me.texturesEnabled && (this._texture && je.e.IridescenceTextureEnabled ? (0, he.ab)(this._texture, ee, "IRIDESCENCE_TEXTURE") : ee.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && je.e.IridescenceTextureEnabled ? (0, he.ab)(this._thicknessTexture, ee, "IRIDESCENCE_THICKNESS_TEXTURE") : ee.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (ee.IRIDESCENCE = !1, ee.IRIDESCENCE_TEXTURE = !1, ee.IRIDESCENCE_THICKNESS_TEXTURE = !1, ee.IRIDESCENCE_TEXTUREDIRECTUV = 0, ee.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(ee, Me) {
          if (!this._isEnabled) return;
          const Pe = this._material.isFrozen;
          ee.useUbo && Pe && ee.isSync || ((this._texture || this._thicknessTexture) && je.e.IridescenceTextureEnabled && (ee.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, he.y)(this._texture, ee, "iridescence"), this._thicknessTexture && (0, he.y)(this._thicknessTexture, ee, "iridescenceThickness")), ee.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), Me.texturesEnabled && (this._texture && je.e.IridescenceTextureEnabled && ee.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && je.e.IridescenceTextureEnabled && ee.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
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
        addFallbacks(ee, Me, Pe) {
          return ee.IRIDESCENCE && Me.addFallback(Pe++, "IRIDESCENCE"), Pe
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
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ke[Symbol.metadata] ?? null) : void 0;
        fe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ee = [(0, ne.L)()], Ne = [(0, ne.L)()], Qe = [(0, ne.L)()], Fe = [(0, ne.L)()], ge = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ue = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], (0, ve.j)(ee, null, fe, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Me
        }, ke, ie), (0, ve.j)(ee, null, ge, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Me) => {
              ee.texture = Me
            }
          },
          metadata: Me
        }, Ie, De), (0, ve.j)(ee, null, Ue, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "thicknessTexture" in ee,
            get: ee => ee.thicknessTexture,
            set: (ee, Me) => {
              ee.thicknessTexture = Me
            }
          },
          metadata: Me
        }, be, Ae), (0, ve.j)(null, null, Ee, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Me) => {
              ee.intensity = Me
            }
          },
          metadata: Me
        }, de, me), (0, ve.j)(null, null, Ne, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "minimumThickness" in ee,
            get: ee => ee.minimumThickness,
            set: (ee, Me) => {
              ee.minimumThickness = Me
            }
          },
          metadata: Me
        }, Oe, Re), (0, ve.j)(null, null, Qe, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "maximumThickness" in ee,
            get: ee => ee.maximumThickness,
            set: (ee, Me) => {
              ee.maximumThickness = Me
            }
          },
          metadata: Me
        }, ue, Ze), (0, ve.j)(null, null, Fe, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Me) => {
              ee.indexOfRefraction = Me
            }
          },
          metadata: Me
        }, Se, re), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee._DefaultMinimumThickness = 100, ee._DefaultMaximumThickness = 400, ee._DefaultIndexOfRefraction = 1.3, ee
    })();
    class BM extends We.b {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let fM = (() => {
      var ee, Me, Pe, Be;
      let fe, Ee, Ne, Qe, Fe, ge = Ye.d,
        Ue = [],
        Ke = [],
        ke = [],
        ie = [],
        de = [],
        me = [],
        Oe = [],
        Re = [],
        ue = [],
        Ze = [];
      return ee = class extends ge {
        get isEnabled() {
          return (0, ve.d)(this, Me, "f")
        }
        set isEnabled(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        set angle(ee) {
          this.direction.x = Math.cos(ee), this.direction.y = Math.sin(ee)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, ve.d)(this, Pe, "f")
        }
        set texture(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get legacy() {
          return (0, ve.d)(this, Be, "f")
        }
        set legacy(ee) {
          (0, ve.g)(this, Be, ee, "f")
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
          let fe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "PBRAnisotropic", 110, new BM, fe), this._isEnabled = !1, Me.set(this, (0, ve.m)(this, Ue, !1)), this.intensity = ((0, ve.m)(this, Ke), (0, ve.m)(this, ke, 1)), this.direction = ((0, ve.m)(this, ie), (0, ve.m)(this, de, new Le.s(1, 0))), this._texture = ((0, ve.m)(this, me), null), Pe.set(this, (0, ve.m)(this, Oe, null)), this._legacy = ((0, ve.m)(this, Re), !1), Be.set(this, (0, ve.m)(this, ue, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ve.m)(this, Ze), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = ee._dirtyCallbacks[16]
        }
        isReadyForSubMesh(ee, Me) {
          return !this._isEnabled || !(ee._areTexturesDirty && Me.texturesEnabled && this._texture && je.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(ee, Me, Pe) {
          this._isEnabled ? (ee.ANISOTROPIC = this._isEnabled, this._isEnabled && !Pe.isVerticesDataPresent(Ce.k.TangentKind) && (ee._needUVs = !0, ee.MAINUV1 = !0), ee._areTexturesDirty && Me.texturesEnabled && (this._texture && je.e.AnisotropicTextureEnabled ? (0, he.ab)(this._texture, ee, "ANISOTROPIC_TEXTURE") : ee.ANISOTROPIC_TEXTURE = !1), ee._areMiscDirty && (ee.ANISOTROPIC_LEGACY = this._legacy)) : (ee.ANISOTROPIC = !1, ee.ANISOTROPIC_TEXTURE = !1, ee.ANISOTROPIC_TEXTUREDIRECTUV = 0, ee.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(ee, Me) {
          if (!this._isEnabled) return;
          const Pe = this._material.isFrozen;
          ee.useUbo && Pe && ee.isSync || (this._texture && je.e.AnisotropicTextureEnabled && (ee.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, he.y)(this._texture, ee, "anisotropy")), ee.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), Me.texturesEnabled && this._texture && je.e.AnisotropicTextureEnabled && ee.setTexture("anisotropySampler", this._texture)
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
        addFallbacks(ee, Me, Pe) {
          return ee.ANISOTROPIC && Me.addFallback(Pe++, "ANISOTROPIC"), Pe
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
        parse(ee, Me, Pe) {
          super.parse(ee, Me, Pe), void 0 === ee.legacy && (this.legacy = !0)
        }
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(ge[Symbol.metadata] ?? null) : void 0;
        fe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ee = [(0, ne.L)()], Ne = [(0, ne.D)()], Qe = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Fe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], (0, ve.j)(ee, null, fe, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Me
        }, Ue, Ke), (0, ve.j)(ee, null, Qe, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Me) => {
              ee.texture = Me
            }
          },
          metadata: Me
        }, Oe, Re), (0, ve.j)(ee, null, Fe, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: ee => "legacy" in ee,
            get: ee => ee.legacy,
            set: (ee, Me) => {
              ee.legacy = Me
            }
          },
          metadata: Me
        }, ue, Ze), (0, ve.j)(null, null, Ee, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Me) => {
              ee.intensity = Me
            }
          },
          metadata: Me
        }, ke, ie), (0, ve.j)(null, null, Ne, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ee => "direction" in ee,
            get: ee => ee.direction,
            set: (ee, Me) => {
              ee.direction = Me
            }
          },
          metadata: Me
        }, de, me), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee
    })();
    class EM extends We.b {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let NM = (() => {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe;
      let Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re = Ye.d,
        ue = [],
        Ze = [],
        Se = [],
        re = [],
        Ie = [],
        De = [],
        be = [],
        Ae = [],
        ae = [],
        oe = [],
        we = [],
        Je = [],
        Xe = [],
        le = [],
        Ge = [],
        Ve = [],
        ye = [],
        Le = [];
      return ee = class extends Re {
        get isEnabled() {
          return (0, ve.d)(this, Me, "f")
        }
        set isEnabled(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, ve.d)(this, Pe, "f")
        }
        set linkSheenWithAlbedo(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get texture() {
          return (0, ve.d)(this, Be, "f")
        }
        set texture(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, ve.d)(this, fe, "f")
        }
        set useRoughnessFromMainTexture(ee) {
          (0, ve.g)(this, fe, ee, "f")
        }
        get roughness() {
          return (0, ve.d)(this, Ee, "f")
        }
        set roughness(ee) {
          (0, ve.g)(this, Ee, ee, "f")
        }
        get textureRoughness() {
          return (0, ve.d)(this, Ne, "f")
        }
        set textureRoughness(ee) {
          (0, ve.g)(this, Ne, ee, "f")
        }
        get albedoScaling() {
          return (0, ve.d)(this, Qe, "f")
        }
        set albedoScaling(ee) {
          (0, ve.g)(this, Qe, ee, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(ee) {
          let Fe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(ee, "Sheen", 120, new EM, Fe), this._isEnabled = !1, Me.set(this, (0, ve.m)(this, ue, !1)), this._linkSheenWithAlbedo = ((0, ve.m)(this, Ze), !1), Pe.set(this, (0, ve.m)(this, Se, !1)), this.intensity = ((0, ve.m)(this, re), (0, ve.m)(this, Ie, 1)), this.color = ((0, ve.m)(this, De), (0, ve.m)(this, be, qe.b.White())), this._texture = ((0, ve.m)(this, Ae), null), Be.set(this, (0, ve.m)(this, ae, null)), this._useRoughnessFromMainTexture = ((0, ve.m)(this, oe), !0), fe.set(this, (0, ve.m)(this, we, !0)), this._roughness = ((0, ve.m)(this, Je), null), Ee.set(this, (0, ve.m)(this, Xe, null)), this._textureRoughness = ((0, ve.m)(this, le), null), Ne.set(this, (0, ve.m)(this, Ge, null)), this._albedoScaling = ((0, ve.m)(this, Ve), !1), Qe.set(this, (0, ve.m)(this, ye, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, ve.m)(this, Le), this._internalMarkAllSubMeshesAsTexturesDirty = ee._dirtyCallbacks[1]
        }
        isReadyForSubMesh(ee, Me) {
          if (!this._isEnabled) return !0;
          if (ee._areTexturesDirty && Me.texturesEnabled) {
            if (this._texture && je.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && je.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Me) {
          this._isEnabled ? (ee.SHEEN = !0, ee.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, ee.SHEEN_ROUGHNESS = null !== this._roughness, ee.SHEEN_ALBEDOSCALING = this._albedoScaling, ee.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, ee._areTexturesDirty && Me.texturesEnabled && (this._texture && je.e.SheenTextureEnabled ? ((0, he.ab)(this._texture, ee, "SHEEN_TEXTURE"), ee.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : ee.SHEEN_TEXTURE = !1, this._textureRoughness && je.e.SheenTextureEnabled ? (0, he.ab)(this._textureRoughness, ee, "SHEEN_TEXTURE_ROUGHNESS") : ee.SHEEN_TEXTURE_ROUGHNESS = !1)) : (ee.SHEEN = !1, ee.SHEEN_TEXTURE = !1, ee.SHEEN_TEXTURE_ROUGHNESS = !1, ee.SHEEN_LINKWITHALBEDO = !1, ee.SHEEN_ROUGHNESS = !1, ee.SHEEN_ALBEDOSCALING = !1, ee.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, ee.SHEEN_GAMMATEXTURE = !1, ee.SHEEN_TEXTUREDIRECTUV = 0, ee.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(ee, Me, Pe, Be) {
          if (!this._isEnabled) return;
          const fe = Be.materialDefines,
            Ee = this._material.isFrozen;
          ee.useUbo && Ee && ee.isSync || ((this._texture || this._textureRoughness) && je.e.SheenTextureEnabled && (ee.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, he.y)(this._texture, ee, "sheen"), this._textureRoughness && !fe.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, he.y)(this._textureRoughness, ee, "sheenRoughness")), ee.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && ee.updateFloat("vSheenRoughness", this._roughness)), Me.texturesEnabled && (this._texture && je.e.SheenTextureEnabled && ee.setTexture("sheenSampler", this._texture), this._textureRoughness && !fe.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && je.e.SheenTextureEnabled && ee.setTexture("sheenRoughnessSampler", this._textureRoughness))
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
        addFallbacks(ee, Me, Pe) {
          return ee.SHEEN && Me.addFallback(Pe++, "SHEEN"), Pe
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
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ee = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(Re[Symbol.metadata] ?? null) : void 0;
        Fe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ge = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ue = [(0, ne.L)()], Ke = [(0, ne.l)()], ke = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ie = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], de = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], me = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Oe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], (0, ve.j)(ee, null, Fe, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Me
        }, ue, Ze), (0, ve.j)(ee, null, ge, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: ee => "linkSheenWithAlbedo" in ee,
            get: ee => ee.linkSheenWithAlbedo,
            set: (ee, Me) => {
              ee.linkSheenWithAlbedo = Me
            }
          },
          metadata: Me
        }, Se, re), (0, ve.j)(ee, null, ke, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: ee => "texture" in ee,
            get: ee => ee.texture,
            set: (ee, Me) => {
              ee.texture = Me
            }
          },
          metadata: Me
        }, ae, oe), (0, ve.j)(ee, null, ie, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMainTexture" in ee,
            get: ee => ee.useRoughnessFromMainTexture,
            set: (ee, Me) => {
              ee.useRoughnessFromMainTexture = Me
            }
          },
          metadata: Me
        }, we, Je), (0, ve.j)(ee, null, de, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Me) => {
              ee.roughness = Me
            }
          },
          metadata: Me
        }, Xe, le), (0, ve.j)(ee, null, me, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "textureRoughness" in ee,
            get: ee => ee.textureRoughness,
            set: (ee, Me) => {
              ee.textureRoughness = Me
            }
          },
          metadata: Me
        }, Ge, Ve), (0, ve.j)(ee, null, Oe, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoScaling" in ee,
            get: ee => ee.albedoScaling,
            set: (ee, Me) => {
              ee.albedoScaling = Me
            }
          },
          metadata: Me
        }, ye, Le), (0, ve.j)(null, null, Ue, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "intensity" in ee,
            get: ee => ee.intensity,
            set: (ee, Me) => {
              ee.intensity = Me
            }
          },
          metadata: Me
        }, Ie, De), (0, ve.j)(null, null, Ke, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: ee => "color" in ee,
            get: ee => ee.color,
            set: (ee, Me) => {
              ee.color = Me
            }
          },
          metadata: Me
        }, be, Ae), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee
    })();
    class QM extends We.b {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let FM = (() => {
      var ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe;
      let Re, ue, Ze, Se, re, Ie, De, be, Ae, ae, oe, we, Je, Xe, le, Ge, Ve, ye, Ce, We, Te, xe, He, ze, pe, ce, se, te, eM, MM, PM = Ye.d,
        BM = [],
        fM = [],
        EM = [],
        NM = [],
        FM = [],
        gM = [],
        UM = [],
        KM = [],
        kM = [],
        iM = [],
        dM = [],
        mM = [],
        OM = [],
        RM = [],
        uM = [],
        ZM = [],
        SM = [],
        rM = [],
        IM = [],
        DM = [],
        bM = [],
        vM = [],
        nM = [],
        AM = [],
        aM = [],
        oM = [],
        wM = [],
        JM = [],
        XM = [],
        lM = [],
        GM = [],
        VM = [],
        yM = [],
        LM = [],
        CM = [],
        WM = [],
        YM = [],
        TM = [],
        xM = [],
        HM = [],
        qM = [],
        zM = [],
        pM = [],
        cM = [],
        jM = [],
        sM = [],
        hM = [],
        tM = [],
        eP = [],
        MP = [],
        PP = [],
        BP = [],
        fP = [],
        EP = [],
        NP = [],
        QP = [],
        FP = [],
        gP = [],
        UP = [],
        KP = [];
      return ee = class extends PM {
        get isRefractionEnabled() {
          return (0, ve.d)(this, Me, "f")
        }
        set isRefractionEnabled(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get isTranslucencyEnabled() {
          return (0, ve.d)(this, Pe, "f")
        }
        set isTranslucencyEnabled(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get isDispersionEnabled() {
          return (0, ve.d)(this, Be, "f")
        }
        set isDispersionEnabled(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        get isScatteringEnabled() {
          return (0, ve.d)(this, fe, "f")
        }
        set isScatteringEnabled(ee) {
          (0, ve.g)(this, fe, ee, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(ee) {
          this._scene.enableSubSurfaceForPrePass() && ee && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(ee))
        }
        get useAlbedoToTintRefraction() {
          return (0, ve.d)(this, Ee, "f")
        }
        set useAlbedoToTintRefraction(ee) {
          (0, ve.g)(this, Ee, ee, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, ve.d)(this, Ne, "f")
        }
        set useAlbedoToTintTranslucency(ee) {
          (0, ve.g)(this, Ne, ee, "f")
        }
        get thicknessTexture() {
          return (0, ve.d)(this, Qe, "f")
        }
        set thicknessTexture(ee) {
          (0, ve.g)(this, Qe, ee, "f")
        }
        get refractionTexture() {
          return (0, ve.d)(this, Fe, "f")
        }
        set refractionTexture(ee) {
          (0, ve.g)(this, Fe, ee, "f")
        }
        get indexOfRefraction() {
          return (0, ve.d)(this, ge, "f")
        }
        set indexOfRefraction(ee) {
          (0, ve.g)(this, ge, ee, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(ee) {
          const Me = ee >= 1 ? ee : -1;
          this._volumeIndexOfRefraction !== Me && (this._volumeIndexOfRefraction = Me, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, ve.d)(this, Ue, "f")
        }
        set invertRefractionY(ee) {
          (0, ve.g)(this, Ue, ee, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, ve.d)(this, Ke, "f")
        }
        set linkRefractionWithTransparency(ee) {
          (0, ve.g)(this, Ke, ee, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, ve.d)(this, ke, "f")
        }
        set useMaskFromThicknessTexture(ee) {
          (0, ve.g)(this, ke, ee, "f")
        }
        get refractionIntensityTexture() {
          return (0, ve.d)(this, ie, "f")
        }
        set refractionIntensityTexture(ee) {
          (0, ve.g)(this, ie, ee, "f")
        }
        get translucencyIntensityTexture() {
          return (0, ve.d)(this, de, "f")
        }
        set translucencyIntensityTexture(ee) {
          (0, ve.g)(this, de, ee, "f")
        }
        get translucencyColorTexture() {
          return (0, ve.d)(this, me, "f")
        }
        set translucencyColorTexture(ee) {
          (0, ve.g)(this, me, ee, "f")
        }
        get useGltfStyleTextures() {
          return (0, ve.d)(this, Oe, "f")
        }
        set useGltfStyleTextures(ee) {
          (0, ve.g)(this, Oe, ee, "f")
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
        constructor(Re) {
          let ue = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(Re, "PBRSubSurface", 130, new QM, ue), this._isRefractionEnabled = !1, Me.set(this, (0, ve.m)(this, BM, !1)), this._isTranslucencyEnabled = ((0, ve.m)(this, fM), !1), Pe.set(this, (0, ve.m)(this, EM, !1)), this._isDispersionEnabled = ((0, ve.m)(this, NM), !1), Be.set(this, (0, ve.m)(this, FM, !1)), this._isScatteringEnabled = ((0, ve.m)(this, gM), !1), fe.set(this, (0, ve.m)(this, UM, !1)), this._scatteringDiffusionProfileIndex = ((0, ve.m)(this, KM), (0, ve.m)(this, kM, 0)), this.refractionIntensity = ((0, ve.m)(this, iM), (0, ve.m)(this, dM, 1)), this.translucencyIntensity = ((0, ve.m)(this, mM), (0, ve.m)(this, OM, 1)), this._useAlbedoToTintRefraction = ((0, ve.m)(this, RM), !1), Ee.set(this, (0, ve.m)(this, uM, !1)), this._useAlbedoToTintTranslucency = ((0, ve.m)(this, ZM), !1), Ne.set(this, (0, ve.m)(this, SM, !1)), this._thicknessTexture = ((0, ve.m)(this, rM), null), Qe.set(this, (0, ve.m)(this, IM, null)), this._refractionTexture = ((0, ve.m)(this, DM), null), Fe.set(this, (0, ve.m)(this, bM, null)), this._indexOfRefraction = ((0, ve.m)(this, vM), 1.5), ge.set(this, (0, ve.m)(this, nM, 1.5)), this._volumeIndexOfRefraction = ((0, ve.m)(this, AM), (0, ve.m)(this, aM, -1)), this._invertRefractionY = ((0, ve.m)(this, oM), !1), Ue.set(this, (0, ve.m)(this, wM, !1)), this._linkRefractionWithTransparency = ((0, ve.m)(this, JM), !1), Ke.set(this, (0, ve.m)(this, XM, !1)), this.minimumThickness = ((0, ve.m)(this, lM), (0, ve.m)(this, GM, 0)), this.maximumThickness = ((0, ve.m)(this, VM), (0, ve.m)(this, yM, 1)), this.useThicknessAsDepth = ((0, ve.m)(this, LM), (0, ve.m)(this, CM, !1)), this.tintColor = ((0, ve.m)(this, WM), (0, ve.m)(this, YM, qe.b.White())), this.tintColorAtDistance = ((0, ve.m)(this, TM), (0, ve.m)(this, xM, 1)), this.dispersion = ((0, ve.m)(this, HM), (0, ve.m)(this, qM, 0)), this.diffusionDistance = ((0, ve.m)(this, zM), (0, ve.m)(this, pM, qe.b.White())), this._useMaskFromThicknessTexture = ((0, ve.m)(this, cM), !1), ke.set(this, (0, ve.m)(this, jM, !1)), this._refractionIntensityTexture = ((0, ve.m)(this, sM), null), ie.set(this, (0, ve.m)(this, hM, null)), this._translucencyIntensityTexture = ((0, ve.m)(this, tM), null), de.set(this, (0, ve.m)(this, eP, null)), this.translucencyColor = ((0, ve.m)(this, MP), (0, ve.m)(this, PP, null)), this._translucencyColorTexture = ((0, ve.m)(this, BP), null), me.set(this, (0, ve.m)(this, fP, null)), this._useGltfStyleTextures = ((0, ve.m)(this, EP), !0), Oe.set(this, (0, ve.m)(this, NP, !0)), this.applyAlbedoAfterSubSurface = ((0, ve.m)(this, QP), (0, ve.m)(this, FP, ee.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, ve.m)(this, gP), (0, ve.m)(this, UP, ee.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, ve.m)(this, KP), this._scene = Re.oW(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = Re._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = Re._dirtyCallbacks[32]
        }
        isReadyForSubMesh(ee, Me) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (ee._areTexturesDirty && Me.texturesEnabled) {
            if (this._thicknessTexture && je.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && je.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && je.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && je.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const ee = this._getRefractionTexture(Me);
            if (ee && je.e.RefractionTextureEnabled && !ee.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(ee, Me) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return ee.SUBSURFACE = !1, ee.SS_DISPERSION = !1, ee.SS_TRANSLUCENCY = !1, ee.SS_SCATTERING = !1, ee.SS_REFRACTION = !1, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_THICKNESSANDMASK_TEXTURE = !1, ee.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, ee.SS_HAS_THICKNESS = !1, ee.SS_REFRACTIONINTENSITY_TEXTURE = !1, ee.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, ee.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ee.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, ee.SS_REFRACTIONMAP_3D = !1, ee.SS_REFRACTIONMAP_OPPOSITEZ = !1, ee.SS_LODINREFRACTIONALPHA = !1, ee.SS_GAMMAREFRACTION = !1, ee.SS_RGBDREFRACTION = !1, ee.SS_LINEARSPECULARREFRACTION = !1, ee.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ee.SS_ALBEDOFORREFRACTIONTINT = !1, ee.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ee.SS_USE_THICKNESS_AS_DEPTH = !1, ee.SS_USE_GLTF_TEXTURES = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, ee.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(ee.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (ee._areTexturesDirty) {
            if (ee.SUBSURFACE = !0, ee.SS_DISPERSION = this._isDispersionEnabled, ee.SS_TRANSLUCENCY = this._isTranslucencyEnabled, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, ee.SS_SCATTERING = this._isScatteringEnabled, ee.SS_THICKNESSANDMASK_TEXTURE = !1, ee.SS_REFRACTIONINTENSITY_TEXTURE = !1, ee.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, ee.SS_HAS_THICKNESS = !1, ee.SS_USE_GLTF_TEXTURES = !1, ee.SS_REFRACTION = !1, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, ee.SS_REFRACTIONMAP_3D = !1, ee.SS_GAMMAREFRACTION = !1, ee.SS_RGBDREFRACTION = !1, ee.SS_LINEARSPECULARREFRACTION = !1, ee.SS_REFRACTIONMAP_OPPOSITEZ = !1, ee.SS_LODINREFRACTIONALPHA = !1, ee.SS_LINKREFRACTIONTOTRANSPARENCY = !1, ee.SS_ALBEDOFORREFRACTIONTINT = !1, ee.SS_ALBEDOFORTRANSLUCENCYTINT = !1, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, ee.SS_USE_THICKNESS_AS_DEPTH = !1, ee.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, ee.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, ee._areTexturesDirty && Me.texturesEnabled && (this._thicknessTexture && je.e.ThicknessTextureEnabled && (0, he.ab)(this._thicknessTexture, ee, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && je.e.RefractionIntensityTextureEnabled && (0, he.ab)(this._refractionIntensityTexture, ee, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && je.e.TranslucencyIntensityTextureEnabled && (0, he.ab)(this._translucencyIntensityTexture, ee, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && je.e.TranslucencyColorTextureEnabled && ((0, he.ab)(this._translucencyColorTexture, ee, "SS_TRANSLUCENCYCOLOR_TEXTURE"), ee.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), ee.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, ee.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, ee.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, ee.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && Me.texturesEnabled) {
              const Pe = this._getRefractionTexture(Me);
              Pe && je.e.RefractionTextureEnabled && (ee.SS_REFRACTION = !0, ee.SS_REFRACTIONMAP_3D = Pe.isCube, ee.SS_GAMMAREFRACTION = Pe.gammaSpace, ee.SS_RGBDREFRACTION = Pe.isRGBD, ee.SS_LINEARSPECULARREFRACTION = Pe.linearSpecularLOD, ee.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && Pe.isCube ? !Pe.invertZ : Pe.invertZ, ee.SS_LODINREFRACTIONALPHA = Pe.lodLevelInAlpha, ee.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, ee.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, ee.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = Pe.isCube && Pe.boundingBoxSize, ee.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (ee.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(ee, Me, Pe, Be) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) ee.updateFloat2("vThicknessParam", 0, 0);
            else {
              Be.getRenderingMesh().getWorldMatrix().decompose(Le.o.qd[0]);
              const Me = Math.max(Math.abs(Le.o.qd[0].x), Math.abs(Le.o.qd[0].y), Math.abs(Le.o.qd[0].z));
              ee.updateFloat2("vThicknessParam", this.minimumThickness * Me, (this.maximumThickness - this.minimumThickness) * Me)
            }
        }
        bindForSubMesh(ee, Me, Pe, Be) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const fe = Be.materialDefines,
            Ee = this._material.isFrozen,
            Ne = this._material.realTimeFiltering,
            Qe = fe.LODBASEDMICROSFURACE,
            Fe = this._getRefractionTexture(Me);
          if (!ee.useUbo || !Ee || !ee.isSync) {
            if (this._thicknessTexture && je.e.ThicknessTextureEnabled && (ee.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, he.y)(this._thicknessTexture, ee, "thickness")), this._refractionIntensityTexture && je.e.RefractionIntensityTextureEnabled && fe.SS_REFRACTIONINTENSITY_TEXTURE && (ee.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, he.y)(this._refractionIntensityTexture, ee, "refractionIntensity")), this._translucencyColorTexture && je.e.TranslucencyColorTextureEnabled && fe.SS_TRANSLUCENCYCOLOR_TEXTURE && (ee.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, he.y)(this._translucencyColorTexture, ee, "translucencyColor")), this._translucencyIntensityTexture && je.e.TranslucencyIntensityTextureEnabled && fe.SS_TRANSLUCENCYINTENSITY_TEXTURE && (ee.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, he.y)(this._translucencyIntensityTexture, ee, "translucencyIntensity")), Fe && je.e.RefractionTextureEnabled) {
              ee.pMe("refractionMatrix", Fe.getRefractionTextureMatrix());
              let Me = 1;
              Fe.isCube || Fe.depth && (Me = Fe.depth);
              const Pe = Fe.getSize().width,
                Be = this.volumeIndexOfRefraction;
              if (ee.updateFloat4("vRefractionInfos", Fe.level, 1 / Be, Me, this._invertRefractionY ? -1 : 1), ee.updateFloat4("vRefractionMicrosurfaceInfos", Pe, Fe.lodGenerationScale, Fe.lodGenerationOffset, 1 / this.indexOfRefraction), Ne && ee.updateFloat2("vRefractionFilteringInfo", Pe, Math.log2(Pe)), Fe.boundingBoxSize) {
                const Me = Fe;
                ee.updateVector3("vRefractionPosition", Me.boundingBoxPosition), ee.updateVector3("vRefractionSize", Me.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && ee.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), ee.updateColor3("vDiffusionDistance", this.diffusionDistance), ee.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), ee.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), ee.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), ee.updateFloat("dispersion", this.dispersion)
          }
          Me.texturesEnabled && (this._thicknessTexture && je.e.ThicknessTextureEnabled && ee.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && je.e.RefractionIntensityTextureEnabled && fe.SS_REFRACTIONINTENSITY_TEXTURE && ee.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && je.e.TranslucencyIntensityTextureEnabled && fe.SS_TRANSLUCENCYINTENSITY_TEXTURE && ee.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && je.e.TranslucencyColorTextureEnabled && fe.SS_TRANSLUCENCYCOLOR_TEXTURE && ee.setTexture("translucencyColorSampler", this._translucencyColorTexture), Fe && je.e.RefractionTextureEnabled && (Qe ? ee.setTexture("refractionSampler", Fe) : (ee.setTexture("refractionSampler", Fe._lodTextureMid || Fe), ee.setTexture("refractionSamplerLow", Fe._lodTextureLow || Fe), ee.setTexture("refractionSamplerHigh", Fe._lodTextureHigh || Fe))))
        }
        _getRefractionTexture(ee) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? ee.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(ee) {
          je.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && ee.push(this._refractionTexture)
        }
        hasTexture(ee) {
          return this._thicknessTexture === ee || (this._refractionTexture === ee || (this._refractionIntensityTexture === ee || (this._translucencyIntensityTexture === ee || this._translucencyColorTexture === ee)))
        }
        hasRenderTargetTextures() {
          return !!(je.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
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
        addFallbacks(ee, Me, Pe) {
          return ee.SS_SCATTERING && Me.addFallback(Pe++, "SS_SCATTERING"), ee.SS_TRANSLUCENCY && Me.addFallback(Pe++, "SS_TRANSLUCENCY"), Pe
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
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ee = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, Fe = new WeakMap, ge = new WeakMap, Ue = new WeakMap, Ke = new WeakMap, ke = new WeakMap, ie = new WeakMap, de = new WeakMap, me = new WeakMap, Oe = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(PM[Symbol.metadata] ?? null) : void 0;
        Re = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ue = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ze = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Se = [(0, ne.L)(), (0, ne.g)("_markScenePrePassDirty")], re = [(0, ne.L)()], Ie = [(0, ne.L)()], De = [(0, ne.L)()], be = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ae = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ae = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], oe = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], we = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Je = [(0, ne.L)()], Xe = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], le = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Ge = [(0, ne.L)()], Ve = [(0, ne.L)()], ye = [(0, ne.L)()], Ce = [(0, ne.l)()], We = [(0, ne.L)()], Te = [(0, ne.L)()], xe = [(0, ne.l)()], He = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ze = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], pe = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ce = [(0, ne.l)()], se = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], te = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], eM = [(0, ne.L)()], MM = [(0, ne.L)()], (0, ve.j)(ee, null, Re, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isRefractionEnabled" in ee,
            get: ee => ee.isRefractionEnabled,
            set: (ee, Me) => {
              ee.isRefractionEnabled = Me
            }
          },
          metadata: Me
        }, BM, fM), (0, ve.j)(ee, null, ue, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isTranslucencyEnabled" in ee,
            get: ee => ee.isTranslucencyEnabled,
            set: (ee, Me) => {
              ee.isTranslucencyEnabled = Me
            }
          },
          metadata: Me
        }, EM, NM), (0, ve.j)(ee, null, Ze, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isDispersionEnabled" in ee,
            get: ee => ee.isDispersionEnabled,
            set: (ee, Me) => {
              ee.isDispersionEnabled = Me
            }
          },
          metadata: Me
        }, FM, gM), (0, ve.j)(ee, null, Se, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isScatteringEnabled" in ee,
            get: ee => ee.isScatteringEnabled,
            set: (ee, Me) => {
              ee.isScatteringEnabled = Me
            }
          },
          metadata: Me
        }, UM, KM), (0, ve.j)(ee, null, be, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlbedoToTintRefraction" in ee,
            get: ee => ee.useAlbedoToTintRefraction,
            set: (ee, Me) => {
              ee.useAlbedoToTintRefraction = Me
            }
          },
          metadata: Me
        }, uM, ZM), (0, ve.j)(ee, null, Ae, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlbedoToTintTranslucency" in ee,
            get: ee => ee.useAlbedoToTintTranslucency,
            set: (ee, Me) => {
              ee.useAlbedoToTintTranslucency = Me
            }
          },
          metadata: Me
        }, SM, rM), (0, ve.j)(ee, null, ae, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "thicknessTexture" in ee,
            get: ee => ee.thicknessTexture,
            set: (ee, Me) => {
              ee.thicknessTexture = Me
            }
          },
          metadata: Me
        }, IM, DM), (0, ve.j)(ee, null, oe, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionTexture" in ee,
            get: ee => ee.refractionTexture,
            set: (ee, Me) => {
              ee.refractionTexture = Me
            }
          },
          metadata: Me
        }, bM, vM), (0, ve.j)(ee, null, we, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "indexOfRefraction" in ee,
            get: ee => ee.indexOfRefraction,
            set: (ee, Me) => {
              ee.indexOfRefraction = Me
            }
          },
          metadata: Me
        }, nM, AM), (0, ve.j)(ee, null, Xe, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertRefractionY" in ee,
            get: ee => ee.invertRefractionY,
            set: (ee, Me) => {
              ee.invertRefractionY = Me
            }
          },
          metadata: Me
        }, wM, JM), (0, ve.j)(ee, null, le, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: ee => "linkRefractionWithTransparency" in ee,
            get: ee => ee.linkRefractionWithTransparency,
            set: (ee, Me) => {
              ee.linkRefractionWithTransparency = Me
            }
          },
          metadata: Me
        }, XM, lM), (0, ve.j)(ee, null, He, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMaskFromThicknessTexture" in ee,
            get: ee => ee.useMaskFromThicknessTexture,
            set: (ee, Me) => {
              ee.useMaskFromThicknessTexture = Me
            }
          },
          metadata: Me
        }, jM, sM), (0, ve.j)(ee, null, ze, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionIntensityTexture" in ee,
            get: ee => ee.refractionIntensityTexture,
            set: (ee, Me) => {
              ee.refractionIntensityTexture = Me
            }
          },
          metadata: Me
        }, hM, tM), (0, ve.j)(ee, null, pe, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyIntensityTexture" in ee,
            get: ee => ee.translucencyIntensityTexture,
            set: (ee, Me) => {
              ee.translucencyIntensityTexture = Me
            }
          },
          metadata: Me
        }, eP, MP), (0, ve.j)(ee, null, se, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyColorTexture" in ee,
            get: ee => ee.translucencyColorTexture,
            set: (ee, Me) => {
              ee.translucencyColorTexture = Me
            }
          },
          metadata: Me
        }, fP, EP), (0, ve.j)(ee, null, te, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: ee => "useGltfStyleTextures" in ee,
            get: ee => ee.useGltfStyleTextures,
            set: (ee, Me) => {
              ee.useGltfStyleTextures = Me
            }
          },
          metadata: Me
        }, NP, QP), (0, ve.j)(null, null, re, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: ee => "_scatteringDiffusionProfileIndex" in ee,
            get: ee => ee._scatteringDiffusionProfileIndex,
            set: (ee, Me) => {
              ee._scatteringDiffusionProfileIndex = Me
            }
          },
          metadata: Me
        }, kM, iM), (0, ve.j)(null, null, Ie, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "refractionIntensity" in ee,
            get: ee => ee.refractionIntensity,
            set: (ee, Me) => {
              ee.refractionIntensity = Me
            }
          },
          metadata: Me
        }, dM, mM), (0, ve.j)(null, null, De, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyIntensity" in ee,
            get: ee => ee.translucencyIntensity,
            set: (ee, Me) => {
              ee.translucencyIntensity = Me
            }
          },
          metadata: Me
        }, OM, RM), (0, ve.j)(null, null, Je, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: ee => "_volumeIndexOfRefraction" in ee,
            get: ee => ee._volumeIndexOfRefraction,
            set: (ee, Me) => {
              ee._volumeIndexOfRefraction = Me
            }
          },
          metadata: Me
        }, aM, oM), (0, ve.j)(null, null, Ge, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "minimumThickness" in ee,
            get: ee => ee.minimumThickness,
            set: (ee, Me) => {
              ee.minimumThickness = Me
            }
          },
          metadata: Me
        }, GM, VM), (0, ve.j)(null, null, Ve, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: ee => "maximumThickness" in ee,
            get: ee => ee.maximumThickness,
            set: (ee, Me) => {
              ee.maximumThickness = Me
            }
          },
          metadata: Me
        }, yM, LM), (0, ve.j)(null, null, ye, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: ee => "useThicknessAsDepth" in ee,
            get: ee => ee.useThicknessAsDepth,
            set: (ee, Me) => {
              ee.useThicknessAsDepth = Me
            }
          },
          metadata: Me
        }, CM, WM), (0, ve.j)(null, null, Ce, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColor" in ee,
            get: ee => ee.tintColor,
            set: (ee, Me) => {
              ee.tintColor = Me
            }
          },
          metadata: Me
        }, YM, TM), (0, ve.j)(null, null, We, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "tintColorAtDistance" in ee,
            get: ee => ee.tintColorAtDistance,
            set: (ee, Me) => {
              ee.tintColorAtDistance = Me
            }
          },
          metadata: Me
        }, xM, HM), (0, ve.j)(null, null, Te, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: ee => "dispersion" in ee,
            get: ee => ee.dispersion,
            set: (ee, Me) => {
              ee.dispersion = Me
            }
          },
          metadata: Me
        }, qM, zM), (0, ve.j)(null, null, xe, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: ee => "diffusionDistance" in ee,
            get: ee => ee.diffusionDistance,
            set: (ee, Me) => {
              ee.diffusionDistance = Me
            }
          },
          metadata: Me
        }, pM, cM), (0, ve.j)(null, null, ce, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "translucencyColor" in ee,
            get: ee => ee.translucencyColor,
            set: (ee, Me) => {
              ee.translucencyColor = Me
            }
          },
          metadata: Me
        }, PP, BP), (0, ve.j)(null, null, eM, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: ee => "applyAlbedoAfterSubSurface" in ee,
            get: ee => ee.applyAlbedoAfterSubSurface,
            set: (ee, Me) => {
              ee.applyAlbedoAfterSubSurface = Me
            }
          },
          metadata: Me
        }, FP, gP), (0, ve.j)(null, null, MM, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: ee => "legacyTranslucency" in ee,
            get: ee => ee.legacyTranslucency,
            set: (ee, Me) => {
              ee.legacyTranslucency = Me
            }
          },
          metadata: Me
        }, UP, KP), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, ee.DEFAULT_LEGACY_TRANSLUCENCY = !1, ee
    })();
    var gM = Pe(43363),
      UM = Pe(43338),
      KM = Pe(43371),
      kM = Pe(43378),
      iM = Pe(43385),
      dM = Pe(43387),
      mM = Pe(43395),
      OM = Pe(43397),
      RM = Pe(42895);
    const uM = {
      effect: null,
      subMesh: null
    };
    class ZM extends((0, mM.d)((0, dM.b)(We.b))) {}
    class SM extends((0, ze.e)(ZM)) {
      constructor(ee) {
        super(ee), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class rM extends((0, OM.d)(ce.e)) {}
    let IM = (() => {
      var ee, Me;
      let Be, fe = rM,
        Ne = [],
        Qe = [];
      return ee = class extends fe {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(ee) {
          this._realTimeFiltering = ee, this.jBe(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(ee) {
          this._realTimeFilteringQuality = ee, this.jBe(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, ve.d)(this, Me, "f")
        }
        set debugMode(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        constructor(Pe, Be) {
          super(Pe, Be, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new Le.x(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = qe.b.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new qe.b(0, 0, 0), this._albedoColor = new qe.b(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new qe.b(1, 1, 1), this._reflectionColor = new qe.b(1, 1, 1), this._emissiveColor = new qe.b(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = ee.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new ae.g(16), this._globalAmbientColor = new qe.b(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, Me.set(this, (0, ve.m)(this, Ne, 0)), this.debugLimit = ((0, ve.m)(this, Qe), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new xe(this), this.clearCoat = new eM(this), this.iridescence = new PM(this), this.anisotropy = new fM(this), this.sheen = new NM(this), this.subSurface = new FM(this), this.detailMap = new gM.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), je.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = le(this.oW()), this.prePassConfiguration = new He.d
        }
        get hasRenderTargetTextures() {
          return !!(je.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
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
        isReadyForSubMesh(ee, Me, Pe) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const Be = Me._drawWrapper;
          if (Be.effect && this.isFrozen && Be._wasPreviouslyReady && Be._wasPreviouslyUsingInstances === Pe) return !0;
          Me.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Me.materialDefines = new SM(this._eventInfo.defineNames));
          const fe = Me.materialDefines;
          if (this._isReadyForSubMesh(Me)) return !0;
          const Ee = this.oW(),
            Ne = Ee.xd();
          if (fe._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ee.texturesEnabled)) {
            if (this._albedoTexture && je.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && je.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && je.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && je.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && je.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const ee = this._getReflectionTexture();
            if (ee && je.e.ReflectionTextureEnabled) {
              if (!ee.isReadyOrNotBlocking()) return !1;
              if (ee.irradianceTexture) {
                if (!ee.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!ee.sphericalPolynomial && ee.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && je.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && je.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (je.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (Ne.getCaps().standardDerivatives && this._bumpTexture && je.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && je.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = fe, this._eventInfo.subMesh = Me, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (fe._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (fe.AREALIGHTUSED || fe.CLUSTLIGHT_BATCH)
            for (let Ke = 0; Ke < ee.lightSources.length; Ke++)
              if (!ee.lightSources[Ke]._isReady()) return !1;
          if (Ne.getCaps().standardDerivatives || ee.isVerticesDataPresent(Ce.k.NormalKind) || (ee.createNormals(!0), Ae.d.Warn("PBRMaterial: Normals have been created for the mesh: " + ee.name)), !(0, he.e)(Ee, ee, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const Qe = Me.effect,
            Fe = fe._areLightsDisposed,
            ge = this._prepareEffect(ee, Me.getRenderingMesh(), fe, this.onCompiled, this.onError, Pe, null);
          let Ue = !1;
          if (ge)
            if (this._onEffectCreatedObservable && (uM.effect = ge, uM.subMesh = Me, this._onEffectCreatedObservable.notifyObservers(uM)), this.allowShaderHotSwapping && Qe && !ge.isReady()) {
              if (fe.markAsUnprocessed(), Ue = this.isFrozen, Fe) return fe._areLightsDisposed = !0, !1
            } else Ee.resetCachedMaterial(), Me.setEffect(ge, fe, this._materialContext);
          return !(!Me.effect || !Me.effect.isReady()) && (fe._renderId = Ee.getRenderId(), Be._wasPreviouslyReady = !Ue, Be._wasPreviouslyUsingInstances = !!Pe, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(Me, Pe, Be) {
          let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(Me, Pe, Be, Ne, Qe), !Be.isDirty) return null;
          Be.markAsProcessed();
          const Fe = this.oW().xd(),
            ge = new se.d;
          let Ue = 0;
          Be.USESPHERICALINVERTEX && ge.addFallback(Ue++, "USESPHERICALINVERTEX"), Be.FOG && ge.addFallback(Ue, "FOG"), Be.SPECULARAA && ge.addFallback(Ue, "SPECULARAA"), Be.POINTSIZE && ge.addFallback(Ue, "POINTSIZE"), Be.LOGARITHMICDEPTH && ge.addFallback(Ue, "LOGARITHMICDEPTH"), Be.PARALLAX && ge.addFallback(Ue, "PARALLAX"), Be.PARALLAX_RHS && ge.addFallback(Ue, "PARALLAX_RHS"), Be.PARALLAXOCCLUSION && ge.addFallback(Ue++, "PARALLAXOCCLUSION"), Be.ENVIRONMENTBRDF && ge.addFallback(Ue++, "ENVIRONMENTBRDF"), Be.TANGENT && ge.addFallback(Ue++, "TANGENT"), Be.BUMP && ge.addFallback(Ue++, "BUMP"), Ue = (0, he.B)(Be, ge, this._maxSimultaneousLights, Ue), Be.SPECULARTERM && ge.addFallback(Ue++, "SPECULARTERM"), Be.USESPHERICALFROMREFLECTIONMAP && ge.addFallback(Ue++, "USESPHERICALFROMREFLECTIONMAP"), Be.USEIRRADIANCEMAP && ge.addFallback(Ue++, "USEIRRADIANCEMAP"), Be.LIGHTMAP && ge.addFallback(Ue++, "LIGHTMAP"), Be.NORMAL && ge.addFallback(Ue++, "NORMAL"), Be.AMBIENT && ge.addFallback(Ue++, "AMBIENT"), Be.EMISSIVE && ge.addFallback(Ue++, "EMISSIVE"), Be.VERTEXCOLOR && ge.addFallback(Ue++, "VERTEXCOLOR"), Be.MORPHTARGETS && ge.addFallback(Ue++, "MORPHTARGETS"), Be.MULTIVIEW && ge.addFallback(0, "MULTIVIEW");
          const Ke = [Ce.k.PositionKind];
          Be.NORMAL && Ke.push(Ce.k.NormalKind), Be.TANGENT && Ke.push(Ce.k.TangentKind);
          for (let ee = 1; ee <= 6; ++ee) Be["UV" + ee] && Ke.push(`uv${1===ee?"":ee}`);
          Be.VERTEXCOLOR && Ke.push(Ce.k.ColorKind), (0, he.H)(Ke, Me, Be, ge), (0, he.I)(Ke, Be), (0, he.K)(Ke, Me, Be), (0, he.E)(Ke, Me, Be);
          let ke = "pbr";
          const ie = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            de = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, he.pb)(ie, de, !0);
          const me = ["Material", "Scene", "Mesh"],
            Oe = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: Be.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = ge, this._eventInfo.fallbackRank = Ue, this._eventInfo.defines = Be, this._eventInfo.uniforms = ie, this._eventInfo.attributes = Ke, this._eventInfo.samplers = de, this._eventInfo.uniformBuffersNames = me, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Me, this._eventInfo.indexParameters = Oe, this._callbackPluginEventGeneric(128, this._eventInfo), iM.b.AddUniformsAndSamplers(ie, de), He.d.AddUniforms(ie), He.d.AddSamplers(de), (0, UM.d)(ie), this._useVertexPulling) {
            const ee = Pe?.geometry;
            ee && (this._vertexPullingMetadata = (0, KM.c)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Me) => {
              ie.push(`vp_${Me}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          pe.e && (pe.e.PrepareUniforms(ie, Be), pe.e.PrepareSamplers(de, Be)), (0, he.rb)({
            uniformsNames: ie,
            uniformBuffersNames: me,
            samplers: de,
            defines: Be,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const Re = {};
          this.customShaderNameResolve && (ke = this.customShaderNameResolve(ke, ie, me, de, Be, Ke, Re));
          const ue = Be.toString(),
            Ze = Fe.createEffect(ke, {
              attributes: Ke,
              uniformsNames: ie,
              uniformBuffersNames: me,
              samplers: de,
              defines: ue,
              fallbacks: ge,
              onCompiled: fe,
              onError: Ee,
              indexParameters: Oe,
              processFinalCode: Re.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: Be.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, Fe);
          return this._eventInfo.customCode = void 0, Ze
        }
        _prepareDefines(Me, Pe, Be) {
          let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const Ne = Pe.hasThinInstances,
            Qe = this.oW(),
            Fe = Qe.xd();
          (0, he.Y)(Qe, Me, Be, !0, this._maxSimultaneousLights, this._disableLighting), Be._needNormals = !0, (0, he.eb)(Qe, Be);
          const ge = this.needAlphaBlendingForMesh(Me) && this.oW().useOrderIndependentTransparency;
          if ((0, he.kb)(Qe, Be, this.canRenderToMRT && !ge), (0, he.hb)(Qe, Be, ge), iM.b.PrepareDefines(Fe.currentRenderPassId, Me, Be), Be.METALLICWORKFLOW = this.isMetallicWorkflow(), Be._areTexturesDirty) {
            Be._needUVs = !1;
            for (let ee = 1; ee <= 6; ++ee) Be["MAINUV" + ee] = !1;
            if (Qe.texturesEnabled) {
              Be.ALBEDODIRECTUV = 0, Be.BASE_WEIGHTDIRECTUV = 0, Be.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, Be.AMBIENTDIRECTUV = 0, Be.OPACITYDIRECTUV = 0, Be.EMISSIVEDIRECTUV = 0, Be.REFLECTIVITYDIRECTUV = 0, Be.MICROSURFACEMAPDIRECTUV = 0, Be.METALLIC_REFLECTANCEDIRECTUV = 0, Be.REFLECTANCEDIRECTUV = 0, Be.BUMPDIRECTUV = 0, Be.LIGHTMAPDIRECTUV = 0, Fe.getCaps().textureLOD && (Be.LODBASEDMICROSFURACE = !0), this._albedoTexture && je.e.DiffuseTextureEnabled ? ((0, he.ab)(this._albedoTexture, Be, "ALBEDO"), Be.GAMMAALBEDO = this._albedoTexture.gammaSpace) : Be.ALBEDO = !1, this._baseWeightTexture && je.e.BaseWeightTextureEnabled ? (0, he.ab)(this._baseWeightTexture, Be, "BASE_WEIGHT") : Be.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && je.e.BaseDiffuseRoughnessTextureEnabled ? (0, he.ab)(this._baseDiffuseRoughnessTexture, Be, "BASE_DIFFUSE_ROUGHNESS") : Be.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && je.e.AmbientTextureEnabled ? ((0, he.ab)(this._ambientTexture, Be, "AMBIENT"), Be.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : Be.AMBIENT = !1, this._opacityTexture && je.e.OpacityTextureEnabled ? ((0, he.ab)(this._opacityTexture, Be, "OPACITY"), Be.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : Be.OPACITY = !1;
              const ee = this._getReflectionTexture(),
                Me = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || Fe.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, he.V)(Qe, ee, Be, this.realTimeFiltering, this.realTimeFilteringQuality, !Me), this._lightmapTexture && je.e.LightmapTextureEnabled ? ((0, he.ab)(this._lightmapTexture, Be, "LIGHTMAP"), Be.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Be.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, Be.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : Be.LIGHTMAP = !1, this._emissiveTexture && je.e.EmissiveTextureEnabled ? ((0, he.ab)(this._emissiveTexture, Be, "EMISSIVE"), Be.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : Be.EMISSIVE = !1, je.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, he.ab)(this._metallicTexture, Be, "REFLECTIVITY"), Be.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, Be.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, Be.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, Be.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, Be.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, he.ab)(this._reflectivityTexture, Be, "REFLECTIVITY"), Be.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, Be.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, Be.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : Be.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (Be.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, he.ab)(this._metallicReflectanceTexture, Be, "METALLIC_REFLECTANCE"), Be.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : Be.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, he.ab)(this._reflectanceTexture, Be, "REFLECTANCE"), Be.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : Be.REFLECTANCE = !1) : (Be.METALLIC_REFLECTANCE = !1, Be.REFLECTANCE = !1), this._microSurfaceTexture ? (0, he.ab)(this._microSurfaceTexture, Be, "MICROSURFACEMAP") : Be.MICROSURFACEMAP = !1) : (Be.REFLECTIVITY = !1, Be.MICROSURFACEMAP = !1), Fe.getCaps().standardDerivatives && this._bumpTexture && je.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, he.ab)(this._bumpTexture, Be, "BUMP"), this._useParallax && this._albedoTexture && je.e.DiffuseTextureEnabled ? (Be.PARALLAX = !0, Be.PARALLAX_RHS = Qe.useRightHandedSystem, Be.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Be.PARALLAX = !1, Be.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Be.BUMP = !1, Be.PARALLAX = !1, Be.PARALLAX_RHS = !1, Be.PARALLAXOCCLUSION = !1, Be.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && je.e.ReflectionTextureEnabled ? (Be.ENVIRONMENTBRDF = !0, Be.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Be.ENVIRONMENTBRDF = !1, Be.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? Be.ALPHAFROMALBEDO = !0 : Be.ALPHAFROMALBEDO = !1
            }
            Be.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === ee.LIGHTFALLOFF_STANDARD ? (Be.USEPHYSICALLIGHTFALLOFF = !1, Be.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === ee.LIGHTFALLOFF_GLTF ? (Be.USEPHYSICALLIGHTFALLOFF = !1, Be.USEGLTFLIGHTFALLOFF = !0) : (Be.USEPHYSICALLIGHTFALLOFF = !0, Be.USEGLTFLIGHTFALLOFF = !1), Be.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? Be.TWOSIDEDLIGHTING = !0 : Be.TWOSIDEDLIGHTING = !1, Be.MIRRORED = !!Qe._mirroredCameraPosition, Be.SPECULARAA = Fe.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(Be._areTexturesDirty || Be._areMiscDirty) && (Be.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Be.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Be.ALPHABLEND = this.needAlphaBlendingForMesh(Me), Be.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, Be.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), Be._areTexturesDirty && (Be.TEXTURE_REPETITION_MODE = Fe.version > 1 || Fe.isWebGPU ? this.textureRepetitionMode : 0), Be._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Be), Be.FORCENORMALFORWARD = this._forceNormalForward, Be.RADIANCEOCCLUSION = this._useRadianceOcclusion, Be.HORIZONOCCLUSION = this._useHorizonOcclusion, Be._areMiscDirty && ((0, he.db)(Me, Qe, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Me), Be, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Pe, this._isVertexOutputInvariant), Be.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Me.isVerticesDataPresent(Ce.k.NormalKind), Be.DEBUGMODE = this._debugMode), (0, he.U)(Qe, Fe, this, Be, !!fe, Ee, Ne), this._eventInfo.defines = Be, this._eventInfo.mesh = Me, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, he.R)(Me, Be, !0, !0, !0, this._transparencyMode !== ee.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(ee, Me, Pe) {
          const Be = {
            clipPlane: !1,
            useInstances: !1,
            ...Pe
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const Pe = new SM(this._eventInfo.defineNames),
              fe = this._prepareEffect(ee, ee, Pe, void 0, void 0, Be.useInstances, Be.clipPlane);
            this._onEffectCreatedObservable && (uM.effect = fe, uM.subMesh = null, this._onEffectCreatedObservable.notifyObservers(uM)), fe.isReady() ? Me && Me(this) : fe.onCompileObservable.add((() => {
              Me && Me(this)
            }))
          })()
        }
        buildUniformLayout() {
          const ee = this._uniformBuffer;
          ee.addUniform("vAlbedoInfos", 2), ee.addUniform("vBaseWeightInfos", 2), ee.addUniform("vBaseDiffuseRoughnessInfos", 2), ee.addUniform("vAmbientInfos", 4), ee.addUniform("vOpacityInfos", 2), ee.addUniform("vEmissiveInfos", 2), ee.addUniform("vLightmapInfos", 2), ee.addUniform("vReflectivityInfos", 3), ee.addUniform("vMicroSurfaceSamplerInfos", 2), ee.addUniform("vBumpInfos", 3), ee.addUniform("albedoMatrix", 16), ee.addUniform("baseWeightMatrix", 16), ee.addUniform("baseDiffuseRoughnessMatrix", 16), ee.addUniform("ambientMatrix", 16), ee.addUniform("opacityMatrix", 16), ee.addUniform("emissiveMatrix", 16), ee.addUniform("lightmapMatrix", 16), ee.addUniform("reflectivityMatrix", 16), ee.addUniform("microSurfaceSamplerMatrix", 16), ee.addUniform("bumpMatrix", 16), ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("vAlbedoColor", 4), ee.addUniform("baseWeight", 1), ee.addUniform("baseDiffuseRoughness", 1), ee.addUniform("vLightingIntensity", 4), ee.addUniform("pointSize", 1), ee.addUniform("vReflectivityColor", 4), ee.addUniform("vEmissiveColor", 3), ee.addUniform("vAmbientColor", 3), ee.addUniform("vDebugMode", 2), ee.addUniform("vMetallicReflectanceFactors", 4), ee.addUniform("vMetallicReflectanceInfos", 2), ee.addUniform("metallicReflectanceMatrix", 16), ee.addUniform("vReflectanceInfos", 2), ee.addUniform("reflectanceMatrix", 16), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), (0, he.ob)(ee, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(ee, Me, Pe) {
          const Be = this.oW(),
            fe = Pe.materialDefines;
          if (!fe) return;
          const Ee = Pe.effect;
          if (!Ee) return;
          this._activeEffect = Ee, Me.getMeshUniformBuffer().bindToEffect(Ee, "Mesh"), Me.transferToEffect(ee);
          const Ne = Be.xd();
          this._uniformBuffer.bindToEffect(Ee, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Be, Me, ee, this.isFrozen), iM.b.Bind(Ne.currentRenderPassId, this._activeEffect, Me, ee, this);
          const Qe = Be.activeCamera;
          Qe ? this._uniformBuffer.updateFloat4("cameraInfo", Qe.minZ, Qe.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const Fe = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", Fe[0], Fe[1], Fe[2], Fe[3]), this._eventInfo.subMesh = Pe, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), fe.OBJECTSPACE_NORMALMAP && (ee.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const ge = this._mustRebind(Be, Ee, Pe, Me.visibility),
            Ue = Ne._features.needToAlwaysBindUniformBuffers;
          (0, he.h)(Me, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, KM.b)(this._activeEffect, this._vertexPullingMetadata);
          let Ke = null;
          const ke = this._uniformBuffer;
          if (ge) {
            if (this.bindViewProjection(Ee), Ke = this._getReflectionTexture(), !ke.useUbo || !this.isFrozen || !ke.isSync || Pe._drawWrapper._forceRebindOnNextCall) {
              if (Be.texturesEnabled && (this._albedoTexture && je.e.DiffuseTextureEnabled && (ke.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, he.y)(this._albedoTexture, ke, "albedo")), this._baseWeightTexture && je.e.BaseWeightTextureEnabled && (ke.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, he.y)(this._baseWeightTexture, ke, "baseWeight")), this._baseDiffuseRoughnessTexture && je.e.BaseDiffuseRoughnessTextureEnabled && (ke.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, he.y)(this._baseDiffuseRoughnessTexture, ke, "baseDiffuseRoughness")), this._ambientTexture && je.e.AmbientTextureEnabled && (ke.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, he.y)(this._ambientTexture, ke, "ambient")), this._opacityTexture && je.e.OpacityTextureEnabled && (ke.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, he.y)(this._opacityTexture, ke, "opacity")), this._emissiveTexture && je.e.EmissiveTextureEnabled && (ke.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, he.y)(this._emissiveTexture, ke, "emissive")), this._lightmapTexture && je.e.LightmapTextureEnabled && (ke.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, he.y)(this._lightmapTexture, ke, "lightmap")), je.e.SpecularTextureEnabled && (this._metallicTexture ? (ke.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, he.y)(this._metallicTexture, ke, "reflectivity")) : this._reflectivityTexture && (ke.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, he.y)(this._reflectivityTexture, ke, "reflectivity")), this._metallicReflectanceTexture && (ke.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, he.y)(this._metallicReflectanceTexture, ke, "metallicReflectance")), this._reflectanceTexture && fe.REFLECTANCE && (ke.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, he.y)(this._reflectanceTexture, ke, "reflectance")), this._microSurfaceTexture && (ke.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, he.y)(this._microSurfaceTexture, ke, "microSurfaceSampler"))), this._bumpTexture && Ne.getCaps().standardDerivatives && je.e.BumpTextureEnabled && !this._disableBumpMap && (ke.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, he.y)(this._bumpTexture, ke, "bump"), Be._mirroredCameraPosition ? ke.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ke.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, he.l)(Be, fe, ke, this._reflectionColor, Ke, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && ke.updateFloat("pointSize", this.pointSize), fe.METALLICWORKFLOW) {
                qe.h.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, qe.h.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const ee = this.subSurface?._indexOfRefraction ?? 1.5,
                  Me = 1;
                qe.h.Color4[0].b = ee;
                const Pe = Math.pow((ee - Me) / (ee + Me), 2);
                qe.h.Color4[0].a = Pe, ke.updateDirectColor4("vReflectivityColor", qe.h.Color4[0]), ke.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else ke.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              ke.updateColor3("vEmissiveColor", je.e.EmissiveTextureEnabled ? this._emissiveColor : qe.b.BlackReadOnly), !fe.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? ke.updateColor4("vAlbedoColor", this._albedoColor, 1) : ke.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), ke.updateFloat("baseWeight", this._baseWeight), ke.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * Be.environmentIntensity, this._lightingInfos.w = this._specularIntensity, ke.updateVector4("vLightingIntensity", this._lightingInfos), Be.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), ke.updateColor3("vAmbientColor", this._globalAmbientColor), ke.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            Be.texturesEnabled && (this._albedoTexture && je.e.DiffuseTextureEnabled && ke.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && je.e.BaseWeightTextureEnabled && ke.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && je.e.BaseDiffuseRoughnessTextureEnabled && ke.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && je.e.AmbientTextureEnabled && ke.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && je.e.OpacityTextureEnabled && ke.setTexture("opacitySampler", this._opacityTexture), (0, he.n)(Be, fe, ke, Ke, this.realTimeFiltering), fe.ENVIRONMENTBRDF && ke.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && je.e.EmissiveTextureEnabled && ke.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && je.e.LightmapTextureEnabled && ke.setTexture("lightmapSampler", this._lightmapTexture), je.e.SpecularTextureEnabled && (this._metallicTexture ? ke.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && ke.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && ke.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && fe.REFLECTANCE && ke.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && ke.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && Ne.getCaps().standardDerivatives && je.e.BumpTextureEnabled && !this._disableBumpMap && ke.setTexture("bumpSampler", this._bumpTexture)), this.oW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Me) && this.oW().depthPeelingRenderer.bind(Ee), this._eventInfo.subMesh = Pe, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, UM.e)(this._activeEffect, this, Be), this.bindEyePosition(Ee)
          } else Ue && (this._needToBindSceneUbo = !0);
          !ge && this.isFrozen && !Ue || !Be.lightsEnabled || this._disableLighting || (0, he.o)(Be, Me, this._activeEffect, fe, this._maxSimultaneousLights), !ge && this.isFrozen || ((Be.fogEnabled && Me.applyFog && Be.fogMode !== ye.d.FOGMODE_NONE || Ke || this.subSurface.refractionTexture || Me.receiveShadows || fe.PREPASS || fe.CLUSTLIGHT_BATCH) && this.bindView(Ee), (0, he.j)(Be, Me, this._activeEffect, !0), fe.NUM_MORPH_INFLUENCERS && (0, he.t)(Me, this._activeEffect), fe.BAKED_VERTEX_ANIMATION_TEXTURE && Me.bakedVertexAnimationManager?.bind(Ee, fe.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, he.r)(fe, this._activeEffect, Be)), this._afterBind(Me, this._activeEffect, Pe), ke.update()
        }
        getAnimatables() {
          const ee = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && ee.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && ee.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && ee.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && ee.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && ee.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && ee.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && ee.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? ee.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && ee.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && ee.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && ee.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && ee.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && ee.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && ee.push(this._microSurfaceTexture), ee
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.oW().environmentTexture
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
          const ee = this.oW().enableSubSurfaceForPrePass();
          return ee && (ee.enabled = !0), !0
        }
        dispose(ee, Me) {
          this._breakShaderLoadedCheck = !0, Me && (this._environmentBRDFTexture && this.oW().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Me)
        }
      }, Me = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(fe[Symbol.metadata] ?? null) : void 0;
        Be = [(0, ne.g)("_markAllSubMeshesAsMiscDirty")], (0, ve.j)(ee, null, Be, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: ee => "debugMode" in ee,
            get: ee => ee.debugMode,
            set: (ee, Me) => {
              ee.debugMode = Me
            }
          },
          metadata: Me
        }, Ne, Qe), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.PBRMATERIAL_OPAQUE = Ee.b.MATERIAL_OPAQUE, ee.PBRMATERIAL_ALPHATEST = Ee.b.MATERIAL_ALPHATEST, ee.PBRMATERIAL_ALPHABLEND = Ee.b.MATERIAL_ALPHABLEND, ee.PBRMATERIAL_ALPHATESTANDBLEND = Ee.b.MATERIAL_ALPHATESTANDBLEND, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, ee.LIGHTFALLOFF_PHYSICAL = 0, ee.LIGHTFALLOFF_GLTF = 1, ee.LIGHTFALLOFF_STANDARD = 2, ee.ForceGLSL = !1, ee._ShaderLoader = new kM.b((() => [Promise.all([Pe.e(651), Pe.e(662)]).then((() => Pe(66238))), Promise.all([Pe.e(656), Pe.e(652), Pe.e(713), Pe.e(665), Pe.e(712)]).then((() => Pe(66259)))]), (() => [Promise.all([Pe.e(670), Pe.e(672), Pe.e(679)]).then((() => Pe(66340))), Promise.all([Pe.e(670), Pe.e(673), Pe.e(716), Pe.e(683), Pe.e(715)]).then((() => Pe(66360)))])), ee
    })();
    Object.getOwnPropertyDescriptor(IM.prototype, "decalMap") || Object.defineProperty(IM.prototype, "decalMap", (0, RM.f)("PBRBaseMaterial", "decalMap")), (0, Pe(55501).c)();
    var DM = Pe(43032);
    var bM = Pe(43104),
      vM = Pe(55482),
      nM = Pe(42853),
      AM = Pe(42864),
      aM = Pe(42952);
    let oM = !1;
    const wM = new qe.c,
      JM = new qe.c;
    class XM extends vM.e {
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
          for (let Me = 0; Me < this._textures.length; Me++) this._textures[Me].wrapU = ee
      }
      set wrapV(ee) {
        if (this._textures)
          for (let Me = 0; Me < this._textures.length; Me++) this._textures[Me].wrapV = ee
      }
      constructor(ee, Me, Pe, Be, fe, Ee) {
        const Ne = !(!fe || !fe.generateMipMaps) && fe.generateMipMaps,
          Qe = !(!fe || !fe.generateDepthTexture) && fe.generateDepthTexture,
          Fe = fe && fe.depthTextureFormat ? fe.depthTextureFormat : 15,
          ge = !fe || void 0 === fe.doNotChangeAspectRatio || fe.doNotChangeAspectRatio,
          Ue = !(!fe || !fe.drawOnlyOnFirstAttachmentByDefault) && fe.drawOnlyOnFirstAttachmentByDefault;
        if (super(ee, Me, Be, Ne, ge, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), oM || (oM = !0, AM.ThinEngine.prototype.restoreSingleAttachment = function() {
            const ee = this._gl;
            this.bindAttachments([ee.BACK])
          }, AM.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const ee = this._gl;
            this.bindAttachments([ee.COLOR_ATTACHMENT0])
          }, AM.ThinEngine.prototype.buildTextureLayout = function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const Pe = this._gl,
              Be = [];
            if (Me) Be.push(Pe.BACK);
            else
              for (let fe = 0; fe < ee.length; fe++) ee[fe] ? Be.push(Pe["COLOR_ATTACHMENT" + fe]) : Be.push(Pe.NONE);
            return Be
          }, AM.ThinEngine.prototype.bindAttachments = function(ee) {
            const Me = this._gl,
              Pe = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, Pe)
              for (let Be = 0; Be < ee.length; Be++) ee[Be] !== Me.NONE && Pe[Be] && (0, aM.k)(Pe[Be].format) && (this._integerMRTAttachmentsMask |= 1 << Be);
            Me.drawBuffers(ee)
          }, AM.ThinEngine.prototype.clearAttachments = function(ee, Me, Pe, Be) {
            let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const Ne = this._currentRenderTarget?.textures;
            let Qe = !1;
            if (Pe && ee && Ne)
              for (let Fe = 0; Fe < Me.length; Fe++) {
                const ee = Ne[Fe];
                if (Me[Fe] !== this._gl.NONE && ee && (0, aM.k)(ee.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  Qe = !0;
                  break
                }
              }
            if (!Qe || !ee || !Ne) return this.bindAttachments(Me), void this.clear(ee, Pe, Be, fe, Ee);
            this.bindAttachments(Me), this._applyColorWriteState();
            for (let Fe = 0; Fe < Me.length; Fe++) {
              const Pe = Ne[Fe];
              if (Me[Fe] !== this._gl.NONE && Pe) {
                let Me = ee;
                if ((0, aM.k)(Pe.format)) {
                  const Be = (0, aM.m)(Pe.type);
                  Me = Be ? wM : JM;
                  const fe = Be ? 255 : 1;
                  Me.r = Math.round(ee.r * fe), Me.g = Math.round(ee.g * fe), Me.b = Math.round(ee.b * fe), Me.a = Math.round(ee.a * fe)
                }
                this._clearColorAttachment(Fe, Me, Pe.format, Pe.type)
              }
            }
            if (Be || fe) {
              const ee = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, Be, fe, Ee)
              } finally {
                this._integerMRTAttachmentsMask = ee
              }
            }
          }, AM.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              Pe = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, ee.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(ee), Me || this.generateMipMapsMultiFramebuffer(ee), Pe && (ee._MSAAFramebuffer && this._bindUnboundFramebuffer(ee._framebuffer), Pe()), this._bindUnboundFramebuffer(null)
          }, AM.ThinEngine.prototype.createMultipleRenderTarget = function(ee, Me) {
            let Pe, Be = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              fe = !1,
              Ee = !0,
              Ne = !1,
              Qe = !1,
              Fe = 1,
              ge = 1,
              Ue = [],
              Ke = [],
              ke = [],
              ie = [],
              de = [],
              me = [],
              Oe = [],
              Re = [],
              ue = [],
              Ze = !1;
            const Se = this._createHardwareRenderTargetWrapper(!0, !1, ee);
            void 0 !== Me && (fe = void 0 !== Me.generateMipMaps && Me.generateMipMaps, Ee = void 0 === Me.generateDepthBuffer || Me.generateDepthBuffer, Ne = void 0 !== Me.generateStencilBuffer && Me.generateStencilBuffer, Qe = void 0 !== Me.generateDepthTexture && Me.generateDepthTexture, Fe = Me.Nge ?? 1, ge = Me.samples ?? ge, Ue = Me.types || Ue, Ke = Me.samplingModes || Ke, ke = Me.useSRGBBuffers || ke, ie = Me.formats || ie, de = Me.targetTypes || de, me = Me.faceIndex || me, Oe = Me.layerIndex || Oe, Re = Me.layerCounts || Re, ue = Me.labels || ue, Ze = Me.dontCreateTextures ?? !1, this.Sm > 1 && (13 === Me.depthTextureFormat || 17 === Me.depthTextureFormat || 16 === Me.depthTextureFormat || 14 === Me.depthTextureFormat || 18 === Me.depthTextureFormat) && (Pe = Me.depthTextureFormat)), void 0 === Pe && (Pe = Ne ? 13 : 14);
            const re = this._gl,
              Ie = this._currentFramebuffer,
              De = re.createFramebuffer();
            this._bindUnboundFramebuffer(De);
            const be = ee.width ?? ee,
              ve = ee.height ?? ee,
              ne = [],
              ae = [],
              oe = this.Sm > 1 && (13 === Pe || 17 === Pe || 18 === Pe);
            Se.label = Me?.label ?? "MultiRenderTargetWrapper", Se._framebuffer = De, Se._generateDepthBuffer = Qe || Ee, Se._generateStencilBuffer = Qe ? oe : Ne, Se._depthStencilBuffer = this._setupFramebufferDepthAttachments(Se._generateStencilBuffer, Se._generateDepthBuffer, be, ve, 1, Pe), Se._attachments = ae;
            for (let we = 0; we < Fe; we++) {
              let ee = Ke[we] || 3,
                Me = Ue[we] || 0,
                Pe = ke[we] || !1;
              const Be = ie[we] || 5,
                Ee = de[we] || 3553,
                Ne = Re[we] ?? 1;
              (1 !== Me || this._caps.textureFloatLinearFiltering) && (2 !== Me || this._caps.textureHalfFloatLinearFiltering) || (ee = 1);
              const Qe = this._getSamplingParameters(ee, fe);
              1 !== Me || this._caps.textureFloat || (Me = 0, Ae.d.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), Pe = Pe && this._caps.supportSRGBBuffers && (this.Sm > 1 || this.isWebGPU);
              const Fe = this.Sm > 1,
                ge = re[Fe ? "COLOR_ATTACHMENT" + we : "COLOR_ATTACHMENT" + we + "_WEBGL"];
              if (ae.push(ge), -1 === Ee || Ze) continue;
              const me = new nM.b(this, 6);
              ne[we] = me, re.activeTexture(re["TEXTURE" + we]), re.bindTexture(Ee, me._hardwareTexture.underlyingResource), re.texParameteri(Ee, re.TEXTURE_MAG_FILTER, Qe.mag), re.texParameteri(Ee, re.TEXTURE_MIN_FILTER, Qe.min), re.texParameteri(Ee, re.TEXTURE_WRAP_S, re.CLAMP_TO_EDGE), re.texParameteri(Ee, re.TEXTURE_WRAP_T, re.CLAMP_TO_EDGE);
              const Oe = this._getRGBABufferInternalSizedFormat(Me, Be, Pe),
                Ie = this._getInternalFormat(Be),
                De = this._getWebGLTextureType(Me);
              if (!Fe || 35866 !== Ee && 32879 !== Ee)
                if (34067 === Ee) {
                  for (let ee = 0; ee < 6; ee++) re.texImage2D(re.TEXTURE_CUBE_MAP_POSITIVE_X + ee, 0, Oe, be, ve, 0, Ie, De, null);
                  me.isCube = !0
                } else re.texImage2D(re.TEXTURE_2D, 0, Oe, be, ve, 0, Ie, De, null);
              else 35866 === Ee ? me.is2DArray = !0 : me.is3D = !0, me.baseDepth = me.depth = Ne, re.texImage3D(Ee, 0, Oe, be, ve, Ne, 0, Ie, De, null);
              fe && re.generateMipmap(Ee), this._bindTextureDirectly(Ee, null), me.baseWidth = be, me.baseHeight = ve, me.width = be, me.height = ve, me.isReady = !0, me.samples = 1, me.generateMipMaps = fe, me.samplingMode = ee, me.type = Me, me._useSRGBBuffer = Pe, me.format = Be, me.label = ue[we] ?? Se.label + "-Texture" + we, this._internalTexturesCache.push(me)
            }
            if (Qe && this._caps.depthTextureExtension && !Ze) {
              const ee = new nM.b(this, 14);
              let Me = 5,
                Be = re.DEPTH_COMPONENT16,
                Ee = re.DEPTH_COMPONENT,
                Ne = re.UNSIGNED_SHORT,
                Qe = re.DEPTH_ATTACHMENT;
              this.Sm < 2 ? Be = re.DEPTH_COMPONENT : 14 === Pe ? (Me = 1, Ne = re.FLOAT, Be = re.DEPTH_COMPONENT32F) : 18 === Pe ? (Me = 0, Ne = re.FLOAT_32_UNSIGNED_INT_24_8_REV, Be = re.DEPTH32F_STENCIL8, Ee = re.DEPTH_STENCIL, Qe = re.DEPTH_STENCIL_ATTACHMENT) : 16 === Pe ? (Me = 0, Ne = re.UNSIGNED_INT, Be = re.DEPTH_COMPONENT24, Qe = re.DEPTH_ATTACHMENT) : 13 !== Pe && 17 !== Pe || (Me = 12, Ne = re.UNSIGNED_INT_24_8, Be = re.DEPTH24_STENCIL8, Ee = re.DEPTH_STENCIL, Qe = re.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(re.TEXTURE_2D, ee, !0), re.texParameteri(re.TEXTURE_2D, re.TEXTURE_MAG_FILTER, re.NEAREST), re.texParameteri(re.TEXTURE_2D, re.TEXTURE_MIN_FILTER, re.NEAREST), re.texParameteri(re.TEXTURE_2D, re.TEXTURE_WRAP_S, re.CLAMP_TO_EDGE), re.texParameteri(re.TEXTURE_2D, re.TEXTURE_WRAP_T, re.CLAMP_TO_EDGE), re.texImage2D(re.TEXTURE_2D, 0, Be, be, ve, 0, Ee, Ne, null), re.framebufferTexture2D(re.FRAMEBUFFER, Qe, re.TEXTURE_2D, ee._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(re.TEXTURE_2D, null), Se._depthStencilTexture = ee, Se._depthStencilTextureWithStencil = oe, ee.baseWidth = be, ee.baseHeight = ve, ee.width = be, ee.height = ve, ee.isReady = !0, ee.samples = 1, ee.generateMipMaps = fe, ee.samplingMode = 1, ee.format = Pe, ee.type = Me, ee.label = Se.label + "-DepthStencil", ne[Fe] = ee, this._internalTexturesCache.push(ee)
            }
            if (Se.setTextures(ne), Be && re.drawBuffers(ae), this._bindUnboundFramebuffer(Ie), Se.setLayerAndFaceIndices(Oe, me), this.resetTextureCache(), Ze) {
              if (ge > 1) {
                const ee = re.createFramebuffer();
                if (!ee) throw new Error("Unable to create multi sampled framebuffer");
                Se._samples = ge, Se._MSAAFramebuffer = ee, Fe > 0 && Be && (this._bindUnboundFramebuffer(ee), re.drawBuffers(ae), this._bindUnboundFramebuffer(Ie))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(Se, ge, Be);
            return Se
          }, AM.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(ee, Me) {
            let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Sm < 2 || !ee) return 1;
            if (ee.samples === Me) return Me;
            const Be = this._gl;
            Me = Math.min(Me, this.getCaps().maxMSAASamples), ee._depthStencilBuffer && (Be.deleteRenderbuffer(ee._depthStencilBuffer), ee._depthStencilBuffer = null), ee._MSAAFramebuffer && (Be.deleteFramebuffer(ee._MSAAFramebuffer), ee._MSAAFramebuffer = null);
            const fe = ee._attachments.length;
            for (let Ne = 0; Ne < fe; Ne++) {
              const Me = ee.textures[Ne]._hardwareTexture;
              Me?.releaseMSAARenderBuffers()
            }
            if (Me > 1 && "function" === typeof Be.renderbufferStorageMultisample) {
              const Ee = Be.createFramebuffer();
              if (!Ee) throw new Error("Unable to create multi sampled framebuffer");
              ee._MSAAFramebuffer = Ee, this._bindUnboundFramebuffer(Ee);
              const Ne = [];
              for (let Pe = 0; Pe < fe; Pe++) {
                const fe = ee.textures[Pe],
                  Ee = fe._hardwareTexture,
                  Qe = Be[this.Sm > 1 ? "COLOR_ATTACHMENT" + Pe : "COLOR_ATTACHMENT" + Pe + "_WEBGL"],
                  Fe = this._createRenderBuffer(fe.width, fe.height, Me, -1, this._getRGBABufferInternalSizedFormat(fe.type, fe.format, fe._useSRGBBuffer), Qe);
                if (!Fe) throw new Error("Unable to create multi sampled framebuffer");
                Ee.addMSAARenderBuffer(Fe), fe.samples = Me, Ne.push(Qe)
              }
              Pe && Be.drawBuffers(Ne)
            } else this._bindUnboundFramebuffer(ee._framebuffer);
            const Ee = ee._depthStencilTexture ? ee._depthStencilTexture.format : void 0;
            return ee._depthStencilBuffer = this._setupFramebufferDepthAttachments(ee._generateStencilBuffer, ee._generateDepthBuffer, ee.width, ee.height, Me, Ee), this._bindUnboundFramebuffer(null), ee._samples = Me, Me
          }, AM.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(ee) {
            const Me = ee,
              Pe = this._gl;
            if (Me.isMulti)
              for (let Be = 0; Be < Me._attachments.length; Be++) {
                const ee = Me.textures[Be];
                !ee?.generateMipMaps || ee?.isCube || ee?.is3D || (this._bindTextureDirectly(Pe.TEXTURE_2D, ee, !0), Pe.generateMipmap(Pe.TEXTURE_2D), this._bindTextureDirectly(Pe.TEXTURE_2D, null))
              }
          }, AM.ThinEngine.prototype.resolveMultiFramebuffer = function(ee) {
            const Me = ee,
              Pe = this._gl;
            if (!Me._MSAAFramebuffer || !Me.isMulti) return;
            let Be = Me.resolveMSAAColors ? Pe.COLOR_BUFFER_BIT : 0;
            Be |= Me._generateDepthBuffer && Me.resolveMSAADepth ? Pe.DEPTH_BUFFER_BIT : 0, Be |= Me._generateStencilBuffer && Me.resolveMSAAStencil ? Pe.STENCIL_BUFFER_BIT : 0;
            const fe = Me._attachments,
              Ee = fe.length;
            Pe.bindFramebuffer(Pe.READ_FRAMEBUFFER, Me._MSAAFramebuffer), Pe.bindFramebuffer(Pe.DRAW_FRAMEBUFFER, Me._framebuffer);
            for (let Ne = 0; Ne < Ee; Ne++) {
              const ee = Me.textures[Ne];
              for (let Me = 0; Me < Ee; Me++) fe[Me] = Pe.NONE;
              fe[Ne] = Pe[this.Sm > 1 ? "COLOR_ATTACHMENT" + Ne : "COLOR_ATTACHMENT" + Ne + "_WEBGL"], Pe.readBuffer(fe[Ne]), Pe.drawBuffers(fe), Pe.blitFramebuffer(0, 0, ee.width, ee.height, 0, 0, ee.width, ee.height, Be, Pe.NEAREST)
            }
            for (let Ne = 0; Ne < Ee; Ne++) fe[Ne] = Pe[this.Sm > 1 ? "COLOR_ATTACHMENT" + Ne : "COLOR_ATTACHMENT" + Ne + "_WEBGL"];
            Pe.drawBuffers(fe), Pe.bindFramebuffer(this._gl.FRAMEBUFFER, Me._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = Ee;
        const Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [],
          Re = [],
          ue = [];
        this._initTypes(Pe, Ke, ke, ie, de, me, Oe, Re, ue, fe);
        const Ze = !fe || void 0 === fe.generateDepthBuffer || fe.generateDepthBuffer,
          Se = !(!fe || void 0 === fe.generateStencilBuffer) && fe.generateStencilBuffer,
          re = fe && fe.samples ? fe.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: ke,
          generateMipMaps: Ne,
          generateDepthBuffer: Ze,
          generateStencilBuffer: Se,
          generateDepthTexture: Qe,
          depthTextureFormat: Fe,
          types: Ke,
          Nge: Pe,
          useSRGBBuffers: ie,
          samples: re,
          formats: de,
          targetTypes: me,
          faceIndex: Oe,
          layerIndex: Re,
          layerCounts: ue,
          labels: Ee,
          label: ee
        }, this._count = Pe, this._drawOnlyOnFirstAttachmentByDefault = Ue, Pe > 0 && (this._createInternalTextures(), this._createTextures(Ee))
      }
      _initTypes(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        for (let Ue = 0; Ue < ee; Ue++) ge && ge.types && void 0 !== ge.types[Ue] ? Me.push(ge.types[Ue]) : Me.push(ge && ge.defaultType ? ge.defaultType : 0), ge && ge.samplingModes && void 0 !== ge.samplingModes[Ue] ? Pe.push(ge.samplingModes[Ue]) : Pe.push(oe.d.BILINEAR_SAMPLINGMODE), ge && ge.useSRGBBuffers && void 0 !== ge.useSRGBBuffers[Ue] ? Be.push(ge.useSRGBBuffers[Ue]) : Be.push(!1), ge && ge.formats && void 0 !== ge.formats[Ue] ? fe.push(ge.formats[Ue]) : fe.push(5), ge && ge.targetTypes && void 0 !== ge.targetTypes[Ue] ? Ee.push(ge.targetTypes[Ue]) : Ee.push(3553), ge && ge.faceIndex && void 0 !== ge.faceIndex[Ue] ? Ne.push(ge.faceIndex[Ue]) : Ne.push(0), ge && ge.layerIndex && void 0 !== ge.layerIndex[Ue] ? Qe.push(ge.layerIndex[Ue]) : Qe.push(0), ge && ge.layerCounts && void 0 !== ge.layerCounts[Ue] ? Fe.push(ge.layerCounts[Ue]) : Fe.push(1)
      }
      _createInternaTextureIndexMapping() {
        const ee = {},
          Me = [];
        if (!this._renderTarget) return Me;
        const Pe = this._renderTarget.textures;
        for (let Be = 0; Be < Pe.length; Be++) {
          const fe = Pe[Be];
          if (!fe) continue;
          const Ee = ee[fe.uniqueId];
          void 0 !== Ee ? Me[Be] = Ee : ee[fe.uniqueId] = Be
        }
        return Me
      }
      _rebuild() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || ee) return;
        const Be = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), Me && (this._releaseTextures(), this._createTextures(Pe));
        const fe = this._renderTarget.textures;
        for (let Ee = 0; Ee < fe.length; Ee++) {
          const ee = this._textures[Ee];
          void 0 !== Be[Ee] && this._renderTarget.setTexture(fe[Be[Ee]], Ee), ee._texture = fe[Ee], ee._texture && (ee._noMipmap = !ee._texture.useMipMaps, ee._useSRGBBuffer = ee._texture._useSRGBBuffer)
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
        const Me = this._renderTarget.textures;
        this._textures = [];
        for (let Pe = 0; Pe < Me.length; Pe++) {
          const Be = new oe.d(null, this.oW());
          ee?.[Pe] && (Be.name = ee[Pe]), Be._texture = Me[Pe], Be._texture && (Be._noMipmap = !Be._texture.useMipMaps, Be._useSRGBBuffer = Be._texture._useSRGBBuffer), this._textures.push(Be)
        }
      }
      setInternalTexture(ee, Me) {
        let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === Me && (this._texture = ee), this.renderTarget.setTexture(ee, Me, Pe), this.textures[Me] || (this.textures[Me] = new oe.d(null, this.oW()), this.textures[Me].name = this._textureNames?.[Me] ?? this.textures[Me].name), this.textures[Me]._texture = ee, this.textures[Me]._noMipmap = !ee.useMipMaps, this.textures[Me]._useSRGBBuffer = ee._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[Me] = ee.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[Me] = ee.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[Me] = ee._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[Me])) {
          let Pe;
          Pe = ee.is2DArray ? 35866 : ee.isCube ? 34067 : ee.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[Me] = Pe
        }
      }
      setLayerAndFaceIndex(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[ee] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[ee] = Me), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[ee] = Pe), this.renderTarget.setLayerAndFaceIndex(ee, Me, Pe))
      }
      setLayerAndFaceIndices(ee, Me) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = ee, this._multiRenderTargetOptions.faceIndex = Me, this.renderTarget.setLayerAndFaceIndices(ee, Me))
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
      updateCount(ee, Me, Pe) {
        this._multiRenderTargetOptions.Nge = ee, this._count = ee;
        const Be = [],
          fe = [],
          Ee = [],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [];
        this._textureNames = Pe, this._initTypes(ee, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Me), this._multiRenderTargetOptions.types = Be, this._multiRenderTargetOptions.samplingModes = fe, this._multiRenderTargetOptions.useSRGBBuffers = Ee, this._multiRenderTargetOptions.formats = Ne, this._multiRenderTargetOptions.targetTypes = Qe, this._multiRenderTargetOptions.faceIndex = Fe, this._multiRenderTargetOptions.layerIndex = ge, this._multiRenderTargetOptions.layerCounts = Ue, this._multiRenderTargetOptions.labels = Pe, this._rebuild(!1, !0, Pe)
      }
      _unbindFrameBuffer(ee, Me) {
        this._renderTarget && ee.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(Me)
        }))
      }
      dispose() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), ee ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const ee = this._renderTarget?.textures;
        if (ee) {
          for (let Me = ee.length - 1; Me >= 0; Me--) this._textures[Me]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var lM = Pe(43174);
    class GM {
      constructor(ee) {
        this.name = lM.d.NAME_GEOMETRYBUFFERRENDERER, this.PO = ee
      }
      register() {
        this.PO._gatherRenderTargetsStage.registerStep(lM.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(ee) {
        this.PO._geometryBufferRenderer && ee.push(this.PO._geometryBufferRenderer.getGBuffer())
      }
    }
    let VM = !1;
    var yM;
    ! function(ee) {
      ee[ee.Small = 0] = "Small", ee[ee.Medium = 1] = "Medium", ee[ee.Large = 2] = "Large", ee[ee.ExtraLarge = 3] = "ExtraLarge"
    }(yM || (yM = {}));
    const LM = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      CM = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class WM {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(ee) {
        if (ee && this._enableMeshBlendTag && !this._scene.xd().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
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
      _forceTextureType(ee, Me) {
        ee === WM.POSITION_TEXTURE_TYPE ? (this._positionIndex = Me, this._enablePosition = !0) : ee === WM.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = Me, this._enableVelocity = !0) : ee === WM.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = Me, this._enableVelocityLinear = !0) : ee === WM.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = Me, this._enableReflectivity = !0) : ee === WM.DEPTH_TEXTURE_TYPE ? (this._depthIndex = Me, this._enableDepth = !0) : ee === WM.NORMAL_TEXTURE_TYPE ? (this._normalIndex = Me, this._enableNormal = !0) : ee === WM.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = Me, this._enableScreenspaceDepth = !0) : ee === WM.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = Me, this._enableIrradiance = !0) : ee === WM.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = Me, this._enableObjectId = !0) : ee === WM.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = Me, this._enableMeshBlendTag = !0)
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
          case WM.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case WM.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case WM.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case WM.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case WM.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case WM.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case WM.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case WM.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case WM.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case WM.MESH_BLEND_TAG_TEXTURE_TYPE:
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
          const ee = this._scene.xd(),
            Me = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8),
            Pe = this._assignRenderTargetIndices()[0] + 1;
          if (ee.getCaps().drawBuffersExtension && Pe > Me) throw new Error(`GeometryBufferRenderer: ${Pe} color attachments were requested, but this engine supports at most ${Me}`)
        }
        this._enableObjectId = ee, ee || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(ee) {
        if (this._enableMeshBlendTag !== ee) {
          if (ee) {
            const ee = this._scene.xd();
            if (! function(ee) {
                return "NATIVE" !== ee.shaderPlatformName && (ee.isWebGPU || 2 === ee.Sm)
              }(ee)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !ee.isWebGPU && !ee.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const Me = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8),
                Pe = this._assignRenderTargetIndices()[0] + 1;
              if (ee.getCaps().drawBuffersExtension && Pe > Me) throw new Error(`GeometryBufferRenderer: ${Pe} color attachments were requested, but this engine supports at most ${Me}`)
            }
          }
          this._enableMeshBlendTag = ee, ee || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get PO() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        var fe;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new qe.c(0, 0, 0, 0), this._clearDepthColor = new qe.c(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = ee, this._ratioOrDimensions = Me, this._useUbo = ee.xd().supportsUniformBuffers, this._depthFormat = Pe, this._textureTypesAndFormats = Be || {}, this._initShaderSourceAsync(), fe = WM, VM || (VM = !0, Object.defineProperty(ye.d.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(ee) {
            ee && ee.isSupported && (this._geometryBufferRenderer = ee)
          },
          enumerable: !0,
          configurable: !0
        }), ye.d.prototype.enableGeometryBufferRenderer = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            Pe = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new fe(this, ee, Me, Pe), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, ye.d.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, fe._SceneComponentInitialization = ee => {
          let Me = ee._getComponent(lM.d.NAME_GEOMETRYBUFFERRENDERER);
          Me || (Me = new GM(ee), ee.kEe(Me))
        }), WM._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.xd().isWebGPU && !WM.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Pe.e(671).then((() => Pe(66523))), Promise.all([Pe.e(670), Pe.e(682)]).then((() => Pe(66532)))])) : await Promise.all([Pe.e(654).then((() => Pe(66535))), Pe.e(653).then((() => Pe(66540)))]), this._shadersLoaded = !0
      }
      isReady(ee, Me) {
        if (!this._shadersLoaded) return !1;
        const Pe = ee.jd();
        if (Pe && Pe.disableDepthWrite) return !1;
        if (function(ee) {
            return ee._isGaussianSplatting || "GaussianSplattingMesh" === (Me = ee.getClassName()) || "GaussianSplattingStream" === Me;
            var Me
          }(ee.getMesh())) return !1;
        const Be = [],
          fe = [Ce.k.PositionKind],
          Ee = ee.getMesh();
        Ee.isVerticesDataPresent(Ce.k.NormalKind) && (Be.push("#define HAS_NORMAL_ATTRIBUTE"), fe.push(Ce.k.NormalKind));
        let Ne = !1,
          Qe = !1;
        if (Pe) {
          let ee = !1;
          if (Pe.needAlphaTestingForMesh(Ee) && Pe.getAlphaTestTexture() && (Be.push("#define ALPHATEST"), Be.push(`#define ALPHATEST_UV${Pe.getAlphaTestTexture().coordinatesIndex+1}`), ee = !0), (Pe.bumpTexture || Pe.normalTexture || Pe.geometryNormalTexture) && je.e.BumpTextureEnabled) {
            const Me = Pe.bumpTexture || Pe.normalTexture || Pe.geometryNormalTexture;
            Be.push("#define BUMP"), Be.push(`#define BUMP_UV${Me.coordinatesIndex+1}`), ee = !0
          }
          if (this._enableReflectivity) {
            let Me = !1;
            if ("PBRMetallicRoughnessMaterial" === Pe.getClassName()) Pe.metallicRoughnessTexture && (Be.push("#define ORMTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Pe.metallicRoughnessTexture.coordinatesIndex+1}`), Be.push("#define METALLICWORKFLOW"), ee = !0, Me = !0), null != Pe.metallic && (Be.push("#define METALLIC"), Be.push("#define METALLICWORKFLOW"), Me = !0), null != Pe.roughness && (Be.push("#define ROUGHNESS"), Be.push("#define METALLICWORKFLOW"), Me = !0), Me && (Pe.baseTexture && (Be.push("#define ALBEDOTEXTURE"), Be.push(`#define ALBEDO_UV${Pe.baseTexture.coordinatesIndex+1}`), Pe.baseTexture.gammaSpace && Be.push("#define GAMMAALBEDO"), ee = !0), Pe.baseColor && Be.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === Pe.getClassName()) Pe.specularGlossinessTexture ? (Be.push("#define SPECULARGLOSSINESSTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Pe.specularGlossinessTexture.coordinatesIndex+1}`), ee = !0, Pe.specularGlossinessTexture.gammaSpace && Be.push("#define GAMMAREFLECTIVITYTEXTURE")) : Pe.specularColor && Be.push("#define REFLECTIVITYCOLOR"), null != Pe.glossiness && Be.push("#define GLOSSINESS");
            else if ("PBRMaterial" === Pe.getClassName()) Pe.metallicTexture && (Be.push("#define ORMTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Pe.metallicTexture.coordinatesIndex+1}`), Be.push("#define METALLICWORKFLOW"), ee = !0, Me = !0), null != Pe.metallic && (Be.push("#define METALLIC"), Be.push("#define METALLICWORKFLOW"), Me = !0), null != Pe.roughness && (Be.push("#define ROUGHNESS"), Be.push("#define METALLICWORKFLOW"), Me = !0), Me ? (Pe.albedoTexture && (Be.push("#define ALBEDOTEXTURE"), Be.push(`#define ALBEDO_UV${Pe.albedoTexture.coordinatesIndex+1}`), Pe.albedoTexture.gammaSpace && Be.push("#define GAMMAALBEDO"), ee = !0), Pe.albedoColor && Be.push("#define ALBEDOCOLOR")) : (Pe.reflectivityTexture ? (Be.push("#define SPECULARGLOSSINESSTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Pe.reflectivityTexture.coordinatesIndex+1}`), Pe.reflectivityTexture.gammaSpace && Be.push("#define GAMMAREFLECTIVITYTEXTURE"), ee = !0) : Pe.reflectivityColor && Be.push("#define REFLECTIVITYCOLOR"), null != Pe.microSurface && Be.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === Pe.getClassName()) Pe.specularTexture && (Be.push("#define REFLECTIVITYTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Pe.specularTexture.coordinatesIndex+1}`), Pe.specularTexture.gammaSpace && Be.push("#define GAMMAREFLECTIVITYTEXTURE"), ee = !0), Pe.specularColor && Be.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === Pe.getClassName()) {
              const Me = Pe;
              Be.push("#define METALLIC"), Be.push("#define ROUGHNESS"), Me._useRoughnessFromMetallicTextureGreen && Me.baseMetalnessTexture ? (Be.push("#define ORMTEXTURE"), Be.push(`#define REFLECTIVITY_UV${Me.baseMetalnessTexture.coordinatesIndex+1}`), ee = !0) : Me.baseMetalnessTexture ? (Be.push("#define METALLIC_TEXTURE"), Be.push(`#define METALLIC_UV${Me.baseMetalnessTexture.coordinatesIndex+1}`), ee = !0) : Me.specularRoughnessTexture && (Be.push("#define ROUGHNESS_TEXTURE"), Be.push(`#define ROUGHNESS_UV${Me.specularRoughnessTexture.coordinatesIndex+1}`), ee = !0), Me.baseColorTexture && (Be.push("#define ALBEDOTEXTURE"), Be.push(`#define ALBEDO_UV${Me.baseColorTexture.coordinatesIndex+1}`), Me.baseColorTexture.gammaSpace && Be.push("#define GAMMAALBEDO"), ee = !0), Me.baseColor && Be.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (Be.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === Pe.getClassName())) {
            const Me = Pe;
            Me.subsurfaceWeight > 0 && Me.subsurfaceWeightTexture && (Be.push("#define SUBSURFACE_WEIGHT"), Be.push(`#define SUBSURFACEWEIGHT_UV${Me.subsurfaceWeightTexture.coordinatesIndex+1}`), ee = !0), Me.transmissionWeight > 0 && Me.transmissionWeightTexture && (Be.push("#define TRANSMISSION_WEIGHT"), Be.push(`#define TRANSMISSIONWEIGHT_UV${Me.transmissionWeightTexture.coordinatesIndex+1}`), ee = !0)
          }
          ee && (Be.push("#define NEED_UV"), Ee.isVerticesDataPresent(Ce.k.UVKind) && (fe.push(Ce.k.UVKind), Be.push("#define UV1"), Ne = !0), Ee.isVerticesDataPresent(Ce.k.UV2Kind) && (fe.push(Ce.k.UV2Kind), Be.push("#define UV2"), Qe = !0))
        }
        if (this._enableDepth && (Be.push("#define DEPTH"), Be.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (Be.push("#define NORMAL"), Be.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (Be.push("#define POSITION"), Be.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (Be.push("#define VELOCITY"), Be.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ee) && Be.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (Be.push("#define VELOCITY_LINEAR"), Be.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(Ee) && Be.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (Be.push("#define REFLECTIVITY"), Be.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (Be.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), Be.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          Be.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), Be.push("#define IRRADIANCE");
          const ee = this._scene;
          if (ee.environmentTexture) {
            const Me = {};
            let fe = !1,
              Ee = 0;
            "OpenPBRMaterial" !== Pe.getClassName() && "StandardMaterial" !== Pe.getClassName() && "PBRMetallicRoughnessMaterial" !== Pe.getClassName() && "PBRSpecularGlossinessMaterial" !== Pe.getClassName() && "PBRMaterial" !== Pe.getClassName() || (fe = !!Pe.realtimeFiltering, Ee = Pe.realtimeFilteringQuality || 0), (0, he.V)(ee, ee.environmentTexture, Me, fe, Ee, !0);
            for (const ee in Me) Me[ee] && Be.push("#define " + ee);
            Me.USEIRRADIANCEMAP || Be.push("#define SPHERICAL_HARMONICS");
            const Ne = ee.postProcessRenderPipelineManager.supportedPipelines.find((ee => "IBLShadowsRenderPipeline" === ee.getClassName()));
            if (Ne) {
              const ee = Ne;
              ee._getAccumulatedTexture() && (Be.push("#define IBL_SHADOW_TEXTURE"), ee.coloredShadows && Be.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (Be.push("#define OBJECT_ID"), Be.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (Be.push("#define MESH_BLEND_TAG"), Be.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && Be.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && Be.push("#define ENCODE_NORMAL"), Ee.useBones && Ee.computeBonesUsingShaders && Ee.skeleton ? (fe.push(Ce.k.MatricesIndicesKind), fe.push(Ce.k.MatricesWeightsKind), Ee.numBoneInfluencers > 4 && (fe.push(Ce.k.MatricesIndicesExtraKind), fe.push(Ce.k.MatricesWeightsExtraKind)), Be.push("#define NUM_BONE_INFLUENCERS " + Ee.numBoneInfluencers), Be.push("#define BONETEXTURE " + Ee.skeleton.isUsingTextureForMatrices), Be.push("#define BonesPerMesh " + (Ee.skeleton.bones.length + 1))) : (Be.push("#define NUM_BONE_INFLUENCERS 0"), Be.push("#define BONETEXTURE false"), Be.push("#define BonesPerMesh 0"));
        const Fe = Ee.morphTargetManager ? (0, he.N)(Ee.morphTargetManager, Be, fe, Ee, !0, !0, !1, Ne, Qe, !1) : 0;
        Me && (Be.push("#define INSTANCES"), (0, he.vb)(fe, this._enableVelocity || this._enableVelocityLinear), ee.getRenderingMesh().hasThinInstances && Be.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? Be.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : Be.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, UM.k)(Pe, this._scene, Be);
        const ge = this._scene.xd(),
          Ue = ee._getDrawWrapper(void 0, !0),
          Ke = Ue.defines,
          ke = Be.join("\n");
        return Ke !== ke && Ue.setEffect(ge.createEffect("geometry", {
          attributes: fe,
          uniformsNames: CM,
          samplers: LM,
          defines: ke,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: Fe
          },
          shaderLanguage: this.shaderLanguage
        }, ge), ke), Ue.effect.isReady()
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
          this._scene.xd().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.PO.xd()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.PO.xd().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const ee = [],
          Me = [];
        let Pe = 0;
        return this._enableDepth && (this._depthIndex = Pe, Pe++, ee.push("gBuffer_Depth"), Me.push(this._textureTypesAndFormats[WM.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = Pe, Pe++, ee.push("gBuffer_Normal"), Me.push(this._textureTypesAndFormats[WM.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = Pe, Pe++, ee.push("gBuffer_Position"), Me.push(this._textureTypesAndFormats[WM.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = Pe, Pe++, ee.push("gBuffer_Velocity"), Me.push(this._textureTypesAndFormats[WM.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = Pe, Pe++, ee.push("gBuffer_VelocityLinear"), Me.push(this._textureTypesAndFormats[WM.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = Pe, Pe++, ee.push("gBuffer_Reflectivity"), Me.push(this._textureTypesAndFormats[WM.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = Pe, Pe++, ee.push("gBuffer_ScreenspaceDepth"), Me.push(this._textureTypesAndFormats[WM.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = Pe, Pe++, ee.push("gBuffer_Irradiance"), Me.push(this._textureTypesAndFormats[WM.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = Pe, Pe++, ee.push("gBuffer_ObjectId"), Me.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = Pe, Pe++, ee.push("gBuffer_MeshBlendTag"), Me.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [Pe, ee, Me]
      }
      _createRenderTargets() {
        const ee = this._scene.xd(),
          [Me, Pe, Be] = this._assignRenderTargetIndices(),
          fe = Math.min(ee.getCaps().maxDrawBuffers ?? 1, 8);
        if (ee.getCaps().drawBuffersExtension && Me > fe) throw new Error(`GeometryBufferRenderer: ${Me} color attachments were requested, but this engine supports at most ${fe}`);
        let Ne = 0;
        ee._caps.textureFloat && ee._caps.textureFloatLinearFiltering ? Ne = 1 : ee._caps.textureHalfFloat && ee._caps.textureHalfFloatLinearFiltering && (Ne = 2);
        const Qe = this._getRenderTargetDimensions(),
          Fe = [],
          ge = [],
          Ue = [];
        for (const Ee of Be) Ee ? (Fe.push(Ee.textureType), ge.push(Ee.textureFormat), Ue.push(Ee.samplingMode ?? 2)) : (Fe.push(Ne), ge.push(5), Ue.push(2));
        if (this._normalsAreUnsigned = 11 === Fe[WM.NORMAL_TEXTURE_TYPE] || 13 === Fe[WM.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new XM("gBuffer", Qe, Me, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: Fe,
            formats: ge,
            samplingModes: Ue,
            depthTextureFormat: this._depthFormat
          }, Pe.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = oe.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = oe.d.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const Ke = [!0],
          ke = [!1],
          ie = [!0];
        for (let Ee = 1; Ee < Me; ++Ee) Ke.push(!0), ie.push(!1), ke.push(!0);
        const de = ee.buildTextureLayout(Ke),
          me = ee.buildTextureLayout(ke),
          Oe = ee.buildTextureLayout(ie);
        this._multiRenderTarget.onClearObservable.add((ee => {
          const Me = this.useSpecificClearForDepthTexture ? me : de;
          ee.clearAttachments(this._clearColor, Me, !0, !0, !0), this.useSpecificClearForDepthTexture && ee.clearAttachments(this._clearDepthColor, Oe, !0, !1, !1), ee.bindAttachments(de)
        })), this._resizeObserver = ee.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const Re = ee => {
          const Me = ee.getRenderingMesh(),
            Pe = ee.getEffectiveMesh(),
            Be = this._scene,
            fe = Be.xd(),
            Ne = ee.jd();
          if (!Ne) return;
          if (Pe._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[Pe.uniqueId] && (this._previousTransformationMatrices[Pe.uniqueId] = {
              nK: Le.e.Identity(),
              viewProjection: Be.getTransformMatrix()
            }, Me.skeleton)) {
            const ee = Me.skeleton.getTransformMatrices(Me);
            this._previousBonesTransformationMatrices[Me.uniqueId] = this._copyBonesTransformationMatrices(ee, new Float32Array(ee.length))
          }
          const Qe = Me._getInstancesRenderList(ee._id, !!ee.getReplacementMesh());
          if (Qe.mustReturn) return;
          const Fe = fe.getCaps().instancedArrays && (null !== Qe.visibleInstances[ee._id] || Me.hasThinInstances),
            ge = Pe.getWorldMatrix();
          if (this.isReady(ee, Fe)) {
            const Ue = ee._getDrawWrapper();
            if (!Ue) return;
            const Ke = Ue.effect;
            let ke;
            fe.enableEffect(Ue), Fe || Me._bind(ee, Ke, Ne.fillMode), this._useUbo ? ((0, he.v)(Ke, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (Ke.setMatrix("viewProjection", Be.getTransformMatrix()), Ke.setMatrix("view", Be.getViewMatrix()), this._scene.bindEyePosition(Ke, "vEyePosition"));
            if (Me._instanceDataStorage.isFrozen || !Ne.backFaceCulling && null === Ne.sideOrientation) ke = Me._effectiveSideOrientation;
            else {
              const ee = Pe._getWorldMatrixDeterminant();
              ke = Ne._getEffectiveOrientation(Me), ee < 0 && (ke = ke === Ee.b.ClockWiseSideOrientation ? Ee.b.CounterClockWiseSideOrientation : Ee.b.ClockWiseSideOrientation)
            }
            if (Ne._preBind(Ue, ke), Ne.needAlphaTestingForMesh(Pe)) {
              const ee = Ne.getAlphaTestTexture();
              ee && (Ke.setTexture("diffuseSampler", ee), Ke.setMatrix("diffuseMatrix", ee.getTextureMatrix()), Ke.setFloat("alphaCutOff", Ne.alphaCutOff ?? .4))
            }
            if ((Ne.bumpTexture || Ne.normalTexture || Ne.geometryNormalTexture) && Be.xd().getCaps().standardDerivatives && je.e.BumpTextureEnabled) {
              const ee = Ne.bumpTexture || Ne.normalTexture || Ne.geometryNormalTexture;
              Ke.setFloat3("vBumpInfos", ee.coordinatesIndex, 1 / ee.level, Ne.parallaxScaleBias), Ke.setMatrix("bumpMatrix", ee.getTextureMatrix()), Ke.setTexture("bumpSampler", ee), Ke.setFloat2("vTangentSpaceParams", Ne.invertNormalMapX ? -1 : 1, Ne.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === Ne.getClassName()) null !== Ne.metallicRoughnessTexture && (Ke.setTexture("reflectivitySampler", Ne.metallicRoughnessTexture), Ke.setMatrix("reflectivityMatrix", Ne.metallicRoughnessTexture.getTextureMatrix())), null !== Ne.metallic && Ke.setFloat("metallic", Ne.metallic), null !== Ne.roughness && Ke.setFloat("glossiness", 1 - Ne.roughness), null !== Ne.baseTexture && (Ke.setTexture("albedoSampler", Ne.baseTexture), Ke.setMatrix("albedoMatrix", Ne.baseTexture.getTextureMatrix())), null !== Ne.baseColor && Ke.setColor3("albedoColor", Ne.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === Ne.getClassName()) null !== Ne.specularGlossinessTexture ? (Ke.setTexture("reflectivitySampler", Ne.specularGlossinessTexture), Ke.setMatrix("reflectivityMatrix", Ne.specularGlossinessTexture.getTextureMatrix())) : null !== Ne.specularColor && Ke.setColor3("reflectivityColor", Ne.specularColor), null !== Ne.glossiness && Ke.setFloat("glossiness", Ne.glossiness);
            else if ("PBRMaterial" === Ne.getClassName()) null !== Ne.metallicTexture && (Ke.setTexture("reflectivitySampler", Ne.metallicTexture), Ke.setMatrix("reflectivityMatrix", Ne.metallicTexture.getTextureMatrix())), null !== Ne.metallic && Ke.setFloat("metallic", Ne.metallic), null !== Ne.roughness && Ke.setFloat("glossiness", 1 - Ne.roughness), null !== Ne.roughness || null !== Ne.metallic || null !== Ne.metallicTexture ? (null !== Ne.albedoTexture && (Ke.setTexture("albedoSampler", Ne.albedoTexture), Ke.setMatrix("albedoMatrix", Ne.albedoTexture.getTextureMatrix())), null !== Ne.albedoColor && Ke.setColor3("albedoColor", Ne.albedoColor)) : (null !== Ne.reflectivityTexture ? (Ke.setTexture("reflectivitySampler", Ne.reflectivityTexture), Ke.setMatrix("reflectivityMatrix", Ne.reflectivityTexture.getTextureMatrix())) : null !== Ne.reflectivityColor && Ke.setColor3("reflectivityColor", Ne.reflectivityColor), null !== Ne.microSurface && Ke.setFloat("glossiness", Ne.microSurface));
            else if ("StandardMaterial" === Ne.getClassName()) null !== Ne.specularTexture && (Ke.setTexture("reflectivitySampler", Ne.specularTexture), Ke.setMatrix("reflectivityMatrix", Ne.specularTexture.getTextureMatrix())), null !== Ne.specularColor && Ke.setColor3("reflectivityColor", Ne.specularColor);
            else if ("OpenPBRMaterial" === Ne.getClassName()) {
              const ee = Ne;
              ee._useRoughnessFromMetallicTextureGreen && ee.baseMetalnessTexture ? (Ke.setTexture("reflectivitySampler", ee.baseMetalnessTexture), Ke.setMatrix("reflectivityMatrix", ee.baseMetalnessTexture.getTextureMatrix())) : ee.baseMetalnessTexture ? (Ke.setTexture("metallicSampler", ee.baseMetalnessTexture), Ke.setMatrix("metallicMatrix", ee.baseMetalnessTexture.getTextureMatrix())) : ee.specularRoughnessTexture && (Ke.setTexture("roughnessSampler", ee.specularRoughnessTexture), Ke.setMatrix("roughnessMatrix", ee.specularRoughnessTexture.getTextureMatrix())), Ke.setFloat("metallic", ee.baseMetalness), Ke.setFloat("glossiness", 1 - ee.specularRoughness), null !== ee.baseColorTexture && (Ke.setTexture("albedoSampler", ee.baseColorTexture), Ke.setMatrix("albedoMatrix", ee.baseColorTexture.getTextureMatrix())), null !== ee.baseColor && Ke.setColor3("albedoColor", ee.baseColor)
            }
            if (this._enableIrradiance && Be.environmentTexture) {
              const ee = Be.environmentTexture,
                Me = Be.postProcessRenderPipelineManager.supportedPipelines.find((ee => "IBLShadowsRenderPipeline" === ee.getClassName()));
              if (Me) {
                const ee = Me._getAccumulatedTexture();
                ee && (Ke.setTexture("iblShadowSampler", ee), Ke.setFloat2("shadowTextureSize", ee.getSize().width, ee.getSize().height))
              }
              if (Ke.setMatrix("reflectionMatrix", ee.getReflectionTextureMatrix()), Ke.setFloat2("vReflectionInfos", ee.level * Be.iblIntensity, 0), Ke.setTexture("reflectionSampler", ee), ee.irradianceTexture && (Ke.setTexture("irradianceSampler", ee.irradianceTexture), ee.irradianceTexture._dominantDirection && Ke.setVector3("vReflectionDominantDirection", ee.irradianceTexture._dominantDirection)), ee.sphericalPolynomial) {
                const Me = ee.sphericalPolynomial;
                if (Me.preScaledHarmonics) {
                  const ee = Me.preScaledHarmonics;
                  Ke.setVector3("vSphericalL00", ee.l00), Ke.setVector3("vSphericalL1_1", ee.l1_1), Ke.setVector3("vSphericalL10", ee.l10), Ke.setVector3("vSphericalL11", ee.l11), Ke.setVector3("vSphericalL2_2", ee.l2_2), Ke.setVector3("vSphericalL2_1", ee.l2_1), Ke.setVector3("vSphericalL20", ee.l20), Ke.setVector3("vSphericalL21", ee.l21), Ke.setVector3("vSphericalL22", ee.l22)
                } else Ke.setFloat3("vSphericalX", Me.x.x, Me.x.y, Me.x.z), Ke.setFloat3("vSphericalY", Me.y.x, Me.y.y, Me.y.z), Ke.setFloat3("vSphericalZ", Me.z.x, Me.z.y, Me.z.z), Ke.setFloat3("vSphericalXX_ZZ", Me.xx.x - Me.zz.x, Me.xx.y - Me.zz.y, Me.xx.z - Me.zz.z), Ke.setFloat3("vSphericalYY_ZZ", Me.yy.x - Me.zz.x, Me.yy.y - Me.zz.y, Me.yy.z - Me.zz.z), Ke.setFloat3("vSphericalZZ", Me.zz.x, Me.zz.y, Me.zz.z), Ke.setFloat3("vSphericalXY", Me.xy.x, Me.xy.y, Me.xy.z), Ke.setFloat3("vSphericalYZ", Me.yz.x, Me.yz.y, Me.yz.z), Ke.setFloat3("vSphericalZX", Me.zx.x, Me.zx.y, Me.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === Ne.getClassName()) {
                const ee = Ne;
                Ke.setFloat("vSubsurfaceWeight", ee.subsurfaceWeight), ee.subsurfaceWeightTexture && (Ke.setTexture("subsurfaceWeightSampler", ee.subsurfaceWeightTexture), Ke.setMatrix("subsurfaceWeightMatrix", ee.subsurfaceWeightTexture.getTextureMatrix())), Ke.setFloat("vTransmissionWeight", ee.transmissionWeight), ee.transmissionWeightTexture && (Ke.setTexture("transmissionWeightSampler", ee.transmissionWeightTexture), Ke.setMatrix("transmissionWeightMatrix", ee.transmissionWeightTexture.getTextureMatrix())), Ke.setFloat("vTransmissionScatterAnisotropy", ee.transmissionScatterAnisotropy), Ke.setFloat("vSubsurfaceScatterAnisotropy", ee.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, UM.e)(Ke, Ne, this._scene), Me.useBones && Me.computeBonesUsingShaders && Me.skeleton) {
              const ee = Me.skeleton;
              if (ee.isUsingTextureForMatrices && Ke.getUniformIndex("boneTextureInfo") > -1) {
                const Pe = ee.getTransformMatrixTexture(Me);
                Ke.setTexture("boneSampler", Pe), Ke.setFloat2("boneTextureInfo", ee._textureWidth, ee._textureHeight)
              } else Ke.setMatrices("mBones", Me.skeleton.getTransformMatrices(Me));
              (this._enableVelocity || this._enableVelocityLinear) && Ke.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[Me.uniqueId])
            }
            if ((0, he.t)(Me, Ke), Me.morphTargetManager && Me.morphTargetManager.isUsingTextureForTargets && Me.morphTargetManager._bind(Ke), (this._enableVelocity || this._enableVelocityLinear) && (Ke.setMatrix("previousWorld", this._previousTransformationMatrices[Pe.uniqueId].nK), Ke.setMatrix("previousViewProjection", this._previousTransformationMatrices[Pe.uniqueId].viewProjection)), this._enableObjectId) {
              let ee = Me.uniqueId;
              if (this.objectIdProvider) ee = (0, iM.e)(Me, this.objectIdProvider);
              else if (ee > 16777215) throw new Error(`Invalid geometry object ID ${ee} for mesh "${Me.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              Ke.setFloat("objectId", ee)
            }
            if (this._enableMeshBlendTag) {
              const ee = this.meshBlendTagProvider ? (0, iM.d)(Me, this.meshBlendTagProvider) : Me.meshBlendingTag;
              Ke.setInt("meshBlendTag", ee)
            }
            Fe && Me.hasThinInstances && Ke.setMatrix("world", ge), Me._processRendering(Pe, ee, Ke, Ne.fillMode, Qe, Fe, ((ee, Me) => {
              ee || Ke.setMatrix("world", Me)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[Pe.uniqueId].nK = ge.clone(), this._previousTransformationMatrices[Pe.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), Me.skeleton && this._copyBonesTransformationMatrices(Me.skeleton.getTransformMatrices(Me), this._previousBonesTransformationMatrices[Pe.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (Me, Pe, Be) => {
          if ((Be || 0 === Pe) && Me.aJ)
            for (let fe = 0; fe < Me.aJ.length; ++fe) {
              const Pe = Me.aJ[fe],
                Be = Pe.jd(),
                Ee = Pe.getRenderingMesh();
              if (!Be) continue;
              const Ne = Ee._getInstancesRenderList(Pe._id, !!Pe.getReplacementMesh()),
                Qe = ee.getCaps().instancedArrays && (null !== Ne.visibleInstances[Pe._id] || Ee.hasThinInstances);
              if (!this.isReady(Pe, Qe)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (Me, Pe, Be, fe) => {
          let Ee;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.xd().bindAttachments(this._attachmentsFromPrePass)
          }
          if (fe.length) {
            for (ee.setColorWrite(!1), Ee = 0; Ee < fe.length; Ee++) Re(fe.data[Ee]);
            ee.setColorWrite(!0)
          }
          for (Ee = 0; Ee < Me.length; Ee++) Re(Me.data[Ee]);
          for (ee.setDepthWrite(!1), Ee = 0; Ee < Pe.length; Ee++) Re(Pe.data[Ee]);
          if (this.renderTransparentMeshes)
            for (Ee = 0; Ee < Be.length; Ee++) Re(Be.data[Ee]);
          ee.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const ee = this._scene.xd();
        return {
          width: Math.max(1, Math.floor(ee.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(ee.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(ee, Me) {
        for (let Pe = 0; Pe < ee.length; Pe++) Me[Pe] = ee[Pe];
        return Me
      }
    }
    WM.ForceGLSL = !1, WM.DEPTH_TEXTURE_TYPE = 0, WM.NORMAL_TEXTURE_TYPE = 1, WM.POSITION_TEXTURE_TYPE = 2, WM.VELOCITY_TEXTURE_TYPE = 3, WM.REFLECTIVITY_TEXTURE_TYPE = 4, WM.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, WM.VELOCITY_LINEAR_TEXTURE_TYPE = 6, WM.IRRADIANCE_TEXTURE_TYPE = 7, WM.OBJECT_ID_TEXTURE_TYPE = 8, WM.MESH_BLEND_TAG_TEXTURE_TYPE = 9, WM._SceneComponentInitialization = ee => {
      throw (0, RM.j)("GeometryBufferRendererSceneComponent")
    };
    var YM = Pe(39593);
    const TM = {
      effect: null,
      subMesh: null
    };

    function xM(ee) {
      if ("number" === typeof ee) return 1;
      if (ee instanceof Le.s) return 2;
      if (ee instanceof Le.v || ee instanceof qe.b) return 3;
      if (ee instanceof Le.x || ee instanceof qe.c) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class HM {
      populateVectorFromLinkedProperties(ee) {
        const Me = xM(ee);
        for (const Pe in this.linkedProperties) {
          const ee = this.linkedProperties[Pe],
            Be = ee.numComponents;
          if (Me < Be || ee.targetUniformComponentOffset > Me - Be) return void(1 == Be ? Ae.d.Error(`Float property ${ee.name} has an offset that is too large.`) : Ae.d.Error(`Vector${Be} property ${ee.name} won't fit in Vector${Me} or has an offset that is too large.`));
          "number" === typeof ee.value ? HM._tmpArray[ee.targetUniformComponentOffset] = ee.value : ee.value.toArray(HM._tmpArray, ee.targetUniformComponentOffset)
        }
        ee.sU(HM._tmpArray)
      }
      constructor(ee, Me) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = ee, this.numComponents = Me
      }
    }
    HM._tmpArray = [0, 0, 0, 0];
    class qM {
      constructor(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ee = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = ee, this.targetUniformName = Pe, this.defaultValue = Me, this.value = Me, this.targetUniformComponentNum = Be, this.targetUniformComponentOffset = fe, this.requiredDefine = Ee
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : xM(this.defaultValue)
      }
    }
    class zM {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(ee, Me, Pe) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = ee, this.samplerPrefix = Me, this.textureDefine = Pe
      }
    }
    class pM extends((0, mM.d)((0, dM.b)(We.b))) {}
    class cM extends(function(ee) {
      return class extends ee {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(pM)) {}
    class jM extends((0, ze.e)(cM)) {
      constructor(ee) {
        super(ee), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class sM extends((0, OM.d)(ce.e)) {}
    let hM = (() => {
        var ee, Me, Be, fe, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, we, Je, Xe, le, ye, We, Ye, Te, xe, ze, ce, te, eM, MM, PM, BM, fM, EM, NM, QM, FM, gM, dM, mM, OM, RM, uM, ZM, SM, rM, IM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, YM, xM, pM, cM, hM, tM, eP, MP, PP, BP, fP, EP, NP, QP, FP, gP, UP, KP, kP, iP, dP, mP, OP, RP, uP, ZP, SP, rP, IP, DP, bP, vP, nP, AP, aP;
        let oP, wP, JP, XP, lP, GP, VP, yP, LP, CP, WP, YP, TP, xP, HP, qP, zP, pP, cP, jP, sP, hP, tP, eB, MB, PB, BB, fB, EB, NB, QB, FB, gB, UB, KB, kB, iB, dB, mB, OB, RB, uB, ZB, SB, rB, IB, DB, bB, vB, nB, AB, aB, oB, wB, JB, XB, lB, GB, VB, yB, LB, CB, WB, YB, TB, xB, HB, qB, zB, pB, cB, jB, sB, hB, tB, ef, Mf, Pf, Bf, ff, Ef, Nf, Qf, Ff, gf, Uf, Kf, kf, df, mf, Of, Rf, uf, Zf, Sf, rf, If, Df, bf, vf, nf, Af, af, of, wf, Jf = sM,
          Xf = [],
          lf = [],
          Gf = [],
          Vf = [],
          yf = [],
          Lf = [],
          Cf = [],
          Wf = [],
          Yf = [],
          Tf = [],
          xf = [],
          Hf = [],
          qf = [],
          zf = [],
          pf = [],
          jf = [],
          sf = [],
          hf = [],
          tf = [],
          eE = [],
          ME = [],
          PE = [],
          BE = [],
          fE = [],
          EE = [],
          NE = [],
          QE = [],
          FE = [],
          gE = [],
          UE = [],
          KE = [],
          kE = [],
          iE = [],
          dE = [],
          mE = [],
          OE = [],
          RE = [],
          uE = [],
          ZE = [],
          SE = [],
          rE = [],
          IE = [],
          DE = [],
          bE = [],
          vE = [],
          nE = [],
          AE = [],
          aE = [],
          oE = [],
          wE = [],
          JE = [],
          XE = [],
          lE = [],
          GE = [],
          VE = [],
          yE = [],
          LE = [],
          CE = [],
          WE = [],
          YE = [],
          TE = [],
          xE = [],
          HE = [],
          qE = [],
          zE = [],
          pE = [],
          cE = [],
          jE = [],
          sE = [],
          hE = [],
          tE = [],
          eN = [],
          MN = [],
          PN = [],
          BN = [],
          fN = [],
          EN = [],
          NN = [],
          QN = [],
          FN = [],
          gN = [],
          UN = [],
          KN = [],
          kN = [],
          iN = [],
          dN = [],
          mN = [],
          ON = [],
          RN = [],
          uN = [],
          ZN = [],
          SN = [],
          rN = [],
          IN = [],
          DN = [],
          bN = [],
          vN = [],
          nN = [],
          AN = [],
          aN = [],
          oN = [],
          wN = [],
          JN = [],
          XN = [],
          lN = [],
          GN = [],
          VN = [],
          yN = [],
          LN = [],
          CN = [],
          WN = [],
          YN = [],
          TN = [],
          xN = [],
          HN = [],
          qN = [],
          zN = [],
          pN = [],
          cN = [],
          jN = [],
          sN = [],
          hN = [],
          tN = [],
          eQ = [],
          MQ = [],
          PQ = [],
          BQ = [],
          fQ = [],
          EQ = [],
          NQ = [],
          QQ = [],
          FQ = [],
          gQ = [],
          UQ = [],
          KQ = [],
          kQ = [],
          iQ = [],
          dQ = [],
          mQ = [],
          OQ = [],
          RQ = [],
          uQ = [],
          ZQ = [],
          SQ = [],
          rQ = [],
          IQ = [],
          DQ = [],
          bQ = [],
          vQ = [],
          nQ = [],
          AQ = [],
          aQ = [],
          oQ = [],
          wQ = [],
          JQ = [],
          XQ = [],
          lQ = [],
          GQ = [],
          VQ = [],
          yQ = [],
          LQ = [],
          CQ = [],
          WQ = [],
          YQ = [],
          TQ = [],
          xQ = [],
          HQ = [],
          qQ = [],
          zQ = [],
          pQ = [],
          cQ = [],
          jQ = [],
          sQ = [],
          hQ = [],
          tQ = [],
          eF = [],
          MF = [],
          PF = [],
          BF = [],
          fF = [],
          EF = [],
          NF = [],
          QF = [],
          FF = [],
          gF = [],
          UF = [],
          KF = [],
          kF = [],
          iF = [],
          dF = [],
          mF = [],
          OF = [],
          RF = [],
          uF = [],
          ZF = [],
          SF = [],
          rF = [],
          IF = [],
          DF = [],
          bF = [],
          vF = [],
          nF = [],
          AF = [],
          aF = [],
          oF = [];
        return ee = class extends Jf {
          get baseWeight() {
            return (0, ve.d)(this, Me, "f")
          }
          set baseWeight(ee) {
            (0, ve.g)(this, Me, ee, "f")
          }
          get baseWeightTexture() {
            return (0, ve.d)(this, Be, "f")
          }
          set baseWeightTexture(ee) {
            (0, ve.g)(this, Be, ee, "f")
          }
          get baseColor() {
            return (0, ve.d)(this, fe, "f")
          }
          set baseColor(ee) {
            (0, ve.g)(this, fe, ee, "f")
          }
          get baseColorTexture() {
            return (0, ve.d)(this, Ne, "f")
          }
          set baseColorTexture(ee) {
            (0, ve.g)(this, Ne, ee, "f")
          }
          get baseDiffuseRoughness() {
            return (0, ve.d)(this, Qe, "f")
          }
          set baseDiffuseRoughness(ee) {
            (0, ve.g)(this, Qe, ee, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, ve.d)(this, Fe, "f")
          }
          set baseDiffuseRoughnessTexture(ee) {
            (0, ve.g)(this, Fe, ee, "f")
          }
          get baseMetalness() {
            return (0, ve.d)(this, ge, "f")
          }
          set baseMetalness(ee) {
            (0, ve.g)(this, ge, ee, "f")
          }
          get baseMetalnessTexture() {
            return (0, ve.d)(this, Ue, "f")
          }
          set baseMetalnessTexture(ee) {
            (0, ve.g)(this, Ue, ee, "f")
          }
          get specularWeight() {
            return (0, ve.d)(this, Ke, "f")
          }
          set specularWeight(ee) {
            (0, ve.g)(this, Ke, ee, "f")
          }
          get specularWeightTexture() {
            return (0, ve.d)(this, ke, "f")
          }
          set specularWeightTexture(ee) {
            (0, ve.g)(this, ke, ee, "f")
          }
          get specularColor() {
            return (0, ve.d)(this, ie, "f")
          }
          set specularColor(ee) {
            (0, ve.g)(this, ie, ee, "f")
          }
          get specularColorTexture() {
            return (0, ve.d)(this, de, "f")
          }
          set specularColorTexture(ee) {
            (0, ve.g)(this, de, ee, "f")
          }
          get specularRoughness() {
            return (0, ve.d)(this, me, "f")
          }
          set specularRoughness(ee) {
            (0, ve.g)(this, me, ee, "f")
          }
          get specularRoughnessTexture() {
            return (0, ve.d)(this, Oe, "f")
          }
          set specularRoughnessTexture(ee) {
            (0, ve.g)(this, Oe, ee, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, ve.d)(this, Re, "f")
          }
          set specularRoughnessAnisotropy(ee) {
            (0, ve.g)(this, Re, ee, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, ve.d)(this, ue, "f")
          }
          set specularRoughnessAnisotropyTexture(ee) {
            (0, ve.g)(this, ue, ee, "f")
          }
          get specularIor() {
            return (0, ve.d)(this, Ze, "f")
          }
          set specularIor(ee) {
            (0, ve.g)(this, Ze, ee, "f")
          }
          get transmissionWeight() {
            return (0, ve.d)(this, Se, "f")
          }
          set transmissionWeight(ee) {
            (0, ve.g)(this, Se, ee, "f")
          }
          get transmissionWeightTexture() {
            return (0, ve.d)(this, re, "f")
          }
          set transmissionWeightTexture(ee) {
            (0, ve.g)(this, re, ee, "f")
          }
          get transmissionColor() {
            return (0, ve.d)(this, Ie, "f")
          }
          set transmissionColor(ee) {
            (0, ve.g)(this, Ie, ee, "f")
          }
          get transmissionColorTexture() {
            return (0, ve.d)(this, De, "f")
          }
          set transmissionColorTexture(ee) {
            (0, ve.g)(this, De, ee, "f")
          }
          get transmissionDepth() {
            return (0, ve.d)(this, be, "f")
          }
          set transmissionDepth(ee) {
            (0, ve.g)(this, be, ee, "f")
          }
          get transmissionDepthTexture() {
            return (0, ve.d)(this, we, "f")
          }
          set transmissionDepthTexture(ee) {
            (0, ve.g)(this, we, ee, "f")
          }
          get transmissionScatter() {
            return (0, ve.d)(this, Je, "f")
          }
          set transmissionScatter(ee) {
            (0, ve.g)(this, Je, ee, "f")
          }
          get transmissionScatterTexture() {
            return (0, ve.d)(this, Xe, "f")
          }
          set transmissionScatterTexture(ee) {
            (0, ve.g)(this, Xe, ee, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, ve.d)(this, le, "f")
          }
          set transmissionScatterAnisotropy(ee) {
            (0, ve.g)(this, le, ee, "f")
          }
          get transmissionDispersionScale() {
            return (0, ve.d)(this, ye, "f")
          }
          set transmissionDispersionScale(ee) {
            (0, ve.g)(this, ye, ee, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, ve.d)(this, We, "f")
          }
          set transmissionDispersionScaleTexture(ee) {
            (0, ve.g)(this, We, ee, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, ve.d)(this, Ye, "f")
          }
          set transmissionDispersionAbbeNumber(ee) {
            (0, ve.g)(this, Ye, ee, "f")
          }
          get subsurfaceWeight() {
            return (0, ve.d)(this, Te, "f")
          }
          set subsurfaceWeight(ee) {
            (0, ve.g)(this, Te, ee, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, ve.d)(this, xe, "f")
          }
          set subsurfaceWeightTexture(ee) {
            (0, ve.g)(this, xe, ee, "f")
          }
          get subsurfaceColor() {
            return (0, ve.d)(this, ze, "f")
          }
          set subsurfaceColor(ee) {
            (0, ve.g)(this, ze, ee, "f")
          }
          get subsurfaceColorTexture() {
            return (0, ve.d)(this, ce, "f")
          }
          set subsurfaceColorTexture(ee) {
            (0, ve.g)(this, ce, ee, "f")
          }
          get subsurfaceRadius() {
            return (0, ve.d)(this, te, "f")
          }
          set subsurfaceRadius(ee) {
            (0, ve.g)(this, te, ee, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, ve.d)(this, eM, "f")
          }
          set subsurfaceRadiusScale(ee) {
            (0, ve.g)(this, eM, ee, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, ve.d)(this, MM, "f")
          }
          set subsurfaceRadiusScaleTexture(ee) {
            (0, ve.g)(this, MM, ee, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, ve.d)(this, PM, "f")
          }
          set subsurfaceScatterAnisotropy(ee) {
            (0, ve.g)(this, PM, ee, "f")
          }
          get coatWeight() {
            return (0, ve.d)(this, BM, "f")
          }
          set coatWeight(ee) {
            (0, ve.g)(this, BM, ee, "f")
          }
          get coatWeightTexture() {
            return (0, ve.d)(this, fM, "f")
          }
          set coatWeightTexture(ee) {
            (0, ve.g)(this, fM, ee, "f")
          }
          get coatColor() {
            return (0, ve.d)(this, EM, "f")
          }
          set coatColor(ee) {
            (0, ve.g)(this, EM, ee, "f")
          }
          get coatColorTexture() {
            return (0, ve.d)(this, NM, "f")
          }
          set coatColorTexture(ee) {
            (0, ve.g)(this, NM, ee, "f")
          }
          get coatRoughness() {
            return (0, ve.d)(this, QM, "f")
          }
          set coatRoughness(ee) {
            (0, ve.g)(this, QM, ee, "f")
          }
          get coatRoughnessTexture() {
            return (0, ve.d)(this, FM, "f")
          }
          set coatRoughnessTexture(ee) {
            (0, ve.g)(this, FM, ee, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, ve.d)(this, gM, "f")
          }
          set coatRoughnessAnisotropy(ee) {
            (0, ve.g)(this, gM, ee, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, ve.d)(this, dM, "f")
          }
          set coatRoughnessAnisotropyTexture(ee) {
            (0, ve.g)(this, dM, ee, "f")
          }
          get coatIor() {
            return (0, ve.d)(this, mM, "f")
          }
          set coatIor(ee) {
            (0, ve.g)(this, mM, ee, "f")
          }
          get coatDarkening() {
            return (0, ve.d)(this, OM, "f")
          }
          set coatDarkening(ee) {
            (0, ve.g)(this, OM, ee, "f")
          }
          get coatDarkeningTexture() {
            return (0, ve.d)(this, RM, "f")
          }
          set coatDarkeningTexture(ee) {
            (0, ve.g)(this, RM, ee, "f")
          }
          get fuzzWeight() {
            return (0, ve.d)(this, uM, "f")
          }
          set fuzzWeight(ee) {
            (0, ve.g)(this, uM, ee, "f")
          }
          get fuzzWeightTexture() {
            return (0, ve.d)(this, ZM, "f")
          }
          set fuzzWeightTexture(ee) {
            (0, ve.g)(this, ZM, ee, "f")
          }
          get fuzzColor() {
            return (0, ve.d)(this, SM, "f")
          }
          set fuzzColor(ee) {
            (0, ve.g)(this, SM, ee, "f")
          }
          get fuzzColorTexture() {
            return (0, ve.d)(this, rM, "f")
          }
          set fuzzColorTexture(ee) {
            (0, ve.g)(this, rM, ee, "f")
          }
          get fuzzRoughness() {
            return (0, ve.d)(this, IM, "f")
          }
          set fuzzRoughness(ee) {
            (0, ve.g)(this, IM, ee, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, ve.d)(this, vM, "f")
          }
          set fuzzRoughnessTexture(ee) {
            (0, ve.g)(this, vM, ee, "f")
          }
          get geometryThinWalled() {
            return (0, ve.d)(this, nM, "f")
          }
          set geometryThinWalled(ee) {
            (0, ve.g)(this, nM, ee, "f")
          }
          get geometryNormalTexture() {
            return (0, ve.d)(this, AM, "f")
          }
          set geometryNormalTexture(ee) {
            (0, ve.g)(this, AM, ee, "f")
          }
          get geometryTangent() {
            return (0, ve.d)(this, aM, "f")
          }
          set geometryTangent(ee) {
            (0, ve.g)(this, aM, ee, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(ee) {
            this.geometryTangent = new Le.s(Math.cos(ee), Math.sin(ee))
          }
          get geometryTangentTexture() {
            return (0, ve.d)(this, oM, "f")
          }
          set geometryTangentTexture(ee) {
            (0, ve.g)(this, oM, ee, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, ve.d)(this, wM, "f")
          }
          set geometryCoatNormalTexture(ee) {
            (0, ve.g)(this, wM, ee, "f")
          }
          get geometryCoatTangent() {
            return (0, ve.d)(this, JM, "f")
          }
          set geometryCoatTangent(ee) {
            (0, ve.g)(this, JM, ee, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(ee) {
            this.geometryCoatTangent = new Le.s(Math.cos(ee), Math.sin(ee))
          }
          get geometryCoatTangentTexture() {
            return (0, ve.d)(this, XM, "f")
          }
          set geometryCoatTangentTexture(ee) {
            (0, ve.g)(this, XM, ee, "f")
          }
          get geometryOpacity() {
            return (0, ve.d)(this, lM, "f")
          }
          set geometryOpacity(ee) {
            (0, ve.g)(this, lM, ee, "f")
          }
          get geometryOpacityTexture() {
            return (0, ve.d)(this, GM, "f")
          }
          set geometryOpacityTexture(ee) {
            (0, ve.g)(this, GM, ee, "f")
          }
          get geometryThickness() {
            return (0, ve.d)(this, VM, "f")
          }
          set geometryThickness(ee) {
            (0, ve.g)(this, VM, ee, "f")
          }
          get geometryThicknessTexture() {
            return (0, ve.d)(this, yM, "f")
          }
          set geometryThicknessTexture(ee) {
            (0, ve.g)(this, yM, ee, "f")
          }
          get emissionLuminance() {
            return (0, ve.d)(this, LM, "f")
          }
          set emissionLuminance(ee) {
            (0, ve.g)(this, LM, ee, "f")
          }
          get emissionColor() {
            return (0, ve.d)(this, CM, "f")
          }
          set emissionColor(ee) {
            (0, ve.g)(this, CM, ee, "f")
          }
          get emissionColorTexture() {
            return (0, ve.d)(this, YM, "f")
          }
          set emissionColorTexture(ee) {
            (0, ve.g)(this, YM, ee, "f")
          }
          get thinFilmWeight() {
            return (0, ve.d)(this, xM, "f")
          }
          set thinFilmWeight(ee) {
            (0, ve.g)(this, xM, ee, "f")
          }
          get thinFilmWeightTexture() {
            return (0, ve.d)(this, pM, "f")
          }
          set thinFilmWeightTexture(ee) {
            (0, ve.g)(this, pM, ee, "f")
          }
          get thinFilmThickness() {
            return (0, ve.d)(this, cM, "f")
          }
          set thinFilmThickness(ee) {
            (0, ve.g)(this, cM, ee, "f")
          }
          get thinFilmThicknessMin() {
            return (0, ve.d)(this, hM, "f")
          }
          set thinFilmThicknessMin(ee) {
            (0, ve.g)(this, hM, ee, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, ve.d)(this, tM, "f")
          }
          set thinFilmThicknessTexture(ee) {
            (0, ve.g)(this, tM, ee, "f")
          }
          get thinFilmIor() {
            return (0, ve.d)(this, eP, "f")
          }
          set thinFilmIor(ee) {
            (0, ve.g)(this, eP, ee, "f")
          }
          get ambientOcclusionTexture() {
            return (0, ve.d)(this, MP, "f")
          }
          set ambientOcclusionTexture(ee) {
            (0, ve.g)(this, MP, ee, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(ee) {
            this._sssQuality !== ee && (this._sssQuality = ee, this.jBe(1))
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
            return (0, ve.d)(this, PP, "f")
          }
          set directIntensity(ee) {
            (0, ve.g)(this, PP, ee, "f")
          }
          get environmentIntensity() {
            return (0, ve.d)(this, BP, "f")
          }
          set environmentIntensity(ee) {
            (0, ve.g)(this, BP, ee, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, ve.d)(this, fP, "f")
          }
          set useSpecularWeightFromTextureAlpha(ee) {
            (0, ve.g)(this, fP, ee, "f")
          }
          get forceAlphaTest() {
            return (0, ve.d)(this, EP, "f")
          }
          set forceAlphaTest(ee) {
            (0, ve.g)(this, EP, ee, "f")
          }
          get alphaCutOff() {
            return (0, ve.d)(this, NP, "f")
          }
          set alphaCutOff(ee) {
            (0, ve.g)(this, NP, ee, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, ve.d)(this, QP, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(ee) {
            (0, ve.g)(this, QP, ee, "f")
          }
          get useAmbientInGrayScale() {
            return (0, ve.d)(this, FP, "f")
          }
          set useAmbientInGrayScale(ee) {
            (0, ve.g)(this, FP, ee, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(qe.b.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === Ee.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(ee) {
            ee !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? Ee.b.LIGHTFALLOFF_PHYSICAL : Ee.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === Ee.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(ee) {
            ee !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? Ee.b.LIGHTFALLOFF_GLTF : Ee.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, ve.d)(this, gP, "f")
          }
          set useObjectSpaceNormalMap(ee) {
            (0, ve.g)(this, gP, ee, "f")
          }
          get useParallax() {
            return (0, ve.d)(this, UP, "f")
          }
          set useParallax(ee) {
            (0, ve.g)(this, UP, ee, "f")
          }
          get useParallaxOcclusion() {
            return (0, ve.d)(this, KP, "f")
          }
          set useParallaxOcclusion(ee) {
            (0, ve.g)(this, KP, ee, "f")
          }
          get parallaxScaleBias() {
            return (0, ve.d)(this, kP, "f")
          }
          set parallaxScaleBias(ee) {
            (0, ve.g)(this, kP, ee, "f")
          }
          get disableLighting() {
            return (0, ve.d)(this, iP, "f")
          }
          set disableLighting(ee) {
            (0, ve.g)(this, iP, ee, "f")
          }
          get forceIrradianceInFragment() {
            return (0, ve.d)(this, dP, "f")
          }
          set forceIrradianceInFragment(ee) {
            (0, ve.g)(this, dP, ee, "f")
          }
          get maxSimultaneousLights() {
            return (0, ve.d)(this, mP, "f")
          }
          set maxSimultaneousLights(ee) {
            (0, ve.g)(this, mP, ee, "f")
          }
          get invertNormalMapX() {
            return (0, ve.d)(this, OP, "f")
          }
          set invertNormalMapX(ee) {
            (0, ve.g)(this, OP, ee, "f")
          }
          get invertNormalMapY() {
            return (0, ve.d)(this, RP, "f")
          }
          set invertNormalMapY(ee) {
            (0, ve.g)(this, RP, ee, "f")
          }
          get twoSidedLighting() {
            return (0, ve.d)(this, uP, "f")
          }
          set twoSidedLighting(ee) {
            (0, ve.g)(this, uP, ee, "f")
          }
          get useAlphaFresnel() {
            return (0, ve.d)(this, ZP, "f")
          }
          set useAlphaFresnel(ee) {
            (0, ve.g)(this, ZP, ee, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, ve.d)(this, SP, "f")
          }
          set useLinearAlphaFresnel(ee) {
            (0, ve.g)(this, SP, ee, "f")
          }
          get environmentBRDFTexture() {
            return (0, ve.d)(this, rP, "f")
          }
          set environmentBRDFTexture(ee) {
            (0, ve.g)(this, rP, ee, "f")
          }
          get forceNormalForward() {
            return (0, ve.d)(this, IP, "f")
          }
          set forceNormalForward(ee) {
            (0, ve.g)(this, IP, ee, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, ve.d)(this, DP, "f")
          }
          set enableSpecularAntiAliasing(ee) {
            (0, ve.g)(this, DP, ee, "f")
          }
          get useHorizonOcclusion() {
            return (0, ve.d)(this, bP, "f")
          }
          set useHorizonOcclusion(ee) {
            (0, ve.g)(this, bP, ee, "f")
          }
          get useRadianceOcclusion() {
            return (0, ve.d)(this, vP, "f")
          }
          set useRadianceOcclusion(ee) {
            (0, ve.g)(this, vP, ee, "f")
          }
          get unlit() {
            return (0, ve.d)(this, nP, "f")
          }
          set unlit(ee) {
            (0, ve.g)(this, nP, ee, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, ve.d)(this, AP, "f")
          }
          set applyDecalMapAfterDetailMap(ee) {
            (0, ve.g)(this, AP, ee, "f")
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
            this._refractionHighQualityBlur !== ee && (this._refractionHighQualityBlur = ee, this.jBe(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(ee) {
            this._realTimeFiltering = ee, this.jBe(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(ee) {
            this._realTimeFilteringQuality = ee, this.jBe(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(ee) {
            this._fuzzSampleNumber = ee, this.jBe(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, ve.d)(this, aP, "f")
          }
          set debugMode(ee) {
            (0, ve.g)(this, aP, ee, "f")
          }
          constructor(Pe, ne) {
            super(Pe, ne, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ee.ForceGLSL), Me.set(this, ((0, ve.m)(this, Xf), (0, ve.m)(this, lf, void 0))), this._baseWeight = ((0, ve.m)(this, Gf), new qM("base_weight", 1, "vBaseWeight", 1)), Be.set(this, (0, ve.m)(this, Vf, void 0)), this._baseWeightTexture = ((0, ve.m)(this, yf), new zM("base_weight", "baseWeight", "BASE_WEIGHT")), fe.set(this, (0, ve.m)(this, Lf, void 0)), this._baseColor = ((0, ve.m)(this, Cf), new qM("base_color", qe.b.White(), "vBaseColor", 4)), Ne.set(this, (0, ve.m)(this, Wf, void 0)), this._baseColorTexture = ((0, ve.m)(this, Yf), new zM("base_color", "baseColor", "BASE_COLOR")), Qe.set(this, (0, ve.m)(this, Tf, void 0)), this._baseDiffuseRoughness = ((0, ve.m)(this, xf), new qM("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), Fe.set(this, (0, ve.m)(this, Hf, void 0)), this._baseDiffuseRoughnessTexture = ((0, ve.m)(this, qf), new zM("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), ge.set(this, (0, ve.m)(this, zf, void 0)), this._baseMetalness = ((0, ve.m)(this, pf), new qM("base_metalness", 0, "vReflectanceInfo", 4, 0)), Ue.set(this, (0, ve.m)(this, jf, void 0)), this._baseMetalnessTexture = ((0, ve.m)(this, sf), new zM("base_metalness", "baseMetalness", "BASE_METALNESS")), Ke.set(this, (0, ve.m)(this, hf, void 0)), this._specularWeight = ((0, ve.m)(this, tf), new qM("specular_weight", 1, "vReflectanceInfo", 4, 3)), ke.set(this, (0, ve.m)(this, eE, void 0)), this._specularWeightTexture = ((0, ve.m)(this, ME), new zM("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), ie.set(this, (0, ve.m)(this, PE, void 0)), this._specularColor = ((0, ve.m)(this, BE), new qM("specular_color", qe.b.White(), "vSpecularColor", 4)), de.set(this, (0, ve.m)(this, fE, void 0)), this._specularColorTexture = ((0, ve.m)(this, EE), new zM("specular_color", "specularColor", "SPECULAR_COLOR")), me.set(this, (0, ve.m)(this, NE, void 0)), this._specularRoughness = ((0, ve.m)(this, QE), new qM("specular_roughness", .3, "vReflectanceInfo", 4, 1)), Oe.set(this, (0, ve.m)(this, FE, void 0)), this._specularRoughnessTexture = ((0, ve.m)(this, gE), new zM("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), Re.set(this, (0, ve.m)(this, UE, void 0)), this._specularRoughnessAnisotropy = ((0, ve.m)(this, KE), new qM("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), ue.set(this, (0, ve.m)(this, kE, void 0)), this._specularRoughnessAnisotropyTexture = ((0, ve.m)(this, iE), new zM("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), Ze.set(this, (0, ve.m)(this, dE, void 0)), this._specularIor = ((0, ve.m)(this, mE), new qM("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), Se.set(this, (0, ve.m)(this, OE, void 0)), this._transmissionWeight = ((0, ve.m)(this, RE), new qM("transmission_weight", 0, "vTransmissionWeight", 1)), re.set(this, (0, ve.m)(this, uE, void 0)), this._transmissionWeightTexture = ((0, ve.m)(this, ZE), new zM("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), Ie.set(this, (0, ve.m)(this, SE, void 0)), this._transmissionColor = ((0, ve.m)(this, rE), new qM("transmission_color", qe.b.White(), "vTransmissionColor", 3, 0)), De.set(this, (0, ve.m)(this, IE, void 0)), this._transmissionColorTexture = ((0, ve.m)(this, DE), new zM("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), be.set(this, (0, ve.m)(this, bE, void 0)), this._transmissionDepth = ((0, ve.m)(this, vE), new qM("transmission_depth", 0, "vTransmissionDepth", 1, 0)), we.set(this, (0, ve.m)(this, nE, void 0)), this._transmissionDepthTexture = ((0, ve.m)(this, AE), new zM("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), Je.set(this, (0, ve.m)(this, aE, void 0)), this._transmissionScatter = ((0, ve.m)(this, oE), new qM("transmission_scatter", qe.b.Black(), "vTransmissionScatter", 3, 0)), Xe.set(this, (0, ve.m)(this, wE, void 0)), this._transmissionScatterTexture = ((0, ve.m)(this, JE), new zM("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), le.set(this, (0, ve.m)(this, XE, void 0)), this._transmissionScatterAnisotropy = ((0, ve.m)(this, lE), new qM("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), ye.set(this, (0, ve.m)(this, GE, void 0)), this._transmissionDispersionScale = ((0, ve.m)(this, VE), new qM("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), We.set(this, (0, ve.m)(this, yE, void 0)), this._transmissionDispersionScaleTexture = ((0, ve.m)(this, LE), new zM("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), Ye.set(this, (0, ve.m)(this, CE, void 0)), this._transmissionDispersionAbbeNumber = ((0, ve.m)(this, WE), new qM("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), Te.set(this, (0, ve.m)(this, YE, void 0)), this._subsurfaceWeight = ((0, ve.m)(this, TE), new qM("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), xe.set(this, (0, ve.m)(this, xE, void 0)), this._subsurfaceWeightTexture = ((0, ve.m)(this, HE), new zM("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), ze.set(this, (0, ve.m)(this, qE, void 0)), this._subsurfaceColor = ((0, ve.m)(this, zE), new qM("subsurface_color", new qe.b(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), ce.set(this, (0, ve.m)(this, pE, void 0)), this._subsurfaceColorTexture = ((0, ve.m)(this, cE), new zM("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), te.set(this, (0, ve.m)(this, jE, void 0)), this._subsurfaceRadius = ((0, ve.m)(this, sE), new qM("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), eM.set(this, (0, ve.m)(this, hE, void 0)), this._subsurfaceRadiusScale = ((0, ve.m)(this, tE), new qM("subsurface_radius_scale", new qe.b(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), MM.set(this, (0, ve.m)(this, eN, void 0)), this._subsurfaceRadiusScaleTexture = ((0, ve.m)(this, MN), new zM("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), PM.set(this, (0, ve.m)(this, PN, void 0)), this._subsurfaceScatterAnisotropy = ((0, ve.m)(this, BN), new qM("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), BM.set(this, (0, ve.m)(this, fN, void 0)), this._coatWeight = ((0, ve.m)(this, EN), new qM("coat_weight", 0, "vCoatWeight", 1, 0)), fM.set(this, (0, ve.m)(this, NN, void 0)), this._coatWeightTexture = ((0, ve.m)(this, QN), new zM("coat_weight", "coatWeight", "COAT_WEIGHT")), EM.set(this, (0, ve.m)(this, FN, void 0)), this._coatColor = ((0, ve.m)(this, gN), new qM("coat_color", qe.b.White(), "vCoatColor", 3, 0)), NM.set(this, (0, ve.m)(this, UN, void 0)), this._coatColorTexture = ((0, ve.m)(this, KN), new zM("coat_color", "coatColor", "COAT_COLOR")), QM.set(this, (0, ve.m)(this, kN, void 0)), this._coatRoughness = ((0, ve.m)(this, iN), new qM("coat_roughness", 0, "vCoatRoughness", 1, 0)), FM.set(this, (0, ve.m)(this, dN, void 0)), this._coatRoughnessTexture = ((0, ve.m)(this, mN), new zM("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), gM.set(this, (0, ve.m)(this, ON, void 0)), this._coatRoughnessAnisotropy = ((0, ve.m)(this, RN), new qM("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), dM.set(this, (0, ve.m)(this, uN, void 0)), this._coatRoughnessAnisotropyTexture = ((0, ve.m)(this, ZN), new zM("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), mM.set(this, (0, ve.m)(this, SN, void 0)), this._coatIor = ((0, ve.m)(this, rN), new qM("coat_ior", 1.5, "vCoatIor", 1, 0)), OM.set(this, (0, ve.m)(this, IN, void 0)), this._coatDarkening = ((0, ve.m)(this, DN), new qM("coat_darkening", 1, "vCoatDarkening", 1, 0)), RM.set(this, (0, ve.m)(this, bN, void 0)), this._coatDarkeningTexture = ((0, ve.m)(this, vN), new zM("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, uM.set(this, (0, ve.m)(this, nN, void 0)), this._fuzzWeight = ((0, ve.m)(this, AN), new qM("fuzz_weight", 0, "vFuzzWeight", 1, 0)), ZM.set(this, (0, ve.m)(this, aN, void 0)), this._fuzzWeightTexture = ((0, ve.m)(this, oN), new zM("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), SM.set(this, (0, ve.m)(this, wN, void 0)), this._fuzzColor = ((0, ve.m)(this, JN), new qM("fuzz_color", qe.b.White(), "vFuzzColor", 3, 0)), rM.set(this, (0, ve.m)(this, XN, void 0)), this._fuzzColorTexture = ((0, ve.m)(this, lN), new zM("fuzz_color", "fuzzColor", "FUZZ_COLOR")), IM.set(this, (0, ve.m)(this, GN, void 0)), this._fuzzRoughness = ((0, ve.m)(this, VN), new qM("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), vM.set(this, (0, ve.m)(this, yN, void 0)), this._fuzzRoughnessTexture = ((0, ve.m)(this, LN), new zM("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), nM.set(this, (0, ve.m)(this, CN, void 0)), this._geometryThinWalled = ((0, ve.m)(this, WN), new qM("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), AM.set(this, (0, ve.m)(this, YN, void 0)), this._geometryNormalTexture = ((0, ve.m)(this, TN), new zM("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), aM.set(this, (0, ve.m)(this, xN, void 0)), this._geometryTangent = ((0, ve.m)(this, HN), new qM("geometry_tangent", new Le.s(1, 0), "vSpecularAnisotropy", 3, 0)), oM.set(this, (0, ve.m)(this, qN, void 0)), this._geometryTangentTexture = ((0, ve.m)(this, zN), new zM("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), wM.set(this, (0, ve.m)(this, pN, void 0)), this._geometryCoatNormalTexture = ((0, ve.m)(this, cN), new zM("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), JM.set(this, (0, ve.m)(this, jN, void 0)), this._geometryCoatTangent = ((0, ve.m)(this, sN), new qM("geometry_coat_tangent", new Le.s(1, 0), "vGeometryCoatTangent", 2, 0)), XM.set(this, (0, ve.m)(this, hN, void 0)), this._geometryCoatTangentTexture = ((0, ve.m)(this, tN), new zM("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), lM.set(this, (0, ve.m)(this, eQ, void 0)), this._geometryOpacity = ((0, ve.m)(this, MQ), new qM("geometry_opacity", 1, "vBaseColor", 4, 3)), GM.set(this, (0, ve.m)(this, PQ, void 0)), this._geometryOpacityTexture = ((0, ve.m)(this, BQ), new zM("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), VM.set(this, (0, ve.m)(this, fQ, void 0)), this._geometryThickness = ((0, ve.m)(this, EQ), new qM("geometry_thickness", 0, "vGeometryThickness", 1, 0)), yM.set(this, (0, ve.m)(this, NQ, void 0)), this._geometryThicknessTexture = ((0, ve.m)(this, QQ), new zM("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), LM.set(this, (0, ve.m)(this, FQ, void 0)), this._emissionLuminance = ((0, ve.m)(this, gQ), new qM("emission_luminance", 1, "vLightingIntensity", 4, 1)), CM.set(this, (0, ve.m)(this, UQ, void 0)), this._emissionColor = ((0, ve.m)(this, KQ), new qM("emission_color", qe.b.Black(), "vEmissionColor", 3)), YM.set(this, (0, ve.m)(this, kQ, void 0)), this._emissionColorTexture = ((0, ve.m)(this, iQ), new zM("emission_color", "emissionColor", "EMISSION_COLOR")), xM.set(this, (0, ve.m)(this, dQ, void 0)), this._thinFilmWeight = ((0, ve.m)(this, mQ), new qM("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), pM.set(this, (0, ve.m)(this, OQ, void 0)), this._thinFilmWeightTexture = ((0, ve.m)(this, RQ), new zM("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), cM.set(this, (0, ve.m)(this, uQ, void 0)), this._thinFilmThickness = ((0, ve.m)(this, ZQ), new qM("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), hM.set(this, (0, ve.m)(this, SQ, void 0)), this._thinFilmThicknessMin = ((0, ve.m)(this, rQ), new qM("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), tM.set(this, (0, ve.m)(this, IQ, void 0)), this._thinFilmThicknessTexture = ((0, ve.m)(this, DQ), new zM("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), eP.set(this, (0, ve.m)(this, bQ, void 0)), this._thinFilmIor = ((0, ve.m)(this, vQ), new qM("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), MP.set(this, (0, ve.m)(this, nQ, void 0)), this._ambientOcclusionTexture = ((0, ve.m)(this, AQ), new zM("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = ee.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, PP.set(this, (0, ve.m)(this, aQ, 1)), BP.set(this, ((0, ve.m)(this, oQ), (0, ve.m)(this, wQ, 1))), fP.set(this, ((0, ve.m)(this, JQ), (0, ve.m)(this, XQ, !1))), EP.set(this, ((0, ve.m)(this, lQ), (0, ve.m)(this, GQ, !1))), NP.set(this, ((0, ve.m)(this, VQ), (0, ve.m)(this, yQ, .4))), QP.set(this, ((0, ve.m)(this, LQ), (0, ve.m)(this, CQ, !1))), FP.set(this, ((0, ve.m)(this, WQ), (0, ve.m)(this, YQ, !1))), gP.set(this, ((0, ve.m)(this, TQ), (0, ve.m)(this, xQ, !1))), UP.set(this, ((0, ve.m)(this, HQ), (0, ve.m)(this, qQ, !1))), KP.set(this, ((0, ve.m)(this, zQ), (0, ve.m)(this, pQ, !1))), kP.set(this, ((0, ve.m)(this, cQ), (0, ve.m)(this, jQ, .05))), iP.set(this, ((0, ve.m)(this, sQ), (0, ve.m)(this, hQ, !1))), dP.set(this, ((0, ve.m)(this, tQ), (0, ve.m)(this, eF, !1))), mP.set(this, ((0, ve.m)(this, MF), (0, ve.m)(this, PF, 4))), OP.set(this, ((0, ve.m)(this, BF), (0, ve.m)(this, fF, !1))), RP.set(this, ((0, ve.m)(this, EF), (0, ve.m)(this, NF, !1))), uP.set(this, ((0, ve.m)(this, QF), (0, ve.m)(this, FF, !1))), ZP.set(this, ((0, ve.m)(this, gF), (0, ve.m)(this, UF, !1))), SP.set(this, ((0, ve.m)(this, KF), (0, ve.m)(this, kF, !1))), rP.set(this, ((0, ve.m)(this, iF), (0, ve.m)(this, dF, null))), IP.set(this, ((0, ve.m)(this, mF), (0, ve.m)(this, OF, !1))), DP.set(this, ((0, ve.m)(this, RF), (0, ve.m)(this, uF, !1))), bP.set(this, ((0, ve.m)(this, ZF), (0, ve.m)(this, SF, !0))), vP.set(this, ((0, ve.m)(this, rF), (0, ve.m)(this, IF, !0))), nP.set(this, ((0, ve.m)(this, DF), (0, ve.m)(this, bF, !1))), AP.set(this, ((0, ve.m)(this, vF), (0, ve.m)(this, nF, !1))), this._lightingInfos = ((0, ve.m)(this, AF), new Le.x(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = Ee.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new ae.g(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, aP.set(this, (0, ve.m)(this, aF, 0)), this.debugLimit = ((0, ve.m)(this, oF), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = Ee.b.MATERIAL_OPAQUE, this.oW() && !this.oW()?.xd().isWebGPU && this.oW().xd().Sm < 2 && Ae.d.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), ee._noiseTextures[this.oW().uniqueId] || (ee._noiseTextures[this.oW().uniqueId] = new oe.d(bM.f.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.oW(), !1, !0, 1), this.oW().zW.addOnce((() => {
              ee._noiseTextures[this.oW().uniqueId]?.dispose(), delete ee._noiseTextures[this.oW().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), je.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), je.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = Ve(this.oW()), this._environmentFuzzBRDFTexture = Ge(this.oW()), this.prePassConfiguration = new He.d, this._propertyList = {};
            for (const ee of Object.getOwnPropertyNames(this)) {
              const Me = this[ee];
              Me instanceof qM && (this._propertyList[ee] = Me)
            }
            Object.keys(this._propertyList).forEach((ee => {
              const Me = this._propertyList[ee];
              let Pe = this._uniformsList[Me.targetUniformName];
              Pe ? Pe.numComponents !== Me.targetUniformComponentNum ? Ae.d.Error(`Uniform ${Me.targetUniformName} already exists of size ${Pe.numComponents}, but trying to set it to ${Me.targetUniformComponentNum}.`) : Pe.requiredDefine !== Me.requiredDefine && (Pe.requiredDefine = void 0) : (Pe = new HM(Me.targetUniformName, Me.targetUniformComponentNum), Pe.requiredDefine = Me.requiredDefine, this._uniformsList[Me.targetUniformName] = Pe), "" === Pe.firstLinkedKey && (Pe.firstLinkedKey = Me.name), Pe.linkedProperties[Me.name] = Me
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const ee of Object.getOwnPropertyNames(this)) {
              const Me = this[ee];
              Me instanceof zM && (this._samplersList[ee] = Me)
            }
            for (const ee in this._samplersList) {
              const Me = this._samplersList[ee].textureDefine;
              this._samplerDefines[Me] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[Me + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[Me + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(je.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(je.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
            return this._hasAlphaChannel() && this._transparencyMode !== Ee.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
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
          clone(Me) {
            let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const fe = DM.e.Clone((() => new ee(Me, this.oW())), this, {
              cloneTexturesOnlyOnce: Pe
            });
            return fe.id = Me, fe.name = Me, this.stencil.copyTo(fe.stencil), this._clonePlugins(fe, Be), fe
          }
          serialize() {
            const ee = super.serialize();
            return ee.customType = "BABYLON.OpenPBRMaterial", ee
          }
          static Parse(Me, Pe, Be) {
            const fe = DM.e.Parse((() => new ee(Me.name, Pe)), Me, Pe, Be);
            return Me.stencil && fe.stencil.parse(Me.stencil, Pe, Be), Ee.b._ParsePlugins(Me, fe, Pe, Be), fe
          }
          forceCompilation(ee, Me, Pe) {
            const Be = {
              clipPlane: !1,
              useInstances: !1,
              ...Pe
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const Pe = new jM({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                fe = this._prepareEffect(ee, ee, Pe, void 0, void 0, Be.useInstances, Be.clipPlane);
              this._onEffectCreatedObservable && (TM.effect = fe, TM.subMesh = null, this._onEffectCreatedObservable.notifyObservers(TM)), fe.isReady() ? Me && Me(this) : fe.onCompileObservable.add((() => {
                Me && Me(this)
              }))
            })()
          }
          isReadyForSubMesh(Me, Pe, Be) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const fe = Pe._drawWrapper;
            if (fe.effect && this.isFrozen && fe._wasPreviouslyReady && fe._wasPreviouslyUsingInstances === Be) return !0;
            Pe.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), Pe.materialDefines = new jM({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const Ee = Pe.materialDefines;
            if (this._isReadyForSubMesh(Pe)) return !0;
            const Ne = this.oW(),
              Qe = Ne.xd();
            if (Ee._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ne.texturesEnabled)) {
              for (const ee in this._samplersList) {
                const Me = this._samplersList[ee];
                if (Me.value && !Me.value.isReadyOrNotBlocking()) return !1
              }
              const Me = this._getRadianceTexture();
              if (Me && je.e.ReflectionTextureEnabled) {
                if (!Me.isReadyOrNotBlocking()) return !1;
                if (Me.irradianceTexture) {
                  if (!Me.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!Me.sphericalPolynomial && Me.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && je.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && je.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && je.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (ee._noiseTextures[Ne.uniqueId] && !ee._noiseTextures[Ne.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = Ee, this._eventInfo.subMesh = Pe, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (Ee._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (Ee.AREALIGHTUSED)
              for (let ee = 0; ee < Me.lightSources.length; ee++)
                if (!Me.lightSources[ee]._isReady()) return !1;
            if (Qe.getCaps().standardDerivatives || Me.isVerticesDataPresent(Ce.k.NormalKind) || (Me.createNormals(!0), Ae.d.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + Me.name)), !(0, he.e)(Ne, Me, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const Fe = Pe.effect,
              ge = Ee._areLightsDisposed,
              Ue = this._prepareEffect(Me, Pe.getRenderingMesh(), Ee, this.onCompiled, this.onError, Be, null);
            let Ke = !1;
            if (Ue)
              if (this._onEffectCreatedObservable && (TM.effect = Ue, TM.subMesh = Pe, this._onEffectCreatedObservable.notifyObservers(TM)), this.allowShaderHotSwapping && Fe && !Ue.isReady()) {
                if (Ee.markAsUnprocessed(), Ke = this.isFrozen, ge) return Ee._areLightsDisposed = !0, !1
              } else Ne.resetCachedMaterial(), Pe.setEffect(Ue, Ee, this._materialContext);
            return !(!Pe.effect || !Pe.effect.isReady()) && (Ee._renderId = Ne.getRenderId(), fe._wasPreviouslyReady = !Ke, fe._wasPreviouslyUsingInstances = !!Be, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const ee = this._uniformBuffer;
            ee.addUniform("vTangentSpaceParams", 2), ee.addUniform("vLightingIntensity", 4), ee.addUniform("pointSize", 1), ee.addUniform("vDebugMode", 2), ee.addUniform("renderTargetSize", 2), ee.addUniform("cameraInfo", 4), ee.addUniform("vTextureRepetitionHexTilingParams", 4), ee.addUniform("backgroundRefractionMatrix", 16), ee.addUniform("vBackgroundRefractionInfos", 3), (0, he.ob)(ee, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((Me => {
              ee.addUniform(Me.name, Me.numComponents)
            })), Object.values(this._samplersList).forEach((Me => {
              ee.addUniform(Me.samplerInfoName, 2), ee.addUniform(Me.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(ee, Me, Pe, Be) {
            if (0 === this.geometryThickness) ee.updateFloat("vGeometryThickness", 0);
            else {
              Be.getRenderingMesh().getWorldMatrix().decompose(Le.o.qd[0]);
              const Me = Math.max(Math.abs(Le.o.qd[0].x), Math.abs(Le.o.qd[0].y), Math.abs(Le.o.qd[0].z));
              ee.updateFloat("vGeometryThickness", this.geometryThickness * Me)
            }
          }
          bindForSubMesh(Me, Pe, Be) {
            const fe = this.oW(),
              Ee = Be.materialDefines;
            if (!Ee) return;
            const Ne = Be.effect;
            if (!Ne) return;
            this._activeEffect = Ne, Pe.getMeshUniformBuffer().bindToEffect(Ne, "Mesh"), Pe.transferToEffect(Me);
            const Qe = fe.xd();
            this._uniformBuffer.bindToEffect(Ne, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fe, Pe, Me, this.isFrozen), iM.b.Bind(Qe.currentRenderPassId, this._activeEffect, Pe, Me, this);
            const Fe = fe.activeCamera;
            Fe ? this._uniformBuffer.updateFloat4("cameraInfo", Fe.minZ, Fe.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const ge = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ge[0], ge[1], ge[2], ge[3]), this._eventInfo.subMesh = Be, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Ee.OBJECTSPACE_NORMALMAP && (Me.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const Ue = this._mustRebind(fe, Ne, Be, Pe.visibility),
              Ke = Qe._features.needToAlwaysBindUniformBuffers;
            (0, he.h)(Pe, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, KM.b)(this._activeEffect, this._vertexPullingMetadata);
            const ke = this._uniformBuffer;
            if (Ue) {
              this.bindViewProjection(Ne);
              const Me = this._getRadianceTexture();
              if (!ke.useUbo || !this.isFrozen || !ke.isSync || Be._drawWrapper._forceRebindOnNextCall) {
                if (fe.texturesEnabled) {
                  for (const ee in this._samplersList) {
                    const Me = this._samplersList[ee];
                    Me.value && (ke.updateFloat2(Me.samplerInfoName, Me.value.coordinatesIndex, Me.value.level), (0, he.y)(Me.value, ke, Me.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (fe._mirroredCameraPosition ? ke.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : ke.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, he.l)(fe, Ee, ke, qe.b.White(), Me, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && ke.updateFloat("pointSize", this.pointSize);
                const ee = this._uniformsArray;
                for (let Me = 0, Pe = ee.length; Me < Pe; Me++) {
                  const Pe = ee[Me];
                  (void 0 === Pe.requiredDefine || Ee[Pe.requiredDefine]) && (4 === Pe.numComponents ? (Pe.populateVectorFromLinkedProperties(Le.o.Vector4[0]), ke.updateVector4(Pe.name, Le.o.Vector4[0])) : 3 === Pe.numComponents ? (Pe.populateVectorFromLinkedProperties(Le.o.qd[0]), ke.updateVector3(Pe.name, Le.o.qd[0])) : 2 === Pe.numComponents ? (Pe.populateVectorFromLinkedProperties(Le.o.Vector2[0]), ke.updateFloat2(Pe.name, Le.o.Vector2[0].x, Le.o.Vector2[0].y)) : 1 === Pe.numComponents && ke.updateFloat(Pe.name, Pe.linkedProperties[Pe.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * fe.environmentIntensity, this._lightingInfos.w = 1, ke.updateVector4("vLightingIntensity", this._lightingInfos), ke.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (fe.texturesEnabled) {
                for (const ee in this._samplersList) {
                  const Me = this._samplersList[ee];
                  Me.value && ke.setTexture(Me.samplerName, Me.value)
                }
                if ((0, he.n)(fe, Ee, ke, Me, this.realTimeFiltering), Ee.ENVIRONMENTBRDF && ke.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), Ee.FUZZENVIRONMENTBRDF && ke.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), Ee.REFRACTED_BACKGROUND && (ke.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), ke.pMe("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), Le.o.qd[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), ke.updateVector3("vBackgroundRefractionInfos", Le.o.qd[1])), (Ee.ANISOTROPIC || Ee.FUZZ || Ee.REFRACTED_BACKGROUND || Ee.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && ke.setTexture("blueNoiseSampler", ee._noiseTextures[this.oW().uniqueId]), Ee.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const ee = this.sssIrradianceTexture.getSize().width,
                    Me = this.sssIrradianceTexture.getSize().height;
                  ke.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), ke.setTexture("sceneDepthSampler", this.sssDepthTexture), ke.updateFloat2("renderTargetSize", ee, Me)
                }
              }
              this.oW().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(Pe) && this.oW().depthPeelingRenderer.bind(Ne), this._eventInfo.subMesh = Be, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, UM.e)(this._activeEffect, this, fe), this.bindEyePosition(Ne)
            } else Ke && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, fe, fe.xd(), Be), !Ue && this.isFrozen && !Ke || !fe.lightsEnabled || this._disableLighting || (0, he.o)(fe, Pe, this._activeEffect, Ee, this._maxSimultaneousLights), !Ue && this.isFrozen || (this.bindView(Ne), (0, he.j)(fe, Pe, this._activeEffect, !0), Ee.NUM_MORPH_INFLUENCERS && (0, he.t)(Pe, this._activeEffect), Ee.BAKED_VERTEX_ANIMATION_TEXTURE && Pe.bakedVertexAnimationManager?.bind(Ne, Ee.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, he.r)(Ee, this._activeEffect, fe)), this._afterBind(Pe, this._activeEffect, Be), ke.update()
          }
          getAnimatables() {
            const ee = super.getAnimatables();
            for (const Me in this._samplersList) {
              const Pe = this._samplersList[Me];
              Pe.value && Pe.value.animations && Pe.value.animations.length > 0 && ee.push(Pe.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && ee.push(this._radianceTexture), ee
          }
          getActiveTextures() {
            const ee = super.getActiveTextures();
            for (const Me in this._samplersList) {
              const Pe = this._samplersList[Me];
              Pe.value && ee.push(Pe.value)
            }
            return this._radianceTexture && ee.push(this._radianceTexture), ee
          }
          hasTexture(ee) {
            if (super.hasTexture(ee)) return !0;
            for (const Me in this._samplersList) {
              if (this._samplersList[Me].value === ee) return !0
            }
            return this._radianceTexture === ee
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(ee, Me) {
            if (this._breakShaderLoadedCheck = !0, Me) {
              this._environmentBRDFTexture && this.oW().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.oW().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const ee in this._samplersList) {
                const Me = this._samplersList[ee];
                Me.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(ee, Me)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.oW().environmentTexture
          }
          _prepareEffect(Me, Pe, Be) {
            let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              Qe = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(Me, Pe, Be, Ne, Qe), !Be.isDirty) return null;
            Be.markAsProcessed();
            const Fe = this.oW().xd(),
              ge = new se.d;
            let Ue = 0;
            Be.USESPHERICALINVERTEX && ge.addFallback(Ue++, "USESPHERICALINVERTEX"), Be.FOG && ge.addFallback(Ue, "FOG"), Be.SPECULARAA && ge.addFallback(Ue, "SPECULARAA"), Be.POINTSIZE && ge.addFallback(Ue, "POINTSIZE"), Be.LOGARITHMICDEPTH && ge.addFallback(Ue, "LOGARITHMICDEPTH"), Be.PARALLAX && ge.addFallback(Ue, "PARALLAX"), Be.PARALLAX_RHS && ge.addFallback(Ue, "PARALLAX_RHS"), Be.PARALLAXOCCLUSION && ge.addFallback(Ue++, "PARALLAXOCCLUSION"), Be.ENVIRONMENTBRDF && ge.addFallback(Ue++, "ENVIRONMENTBRDF"), Be.TANGENT && ge.addFallback(Ue++, "TANGENT"), Ue = (0, he.B)(Be, ge, this._maxSimultaneousLights, Ue), Be.SPECULARTERM && ge.addFallback(Ue++, "SPECULARTERM"), Be.USESPHERICALFROMREFLECTIONMAP && ge.addFallback(Ue++, "USESPHERICALFROMREFLECTIONMAP"), Be.USEIRRADIANCEMAP && ge.addFallback(Ue++, "USEIRRADIANCEMAP"), Be.NORMAL && ge.addFallback(Ue++, "NORMAL"), Be.VERTEXCOLOR && ge.addFallback(Ue++, "VERTEXCOLOR"), Be.MORPHTARGETS && ge.addFallback(Ue++, "MORPHTARGETS"), Be.MULTIVIEW && ge.addFallback(0, "MULTIVIEW");
            const Ke = [Ce.k.PositionKind];
            Be.NORMAL && Ke.push(Ce.k.NormalKind), Be.TANGENT && Ke.push(Ce.k.TangentKind);
            for (let ee = 1; ee <= 6; ++ee) Be["UV" + ee] && Ke.push(`uv${1===ee?"":ee}`);
            Be.VERTEXCOLOR && Ke.push(Ce.k.ColorKind), (0, he.H)(Ke, Me, Be, ge), (0, he.I)(Ke, Be), (0, he.K)(Ke, Me, Be), (0, he.E)(Ke, Me, Be);
            let ke = "openpbr";
            const ie = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const ee in this._uniformsList) ie.push(ee);
            const de = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            Be.FUZZENVIRONMENTBRDF && de.push("environmentFuzzBrdfSampler"), Be.REFRACTED_BACKGROUND && de.push("backgroundRefractionSampler"), (Be.ANISOTROPIC || Be.FUZZ || Be.REFRACTED_BACKGROUND || Be.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && de.push("blueNoiseSampler"), Be.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (de.push("sceneIrradianceSampler"), de.push("sceneDepthSampler"));
            for (const ee in this._samplersList) {
              const Me = this._samplersList[ee];
              de.push(Me.samplerName), ie.push(Me.samplerInfoName), ie.push(Me.samplerMatrixName)
            }(0, he.pb)(ie, de, !0);
            const me = ["Material", "Scene", "Mesh"],
              Oe = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: Be.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = ge, this._eventInfo.fallbackRank = Ue, this._eventInfo.defines = Be, this._eventInfo.uniforms = ie, this._eventInfo.attributes = Ke, this._eventInfo.samplers = de, this._eventInfo.uniformBuffersNames = me, this._eventInfo.customCode = void 0, this._eventInfo.mesh = Me, this._eventInfo.indexParameters = Oe, this._callbackPluginEventGeneric(128, this._eventInfo), iM.b.AddUniformsAndSamplers(ie, de), He.d.AddUniforms(ie), He.d.AddSamplers(de), (0, UM.d)(ie), this._useVertexPulling) {
              const ee = Pe?.geometry;
              ee && (this._vertexPullingMetadata = (0, KM.c)(ee), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ee, Me) => {
                ie.push(`vp_${Me}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            pe.e && (pe.e.PrepareUniforms(ie, Be), pe.e.PrepareSamplers(de, Be)), (0, he.rb)({
              uniformsNames: ie,
              uniformBuffersNames: me,
              samplers: de,
              defines: Be,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const Re = {};
            this.customShaderNameResolve && (ke = this.customShaderNameResolve(ke, ie, me, de, Be, Ke, Re));
            const ue = Be.toString(),
              Ze = Fe.createEffect(ke, {
                attributes: Ke,
                uniformsNames: ie,
                uniformBuffersNames: me,
                samplers: de,
                defines: ue,
                fallbacks: ge,
                onCompiled: fe,
                onError: Ee,
                indexParameters: Oe,
                processFinalCode: Re.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: Be.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: ee._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, Fe);
            return this._eventInfo.customCode = void 0, Ze
          }
          _prepareDefines(Me, Pe, Be) {
            let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              Ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const Qe = Pe.hasThinInstances,
              Fe = this.oW(),
              ge = Fe.xd();
            (0, he.Y)(Fe, Me, Be, !0, this._maxSimultaneousLights, this._disableLighting), Be._needNormals = !0, (0, he.eb)(Fe, Be);
            const Ue = this.needAlphaBlendingForMesh(Me) && this.oW().useOrderIndependentTransparency;
            if ((0, he.kb)(Fe, Be, this.canRenderToMRT && !Ue), (0, he.hb)(Fe, Be, Ue), iM.b.PrepareDefines(ge.currentRenderPassId, Me, Be), Be._areTexturesDirty) {
              Be._needUVs = !1;
              for (let ee = 1; ee <= 6; ++ee) Be["MAINUV" + ee] = !1;
              if (Fe.texturesEnabled) {
                for (const Pe in this._samplersList) {
                  const ee = this._samplersList[Pe];
                  ee.value ? ((0, he.ab)(ee.value, Be, ee.textureDefine), Be[ee.textureDefine + "_GAMMA"] = ee.value.gammaSpace) : Be[ee.textureDefine] = !1
                }
                const ee = this._getRadianceTexture(),
                  Me = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || ge.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, he.V)(Fe, ee, Be, this.realTimeFiltering, this.realTimeFilteringQuality, !Me), this._baseMetalnessTexture && (Be.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), Be.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, Be.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, Be.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, Be.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, Be.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, Be.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, Be.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, Be.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, Be.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, Be.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, Be.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && je.e.DiffuseTextureEnabled ? (Be.PARALLAX = !0, Be.PARALLAX_RHS = Fe.useRightHandedSystem, Be.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : Be.PARALLAX = !1, Be.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (Be.PARALLAX = !1, Be.PARALLAX_RHS = !1, Be.PARALLAXOCCLUSION = !1, Be.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && je.e.ReflectionTextureEnabled ? (Be.ENVIRONMENTBRDF = !0, Be.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (Be.ENVIRONMENTBRDF = !1, Be.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? Be.FUZZENVIRONMENTBRDF = !0 : Be.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  Be.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && je.e.RefractionTextureEnabled, Be.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, Be.REFRACTED_LIGHTS = !0;
                  const ee = this._getRadianceTexture();
                  ee ? (Be.REFRACTED_ENVIRONMENT = je.e.RefractionTextureEnabled, Be.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.oW().useRightHandedSystem ? !ee.invertZ : ee.invertZ, Be.REFRACTED_ENVIRONMENT_LOCAL_CUBE = ee.isCube && ee.boundingBoxSize) : Be.REFRACTED_ENVIRONMENT = !1
                } else Be.REFRACTED_BACKGROUND = !1, Be.REFRACTED_LIGHTS = !1, Be.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? Be.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : Be.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === Ee.b.LIGHTFALLOFF_STANDARD ? (Be.USEPHYSICALLIGHTFALLOFF = !1, Be.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === Ee.b.LIGHTFALLOFF_GLTF ? (Be.USEPHYSICALLIGHTFALLOFF = !1, Be.USEGLTFLIGHTFALLOFF = !0) : (Be.USEPHYSICALLIGHTFALLOFF = !0, Be.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? Be.TWOSIDEDLIGHTING = !0 : Be.TWOSIDEDLIGHTING = !1, Be.MIRRORED = !!Fe._mirroredCameraPosition, Be.SPECULARAA = ge.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(Be._areTexturesDirty || Be._areMiscDirty) && (Be.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, Be.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, Be.ALPHABLEND = this.needAlphaBlendingForMesh(Me)), Be._areTexturesDirty && (Be.TEXTURE_REPETITION_MODE = ge.version > 1 || ge.isWebGPU ? this.textureRepetitionMode : 0), Be._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(Be), Be.FORCENORMALFORWARD = this._forceNormalForward, Be.RADIANCEOCCLUSION = this._useRadianceOcclusion, Be.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && ee._noiseTextures[Fe.uniqueId] && je.e.ReflectionTextureEnabled ? (Be.ANISOTROPIC = !0, Me.isVerticesDataPresent(Ce.k.TangentKind) || (Be._needUVs = !0, Be.MAINUV1 = !0), this._useGltfStyleAnisotropy && (Be.USE_GLTF_STYLE_ANISOTROPY = !0), Be.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, Be.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (Be.ANISOTROPIC = !1, Be.USE_GLTF_STYLE_ANISOTROPY = !1, Be.ANISOTROPIC_BASE = !1, Be.ANISOTROPIC_COAT = !1), Be.THIN_FILM = this.thinFilmWeight > 0, Be.IRIDESCENCE = this.thinFilmWeight > 0, Be.DISPERSION = this.transmissionDispersionScale > 0, Be.SCATTERING = this.hasScattering;
            if (Be.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, Be.TRANSMISSION_SLAB = this.transmissionWeight > 0, Be.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, Be.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !Be.PREPASS && (Be.SUBSURFACE_SLAB || Be.TRANSMISSION_SLAB_VOLUME)) {
              let ee = !1;
              if (!this.sssIrradianceTexture && Fe.geometryBufferRenderer) {
                const Me = Fe.geometryBufferRenderer.getTextureIndex(WM.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = Fe.geometryBufferRenderer.getGBuffer().textures[Me], ee = !0
              }
              if (!this.sssDepthTexture && Fe.geometryBufferRenderer) {
                const Me = Fe.geometryBufferRenderer.getTextureIndex(WM.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = Fe.geometryBufferRenderer.getGBuffer().textures[Me], ee = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (Be.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, ee && (Be.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            Be.FUZZ = this.fuzzWeight > 0 && je.e.ReflectionTextureEnabled, Be.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, Be.FUZZ ? (Me.isVerticesDataPresent(Ce.k.TangentKind) || (Be._needUVs = !0, Be.MAINUV1 = !0), this._environmentFuzzBRDFTexture = Ge(this.oW()), Be.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, Be.FUZZENVIRONMENTBRDF = !1, Be.FUZZ_IBL_SAMPLES = 0), Be._areMiscDirty && ((0, he.db)(Me, Fe, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Me), Be, this._applyDecalMapAfterDetailMap, this._useVertexPulling, Pe, this._isVertexOutputInvariant), Be.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !Me.isVerticesDataPresent(Ce.k.NormalKind), Be.DEBUGMODE = this._debugMode), (0, he.U)(Fe, ge, this, Be, !!fe, Ne, Qe), this._eventInfo.defines = Be, this._eventInfo.mesh = Me, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, he.R)(Me, Be, !0, !0, !0, this._transparencyMode !== Ee.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, Me = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, Fe = new WeakMap, ge = new WeakMap, Ue = new WeakMap, Ke = new WeakMap, ke = new WeakMap, ie = new WeakMap, de = new WeakMap, me = new WeakMap, Oe = new WeakMap, Re = new WeakMap, ue = new WeakMap, Ze = new WeakMap, Se = new WeakMap, re = new WeakMap, Ie = new WeakMap, De = new WeakMap, be = new WeakMap, we = new WeakMap, Je = new WeakMap, Xe = new WeakMap, le = new WeakMap, ye = new WeakMap, We = new WeakMap, Ye = new WeakMap, Te = new WeakMap, xe = new WeakMap, ze = new WeakMap, ce = new WeakMap, te = new WeakMap, eM = new WeakMap, MM = new WeakMap, PM = new WeakMap, BM = new WeakMap, fM = new WeakMap, EM = new WeakMap, NM = new WeakMap, QM = new WeakMap, FM = new WeakMap, gM = new WeakMap, dM = new WeakMap, mM = new WeakMap, OM = new WeakMap, RM = new WeakMap, uM = new WeakMap, ZM = new WeakMap, SM = new WeakMap, rM = new WeakMap, IM = new WeakMap, vM = new WeakMap, nM = new WeakMap, AM = new WeakMap, aM = new WeakMap, oM = new WeakMap, wM = new WeakMap, JM = new WeakMap, XM = new WeakMap, lM = new WeakMap, GM = new WeakMap, VM = new WeakMap, yM = new WeakMap, LM = new WeakMap, CM = new WeakMap, YM = new WeakMap, xM = new WeakMap, pM = new WeakMap, cM = new WeakMap, hM = new WeakMap, tM = new WeakMap, eP = new WeakMap, MP = new WeakMap, PP = new WeakMap, BP = new WeakMap, fP = new WeakMap, EP = new WeakMap, NP = new WeakMap, QP = new WeakMap, FP = new WeakMap, gP = new WeakMap, UP = new WeakMap, KP = new WeakMap, kP = new WeakMap, iP = new WeakMap, dP = new WeakMap, mP = new WeakMap, OP = new WeakMap, RP = new WeakMap, uP = new WeakMap, ZP = new WeakMap, SP = new WeakMap, rP = new WeakMap, IP = new WeakMap, DP = new WeakMap, bP = new WeakMap, vP = new WeakMap, nP = new WeakMap, AP = new WeakMap, aP = new WeakMap, (() => {
          const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(Jf[Symbol.metadata] ?? null) : void 0;
          oP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], JP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], XP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], GP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], VP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], CP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], WP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], YP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], TP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], xP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], HP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], qP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], cP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], jP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], hP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], tP = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], eB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], MB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], PB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], BB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], fB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], EB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], NB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], QB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], FB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], gB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], UB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], KB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], kB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], iB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], dB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], mB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], OB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], RB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], uB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], ZB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], SB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], rB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], IB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], DB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], bB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], vB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], nB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], AB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], aB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], oB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], wB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], JB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], XB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], lB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], GB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], VB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], yB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], LB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], CB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], WB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], YB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], TB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], xB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], HB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], qB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], zB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], pB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], cB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], jB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], sB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], hB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], tB = [(0, ne.e)("_markAllSubMeshesAsTexturesDirty")], ef = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Mf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Pf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Bf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], ff = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ef = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Nf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Qf = [(0, ne.L)()], Ff = [(0, ne.L)()], gf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Uf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Kf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], kf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], df = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsLightsDirty")], mf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Of = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsLightsDirty")], Rf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], uf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Zf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Sf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], rf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], If = [(0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Df = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], bf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], vf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], nf = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], Af = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], af = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], of = [(0, ne.g)("_markAllSubMeshesAsMiscDirty")], wf = [(0, ne.L)()], (0, ve.j)(ee, null, oP, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseWeight" in ee,
              get: ee => ee.baseWeight,
              set: (ee, Me) => {
                ee.baseWeight = Me
              }
            },
            metadata: Me
          }, lf, Gf), (0, ve.j)(ee, null, wP, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseWeightTexture" in ee,
              get: ee => ee.baseWeightTexture,
              set: (ee, Me) => {
                ee.baseWeightTexture = Me
              }
            },
            metadata: Me
          }, Vf, yf), (0, ve.j)(ee, null, JP, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseColor" in ee,
              get: ee => ee.baseColor,
              set: (ee, Me) => {
                ee.baseColor = Me
              }
            },
            metadata: Me
          }, Lf, Cf), (0, ve.j)(ee, null, XP, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseColorTexture" in ee,
              get: ee => ee.baseColorTexture,
              set: (ee, Me) => {
                ee.baseColorTexture = Me
              }
            },
            metadata: Me
          }, Wf, Yf), (0, ve.j)(ee, null, lP, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseDiffuseRoughness" in ee,
              get: ee => ee.baseDiffuseRoughness,
              set: (ee, Me) => {
                ee.baseDiffuseRoughness = Me
              }
            },
            metadata: Me
          }, Tf, xf), (0, ve.j)(ee, null, GP, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseDiffuseRoughnessTexture" in ee,
              get: ee => ee.baseDiffuseRoughnessTexture,
              set: (ee, Me) => {
                ee.baseDiffuseRoughnessTexture = Me
              }
            },
            metadata: Me
          }, Hf, qf), (0, ve.j)(ee, null, VP, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseMetalness" in ee,
              get: ee => ee.baseMetalness,
              set: (ee, Me) => {
                ee.baseMetalness = Me
              }
            },
            metadata: Me
          }, zf, pf), (0, ve.j)(ee, null, yP, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "baseMetalnessTexture" in ee,
              get: ee => ee.baseMetalnessTexture,
              set: (ee, Me) => {
                ee.baseMetalnessTexture = Me
              }
            },
            metadata: Me
          }, jf, sf), (0, ve.j)(ee, null, LP, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularWeight" in ee,
              get: ee => ee.specularWeight,
              set: (ee, Me) => {
                ee.specularWeight = Me
              }
            },
            metadata: Me
          }, hf, tf), (0, ve.j)(ee, null, CP, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularWeightTexture" in ee,
              get: ee => ee.specularWeightTexture,
              set: (ee, Me) => {
                ee.specularWeightTexture = Me
              }
            },
            metadata: Me
          }, eE, ME), (0, ve.j)(ee, null, WP, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColor" in ee,
              get: ee => ee.specularColor,
              set: (ee, Me) => {
                ee.specularColor = Me
              }
            },
            metadata: Me
          }, PE, BE), (0, ve.j)(ee, null, YP, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularColorTexture" in ee,
              get: ee => ee.specularColorTexture,
              set: (ee, Me) => {
                ee.specularColorTexture = Me
              }
            },
            metadata: Me
          }, fE, EE), (0, ve.j)(ee, null, TP, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughness" in ee,
              get: ee => ee.specularRoughness,
              set: (ee, Me) => {
                ee.specularRoughness = Me
              }
            },
            metadata: Me
          }, NE, QE), (0, ve.j)(ee, null, xP, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessTexture" in ee,
              get: ee => ee.specularRoughnessTexture,
              set: (ee, Me) => {
                ee.specularRoughnessTexture = Me
              }
            },
            metadata: Me
          }, FE, gE), (0, ve.j)(ee, null, HP, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessAnisotropy" in ee,
              get: ee => ee.specularRoughnessAnisotropy,
              set: (ee, Me) => {
                ee.specularRoughnessAnisotropy = Me
              }
            },
            metadata: Me
          }, UE, KE), (0, ve.j)(ee, null, qP, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularRoughnessAnisotropyTexture" in ee,
              get: ee => ee.specularRoughnessAnisotropyTexture,
              set: (ee, Me) => {
                ee.specularRoughnessAnisotropyTexture = Me
              }
            },
            metadata: Me
          }, kE, iE), (0, ve.j)(ee, null, zP, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "specularIor" in ee,
              get: ee => ee.specularIor,
              set: (ee, Me) => {
                ee.specularIor = Me
              }
            },
            metadata: Me
          }, dE, mE), (0, ve.j)(ee, null, pP, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionWeight" in ee,
              get: ee => ee.transmissionWeight,
              set: (ee, Me) => {
                ee.transmissionWeight = Me
              }
            },
            metadata: Me
          }, OE, RE), (0, ve.j)(ee, null, cP, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionWeightTexture" in ee,
              get: ee => ee.transmissionWeightTexture,
              set: (ee, Me) => {
                ee.transmissionWeightTexture = Me
              }
            },
            metadata: Me
          }, uE, ZE), (0, ve.j)(ee, null, jP, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionColor" in ee,
              get: ee => ee.transmissionColor,
              set: (ee, Me) => {
                ee.transmissionColor = Me
              }
            },
            metadata: Me
          }, SE, rE), (0, ve.j)(ee, null, sP, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionColorTexture" in ee,
              get: ee => ee.transmissionColorTexture,
              set: (ee, Me) => {
                ee.transmissionColorTexture = Me
              }
            },
            metadata: Me
          }, IE, DE), (0, ve.j)(ee, null, hP, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDepth" in ee,
              get: ee => ee.transmissionDepth,
              set: (ee, Me) => {
                ee.transmissionDepth = Me
              }
            },
            metadata: Me
          }, bE, vE), (0, ve.j)(ee, null, tP, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDepthTexture" in ee,
              get: ee => ee.transmissionDepthTexture,
              set: (ee, Me) => {
                ee.transmissionDepthTexture = Me
              }
            },
            metadata: Me
          }, nE, AE), (0, ve.j)(ee, null, eB, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatter" in ee,
              get: ee => ee.transmissionScatter,
              set: (ee, Me) => {
                ee.transmissionScatter = Me
              }
            },
            metadata: Me
          }, aE, oE), (0, ve.j)(ee, null, MB, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatterTexture" in ee,
              get: ee => ee.transmissionScatterTexture,
              set: (ee, Me) => {
                ee.transmissionScatterTexture = Me
              }
            },
            metadata: Me
          }, wE, JE), (0, ve.j)(ee, null, PB, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionScatterAnisotropy" in ee,
              get: ee => ee.transmissionScatterAnisotropy,
              set: (ee, Me) => {
                ee.transmissionScatterAnisotropy = Me
              }
            },
            metadata: Me
          }, XE, lE), (0, ve.j)(ee, null, BB, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionScale" in ee,
              get: ee => ee.transmissionDispersionScale,
              set: (ee, Me) => {
                ee.transmissionDispersionScale = Me
              }
            },
            metadata: Me
          }, GE, VE), (0, ve.j)(ee, null, fB, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionScaleTexture" in ee,
              get: ee => ee.transmissionDispersionScaleTexture,
              set: (ee, Me) => {
                ee.transmissionDispersionScaleTexture = Me
              }
            },
            metadata: Me
          }, yE, LE), (0, ve.j)(ee, null, EB, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "transmissionDispersionAbbeNumber" in ee,
              get: ee => ee.transmissionDispersionAbbeNumber,
              set: (ee, Me) => {
                ee.transmissionDispersionAbbeNumber = Me
              }
            },
            metadata: Me
          }, CE, WE), (0, ve.j)(ee, null, NB, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceWeight" in ee,
              get: ee => ee.subsurfaceWeight,
              set: (ee, Me) => {
                ee.subsurfaceWeight = Me
              }
            },
            metadata: Me
          }, YE, TE), (0, ve.j)(ee, null, QB, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceWeightTexture" in ee,
              get: ee => ee.subsurfaceWeightTexture,
              set: (ee, Me) => {
                ee.subsurfaceWeightTexture = Me
              }
            },
            metadata: Me
          }, xE, HE), (0, ve.j)(ee, null, FB, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceColor" in ee,
              get: ee => ee.subsurfaceColor,
              set: (ee, Me) => {
                ee.subsurfaceColor = Me
              }
            },
            metadata: Me
          }, qE, zE), (0, ve.j)(ee, null, gB, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceColorTexture" in ee,
              get: ee => ee.subsurfaceColorTexture,
              set: (ee, Me) => {
                ee.subsurfaceColorTexture = Me
              }
            },
            metadata: Me
          }, pE, cE), (0, ve.j)(ee, null, UB, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadius" in ee,
              get: ee => ee.subsurfaceRadius,
              set: (ee, Me) => {
                ee.subsurfaceRadius = Me
              }
            },
            metadata: Me
          }, jE, sE), (0, ve.j)(ee, null, KB, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadiusScale" in ee,
              get: ee => ee.subsurfaceRadiusScale,
              set: (ee, Me) => {
                ee.subsurfaceRadiusScale = Me
              }
            },
            metadata: Me
          }, hE, tE), (0, ve.j)(ee, null, kB, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceRadiusScaleTexture" in ee,
              get: ee => ee.subsurfaceRadiusScaleTexture,
              set: (ee, Me) => {
                ee.subsurfaceRadiusScaleTexture = Me
              }
            },
            metadata: Me
          }, eN, MN), (0, ve.j)(ee, null, iB, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "subsurfaceScatterAnisotropy" in ee,
              get: ee => ee.subsurfaceScatterAnisotropy,
              set: (ee, Me) => {
                ee.subsurfaceScatterAnisotropy = Me
              }
            },
            metadata: Me
          }, PN, BN), (0, ve.j)(ee, null, dB, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatWeight" in ee,
              get: ee => ee.coatWeight,
              set: (ee, Me) => {
                ee.coatWeight = Me
              }
            },
            metadata: Me
          }, fN, EN), (0, ve.j)(ee, null, mB, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatWeightTexture" in ee,
              get: ee => ee.coatWeightTexture,
              set: (ee, Me) => {
                ee.coatWeightTexture = Me
              }
            },
            metadata: Me
          }, NN, QN), (0, ve.j)(ee, null, OB, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatColor" in ee,
              get: ee => ee.coatColor,
              set: (ee, Me) => {
                ee.coatColor = Me
              }
            },
            metadata: Me
          }, FN, gN), (0, ve.j)(ee, null, RB, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatColorTexture" in ee,
              get: ee => ee.coatColorTexture,
              set: (ee, Me) => {
                ee.coatColorTexture = Me
              }
            },
            metadata: Me
          }, UN, KN), (0, ve.j)(ee, null, uB, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughness" in ee,
              get: ee => ee.coatRoughness,
              set: (ee, Me) => {
                ee.coatRoughness = Me
              }
            },
            metadata: Me
          }, kN, iN), (0, ve.j)(ee, null, ZB, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessTexture" in ee,
              get: ee => ee.coatRoughnessTexture,
              set: (ee, Me) => {
                ee.coatRoughnessTexture = Me
              }
            },
            metadata: Me
          }, dN, mN), (0, ve.j)(ee, null, SB, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessAnisotropy" in ee,
              get: ee => ee.coatRoughnessAnisotropy,
              set: (ee, Me) => {
                ee.coatRoughnessAnisotropy = Me
              }
            },
            metadata: Me
          }, ON, RN), (0, ve.j)(ee, null, rB, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatRoughnessAnisotropyTexture" in ee,
              get: ee => ee.coatRoughnessAnisotropyTexture,
              set: (ee, Me) => {
                ee.coatRoughnessAnisotropyTexture = Me
              }
            },
            metadata: Me
          }, uN, ZN), (0, ve.j)(ee, null, IB, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatIor" in ee,
              get: ee => ee.coatIor,
              set: (ee, Me) => {
                ee.coatIor = Me
              }
            },
            metadata: Me
          }, SN, rN), (0, ve.j)(ee, null, DB, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatDarkening" in ee,
              get: ee => ee.coatDarkening,
              set: (ee, Me) => {
                ee.coatDarkening = Me
              }
            },
            metadata: Me
          }, IN, DN), (0, ve.j)(ee, null, bB, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "coatDarkeningTexture" in ee,
              get: ee => ee.coatDarkeningTexture,
              set: (ee, Me) => {
                ee.coatDarkeningTexture = Me
              }
            },
            metadata: Me
          }, bN, vN), (0, ve.j)(ee, null, vB, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzWeight" in ee,
              get: ee => ee.fuzzWeight,
              set: (ee, Me) => {
                ee.fuzzWeight = Me
              }
            },
            metadata: Me
          }, nN, AN), (0, ve.j)(ee, null, nB, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzWeightTexture" in ee,
              get: ee => ee.fuzzWeightTexture,
              set: (ee, Me) => {
                ee.fuzzWeightTexture = Me
              }
            },
            metadata: Me
          }, aN, oN), (0, ve.j)(ee, null, AB, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzColor" in ee,
              get: ee => ee.fuzzColor,
              set: (ee, Me) => {
                ee.fuzzColor = Me
              }
            },
            metadata: Me
          }, wN, JN), (0, ve.j)(ee, null, aB, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzColorTexture" in ee,
              get: ee => ee.fuzzColorTexture,
              set: (ee, Me) => {
                ee.fuzzColorTexture = Me
              }
            },
            metadata: Me
          }, XN, lN), (0, ve.j)(ee, null, oB, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzRoughness" in ee,
              get: ee => ee.fuzzRoughness,
              set: (ee, Me) => {
                ee.fuzzRoughness = Me
              }
            },
            metadata: Me
          }, GN, VN), (0, ve.j)(ee, null, wB, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "fuzzRoughnessTexture" in ee,
              get: ee => ee.fuzzRoughnessTexture,
              set: (ee, Me) => {
                ee.fuzzRoughnessTexture = Me
              }
            },
            metadata: Me
          }, yN, LN), (0, ve.j)(ee, null, JB, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThinWalled" in ee,
              get: ee => ee.geometryThinWalled,
              set: (ee, Me) => {
                ee.geometryThinWalled = Me
              }
            },
            metadata: Me
          }, CN, WN), (0, ve.j)(ee, null, XB, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryNormalTexture" in ee,
              get: ee => ee.geometryNormalTexture,
              set: (ee, Me) => {
                ee.geometryNormalTexture = Me
              }
            },
            metadata: Me
          }, YN, TN), (0, ve.j)(ee, null, lB, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryTangent" in ee,
              get: ee => ee.geometryTangent,
              set: (ee, Me) => {
                ee.geometryTangent = Me
              }
            },
            metadata: Me
          }, xN, HN), (0, ve.j)(ee, null, GB, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryTangentTexture" in ee,
              get: ee => ee.geometryTangentTexture,
              set: (ee, Me) => {
                ee.geometryTangentTexture = Me
              }
            },
            metadata: Me
          }, qN, zN), (0, ve.j)(ee, null, VB, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatNormalTexture" in ee,
              get: ee => ee.geometryCoatNormalTexture,
              set: (ee, Me) => {
                ee.geometryCoatNormalTexture = Me
              }
            },
            metadata: Me
          }, pN, cN), (0, ve.j)(ee, null, yB, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatTangent" in ee,
              get: ee => ee.geometryCoatTangent,
              set: (ee, Me) => {
                ee.geometryCoatTangent = Me
              }
            },
            metadata: Me
          }, jN, sN), (0, ve.j)(ee, null, LB, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryCoatTangentTexture" in ee,
              get: ee => ee.geometryCoatTangentTexture,
              set: (ee, Me) => {
                ee.geometryCoatTangentTexture = Me
              }
            },
            metadata: Me
          }, hN, tN), (0, ve.j)(ee, null, CB, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryOpacity" in ee,
              get: ee => ee.geometryOpacity,
              set: (ee, Me) => {
                ee.geometryOpacity = Me
              }
            },
            metadata: Me
          }, eQ, MQ), (0, ve.j)(ee, null, WB, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryOpacityTexture" in ee,
              get: ee => ee.geometryOpacityTexture,
              set: (ee, Me) => {
                ee.geometryOpacityTexture = Me
              }
            },
            metadata: Me
          }, PQ, BQ), (0, ve.j)(ee, null, YB, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThickness" in ee,
              get: ee => ee.geometryThickness,
              set: (ee, Me) => {
                ee.geometryThickness = Me
              }
            },
            metadata: Me
          }, fQ, EQ), (0, ve.j)(ee, null, TB, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "geometryThicknessTexture" in ee,
              get: ee => ee.geometryThicknessTexture,
              set: (ee, Me) => {
                ee.geometryThicknessTexture = Me
              }
            },
            metadata: Me
          }, NQ, QQ), (0, ve.j)(ee, null, xB, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionLuminance" in ee,
              get: ee => ee.emissionLuminance,
              set: (ee, Me) => {
                ee.emissionLuminance = Me
              }
            },
            metadata: Me
          }, FQ, gQ), (0, ve.j)(ee, null, HB, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionColor" in ee,
              get: ee => ee.emissionColor,
              set: (ee, Me) => {
                ee.emissionColor = Me
              }
            },
            metadata: Me
          }, UQ, KQ), (0, ve.j)(ee, null, qB, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "emissionColorTexture" in ee,
              get: ee => ee.emissionColorTexture,
              set: (ee, Me) => {
                ee.emissionColorTexture = Me
              }
            },
            metadata: Me
          }, kQ, iQ), (0, ve.j)(ee, null, zB, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmWeight" in ee,
              get: ee => ee.thinFilmWeight,
              set: (ee, Me) => {
                ee.thinFilmWeight = Me
              }
            },
            metadata: Me
          }, dQ, mQ), (0, ve.j)(ee, null, pB, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmWeightTexture" in ee,
              get: ee => ee.thinFilmWeightTexture,
              set: (ee, Me) => {
                ee.thinFilmWeightTexture = Me
              }
            },
            metadata: Me
          }, OQ, RQ), (0, ve.j)(ee, null, cB, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThickness" in ee,
              get: ee => ee.thinFilmThickness,
              set: (ee, Me) => {
                ee.thinFilmThickness = Me
              }
            },
            metadata: Me
          }, uQ, ZQ), (0, ve.j)(ee, null, jB, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThicknessMin" in ee,
              get: ee => ee.thinFilmThicknessMin,
              set: (ee, Me) => {
                ee.thinFilmThicknessMin = Me
              }
            },
            metadata: Me
          }, SQ, rQ), (0, ve.j)(ee, null, sB, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmThicknessTexture" in ee,
              get: ee => ee.thinFilmThicknessTexture,
              set: (ee, Me) => {
                ee.thinFilmThicknessTexture = Me
              }
            },
            metadata: Me
          }, IQ, DQ), (0, ve.j)(ee, null, hB, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: ee => "thinFilmIor" in ee,
              get: ee => ee.thinFilmIor,
              set: (ee, Me) => {
                ee.thinFilmIor = Me
              }
            },
            metadata: Me
          }, bQ, vQ), (0, ve.j)(ee, null, tB, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "ambientOcclusionTexture" in ee,
              get: ee => ee.ambientOcclusionTexture,
              set: (ee, Me) => {
                ee.ambientOcclusionTexture = Me
              }
            },
            metadata: Me
          }, nQ, AQ), (0, ve.j)(ee, null, ef, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "directIntensity" in ee,
              get: ee => ee.directIntensity,
              set: (ee, Me) => {
                ee.directIntensity = Me
              }
            },
            metadata: Me
          }, aQ, oQ), (0, ve.j)(ee, null, Mf, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: ee => "environmentIntensity" in ee,
              get: ee => ee.environmentIntensity,
              set: (ee, Me) => {
                ee.environmentIntensity = Me
              }
            },
            metadata: Me
          }, wQ, JQ), (0, ve.j)(ee, null, Pf, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: ee => "useSpecularWeightFromTextureAlpha" in ee,
              get: ee => ee.useSpecularWeightFromTextureAlpha,
              set: (ee, Me) => {
                ee.useSpecularWeightFromTextureAlpha = Me
              }
            },
            metadata: Me
          }, XQ, lQ), (0, ve.j)(ee, null, Bf, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceAlphaTest" in ee,
              get: ee => ee.forceAlphaTest,
              set: (ee, Me) => {
                ee.forceAlphaTest = Me
              }
            },
            metadata: Me
          }, GQ, VQ), (0, ve.j)(ee, null, ff, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: ee => "alphaCutOff" in ee,
              get: ee => ee.alphaCutOff,
              set: (ee, Me) => {
                ee.alphaCutOff = Me
              }
            },
            metadata: Me
          }, yQ, LQ), (0, ve.j)(ee, null, Ef, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAmbientOcclusionFromMetallicTextureRed" in ee,
              get: ee => ee.useAmbientOcclusionFromMetallicTextureRed,
              set: (ee, Me) => {
                ee.useAmbientOcclusionFromMetallicTextureRed = Me
              }
            },
            metadata: Me
          }, CQ, WQ), (0, ve.j)(ee, null, Nf, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAmbientInGrayScale" in ee,
              get: ee => ee.useAmbientInGrayScale,
              set: (ee, Me) => {
                ee.useAmbientInGrayScale = Me
              }
            },
            metadata: Me
          }, YQ, TQ), (0, ve.j)(ee, null, Qf, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ee => "usePhysicalLightFalloff" in ee,
              get: ee => ee.usePhysicalLightFalloff
            },
            metadata: Me
          }, null, Xf), (0, ve.j)(ee, null, Ff, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: ee => "useGLTFLightFalloff" in ee,
              get: ee => ee.useGLTFLightFalloff
            },
            metadata: Me
          }, null, Xf), (0, ve.j)(ee, null, gf, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "useObjectSpaceNormalMap" in ee,
              get: ee => ee.useObjectSpaceNormalMap,
              set: (ee, Me) => {
                ee.useObjectSpaceNormalMap = Me
              }
            },
            metadata: Me
          }, xQ, HQ), (0, ve.j)(ee, null, Uf, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallax" in ee,
              get: ee => ee.useParallax,
              set: (ee, Me) => {
                ee.useParallax = Me
              }
            },
            metadata: Me
          }, qQ, zQ), (0, ve.j)(ee, null, Kf, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useParallaxOcclusion" in ee,
              get: ee => ee.useParallaxOcclusion,
              set: (ee, Me) => {
                ee.useParallaxOcclusion = Me
              }
            },
            metadata: Me
          }, pQ, cQ), (0, ve.j)(ee, null, kf, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: ee => "parallaxScaleBias" in ee,
              get: ee => ee.parallaxScaleBias,
              set: (ee, Me) => {
                ee.parallaxScaleBias = Me
              }
            },
            metadata: Me
          }, jQ, sQ), (0, ve.j)(ee, null, df, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "disableLighting" in ee,
              get: ee => ee.disableLighting,
              set: (ee, Me) => {
                ee.disableLighting = Me
              }
            },
            metadata: Me
          }, hQ, tQ), (0, ve.j)(ee, null, mf, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceIrradianceInFragment" in ee,
              get: ee => ee.forceIrradianceInFragment,
              set: (ee, Me) => {
                ee.forceIrradianceInFragment = Me
              }
            },
            metadata: Me
          }, eF, MF), (0, ve.j)(ee, null, Of, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: ee => "maxSimultaneousLights" in ee,
              get: ee => ee.maxSimultaneousLights,
              set: (ee, Me) => {
                ee.maxSimultaneousLights = Me
              }
            },
            metadata: Me
          }, PF, BF), (0, ve.j)(ee, null, Rf, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapX" in ee,
              get: ee => ee.invertNormalMapX,
              set: (ee, Me) => {
                ee.invertNormalMapX = Me
              }
            },
            metadata: Me
          }, fF, EF), (0, ve.j)(ee, null, uf, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: ee => "invertNormalMapY" in ee,
              get: ee => ee.invertNormalMapY,
              set: (ee, Me) => {
                ee.invertNormalMapY = Me
              }
            },
            metadata: Me
          }, NF, QF), (0, ve.j)(ee, null, Zf, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: ee => "twoSidedLighting" in ee,
              get: ee => ee.twoSidedLighting,
              set: (ee, Me) => {
                ee.twoSidedLighting = Me
              }
            },
            metadata: Me
          }, FF, gF), (0, ve.j)(ee, null, Sf, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ee => "useAlphaFresnel" in ee,
              get: ee => ee.useAlphaFresnel,
              set: (ee, Me) => {
                ee.useAlphaFresnel = Me
              }
            },
            metadata: Me
          }, UF, KF), (0, ve.j)(ee, null, rf, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: ee => "useLinearAlphaFresnel" in ee,
              get: ee => ee.useLinearAlphaFresnel,
              set: (ee, Me) => {
                ee.useLinearAlphaFresnel = Me
              }
            },
            metadata: Me
          }, kF, iF), (0, ve.j)(ee, null, If, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: ee => "environmentBRDFTexture" in ee,
              get: ee => ee.environmentBRDFTexture,
              set: (ee, Me) => {
                ee.environmentBRDFTexture = Me
              }
            },
            metadata: Me
          }, dF, mF), (0, ve.j)(ee, null, Df, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: ee => "forceNormalForward" in ee,
              get: ee => ee.forceNormalForward,
              set: (ee, Me) => {
                ee.forceNormalForward = Me
              }
            },
            metadata: Me
          }, OF, RF), (0, ve.j)(ee, null, bf, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: ee => "enableSpecularAntiAliasing" in ee,
              get: ee => ee.enableSpecularAntiAliasing,
              set: (ee, Me) => {
                ee.enableSpecularAntiAliasing = Me
              }
            },
            metadata: Me
          }, uF, ZF), (0, ve.j)(ee, null, vf, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useHorizonOcclusion" in ee,
              get: ee => ee.useHorizonOcclusion,
              set: (ee, Me) => {
                ee.useHorizonOcclusion = Me
              }
            },
            metadata: Me
          }, SF, rF), (0, ve.j)(ee, null, nf, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: ee => "useRadianceOcclusion" in ee,
              get: ee => ee.useRadianceOcclusion,
              set: (ee, Me) => {
                ee.useRadianceOcclusion = Me
              }
            },
            metadata: Me
          }, IF, DF), (0, ve.j)(ee, null, Af, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: ee => "unlit" in ee,
              get: ee => ee.unlit,
              set: (ee, Me) => {
                ee.unlit = Me
              }
            },
            metadata: Me
          }, bF, vF), (0, ve.j)(ee, null, af, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: ee => "applyDecalMapAfterDetailMap" in ee,
              get: ee => ee.applyDecalMapAfterDetailMap,
              set: (ee, Me) => {
                ee.applyDecalMapAfterDetailMap = Me
              }
            },
            metadata: Me
          }, nF, AF), (0, ve.j)(ee, null, of, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "debugMode" in ee,
              get: ee => ee.debugMode,
              set: (ee, Me) => {
                ee.debugMode = Me
              }
            },
            metadata: Me
          }, aF, oF), (0, ve.j)(ee, null, wf, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: ee => "transparencyMode" in ee,
              get: ee => ee.transparencyMode
            },
            metadata: Me
          }, null, Xf), Me && Object.defineProperty(ee, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Me
          })
        })(), ee.SSS_QUALITY_LOW = 0, ee.SSS_QUALITY_MEDIUM = 1, ee.SSS_QUALITY_HIGH = 2, ee._noiseTextures = {}, ee.ForceGLSL = !1, ee._ShaderLoader = new kM.b((() => [Promise.all([Pe.e(651), Pe.e(714)]).then((() => Pe(66444))), Promise.all([Pe.e(656), Pe.e(652), Pe.e(713), Pe.e(718)]).then((() => Pe(66455)))]), (() => [Promise.all([Pe.e(670), Pe.e(672), Pe.e(717)]).then((() => Pe(66489))), Promise.all([Pe.e(670), Pe.e(673), Pe.e(716), Pe.e(719)]).then((() => Pe(66497)))])), ee
      })(),
      tM = !1;
    tM || (tM = !0, (0, pe.g)(), (0, YM.h)("BABYLON.OpenPBRMaterial", hM));
    var eP = Pe(39579);
    class MP {
      constructor(ee) {
        this.name = lM.d.NAME_PROCEDURALTEXTURE, this.PO = ee
      }
      register() {
        this.PO._beforeClearStage.registerStep(lM.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.PO.proceduralTexturesEnabled) {
          bM.f.StartPerformanceCounter("Procedural textures", this.PO.proceduralTextures.length > 0);
          for (let ee = 0; ee < this.PO.proceduralTextures.length; ee++) {
            const Me = this.PO.proceduralTextures[ee];
            Me._shouldRender() && Me.render()
          }
          bM.f.EndPerformanceCounter("Procedural textures", this.PO.proceduralTextures.length > 0)
        }
      }
    }
    var PP = Pe(43322);
    let BP = (() => {
      var ee;
      let Me, Be, fe, Ne, Qe, Fe = oe.d,
        ge = [],
        Ue = [],
        Ke = [],
        ke = [],
        ie = [],
        de = [],
        Oe = [],
        Re = [],
        ue = [];
      return ee = class extends Fe {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(ee, Me, Pe, Be) {
          let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, Be, !Ee), this.isEnabled = ((0, ve.m)(this, ge), (0, ve.m)(this, Ue, !0)), this.autoClear = ((0, ve.m)(this, Ke), (0, ve.m)(this, ke, !0)), this.onGenerated = (0, ve.m)(this, ie), this.onGeneratedObservable = new eP.d, this.onBeforeGenerationObservable = new eP.d, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, ve.m)(this, de, void 0), this._drawWrapper = (0, ve.m)(this, Oe), this._textures = {}, this._size = (0, ve.m)(this, Re, void 0), this._textureType = (0, ve.m)(this, ue), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === fe || fe instanceof oe.d ? (this._options = {}, this._fallbackTexture = fe) : (this._options = fe, this._fallbackTexture = fe.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let Fe = (Be = this.oW() || me.c.LastCreatedScene)._getComponent(lM.d.NAME_PROCEDURALTEXTURE);
          Fe || (Fe = new MP(Be), Be.kEe(Fe)), this._options.skipSceneRegistration || Be.proceduralTextures.push(this), this._fullEngine = Be.xd(), this.name = ee, this.isRenderTarget = !0, this._size = Me, this._textureType = Qe, this._generateMipMaps = Ee, this._drawWrapper = new PP.b(this._fullEngine), this.setFragment(Pe);
          const Ze = this._createRtWrapper(Ne, Me, Ee, Qe);
          this._texture = Ze.texture;
          const Se = [];
          Se.push(1, 1), Se.push(-1, 1), Se.push(-1, -1), Se.push(1, -1), this._vertexBuffers[Ce.k.PositionKind] = new Ce.k(this._fullEngine, Se, Ce.k.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(ee, Me, Pe, Be) {
          return ee ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(Me, {
            generateMipMaps: Pe,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Be,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(Me, {
            generateMipMaps: Pe,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: Be,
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
            Me = [];
          Me.push(0), Me.push(1), Me.push(2), Me.push(0), Me.push(2), Me.push(3), this._indexBuffer = ee.createIndexBuffer(Me)
        }
        _rebuild() {
          const ee = this._vertexBuffers[Ce.k.PositionKind];
          ee && ee._rebuild(), this._createIndexBuffer(), this.refreshRate === vM.e.REFRESHRATE_RENDER_ONCE && (this.refreshRate = vM.e.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(ee) {
          if (this.isReady()) return void ee(this);
          const Me = this.getEffect();
          Me && Me.executeWhenCompiled((() => {
            ee(this)
          }))
        }
        isReady() {
          const ee = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const Me = this._getDefines();
          if (this._drawWrapper.effect && Me === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const Be = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== Me && (this._cachedDefines = Me, this._drawWrapper.effect = ee.createEffect(Be, [Ce.k.PositionKind], this._uniforms, this._samplers, Me, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([Pe.e(722).then((() => Pe(66560))), this._options.extraInitializationsAsync()]) : await Promise.all([Pe.e(723).then((() => Pe(66567))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await Pe.e(722).then((() => Pe(66560))) : await Pe.e(723).then((() => Pe(66567)))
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
        resize(ee, Me) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const Pe = this._texture.isCube;
          this._rtWrapper.dispose();
          const Be = this._createRtWrapper(Pe, ee, Me, this._textureType);
          this._texture = Be.texture, this._size = ee, this._generateMipMaps = Me
        }
        _checkUniform(ee) {
          -1 === this._uniforms.indexOf(ee) && this._uniforms.push(ee)
        }
        setTexture(ee, Me) {
          return -1 === this._samplers.indexOf(ee) && this._samplers.push(ee), this._textures[ee] = Me, this
        }
        setFloat(ee, Me) {
          return this._checkUniform(ee), this._floats[ee] = Me, this
        }
        setInt(ee, Me) {
          return this._checkUniform(ee), this._ints[ee] = Me, this
        }
        setFloats(ee, Me) {
          return this._checkUniform(ee), this._floatsArrays[ee] = Me, this
        }
        setColor3(ee, Me) {
          return this._checkUniform(ee), this._colors3[ee] = Me, this
        }
        setColor4(ee, Me) {
          return this._checkUniform(ee), this._colors4[ee] = Me, this
        }
        setVector2(ee, Me) {
          return this._checkUniform(ee), this._vectors2[ee] = Me, this
        }
        setVector3(ee, Me) {
          return this._checkUniform(ee), this._vectors3[ee] = Me, this
        }
        setVector4(ee, Me) {
          return this._checkUniform(ee), this._vectors4[ee] = Me, this
        }
        setMatrix(ee, Me) {
          return this._checkUniform(ee), this._matrices[ee] = Me, this
        }
        render(ee) {
          const Me = this.oW();
          if (!Me) return;
          const Pe = this._fullEngine;
          if (Pe.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), Pe.setState(!1), !this.nodeMaterialSource) {
            for (const ee in this._textures) this._drawWrapper.effect.setTexture(ee, this._textures[ee]);
            for (const ee in this._ints) this._drawWrapper.effect.setInt(ee, this._ints[ee]);
            for (const ee in this._floats) this._drawWrapper.effect.setFloat(ee, this._floats[ee]);
            for (const ee in this._floatsArrays) this._drawWrapper.effect.setArray(ee, this._floatsArrays[ee]);
            for (const ee in this._colors3) this._drawWrapper.effect.setColor3(ee, this._colors3[ee]);
            for (const ee in this._colors4) {
              const Me = this._colors4[ee];
              this._drawWrapper.effect.setFloat4(ee, Me.r, Me.g, Me.b, Me.a)
            }
            for (const ee in this._vectors2) this._drawWrapper.effect.setVector2(ee, this._vectors2[ee]);
            for (const ee in this._vectors3) this._drawWrapper.effect.setVector3(ee, this._vectors3[ee]);
            for (const ee in this._vectors4) this._drawWrapper.effect.setVector4(ee, this._vectors4[ee]);
            for (const ee in this._matrices) this._drawWrapper.effect.setMatrix(ee, this._matrices[ee])
          }
          if (!this._texture || !this._rtWrapper) return;
          Pe._enableGPUDebugMarkers && Pe._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const Be = Pe.currentViewport;
          if (this.isCube)
            for (let fe = 0; fe < 6; fe++) Pe.bindFramebuffer(this._rtWrapper, fe, void 0, void 0, !0), Pe.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", fe), this.autoClear && Pe.clear(Me.clearColor, !0, !1, !1), Pe.drawElementsType(Ee.b.TriangleFillMode, 0, 6), Pe.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let ee = 1;
            this._rtWrapper.is3D ? ee = this._rtWrapper.depth : this._rtWrapper.is2DArray && (ee = this._rtWrapper.layers);
            for (let Be = 0; Be < ee; Be++) {
              if (Pe.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, Be), Pe.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== ee ? Be / (ee - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", Be);
                for (const ee in this._textures) this._drawWrapper.effect.setTexture(ee, this._textures[ee])
              }
              this.autoClear && Pe.clear(Me.clearColor, !0, !1, !1), Pe.drawElementsType(Ee.b.TriangleFillMode, 0, 6), Pe.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          Be && Pe.setViewport(Be), this.isCube && Pe.generateMipMapsForCubemap(this._texture, !0), Pe._enableGPUDebugMarkers && Pe._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const Me = this.getSize(),
            Pe = new ee(this.name, Me.width, this._fragment, this.oW(), this._fallbackTexture, this._generateMipMaps);
          return Pe.hasAlpha = this.hasAlpha, Pe.level = this.level, Pe.coordinatesMode = this.coordinatesMode, Pe
        }
        dispose() {
          const ee = this.oW();
          if (!ee) return;
          const Me = ee.proceduralTextures.indexOf(this);
          Me >= 0 && ee.proceduralTextures.splice(Me, 1);
          const Pe = this._vertexBuffers[Ce.k.PositionKind];
          Pe && (Pe.dispose(), this._vertexBuffers[Ce.k.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const Pe = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
        Me = [(0, ne.L)()], Be = [(0, ne.L)()], fe = [(0, ne.L)()], Ne = [(0, ne.L)()], Qe = [(0, ne.L)()], (0, ve.j)(ee, null, Qe, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: ee => "refreshRate" in ee,
            get: ee => ee.refreshRate
          },
          metadata: Pe
        }, null, ge), (0, ve.j)(null, null, Me, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: ee => "isEnabled" in ee,
            get: ee => ee.isEnabled,
            set: (ee, Me) => {
              ee.isEnabled = Me
            }
          },
          metadata: Pe
        }, Ue, Ke), (0, ve.j)(null, null, Be, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: ee => "autoClear" in ee,
            get: ee => ee.autoClear,
            set: (ee, Me) => {
              ee.autoClear = Me
            }
          },
          metadata: Pe
        }, ke, ie), (0, ve.j)(null, null, fe, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: ee => "_generateMipMaps" in ee,
            get: ee => ee._generateMipMaps,
            set: (ee, Me) => {
              ee._generateMipMaps = Me
            }
          },
          metadata: Pe
        }, de, Oe), (0, ve.j)(null, null, Ne, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: ee => "_size" in ee,
            get: ee => ee._size,
            set: (ee, Me) => {
              ee._size = Me
            }
          },
          metadata: Pe
        }, Re, ue), Pe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Pe
        })
      })(), ee
    })();

    function fP(ee) {
      return "texture" in ee
    }

    function EP(ee) {
      return "value" in ee
    }
    async function NP(ee, Me, Be) {
      const fe = [Me.red, Me.green, Me.blue, Me.alpha],
        Ee = [],
        Ne = [];
      for (let Pe = 0; Pe < 4; Pe++) {
        const ee = fe[Pe];
        if (ee)
          if (fP(ee)) {
            if (ee.sourceChannel < 0 || ee.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let Me = Ee.indexOf(ee.texture); - 1 === Me && (Me = Ee.length, Ee.push(ee.texture)), Ne[Pe] = Me
          } else {
            if (!EP(ee)) throw new Error("Invalid channel input configuration");
            if (ee.value < 0 || ee.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            Ne[Pe] = -1
          }
        else Ne[Pe] = -1
      }
      let Qe = Me.outputSize;
      if (!Qe && Ee.length > 0) {
        let ee = 0;
        for (const Me of Ee) {
          const Pe = Me.getSize(),
            Be = Math.max(Pe.width, Pe.height);
          Be > ee && (ee = Be, Qe = Pe.width === Pe.height ? ee : Pe)
        }
      }
      Qe = Qe || 512;
      const Fe = [],
        ge = new Set;
      for (let Pe = 0; Pe < 4; Pe++) {
        const ee = fe[Pe],
          Me = ["RED", "GREEN", "BLUE", "ALPHA"][Pe];
        if (ee && fP(ee)) {
          Fe.push(`${Me}_FROM_TEXTURE`);
          const ee = Ne[Pe];
          ge.add(ee)
        }
      }
      ge.forEach((ee => {
        Fe.push(`USE_TEXTURE${ee}`)
      }));
      const Ue = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: Be.xd().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            Be.xd().isWebGPU ? await Promise.all([Pe.e(720).then((() => Pe(66546)))]) : await Promise.all([Pe.e(721).then((() => Pe(66552)))])
          },
          skipSceneRegistration: !0
        },
        Ke = new BP(ee, Qe, "textureMerger", Be, Ue);
      Ke.refreshRate = -1, Ke.defines = Fe.length > 0 ? "#define " + Fe.join("\n#define ") + "\n" : "";
      for (let Pe = 0; Pe < Ee.length; Pe++) ke = Ee[Pe], (ie = Ke).uOffset = ke.uOffset, ie.vOffset = ke.vOffset, ie.uScale = ke.uScale, ie.vScale = ke.vScale, ie.uAng = ke.uAng, ie.vAng = ke.vAng, ie.wAng = ke.wAng, ie.uRotationCenter = ke.uRotationCenter, ie.vRotationCenter = ke.vRotationCenter, Ke.setTexture(`inputTexture${Pe}`, Ee[Pe]);
      var ke, ie;
      for (let Pe = 0; Pe < 4; Pe++) {
        const ee = fe[Pe],
          Me = ["red", "green", "blue", "alpha"][Pe];
        if (ee && fP(ee)) {
          const Be = Ne[Pe];
          Ke.setInt(`${Me}TextureIndex`, Be), Ke.setInt(`${Me}SourceChannel`, ee.sourceChannel)
        } else {
          let Be;
          Be = ee && EP(ee) ? ee.value : 3 === Pe ? 1 : 0, Ke.setFloat(`${Me}ConstantValue`, Be)
        }
      }
      return await new Promise(((ee, Me) => {
        Ke.executeWhenReady((() => {
          try {
            Ke.render(), ee(Ke)
          } catch (Pe) {
            Me(Pe instanceof Error ? Pe : new Error(String(Pe)))
          }
        }))
      }))
    }

    function QP(ee, Me) {
      return {
        texture: ee,
        sourceChannel: Me
      }
    }

    function FP(ee) {
      return {
        value: ee
      }
    }

    function gP(ee, Me, Pe, Be) {
      return {
        red: ee,
        green: Me,
        blue: Pe,
        alpha: Be
      }
    }
    var UP = Pe(42849),
      KP = Pe(42941),
      kP = Pe(39567),
      iP = Pe(42993),
      dP = Pe(42932);
    class mP {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class OP extends UP.b {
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
        return !!this._options?.enableMultiview || this.Sm > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new mP;
        super(null), void 0 === ee.deterministicLockstep && (ee.deterministicLockstep = !1), void 0 !== ee.timeStep && (this._timeStep = ee.timeStep), void 0 === ee.lockstepMaxSteps && (ee.lockstepMaxSteps = 4), this._options = ee, kP.b.SetMatrixPrecision(!!ee.useHighPrecisionMatrix), this._caps = {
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
        }, ee.renderingCanvas && (this._renderingCanvas = ee.renderingCanvas), Ae.d.Log(`Babylon.js v${UP.b.Version} - Null engine`);
        const Me = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (Me.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (Me.Blob = function() {})
      }
      createVertexBuffer(ee) {
        const Me = new KP.e;
        return Me.references = 1, Me
      }
      createIndexBuffer(ee) {
        const Me = new KP.e;
        return Me.references = 1, Me
      }
      clear(ee, Me, Pe) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(ee, Me, Pe) {
        this._cachedViewport = ee
      }
      createUniformBuffer(ee) {
        const Me = new KP.e;
        return Me.references = 1, Me.TK = ee instanceof Array ? ee.length * Float32Array.BYTES_PER_ELEMENT : ee.byteLength, Me
      }
      createDynamicUniformBuffer(ee) {
        return this.createUniformBuffer(ee)
      }
      updateUniformBuffer(ee, Me, Pe, Be) {}
      bindUniformBufferBase(ee, Me, Pe) {}
      bindUniformBlock(ee, Me, Pe) {}
      createShaderProgram(ee, Me, Pe, Be, fe) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(ee, Me) {
        return []
      }
      getAttributes(ee, Me) {
        return []
      }
      bindSamplers(ee) {
        this._currentEffect = null
      }
      enableEffect(ee) {
        ee = null !== ee && (0, dP.b)(ee) ? ee.effect : ee, this._currentEffect = ee, ee && (ee.onBind && ee.onBind(ee), ee._onBindObservable && ee._onBindObservable.notifyObservers(ee))
      }
      setStateCullFaceType(ee, Me) {}
      setState(ee) {}
      setIntArray(ee, Me) {
        return !0
      }
      setIntArray2(ee, Me) {
        return !0
      }
      setIntArray3(ee, Me) {
        return !0
      }
      setIntArray4(ee, Me) {
        return !0
      }
      setFloatArray(ee, Me) {
        return !0
      }
      setFloatArray2(ee, Me) {
        return !0
      }
      setFloatArray3(ee, Me) {
        return !0
      }
      setFloatArray4(ee, Me) {
        return !0
      }
      setArray(ee, Me) {
        return !0
      }
      setArray2(ee, Me) {
        return !0
      }
      setArray3(ee, Me) {
        return !0
      }
      setArray4(ee, Me) {
        return !0
      }
      setMatrices(ee, Me) {
        return !0
      }
      setMatrix3x3(ee, Me) {
        return !0
      }
      setMatrix2x2(ee, Me) {
        return !0
      }
      setFloat(ee, Me) {
        return !0
      }
      setFloat2(ee, Me, Pe) {
        return !0
      }
      setFloat3(ee, Me, Pe, Be) {
        return !0
      }
      setBool(ee, Me) {
        return !0
      }
      setFloat4(ee, Me, Pe, Be, fe) {
        return !0
      }
      setAlphaMode(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[Pe] !== ee && (this.alphaState.setAlphaBlend(0 !== ee, 0), Me || this.setDepthWrite(0 === ee), this._alphaMode[Pe] = ee)
      }
      bindBuffers(ee, Me, Pe) {}
      wipeCaches(ee) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, ee && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(ee, Me, Pe, Be) {}
      drawElementsType(ee, Me, Pe, Be) {}
      drawArraysType(ee, Me, Pe, Be) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(ee) {}
      createTexture(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          Ne = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Qe = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const Fe = new nM.b(this, 1),
          ge = String(ee);
        return Fe.url = ge, Fe.generateMipMaps = !Me, Fe.samplingMode = fe, Fe.invertY = Pe, Fe.baseWidth = this._options.textureSize, Fe.baseHeight = this._options.textureSize, Fe.width = this._options.textureSize, Fe.height = this._options.textureSize, Qe && (Fe.format = Qe), Ne && (Fe._buffer = Ne), Fe.isReady = !0, Ee && setTimeout((() => {
          Ee(Fe)
        })), this._internalTexturesCache.push(Fe), Fe
      }
      _createHardwareRenderTargetWrapper(ee, Me, Pe) {
        const Be = new iP.e(ee, Me, Pe, this);
        return this._renderTargetWrapperCache.push(Be), Be
      }
      createRenderTargetTexture(ee, Me) {
        const Pe = this._createHardwareRenderTargetWrapper(!1, !1, ee),
          Be = {};
        void 0 !== Me && "object" === typeof Me ? (Be.generateMipMaps = Me.generateMipMaps, Be.generateDepthBuffer = void 0 === Me.generateDepthBuffer || Me.generateDepthBuffer, Be.generateStencilBuffer = Be.generateDepthBuffer && Me.generateStencilBuffer, Be.type = void 0 === Me.type ? 0 : Me.type, Be.samplingMode = void 0 === Me.samplingMode ? 3 : Me.samplingMode) : (Be.generateMipMaps = Me, Be.generateDepthBuffer = !0, Be.generateStencilBuffer = !1, Be.type = 0, Be.samplingMode = 3);
        const fe = new nM.b(this, 5);
        Pe.setTexture(fe);
        const Ee = ee.width || ee,
          Ne = ee.height || ee;
        return Pe._generateDepthBuffer = Be.generateDepthBuffer, Pe._generateStencilBuffer = !!Be.generateStencilBuffer, fe.baseWidth = Ee, fe.baseHeight = Ne, fe.width = Ee, fe.height = Ne, fe.isReady = !0, fe.samples = 1, fe.generateMipMaps = !!Be.generateMipMaps, fe.samplingMode = Be.samplingMode, fe.type = Be.type, this._internalTexturesCache.push(fe), Pe
      }
      createMultiviewRenderTargetTexture(ee, Me) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const Pe = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: ee,
            height: Me
          }),
          Be = new nM.b(this, 5, !0);
        return Be.baseWidth = ee, Be.baseHeight = Me, Be.width = ee, Be.height = Me, Be.isMultiview = !0, Be.isReady = !0, Be.format = 5, Be.samples = 1, Pe.setTextures(Be), Pe
      }
      bindMultiviewFramebuffer(ee) {
        this.bindFramebuffer(ee, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(ee, Me) {
        const Pe = this._createHardwareRenderTargetWrapper(!1, !0, ee),
          Be = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...Me
          };
        Be.generateStencilBuffer = Be.generateDepthBuffer && Be.generateStencilBuffer, (1 !== Be.type || this._caps.textureFloatLinearFiltering) && (2 !== Be.type || this._caps.textureHalfFloatLinearFiltering) || (Be.samplingMode = 1), Pe._generateDepthBuffer = Be.generateDepthBuffer, Pe._generateStencilBuffer = !!Be.generateStencilBuffer;
        const fe = new nM.b(this, 5);
        return fe.baseWidth = ee, fe.baseHeight = ee, fe.width = ee, fe.height = ee, fe.isReady = !0, fe.isCube = !0, fe.samples = 1, fe.generateMipMaps = !!Be.generateMipMaps, fe.samplingMode = Be.samplingMode, fe.type = Be.type, this._internalTexturesCache.push(fe), Pe
      }
      updateTextureSamplingMode(ee, Me) {
        Me.samplingMode = ee
      }
      createRawTexture(ee, Me, Pe, Be, fe, Ee, Ne) {
        let Qe = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          Fe = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          ge = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const Ue = new nM.b(this, 3);
        return Ue.baseWidth = Me, Ue.baseHeight = Pe, Ue.width = Me, Ue.height = Pe, Ue.format = Be, Ue.generateMipMaps = fe, Ue.samplingMode = Ne, Ue.invertY = Ee, Ue._compression = Qe, Ue.type = Fe, Ue._useSRGBBuffer = ge, this._doNotHandleContextLost || (Ue._bufferView = ee), Ue
      }
      updateRawTexture(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        ee && (ee._bufferView = Me, ee.format = Pe, ee.invertY = Be, ee._compression = fe, ee.type = Ee, ee._useSRGBBuffer = Ne)
      }
      bindFramebuffer(ee, Me, Pe, Be, fe) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ee, this._currentFramebuffer = null, this._cachedViewport && !fe && this.setViewport(this._cachedViewport, Pe, Be)
      }
      unBindFramebuffer(ee) {
        let Me = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, Me && Me(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(ee) {
        const Me = new KP.e;
        return Me.references = 1, Me.TK = 1, Me
      }
      updateDynamicTexture(ee, Me, Pe) {}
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
      updateDynamicIndexBuffer(ee, Me) {}
      updateDynamicVertexBuffer(ee, Me, Pe, Be) {}
      _bindTextureDirectly(ee, Me) {
        return this._boundTexturesCache[this._activeChannel] !== Me && (this._boundTexturesCache[this._activeChannel] = Me, !0)
      }
      _bindTexture(ee, Me) {
        ee < 0 || this._bindTextureDirectly(0, Me)
      }
      _deleteBuffer(ee) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(ee) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(ee, Me, Pe, Be, fe) {}
      _uploadDataToTextureDirectly(ee, Me) {}
      _uploadArrayBufferViewToTexture(ee, Me) {}
      _uploadImageToTexture(ee, Me) {}
    }
    Pe(43047), Pe(43085), Pe(43040);
    async function RP(ee) {
      const Me = ee.getInternalTexture();
      if (!Me || 1 !== Me.source) return null;
      if (Me.invertY) {
        const Me = ee.oW()?.xd();
        if (!(Me instanceof OP)) return null
      }
      const Pe = Me._buffer;
      let Be, Ee = ee.mimeType;
      try {
        Pe ? ArrayBuffer.isView(Pe) ? Be = Pe.buffer.slice(Pe.byteOffset, Pe.byteOffset + Pe.byteLength) : Pe instanceof ArrayBuffer ? Be = Pe : Pe instanceof Blob ? (Be = await Pe.arrayBuffer(), Ee = Pe.type || Ee) : "string" === typeof Pe ? (Be = await fe.Tools.LoadFileAsync(Pe), Ee = (0, Fe.c)(Pe) || Ee) : "undefined" !== typeof HTMLImageElement && Pe instanceof HTMLImageElement && (Be = await fe.Tools.LoadFileAsync(Pe.src), Ee = (0, Fe.c)(Pe.src) || Ee) : (Be = await fe.Tools.LoadFileAsync(Me.url), Ee = (0, Fe.c)(Me.url) || Ee)
      } catch {
        return null
      }
      if (Be && !Ee && Me.url) {
        const ee = Me.url.match(/^data:([^;,]+)/);
        Ee = ee ? ee[1] : (0, Fe.c)(Me.url)
      }
      return Be && Ee ? {
        data: Be,
        mimeType: Ee
      } : null
    }
    const uP = 1e-6,
      ZP = new Oe.Color3(.04, .04, .04),
      SP = 1024,
      rP = Oe.Color3.White(),
      IP = Oe.Color3.BlackReadOnly;

    function DP(ee) {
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

    function bP(ee, Me, Pe) {
      if (Me < ZP.r) return 0;
      const Be = ZP.r,
        fe = ee * Pe / (1 - ZP.r) + Me - 2 * ZP.r,
        Ee = fe * fe - 4 * Be * (ZP.r - Me);
      return Ze.Clamp((-fe + Math.sqrt(Ee)) / (2 * Be), 0, 1)
    }

    function vP(ee) {
      const Me = ee.diffuseColor.toLinearSpace(ee.oW().xd().useExactSrgbConversions).scale(.5),
        Pe = ee.alpha,
        Be = function(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Le.s(0, 1),
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Le.s(0, .1),
            Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Le.s(0, .1),
            fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Le.s(1300, .1);
          return function(ee, Me, Pe, Be, fe) {
            return (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * (1 - ee) * (1 - ee) * ee * Pe + 3 * (1 - ee) * ee * ee * Be + ee * ee * ee * fe
          }(Math.pow(ee / fe.x, .333333), Me.y, Pe.y, Be.y, fe.y)
        }(Ze.Clamp(ee.specularPower, 0, SP));
      return {
        baseColorFactor: [Me.r, Me.g, Me.b, Pe],
        metallicFactor: 0,
        roughnessFactor: Be
      }
    }

    function nP(ee, Me) {
      Me.needAlphaBlending() ? ee.alphaMode = "BLEND" : Me.needAlphaTesting() && (ee.alphaMode = "MASK", ee.alphaCutoff = Me.alphaCutOff)
    }

    function AP(ee, Me, Pe) {
      const Be = new Uint8Array(ee * Me * 4);
      for (let fe = 0; fe < Be.length; fe += 4) Be[fe] = Be[fe + 1] = Be[fe + 2] = Be[fe + 3] = 255;
      return Ie.e.CreateRGBATexture(Be, ee, Me, Pe)
    }

    function aP(ee) {
      if (ee instanceof Uint8Array) {
        const Me = ee.length,
          Pe = new Float32Array(ee.length);
        for (let Be = 0; Be < Me; ++Be) Pe[Be] = ee[Be] / 255;
        return Pe
      }
      if (ee instanceof Float32Array) return ee;
      throw new Error("Unsupported pixel format!")
    }
    class oP {
      constructor(ee) {
        this._exporter = ee, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(ee) {
        return ee ? this._textureMap.get(ee.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(ee, Me) {
        const Pe = vP(ee),
          Be = {
            name: ee.name
          };
        if (null == ee.backFaceCulling || ee.backFaceCulling || (ee.twoSidedLighting || fe.Tools.Warn(ee.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Be.doubleSided = !0), Me) {
          const Me = [],
            fe = ee.diffuseTexture;
          fe && Me.push(this.exportTextureAsync(fe).then((ee => {
            ee && (Pe.baseColorTexture = ee)
          })));
          const Ee = ee.bumpTexture;
          Ee && Me.push(this.exportTextureAsync(Ee).then((ee => {
            ee && (Be.normalTexture = ee, 1 !== Ee.level && (Be.normalTexture.scale = Ee.level))
          })));
          const Ne = ee.emissiveTexture;
          Ne && (Be.emissiveFactor = [1, 1, 1], Me.push(this.exportTextureAsync(Ne).then((ee => {
            ee && (Be.emissiveTexture = ee)
          }))));
          const Qe = ee.ambientTexture;
          Qe && Me.push(this.exportTextureAsync(Qe).then((ee => {
            if (ee) {
              const Me = {
                index: ee.index
              };
              Be.occlusionTexture = Me
            }
          }))), Me.length > 0 && (this._exporter._materialNeedsUVsSet.add(ee), await Promise.all(Me))
        }(ee.alpha < 1 || ee.opacityTexture) && (ee.alphaMode === De.c.ALPHA_COMBINE ? Be.alphaMode = "BLEND" : fe.Tools.Warn(ee.name + ": glTF 2.0 does not support alpha mode: " + ee.alphaMode.toString())), ee.emissiveColor && !ee.emissiveColor.equalsWithEpsilon(IP, uP) && (Be.emissiveFactor = ee.emissiveColor.GEe()), Be.pbrMetallicRoughness = Pe, nP(Be, ee), await this._finishMaterialAsync(Be, ee);
        const Ee = this._exporter._materials;
        return Ee.push(Be), Ee.length - 1
      }
      async _finishMaterialAsync(ee, Me) {
        const Pe = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", ee, Me),
          Be = [];
        for (const fe of Pe) Be.push(this.exportTextureAsync(fe));
        await Promise.all(Be), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", ee, Me)
      }
      _resizeTexturesToSameDimensions(ee, Me, Pe) {
        const Be = ee ? ee.getSize() : {
            width: 0,
            height: 0
          },
          fe = Me ? Me.getSize() : {
            width: 0,
            height: 0
          };
        let Ee, Ne;
        return Be.width < fe.width ? (Ee = ee && ee instanceof re.d ? Se.h.CreateResizedCopy(ee, fe.width, fe.height, !0) : AP(fe.width, fe.height, Pe), Ne = Me) : Be.width > fe.width ? (Ne = Me && Me instanceof re.d ? Se.h.CreateResizedCopy(Me, Be.width, Be.height, !0) : AP(Be.width, Be.height, Pe), Ee = ee) : (Ee = ee, Ne = Me), {
          texture1: Ee,
          texture2: Ne
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(ee, Me, Pe) {
        const Be = new Array;
        if (!ee && !Me) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const fe = ee ? ee.oW() : Me ? Me.oW() : null;
        if (fe) {
          const Ee = this._resizeTexturesToSameDimensions(ee, Me, fe),
            Ne = Ee.texture1?.getSize();
          let Qe, Fe;
          const ge = Ne.width,
            Ue = Ne.height,
            Ke = await Ee.texture1.readPixels(),
            ke = await Ee.texture2.readPixels();
          if (!Ke) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (Qe = aP(Ke), !ke) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          Fe = aP(ke);
          const ie = Fe.byteLength,
            de = new Uint8Array(ie),
            me = new Uint8Array(ie),
            Re = 4,
            ue = new Oe.Color3(0, 0, 0);
          let Ze = 0,
            Se = 0;
          for (let ee = 0; ee < Ue; ++ee)
            for (let Me = 0; Me < ge; ++Me) {
              const Be = (ge * ee + Me) * Re,
                Ne = {
                  diffuseColor: new Oe.Color3(Qe[Be], Qe[Be + 1], Qe[Be + 2]).toLinearSpace(fe.xd().useExactSrgbConversions).multiply(Pe.diffuseColor),
                  specularColor: new Oe.Color3(Fe[Be], Fe[Be + 1], Fe[Be + 2]).toLinearSpace(fe.xd().useExactSrgbConversions).multiply(Pe.specularColor),
                  glossiness: Fe[Be + 3] * Pe.glossiness
                },
                Ue = this._convertSpecularGlossinessToMetallicRoughness(Ne);
              ue.r = Math.max(ue.r, Ue.baseColor.r), ue.g = Math.max(ue.g, Ue.baseColor.g), ue.b = Math.max(ue.b, Ue.baseColor.b), Ze = Math.max(Ze, Ue.metallic), Se = Math.max(Se, Ue.roughness), me[Be] = 255 * Ue.baseColor.r, me[Be + 1] = 255 * Ue.baseColor.g, me[Be + 2] = 255 * Ue.baseColor.b, me[Be + 3] = Ee.texture1.hasAlpha ? 255 * Qe[Be + 3] : 255, de[Be] = 0, de[Be + 1] = 255 * Ue.roughness, de[Be + 2] = 255 * Ue.metallic, de[Be + 3] = 255
            }
          const re = {
            baseColor: ue,
            metallic: Ze,
            roughness: Se
          };
          let Ie = !1,
            De = !1;
          for (let ee = 0; ee < Ue; ++ee)
            for (let Me = 0; Me < ge; ++Me) {
              const Pe = (ge * ee + Me) * Re;
              me[Pe] /= re.baseColor.r > uP ? re.baseColor.r : 1, me[Pe + 1] /= re.baseColor.g > uP ? re.baseColor.g : 1, me[Pe + 2] /= re.baseColor.b > uP ? re.baseColor.b : 1;
              const Be = Oe.Color3.FromInts(me[Pe], me[Pe + 1], me[Pe + 2]).toGammaSpace(fe.xd().useExactSrgbConversions);
              me[Pe] = 255 * Be.r, me[Pe + 1] = 255 * Be.g, me[Pe + 2] = 255 * Be.b, Be.equalsWithEpsilon(rP, uP) || (De = !0), de[Pe + 1] /= re.roughness > uP ? re.roughness : 1, de[Pe + 2] /= re.metallic > uP ? re.metallic : 1;
              Oe.Color3.FromInts(255, de[Pe + 1], de[Pe + 2]).equalsWithEpsilon(rP, uP) || (Ie = !0)
            }
          return Ie && Be.push((0, be.EncodeImageAsync)(de, ge, Ue).then((ee => {
            re.metallicRoughnessTextureData = ee
          }))), De && Be.push((0, be.EncodeImageAsync)(me, ge, Ue).then((ee => {
            re.baseColorTextureData = ee
          }))), await Promise.all(Be).then((() => re))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(ee) {
        const Me = this._getPerceivedBrightness(ee.diffuseColor),
          Pe = this._getPerceivedBrightness(ee.specularColor),
          Be = 1 - this._getMaxComponent(ee.specularColor),
          fe = bP(Me, Pe, Be),
          Ee = ee.diffuseColor.scale(Be / (1 - ZP.r) / Math.max(1 - fe, uP)),
          Ne = ee.specularColor.subtract(ZP.scale(1 - fe)).scale(1 / Math.max(fe, uP));
        let Qe = Oe.Color3.Lerp(Ee, Ne, fe * fe);
        Qe = Qe.clampToRef(0, 1, Qe);
        return {
          baseColor: Qe,
          metallic: fe,
          roughness: 1 - ee.glossiness
        }
      }
      _getPerceivedBrightness(ee) {
        return Math.sqrt(.299 * ee.r * ee.r + .587 * ee.g * ee.g + .114 * ee.b * ee.b)
      }
      _getMaxComponent(ee) {
        return Math.max(ee.r, Math.max(ee.g, ee.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = [],
          Ue = {
            baseColor: ee,
            metallic: Me,
            roughness: Pe
          };
        if (Fe)
          if (Ne instanceof hM) {
            if (Ne.geometryOpacityTexture) {
              const ee = Be && Be.getInternalTexture() ? Be.getInternalTexture().uniqueId : 0,
                Me = Ne.geometryOpacityTexture && Ne.geometryOpacityTexture.getInternalTexture() ? Ne.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                Pe = Number(`${ee}${Me}`),
                fe = this._textureMap.get(Pe);
              fe ? Qe.baseColorTexture = fe : ge.push(NP("baseColorOpacityTexture", gP(Be ? QP(Be, 0) : FP(1), Be ? QP(Be, 1) : FP(1), Be ? QP(Be, 2) : FP(1), QP(Ne.geometryOpacityTexture, 0)), Ne.oW()).then((async ee => {
                const Me = await this.exportTextureAsync(ee, Pe);
                Me && (Qe.baseColorTexture = Me)
              })))
            } else Be && ge.push(this.exportTextureAsync(Be).then((ee => {
              ee && (Qe.baseColorTexture = ee)
            })));
            if (Ne._useMetallicFromMetallicTextureBlue && fe) ge.push(this.exportTextureAsync(fe).then((ee => {
              ee && (Qe.metallicRoughnessTexture = ee)
            })));
            else if (Ee || fe) {
              const ee = fe && fe.getInternalTexture() ? fe.getInternalTexture().uniqueId : 0,
                Me = Ee && Ee.getInternalTexture() ? Ee.getInternalTexture().uniqueId : 0,
                Pe = Number(`${ee}${Me}`),
                Be = this._textureMap.get(Pe);
              Be ? Qe.metallicRoughnessTexture = Be : ge.push(NP("MetalRoughTexture", gP(Ne.ambientOcclusionTexture ? QP(Ne.ambientOcclusionTexture, 0) : FP(1), Ee ? QP(Ee, 0) : FP(1), fe ? QP(fe, 0) : FP(1)), Ne.oW()).then((async ee => {
                const Me = await this.exportTextureAsync(ee, Pe);
                Me && (Qe.metallicRoughnessTexture = Me)
              })))
            }
          } else Be && ge.push(this.exportTextureAsync(Be).then((ee => {
            ee && (Qe.baseColorTexture = ee)
          }))), fe && ge.push(this.exportTextureAsync(fe).then((ee => {
            ee && (Qe.metallicRoughnessTexture = ee)
          })));
        return ge.length > 0 && (this._exporter._materialNeedsUVsSet.add(Ne), await Promise.all(ge)), Ue
      }
      _getTextureSampler(ee) {
        const Me = {};
        if (!ee || !(ee instanceof re.d)) return Me;
        const Pe = this._getGLTFTextureWrapMode(ee.wrapU);
        10497 !== Pe && (Me.wrapS = Pe);
        const Be = this._getGLTFTextureWrapMode(ee.wrapV);
        switch (10497 !== Be && (Me.wrapT = Be), ee.samplingMode) {
          case re.d.LINEAR_LINEAR:
            Me.magFilter = 9729, Me.minFilter = 9729;
            break;
          case re.d.LINEAR_NEAREST:
            Me.magFilter = 9729, Me.minFilter = 9728;
            break;
          case re.d.NEAREST_LINEAR:
            Me.magFilter = 9728, Me.minFilter = 9729;
            break;
          case re.d.NEAREST_LINEAR_MIPLINEAR:
            Me.magFilter = 9728, Me.minFilter = 9987;
            break;
          case re.d.NEAREST_NEAREST:
            Me.magFilter = 9728, Me.minFilter = 9728;
            break;
          case re.d.NEAREST_LINEAR_MIPNEAREST:
            Me.magFilter = 9728, Me.minFilter = 9985;
            break;
          case re.d.LINEAR_NEAREST_MIPNEAREST:
            Me.magFilter = 9729, Me.minFilter = 9984;
            break;
          case re.d.LINEAR_NEAREST_MIPLINEAR:
            Me.magFilter = 9729, Me.minFilter = 9986;
            break;
          case re.d.NEAREST_NEAREST_MIPLINEAR:
            Me.magFilter = 9728, Me.minFilter = 9986;
            break;
          case re.d.LINEAR_LINEAR_MIPLINEAR:
            Me.magFilter = 9729, Me.minFilter = 9987;
            break;
          case re.d.LINEAR_LINEAR_MIPNEAREST:
            Me.magFilter = 9729, Me.minFilter = 9985;
            break;
          case re.d.NEAREST_NEAREST_MIPNEAREST:
            Me.magFilter = 9728, Me.minFilter = 9984
        }
        return Me
      }
      _getGLTFTextureWrapMode(ee) {
        switch (ee) {
          case re.d.WRAP_ADDRESSMODE:
            return 10497;
          case re.d.CLAMP_ADDRESSMODE:
            return 33071;
          case re.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return fe.Tools.Error(`Unsupported Texture Wrap Mode ${ee}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(ee, Me, Pe) {
        const Be = {
            diffuseColor: ee._albedoColor,
            specularColor: ee._reflectivityColor,
            glossiness: ee._microSurface
          },
          fe = ee._albedoTexture,
          Ee = ee._reflectivityTexture,
          Ne = ee._useMicroSurfaceFromReflectivityMapAlpha;
        if (Ee && !Ne) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((fe || Ee) && Pe) {
          this._exporter._materialNeedsUVsSet.add(ee);
          const Pe = this._exportTextureSampler(fe || Ee),
            Ne = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(fe, Ee, Be),
            Qe = this._exporter._textures;
          if (Ne.baseColorTextureData) {
            const ee = await this._exportImageAsync(`baseColor${Qe.length}`, Ne.baseColorTextureData);
            Me.baseColorTexture = this._exportTextureInfo(ee, Pe, fe?.coordinatesIndex)
          }
          if (Ne.metallicRoughnessTextureData) {
            const ee = await this._exportImageAsync(`metallicRoughness${Qe.length}`, Ne.metallicRoughnessTextureData);
            Me.metallicRoughnessTexture = this._exportTextureInfo(ee, Pe, Ee?.coordinatesIndex)
          }
          return Ne
        }
        return this._convertSpecularGlossinessToMetallicRoughness(Be)
      }
      async exportPBRMaterialAsync(ee, Me) {
        const Pe = {},
          Be = {
            name: ee.name
          },
          fe = ee.isMetallicWorkflow();
        if (fe) {
          const Me = ee._albedoColor,
            Be = ee.alpha;
          Me && (Pe.baseColorFactor = [Me.r, Me.g, Me.b, Be])
        }
        const Ee = fe ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ee._albedoColor, ee._metallic, ee._roughness, ee._albedoTexture, ee._metallicTexture, ee._metallicTexture, ee, Pe, Me) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(ee, Pe, Me);
        await this._setMetallicRoughnessPbrMaterialAsync(Ee, ee, Be, Pe, Me), await this._finishMaterialAsync(Be, ee);
        const Ne = this._exporter._materials;
        return Ne.push(Be), Ne.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(ee, Me, Pe, Be, Ee) {
        if (nP(Pe, Me), ee.baseColor.equalsWithEpsilon(rP, uP) && Ze.WithinEpsilon(Me.alpha, 1, uP) || (Be.baseColorFactor = [ee.baseColor.r, ee.baseColor.g, ee.baseColor.b, Me.alpha]), null != ee.metallic && 1 !== ee.metallic && (Be.metallicFactor = ee.metallic), null != ee.roughness && 1 !== ee.roughness && (Be.roughnessFactor = ee.roughness), null == Me.backFaceCulling || Me.backFaceCulling || (Me._twoSidedLighting || fe.Tools.Warn(Me.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), Pe.doubleSided = !0), Ee) {
          const ee = [],
            fe = Me instanceof IM ? Me._bumpTexture : Me.geometryNormalTexture;
          fe && ee.push(this.exportTextureAsync(fe).then((ee => {
            ee && (Pe.normalTexture = ee, 1 !== fe.level && (Pe.normalTexture.scale = fe.level))
          })));
          const Ee = Me instanceof IM ? Me._ambientTexture : Me.ambientOcclusionTexture;
          Ee && ee.push(new Promise((async ee => {
            if (Me instanceof hM && Be.metallicRoughnessTexture) {
              const Me = this._exportTextureSampler(Ee),
                Pe = this._exporter._textures[Be.metallicRoughnessTexture.index].source,
                fe = this._exportTextureInfo(Pe, Me, Ee.coordinatesIndex);
              return this._textureMap.set(Ee.uniqueId, fe), this._exporter._extensionsPostExportTextures("exporter", fe, Ee), ee(fe)
            }
            return ee(await this.exportTextureAsync(Ee))
          })).then((async ee => {
            if (ee) {
              const Be = {
                index: ee.index,
                texCoord: ee.texCoord,
                extensions: ee.extensions
              };
              Pe.occlusionTexture = Be, Be.strength = Me instanceof IM ? Me._ambientTextureStrength : Me.ambientOcclusionTexture.level
            }
          })));
          const Ne = Me instanceof IM ? Me._emissiveTexture : Me.emissionColorTexture;
          Ne && ee.push(this.exportTextureAsync(Ne).then((ee => {
            ee && (Pe.emissiveTexture = ee)
          }))), ee.length > 0 && (this._exporter._materialNeedsUVsSet.add(Me), await Promise.all(ee))
        }
        const Ne = Me instanceof IM ? Me._emissiveColor : Me.emissionColor;
        Ne.equalsWithEpsilon(IP, uP) || (Pe.emissiveFactor = Ne.GEe()), Pe.pbrMetallicRoughness = Be
      }
      async exportOpenPBRMaterialAsync(ee, Me) {
        const Pe = {},
          Be = {
            name: ee.name
          },
          fe = ee.baseColor,
          Ee = ee.geometryOpacity;
        fe && (Pe.baseColorFactor = [fe.r, fe.g, fe.b, Ee]);
        const Ne = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(ee.baseColor, ee.baseMetalness, ee.specularRoughness, ee.baseColorTexture, ee.baseMetalnessTexture, ee.specularRoughnessTexture, ee, Pe, Me);
        await this._setMetallicRoughnessPbrMaterialAsync(Ne, ee, Be, Pe, Me), await this._finishMaterialAsync(Be, ee);
        const Qe = this._exporter._materials;
        return Qe.push(Be), Qe.length - 1
      }
      async exportTextureAsync(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = this._textureMap.get(Me ?? ee.uniqueId);
        if (Pe) return Pe;
        const Be = this._exportTextureSampler(ee),
          fe = await this._exportTextureImageAsync(ee);
        return Pe = this._exportTextureInfo(fe, Be, ee.coordinatesIndex), this._textureMap.set(Me ?? ee.uniqueId, Pe), this._exporter._extensionsPostExportTextures("exporter", Pe, ee), Pe
      }
      async _exportTextureImageAsync(ee) {
        const Me = ee.mimeType ?? "none",
          Pe = this._internalTextureToImage,
          Be = ee.getInternalTexture().uniqueId;
        Pe[Be] = Pe[Be] || {};
        let Ee = Pe[Be][Me];
        return void 0 === Ee && (Ee = (async () => {
          const Pe = await RP(ee);
          if (Pe && DP(Pe.mimeType) && ("none" === Me || Pe.mimeType === Me)) return await this._exportImageAsync(ee.name, new Blob([Pe.data], {
            type: Pe.mimeType
          }));
          let Be = "image/png";
          "none" !== Me && (DP(Me) ? Be = Me : (Be = "image/png", fe.Tools.Warn(`Unsupported media type: ${Me}. Exporting texture as PNG.`)));
          const Ee = ee.getSize(),
            Ne = await (0, Se.f)(ee),
            Qe = await (0, be.EncodeImageAsync)(Ne, Ee.width, Ee.height, Be);
          return await this._exportImageAsync(ee.name, Qe)
        })(), Pe[Be][Me] = Ee), await Ee
      }
      async _exportImageAsync(ee, Me) {
        const Pe = this._exporter._images;
        let Be;
        if (this._exporter._shouldUseGlb) {
          Be = {
            name: ee,
            mimeType: Me.type,
            bufferView: void 0
          };
          const Pe = await Me.arrayBuffer(),
            fe = this._exporter._bufferManager.createBufferView(new Uint8Array(Pe));
          this._exporter._bufferManager.setBufferView(Be, fe)
        } else {
          const Ee = ee.replace(/\.\/|\/|\.\\|\\/g, "_"),
            Ne = function(ee) {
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
            }(Me.type);
          let Qe = Ee + Ne;
          Pe.some((ee => ee.uri === Qe)) && (Qe = `${Ee}_${fe.Tools.RandomId()}${Ne}`), Be = {
            name: ee,
            uri: Qe
          }, this._exporter._imageData[Qe] = Me
        }
        return Pe.push(Be), Pe.length - 1
      }
      _exportTextureInfo(ee, Me, Pe) {
        const Be = this._exporter._textures;
        let fe = Be.findIndex((Pe => Pe.sampler == Me && Pe.source === ee)); - 1 === fe && (fe = Be.length, Be.push({
          source: ee,
          sampler: Me
        }));
        const Ee = {
          index: fe
        };
        return Pe && (Ee.texCoord = Pe), Ee
      }
      _exportTextureSampler(ee) {
        const Me = this._getTextureSampler(ee),
          Pe = this._exporter._samplers,
          Be = Pe.findIndex((ee => ee.minFilter === Me.minFilter && ee.magFilter === Me.magFilter && ee.wrapS === Me.wrapS && ee.wrapT === Me.wrapT));
        return -1 !== Be ? Be : (Pe.push(Me), Pe.length - 1)
      }
    }
    var wP = Pe(43080),
      JP = Pe(43212);
    (0, JP.b)();
    var XP = Pe(39558);
    const lP = Be.Matrix.Compose(new Be.qd(-1, 1, 1), Be.Quaternion.Identity(), Be.qd.Zero());

    function GP(ee, Me) {
      if (!(ee instanceof Ke.e)) return !1;
      if (Me) {
        if (!ee.getWorldMatrix().equalsWithEpsilon(Be.Matrix.IdentityReadOnly, XP.e)) return !1
      } else {
        if (!ee.getWorldMatrix().multiplyToRef(lP, Be.TmpVectors.Matrix[0]).equalsWithEpsilon(Be.Matrix.IdentityReadOnly, XP.e)) return !1
      }
      return !(ee instanceof ke.e && ee.geometry)
    }
    const VP = Be.qd.ZeroReadOnly,
      yP = Be.Quaternion.Identity(),
      LP = Be.qd.OneReadOnly,
      CP = new Be.qd(-1, 1, 1);

    function WP(ee, Me) {
      const {
        byteOffset: Pe,
        byteStride: Be,
        type: fe,
        normalized: Ee
      } = ee, Ne = ee.getSize(), Qe = Me.reduce(((ee, Me) => Me.getTotalVertices() > ee ? Me.getTotalVertices() : ee), -Number.MAX_VALUE);
      return {
        byteOffset: Pe,
        byteStride: Be,
        componentCount: Ne,
        type: fe,
        count: Qe * Ne,
        normalized: Ee,
        totalVertices: Qe,
        kind: ee.getKind()
      }
    }

    function YP(ee) {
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

    function TP(ee) {
      switch (ee) {
        case Ue.g.PositionKind:
        case Ue.g.NormalKind:
        case Ue.g.TangentKind:
        case Ue.g.ColorKind:
        case Ue.g.MatricesIndicesKind:
        case Ue.g.MatricesIndicesExtraKind:
        case Ue.g.MatricesWeightsKind:
        case Ue.g.MatricesWeightsExtraKind:
        case Ue.g.UVKind:
        case Ue.g.UV2Kind:
        case Ue.g.UV3Kind:
        case Ue.g.UV4Kind:
        case Ue.g.UV5Kind:
        case Ue.g.UV6Kind:
          return !0
      }
      return !1
    }

    function xP(ee) {
      const Me = Math.sqrt(ee.x * ee.x + ee.y * ee.y + ee.z * ee.z);
      Me > 0 && (ee.x /= Me, ee.y /= Me, ee.z /= Me)
    }

    function HP(ee) {
      return ee.x *= -1, ee
    }

    function qP(ee) {
      if (ee.x * ee.x + ee.y * ee.y > .5) {
        const Me = Math.abs(ee.x),
          Pe = Math.abs(ee.y);
        if (Me > Pe) {
          const Pe = Math.sign(ee.x);
          ee.x = Me, ee.y *= -Pe, ee.z *= -Pe, ee.w *= Pe
        } else {
          const Me = Math.sign(ee.y);
          ee.x *= -Me, ee.y = Pe, ee.z *= Me, ee.w *= -Me
        }
      } else {
        const Me = Math.abs(ee.z),
          Pe = Math.abs(ee.w);
        if (Me > Pe) {
          const Pe = Math.sign(ee.z);
          ee.x *= -Pe, ee.y *= Pe, ee.z = Me, ee.w *= -Pe
        } else {
          const Me = Math.sign(ee.w);
          ee.x *= Me, ee.y *= -Me, ee.z *= -Me, ee.w = Pe
        }
      }
      return ee
    }

    function zP(ee) {
      ee.FPe(-ee.z, ee.w, ee.x, -ee.y)
    }

    function pP(ee, Me) {
      const Pe = Be.qd.FromArrayToRef(Me.translation || [0, 0, 0], 0, Be.TmpVectors.qd[0]),
        fe = Be.Quaternion.FromArrayToRef(Me.rotation || [0, 0, 0, 1], 0, Be.TmpVectors.Quaternion[0]),
        Ee = Be.Matrix.ComposeToRef(LP, fe, Pe, Be.TmpVectors.Matrix[0]),
        Ne = Be.qd.FromArrayToRef(ee.translation || [0, 0, 0], 0, Be.TmpVectors.qd[2]),
        Qe = Be.Quaternion.FromArrayToRef(ee.rotation || [0, 0, 0, 1], 0, Be.TmpVectors.Quaternion[1]),
        Fe = Be.Matrix.ComposeToRef(LP, Qe, Ne, Be.TmpVectors.Matrix[1]);
      Ee.multiplyToRef(Fe, Fe), Fe.decompose(void 0, fe, Pe), Pe.equalsWithEpsilon(VP, XP.e) ? delete Me.translation : Me.translation = Pe.GEe(), fe.equalsWithEpsilon(yP, XP.e) ? delete Me.rotation : Me.rotation = fe.GEe(), Me.scale && delete Me.scale
    }

    function cP(ee, Me) {
      if (!(Me instanceof Ke.e)) return !1;
      if (!(1 === Me.getChildren().length && 0 === ee.getChildren().length && ee.parent === Me)) return !1;
      const Pe = ee.oW(),
        Be = ee instanceof JP.c && !Pe.useRightHandedSystem ? CP : LP;
      return !!Me.uK.equalsWithEpsilon(Be, XP.e) || (Ae.d.Warn(`Cannot collapse node ${ee.name} into parent node ${Me.name} with modified scaling.`), !1)
    }

    function jP(ee) {
      if (ee instanceof Array) {
        const Me = new Float32Array(ee);
        return new Uint8Array(Me.buffer, Me.byteOffset, Me.byteLength)
      }
      return ArrayBuffer.isView(ee) ? new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength) : new Uint8Array(ee)
    }

    function sP(ee, Me) {
      for (const [Pe, Be] of Object.entries(ee)) {
        const fe = Me[Pe];
        (Array.isArray(Be) && Array.isArray(fe) && hP(Be, fe) || Be === fe) && delete ee[Pe]
      }
      return ee
    }

    function hP(ee, Me) {
      return ee.length === Me.length && ee.every(((ee, Pe) => ee === Me[Pe]))
    }
    const tP = new Map([
      [Int8Array, (ee, Me, Pe) => ee.setInt8(Me, Pe)],
      [Uint8Array, (ee, Me, Pe) => ee.setUint8(Me, Pe)],
      [Uint8ClampedArray, (ee, Me, Pe) => ee.setUint8(Me, Pe)],
      [Int16Array, (ee, Me, Pe) => ee.setInt16(Me, Pe, !0)],
      [Uint16Array, (ee, Me, Pe) => ee.setUint16(Me, Pe, !0)],
      [Int32Array, (ee, Me, Pe) => ee.setInt32(Me, Pe, !0)],
      [Uint32Array, (ee, Me, Pe) => ee.setUint32(Me, Pe, !0)],
      [Float32Array, (ee, Me, Pe) => ee.setFloat32(Me, Pe, !0)],
      [Float64Array, (ee, Me, Pe) => ee.setFloat64(Me, Pe, !0)]
    ]);
    class eB {
      writeTypedArray(ee) {
        this._checkGrowBuffer(ee.byteLength);
        const Me = tP.get(ee.constructor);
        for (let Pe = 0; Pe < ee.length; Pe++) Me(this._dataView, this._byteOffset, ee[Pe]), this._byteOffset += ee.BYTES_PER_ELEMENT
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
        const Me = this.byteOffset + ee;
        if (Me > this._data.byteLength) {
          const ee = new Uint8Array(2 * Me);
          ee.set(this._data), this._data = ee, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function MB(ee) {
      return ee % 4 === 0 ? 4 : ee % 2 === 0 ? 2 : 1
    }
    class PB {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(ee) {
        let Me = 0;
        this._bufferViewToData.forEach((ee => {
          Me += ee.byteLength
        }));
        const Pe = new eB(Me),
          Be = Array.from(this._bufferViewToData.keys()).sort(((ee, Me) => MB(Me.byteLength) - MB(ee.byteLength)));
        for (const fe of Be) {
          fe.byteOffset = Pe.byteOffset, ee.push(fe);
          const Me = ee.length - 1,
            Be = this.getPropertiesWithBufferView(fe);
          for (const ee of Be) ee.bufferView = Me;
          Pe.writeTypedArray(this._bufferViewToData.get(fe)), this._bufferViewToData.delete(fe)
        }
        return Pe.getOutputData()
      }
      createBufferView(ee, Me) {
        const Pe = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: ee.byteLength,
          byteStride: Me
        };
        return this._bufferViewToData.set(Pe, ee), Pe
      }
      createAccessor(ee, Me, Pe, Be, fe, Ee, Ne) {
        this._verifyBufferView(ee);
        const Qe = {
          bufferView: void 0,
          componentType: Pe,
          count: Be,
          type: Me,
          min: Ee?.min,
          max: Ee?.max,
          normalized: Ne,
          byteOffset: fe
        };
        return this.setBufferView(Qe, ee), this._accessorToBufferView.set(Qe, ee), Qe
      }
      setBufferView(ee, Me) {
        this._verifyBufferView(Me);
        this.getPropertiesWithBufferView(Me).push(ee)
      }
      removeBufferView(ee) {
        const Me = this.getPropertiesWithBufferView(ee);
        for (const Pe of Me) void 0 !== Pe.bufferView && delete Pe.bufferView;
        this._bufferViewToData.delete(ee), this._bufferViewToProperties.delete(ee), this._accessorToBufferView.forEach(((Me, Pe) => {
          Me === ee && (void 0 !== Pe.byteOffset && delete Pe.byteOffset, this._accessorToBufferView.delete(Pe))
        }))
      }
      getBufferView(ee) {
        const Me = this._accessorToBufferView.get(ee);
        return this._verifyBufferView(Me), Me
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
    var BB = Pe(43218);
    (0, BB.g)();
    var fB = Pe(43456);
    (0, fB.d)();
    var EB = Pe(43273),
      NB = Pe(43898);
    (0, NB.h)();
    let QB = (() => {
      var ee;
      let Me, Pe, Be = [],
        fe = [],
        Ee = [],
        Ne = [];
      return ee = class {
        get influence() {
          return this._influence
        }
        set influence(ee) {
          if (this._influence === ee) return;
          const Me = this._influence;
          this._influence = ee, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === Me || 0 === ee)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(ee) {
          this._animationPropertiesOverride = ee
        }
        constructor(ee) {
          let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = ee, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new eP.d, this._onDataLayoutChanged = new eP.d, this.id = (0, ve.m)(this, Be, void 0), this.morphTargetManager = ((0, ve.m)(this, fe), (0, ve.m)(this, Ee, null)), this._animationPropertiesOverride = ((0, ve.m)(this, Ne), null), this.id = ee, this.morphTargetManager = Qe, this._scene = Pe || me.c.LastCreatedScene, this.influence = Me, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        Qge(ee) {
          const Me = this.hasPositions;
          this._positions = ee, Me !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(ee) {
          const Me = this.hasNormals;
          this._normals = ee, Me !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(ee) {
          const Me = this.hasTangents;
          this._tangents = ee, Me !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(ee) {
          const Me = this.hasUVs;
          this._uvs = ee, Me !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(ee) {
          const Me = this.hasUV2s;
          this._uv2s = ee, Me !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(ee) {
          const Me = this.hasColors;
          this._colors = ee, Me !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const Me = DM.e.Clone((() => new ee(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return Me._positions = this._positions, Me._normals = this._normals, Me._tangents = this._tangents, Me._uvs = this._uvs, Me._uv2s = this._uv2s, Me._colors = this._colors, Me
        }
        serialize() {
          const ee = {};
          return ee.name = this.name, ee.influence = this.influence, null != this.id && (ee.id = this.id), ee.uniqueId = this.uniqueId, ee.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (ee.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (ee.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (ee.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (ee.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (ee.colors = Array.prototype.slice.call(this.getColors())), DM.e.AppendSerializedAnimations(this, ee), ee
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(Me, Pe) {
          let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const fe = new ee(Me.name, Me.influence, Pe, Be);
          if (fe.Qge(Me.positions), null != Me.id && (fe.id = Me.id), Me.normals && fe.setNormals(Me.normals), Me.tangents && fe.setTangents(Me.tangents), Me.uvs && fe.setUVs(Me.uvs), Me.uv2s && fe.setUV2s(Me.uv2s), Me.colors && fe.setColors(Me.colors), Me.animations) {
            for (let ee = 0; ee < Me.animations.length; ee++) {
              const Pe = Me.animations[ee],
                Be = (0, YM.e)("BABYLON.Animation");
              Be && fe.animations.push(Be.Parse(Pe))
            }
            Me.autoAnimate && Pe && Pe.beginAnimation(fe, Me.autoAnimateFrom, Me.autoAnimateTo, Me.autoAnimateLoop, Me.autoAnimateSpeed || 1)
          }
          return fe
        }
        static FromMesh(Me, Pe, Be) {
          Pe || (Pe = Me.name);
          const fe = new ee(Pe, Be, Me.oW(), Me.morphTargetManager);
          return fe.Qge(Me.getVerticesData(Ce.k.PositionKind)), Me.isVerticesDataPresent(Ce.k.NormalKind) && fe.setNormals(Me.getVerticesData(Ce.k.NormalKind)), Me.isVerticesDataPresent(Ce.k.TangentKind) && fe.setTangents(Me.getVerticesData(Ce.k.TangentKind)), Me.isVerticesDataPresent(Ce.k.UVKind) && fe.setUVs(Me.getVerticesData(Ce.k.UVKind)), Me.isVerticesDataPresent(Ce.k.UV2Kind) && fe.setUV2s(Me.getVerticesData(Ce.k.UV2Kind)), Me.isVerticesDataPresent(Ce.k.ColorKind) && fe.setColors(Me.getVerticesData(Ce.k.ColorKind)), fe
        }
      }, (() => {
        const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        Me = [(0, ne.L)()], Pe = [(0, ne.L)()], (0, ve.j)(null, null, Me, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: ee => "id" in ee,
            get: ee => ee.id,
            set: (ee, Me) => {
              ee.id = Me
            }
          },
          metadata: Qe
        }, Be, fe), (0, ve.j)(null, null, Pe, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: ee => "morphTargetManager" in ee,
            get: ee => ee.morphTargetManager,
            set: (ee, Me) => {
              ee.morphTargetManager = Me
            }
          },
          metadata: Qe
        }, Ee, Ne), Qe && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Qe
        })
      })(), ee
    })();
    var FB, gB = Pe(43953),
      UB = Pe(43268);
    ! function(ee) {
      ee[ee.INTANGENT = 0] = "INTANGENT", ee[ee.OUTTANGENT = 1] = "OUTTANGENT"
    }(FB || (FB = {}));
    class KB {
      static _IsTransformable(ee) {
        return ee && (ee instanceof Ke.e || ee instanceof BB.d || ee instanceof UB.e)
      }
      static _CreateNodeAnimation(ee, Me, Pe, Be, Ee) {
        if (this._IsTransformable(ee)) {
          const Ne = [],
            Qe = [],
            Fe = Me.getKeys(),
            ge = KB._CalculateMinMaxKeyFrames(Fe),
            Ue = KB._DeduceInterpolation(Fe, Pe, Be),
            Ke = Ue.interpolationType,
            ke = Ue.shouldBakeAnimation;
          if (ke ? KB._CreateBakedAnimation(ee, Me, Pe, ge.min, ge.max, Me.framePerSecond, Ee, Ne, Qe, ge, Be) : "LINEAR" === Ke || "STEP" === Ke ? KB._CreateLinearOrStepAnimation(ee, Me, Pe, Ne, Qe, Be) : "CUBICSPLINE" === Ke ? KB._CreateCubicSplineAnimation(ee, Me, Pe, Ne, Qe, Be) : KB._CreateBakedAnimation(ee, Me, Pe, ge.min, ge.max, Me.framePerSecond, Ee, Ne, Qe, ge, Be), Ne.length && Qe.length) {
            return {
              inputs: Ne,
              outputs: Qe,
              samplerInterpolation: Ke,
              inputsMin: ke ? ge.min : fe.Tools.FloatRound(ge.min / Me.framePerSecond),
              inputsMax: ke ? ge.max : fe.Tools.FloatRound(ge.max / Me.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(ee) {
        let Me = null,
          Pe = "VEC3",
          Be = !1;
        const Ee = ee.targetProperty.split(".");
        switch (Ee[0]) {
          case "uK":
            Me = "scale";
            break;
          case "position":
            Me = "translation";
            break;
          case "rotation":
            Pe = "VEC4", Me = "rotation";
            break;
          case "rotationQuaternion":
            Pe = "VEC4", Be = !0, Me = "rotation";
            break;
          case "influence":
            Pe = "SCALAR", Me = "weights";
            break;
          default:
            fe.Tools.Error(`Unsupported animatable property ${Ee[0]}`)
        }
        return Me ? {
          animationChannelTargetPath: Me,
          dataAccessorType: Pe,
          useQuaternion: Be
        } : (fe.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        let Ke;
        if (KB._IsTransformable(ee) && ee.animations)
          for (const ke of ee.animations) {
            if (Ue && !Ue(ke)) continue;
            const fe = KB._DeduceAnimationInfo(ke);
            fe && (Ke = {
              name: ke.name,
              samplers: [],
              channels: []
            }, KB._AddAnimation(`${ke.name}`, ke.hasRunningRuntimeAnimations ? Me : Ke, ee, ke, fe.dataAccessorType, fe.animationChannelTargetPath, Be, Ee, Ne, Qe, fe.useQuaternion, Fe, ge), Ke.samplers.length && Ke.channels.length && Pe.push(Ke))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
        let Ke;
        if (ee instanceof gB.c) {
          const fe = ee.morphTargetManager;
          if (fe)
            for (let ke = 0; ke < fe.numTargets; ++ke) {
              const ie = fe.getTarget(ke);
              for (const de of ie.animations) {
                if (Ue && !Ue(de)) continue;
                const ie = new NB.d(`${de.name}`, "influence", de.framePerSecond, de.dataType, de.jE, de.enableBlending),
                  me = [],
                  Oe = de.getKeys();
                for (let ee = 0; ee < Oe.length; ++ee) {
                  const Me = Oe[ee];
                  for (let ee = 0; ee < fe.numTargets; ++ee) ee == ke ? me.push(Me) : me.push({
                    frame: Me.frame,
                    value: 0
                  })
                }
                ie.setKeys(me, !0);
                const Re = KB._DeduceAnimationInfo(ie);
                Re && (Ke = {
                  name: ie.name,
                  samplers: [],
                  channels: []
                }, KB._AddAnimation(de.name, de.hasRunningRuntimeAnimations ? Me : Ke, ee, ie, Re.dataAccessorType, Re.animationChannelTargetPath, Be, Ee, Ne, Qe, Re.useQuaternion, Fe, ge, fe.numTargets), Ke.samplers.length && Ke.channels.length && Pe.push(Ke))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge) {
        let Ue;
        if (ee.animationGroups) {
          const Ke = ee.animationGroups;
          for (const ke of Ke) {
            const Ke = new Map,
              ie = new Map,
              de = new Set,
              me = ke.to - ke.from;
            Ue = {
              name: ke.name,
              channels: [],
              samplers: []
            };
            for (let Me = 0; Me < ke.targetedAnimations.length; ++Me) {
              const ge = ke.targetedAnimations[Me],
                me = ge.target,
                Oe = ge.animation;
              if (Fe && !Fe(Oe)) continue;
              const Re = Qe.has(me);
              if (this._IsTransformable(me) || 1 === me.length && this._IsTransformable(me[0])) {
                const ee = KB._DeduceAnimationInfo(ge.animation);
                if (ee) {
                  const Me = this._IsTransformable(me) ? me : this._IsTransformable(me[0]) ? me[0] : null;
                  Me && KB._AddAnimation(`${Oe.name}`, Ue, Me, Oe, ee.dataAccessorType, ee.animationChannelTargetPath, Pe, Be, fe, Ee, ee.useQuaternion, Ne, Re)
                }
              } else if (me instanceof QB || 1 === me.length && me[0] instanceof QB) {
                if (KB._DeduceAnimationInfo(ge.animation)) {
                  const Me = me instanceof QB ? me : me[0];
                  if (Me) {
                    const Pe = ee.morphTargetManagers.find((ee => {
                      for (let Pe = 0; Pe < ee.numTargets; ++Pe)
                        if (ee.getTarget(Pe) === Me) return !0;
                      return !1
                    }));
                    if (Pe) {
                      const Be = ee.meshes.find((ee => ee.morphTargetManager === Pe));
                      Be && (Ke.has(Be) || Ke.set(Be, new Map), Ke.get(Be)?.set(Me, Oe), de.add(Be), ie.set(Be, Oe))
                    }
                  }
                }
              }
            }
            de.forEach((ee => {
              const Me = ee.morphTargetManager;
              let Qe = null;
              const Fe = [],
                ge = ie.get(ee).getKeys(),
                de = ge.length;
              for (let Pe = 0; Pe < de; ++Pe)
                for (let Be = 0; Be < Me.numTargets; ++Be) {
                  const fe = Me.getTarget(Be),
                    Ee = Ke.get(ee);
                  if (Ee) {
                    const Me = Ee.get(fe);
                    Me ? (Qe || (Qe = new NB.d(`${ke.name}_${ee.name}_MorphWeightAnimation`, "influence", Me.framePerSecond, NB.d.ANIMATIONTYPE_FLOAT, Me.jE, Me.enableBlending)), Fe.push(Me.getKeys()[Pe])) : Fe.push({
                      frame: ke.from + me / de * Pe,
                      value: fe.influence,
                      inTangent: ge[0].inTangent ? 0 : void 0,
                      outTangent: ge[0].outTangent ? 0 : void 0
                    })
                  }
                }
              Qe.setKeys(Fe, !0);
              const Oe = KB._DeduceAnimationInfo(Qe);
              Oe && KB._AddAnimation(`${ke.name}_${ee.name}_MorphWeightAnimation`, Ue, ee, Qe, Oe.dataAccessorType, Oe.animationChannelTargetPath, Pe, Be, fe, Ee, Oe.useQuaternion, Ne, !1, Me?.numTargets)
            })), Ue.channels.length && Ue.samplers.length && (ge?.set(ke, Me.length), Me.push(Ue))
          }
        }
      }
      static _AddAnimation(ee, Me, Pe, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de) {
        const me = KB._CreateNodeAnimation(Pe, fe, Ne, Ke, ke);
        let Oe, Re, ue, Ze, Se, re;
        if (me) {
          if (de) {
            let ee, Me = 0;
            const Pe = [];
            for (; me.inputs.length > 0;) ee = me.inputs.shift(), Me % de == 0 && Pe.push(ee), Me++;
            me.inputs = Pe
          }
          const ee = Qe.get(Pe),
            fe = new Float32Array(me.inputs);
          Oe = Fe.createBufferView(fe), Re = Fe.createAccessor(Oe, "SCALAR", 5126, me.inputs.length, void 0, {
            min: [me.inputsMin],
            max: [me.inputsMax]
          }), Ue.push(Re), ue = Ue.length - 1;
          const ge = new Be.Quaternion,
            Ke = new Be.qd,
            ke = new Be.qd,
            Ie = Pe instanceof BB.d,
            De = YP(Ee),
            be = new Float32Array(me.outputs.length * De);
          me.outputs.forEach((function(ee, Me) {
            let Pe = ee;
            switch (Ne) {
              case "translation":
                ie && (Be.qd.FromArrayToRef(ee, 0, ke), HP(ke), ke.toArray(Pe));
                break;
              case "rotation":
                4 === ee.length ? Be.Quaternion.FromArrayToRef(ee, 0, ge) : (Pe = new Array(4), Be.qd.FromArrayToRef(ee, 0, Ke), Be.Quaternion.FromEulerVectorToRef(Ke, ge)), ie && (qP(ge), Ie && zP(ge)), ge.toArray(Pe)
            }
            be.set(Pe, Me * De)
          })), Oe = Fe.createBufferView(be), Re = Fe.createAccessor(Oe, Ee, 5126, me.outputs.length), Ue.push(Re), Ze = Ue.length - 1, Se = {
            interpolation: me.samplerInterpolation,
            input: ue,
            output: Ze
          }, Me.samplers.push(Se), re = {
            sampler: Me.samplers.length - 1,
            target: {
              node: ee,
              path: Ne
            }
          }, Me.channels.push(re)
        }
      }
      static _CreateBakedAnimation(ee, Me, Pe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke) {
        let ie;
        const de = Be.Quaternion.Identity();
        let me, Oe, Re, ue, Ze, Se = null,
          re = null;
        Ke.min = fe.Tools.FloatRound(Ee / Qe);
        const Ie = Me.getKeys();
        for (let Be = 0, De = Ie.length; Be < De; ++Be) {
          if (Oe = Ie[Be], Be + 1 < De)
            if (Re = Ie[Be + 1], Oe.value.equals && Oe.value.equals(Re.value) || Oe.value === Re.value) {
              if (0 !== Be) continue;
              Ze = Oe.frame
            } else Ze = Re.frame;
          else {
            if (ue = Ie[Be - 1], Oe.value.equals && Oe.value.equals(ue.value) || Oe.value === ue.value) continue;
            Ze = Ne
          }
          if (Ze)
            for (let Be = Oe.frame; Be <= Ze; Be += Fe) {
              if (me = fe.Tools.FloatRound(Be / Qe), me === Se) continue;
              Se = me, re = me;
              const Ee = {
                key: 0,
                repeatCount: 0,
                jE: Me.jE
              };
              ie = Me._interpolate(Be, Ee), KB._SetInterpolatedValue(ee, ie, me, Me, Pe, de, ge, Ue, ke)
            }
        }
        re && (Ke.max = re)
      }
      static _ConvertFactorToVector3OrQuaternion(ee, Me, Pe, Ee, Ne) {
        const Qe = KB._GetBasePositionRotationOrScale(Me, Ee, Ne),
          Fe = Pe.targetProperty.split("."),
          ge = Fe ? Fe[1] : "",
          Ue = Ne ? Be.Quaternion.FromArray(Qe).normalize() : Be.qd.FromArray(Qe);
        switch (ge) {
          case "x":
          case "y":
          case "z":
            Ue[ge] = ee;
            break;
          case "w":
            Ue.w = ee;
            break;
          default:
            fe.Tools.Error(`glTFAnimation: Unsupported component name "${ge}"!`)
        }
        return Ue
      }
      static _SetInterpolatedValue(ee, Me, Pe, fe, Ee, Ne, Qe, Fe, ge) {
        let Ue;
        Qe.push(Pe), "weights" !== Ee ? (fe.dataType === NB.d.ANIMATIONTYPE_FLOAT && (Me = this._ConvertFactorToVector3OrQuaternion(Me, ee, fe, Ee, ge)), "rotation" === Ee ? (ge ? Ne = Me : (Ue = Me, Be.Quaternion.RotationYawPitchRollToRef(Ue.y, Ue.x, Ue.z, Ne)), Fe.push(Ne.GEe())) : (Ue = Me, Fe.push(Ue.GEe()))) : Fe.push([Me])
      }
      static _CreateLinearOrStepAnimation(ee, Me, Pe, Be, fe, Ee) {
        for (const Ne of Me.getKeys()) Be.push(Ne.frame / Me.framePerSecond), KB._AddKeyframeValue(Ne, Me, fe, Pe, ee, Ee)
      }
      static _CreateCubicSplineAnimation(ee, Me, Pe, Be, fe, Ee) {
        Me.getKeys().forEach((function(Ne) {
          Be.push(Ne.frame / Me.framePerSecond), KB._AddSplineTangent(FB.INTANGENT, fe, Pe, "CUBICSPLINE", Ne, Ee), KB._AddKeyframeValue(Ne, Me, fe, Pe, ee, Ee), KB._AddSplineTangent(FB.OUTTANGENT, fe, Pe, "CUBICSPLINE", Ne, Ee)
        }))
      }
      static _GetBasePositionRotationOrScale(ee, Me, Pe) {
        let fe;
        if ("rotation" === Me)
          if (Pe) {
            fe = (ee.rotationQuaternion ?? Be.Quaternion.Identity()).GEe()
          } else {
            fe = (ee.rotation ?? Be.qd.Zero()).GEe()
          }
        else if ("translation" === Me) {
          fe = (ee.position ?? Be.qd.Zero()).GEe()
        } else {
          fe = (ee.uK ?? Be.qd.One()).GEe()
        }
        return fe
      }
      static _AddKeyframeValue(ee, Me, Pe, Ee, Ne, Qe) {
        let Fe;
        const ge = Me.dataType;
        if (ge === NB.d.ANIMATIONTYPE_VECTOR3) {
          let Me = ee.value.GEe();
          if ("rotation" === Ee) {
            const ee = Be.qd.FromArray(Me);
            Me = Be.Quaternion.RotationYawPitchRoll(ee.y, ee.x, ee.z).GEe()
          }
          Pe.push(Me)
        } else if (ge === NB.d.ANIMATIONTYPE_FLOAT) {
          if ("weights" === Ee) Pe.push([ee.value]);
          else if (Fe = this._ConvertFactorToVector3OrQuaternion(ee.value, Ne, Me, Ee, Qe), Fe) {
            if ("rotation" === Ee) {
              const ee = Qe ? Fe : Be.Quaternion.RotationYawPitchRoll(Fe.y, Fe.x, Fe.z).normalize();
              Pe.push(ee.GEe())
            }
            Pe.push(Fe.GEe())
          }
        } else ge === NB.d.ANIMATIONTYPE_QUATERNION ? Pe.push(ee.value.normalize().GEe()) : fe.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(ee, Me, Pe) {
        let Be, fe, Ee = !1;
        if ("rotation" === Me && !Pe) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let Ne = 0, Qe = ee.length; Ne < Qe; ++Ne)
          if (fe = ee[Ne], fe.inTangent || fe.outTangent)
            if (Be) {
              if ("CUBICSPLINE" !== Be) {
                Be = "LINEAR", Ee = !0;
                break
              }
            } else Be = "CUBICSPLINE";
        else if (Be) {
          if ("CUBICSPLINE" === Be || fe.interpolation && 1 === fe.interpolation && "STEP" !== Be) {
            Be = "LINEAR", Ee = !0;
            break
          }
        } else Be = fe.interpolation && 1 === fe.interpolation ? "STEP" : "LINEAR";
        return Be || (Be = "LINEAR"), {
          interpolationType: Be,
          shouldBakeAnimation: Ee
        }
      }
      static _AddSplineTangent(ee, Me, Pe, fe, Ee, Ne) {
        let Qe;
        const Fe = ee === FB.INTANGENT ? Ee.inTangent : Ee.outTangent;
        if ("CUBICSPLINE" === fe) {
          if ("rotation" === Pe)
            if (Fe)
              if (Ne) Qe = Fe.GEe();
              else {
                const ee = Fe;
                Qe = Be.Quaternion.RotationYawPitchRoll(ee.y, ee.x, ee.z).GEe()
              }
          else Qe = [0, 0, 0, 0];
          else Qe = "weights" === Pe ? Fe ? [Fe] : [0] : Fe ? Fe.GEe() : [0, 0, 0];
          Me.push(Qe)
        }
      }
      static _CalculateMinMaxKeyFrames(ee) {
        let Me = 1 / 0,
          Pe = -1 / 0;
        return ee.forEach((function(ee) {
          Me = Math.min(Me, ee.frame), Pe = Math.max(Pe, ee.frame)
        })), {
          min: Me,
          max: Pe
        }
      }
    }

    function kB(ee, Me, Pe, Ee, Ne, Qe) {
      const Fe = {
          attributes: {},
          influence: ee.influence,
          name: ee.name
        },
        ge = Me.geometry;
      if (!ge) return fe.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), Fe;
      const Ke = Qe ? -1 : 1,
        ke = Be.qd.Zero();
      let ie, de;
      if (ee.hasPositions) {
        const Ee = ee.getPositions(),
          Qe = ge.getVerticesData(Ue.g.PositionKind);
        if (Qe) {
          const ee = new Float32Array(Qe.length),
            Me = [1 / 0, 1 / 0, 1 / 0],
            fe = [-1 / 0, -1 / 0, -1 / 0];
          de = Qe.length / 3, ie = 0;
          for (let Pe = ie; Pe < de; ++Pe) {
            const Ne = Be.qd.FromArray(Qe, 3 * Pe);
            Be.qd.FromArray(Ee, 3 * Pe).subtractToRef(Ne, ke), ke.x *= Ke, Me[0] = Math.min(Me[0], ke.x), fe[0] = Math.max(fe[0], ke.x), Me[1] = Math.min(Me[1], ke.y), fe[1] = Math.max(fe[1], ke.y), Me[2] = Math.min(Me[2], ke.z), fe[2] = Math.max(fe[2], ke.z), ee[3 * Pe] = ke.x, ee[3 * Pe + 1] = ke.y, ee[3 * Pe + 2] = ke.z
          }
          const ge = Pe.createBufferView(ee, 12),
            Ue = Pe.createAccessor(ge, "VEC3", 5126, Ee.length / 3, 0, {
              min: Me,
              max: fe
            });
          Ne.push(Ue), Fe.attributes.POSITION = Ne.length - 1
        } else fe.Tools.Warn(`Morph target positions for mesh ${Me.name} were not exported. Mesh does not have position vertex data`)
      }
      if (ee.hasNormals) {
        const Ee = ee.getNormals(),
          Qe = ge.getVerticesData(Ue.g.NormalKind);
        if (Qe) {
          const ee = new Float32Array(Qe.length);
          de = Qe.length / 3, ie = 0;
          for (let Pe = ie; Pe < de; ++Pe) {
            const Me = Be.qd.FromArray(Qe, 3 * Pe).normalize();
            Be.qd.FromArray(Ee, 3 * Pe).normalize().subtractToRef(Me, ke), ee[3 * Pe] = ke.x * Ke, ee[3 * Pe + 1] = ke.y, ee[3 * Pe + 2] = ke.z
          }
          const Me = Pe.createBufferView(ee, 12),
            fe = Pe.createAccessor(Me, "VEC3", 5126, Ee.length / 3, 0);
          Ne.push(fe), Fe.attributes.NORMAL = Ne.length - 1
        } else fe.Tools.Warn(`Morph target normals for mesh ${Me.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (ee.hasTangents) {
        const Ee = ee.getTangents(),
          Qe = ge.getVerticesData(Ue.g.TangentKind);
        if (Qe) {
          de = Qe.length / 4;
          const ee = new Float32Array(3 * de);
          ie = 0;
          for (let Pe = ie; Pe < de; ++Pe) {
            const Me = Be.qd.FromArray(Qe, 4 * Pe);
            xP(Me);
            const fe = Be.qd.FromArray(Ee, 3 * Pe);
            xP(fe), fe.subtractToRef(Me, ke), ee[3 * Pe] = ke.x * Ke, ee[3 * Pe + 1] = ke.y, ee[3 * Pe + 2] = ke.z
          }
          const Me = Pe.createBufferView(ee, 12),
            fe = Pe.createAccessor(Me, "VEC3", 5126, de, 0);
          Ne.push(fe), Fe.attributes.TANGENT = Ne.length - 1
        } else fe.Tools.Warn(`Morph target tangents for mesh ${Me.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (ee.hasColors) {
        const Ee = ee.getColors(),
          Qe = ge.getVerticesData(Ue.g.ColorKind),
          Ke = ge.getVertexBuffer(Ue.g.ColorKind);
        if (Qe && Ke) {
          const ee = Ke.getSize();
          de = Qe.length / ee;
          const Me = new Float32Array(de * ee);
          ie = 0;
          for (let Pe = ie; Pe < de; ++Pe)
            if (3 === ee) {
              const fe = Be.qd.FromArray(Qe, Pe * ee);
              Be.qd.FromArray(Ee, Pe * ee).subtractToRef(fe, ke), Me[3 * Pe] = ke.x, Me[3 * Pe + 1] = ke.y, Me[3 * Pe + 2] = ke.z
            } else if (4 === ee) {
            const fe = new Be.Vector4,
              Ne = Be.Vector4.FromArray(Qe, Pe * ee);
            Be.Vector4.FromArray(Ee, Pe * ee).subtractToRef(Ne, fe), Me[4 * Pe] = fe.x, Me[4 * Pe + 1] = fe.y, Me[4 * Pe + 2] = fe.z, Me[4 * Pe + 3] = fe.w
          } else fe.Tools.Warn(`Unsupported number of components for color attribute: ${ee}`);
          const ge = Pe.createBufferView(Me, 4 * ee),
            Ue = Pe.createAccessor(ge, 3 === ee ? "VEC3" : "VEC4", 5126, de, 0);
          Ne.push(Ue), Fe.attributes.COLOR_0 = Ne.length - 1
        } else fe.Tools.Warn(`Morph target colors for mesh ${Me.name} were not exported. Mesh does not have colors vertex data`)
      }
      return Fe
    }
    var iB = Pe(55242);
    class dB {}
    dB.DEFAULT_COLOR = qe.b.White(), dB.DEFAULT_WIDTH_ATTENUATED = 1, dB.DEFAULT_WIDTH = .1;
    var mB = Pe(43894);
    class OB {
      constructor(ee) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = ee
      }
      moveTo(ee, Me) {
        this._currentPath = new mB.h(ee, Me), this._tempPaths.push(this._currentPath)
      }
      lineTo(ee, Me) {
        this._currentPath.addLineTo(ee, Me)
      }
      quadraticCurveTo(ee, Me, Pe, Be) {
        this._currentPath.addQuadraticCurveTo(ee, Me, Pe, Be, this._resolution)
      }
      bezierCurveTo(ee, Me, Pe, Be, fe, Ee) {
        this._currentPath.addBezierCurveTo(ee, Me, Pe, Be, fe, Ee, this._resolution)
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

    function RB(ee, Me, Pe, Be, fe, Ee) {
      const Ne = Ee.glyphs[ee] || Ee.glyphs["?"];
      if (!Ne) return null;
      const Qe = new OB(fe);
      if (Ne.o) {
        const ee = Ne.o.split(" ");
        for (let fe = 0, Ee = ee.length; fe < Ee;) {
          switch (ee[fe++]) {
            case "m": {
              const Ee = parseInt(ee[fe++]) * Me + Pe,
                Ne = parseInt(ee[fe++]) * Me + Be;
              Qe.moveTo(Ee, Ne);
              break
            }
            case "l": {
              const Ee = parseInt(ee[fe++]) * Me + Pe,
                Ne = parseInt(ee[fe++]) * Me + Be;
              Qe.lineTo(Ee, Ne);
              break
            }
            case "q": {
              const Ee = parseInt(ee[fe++]) * Me + Pe,
                Ne = parseInt(ee[fe++]) * Me + Be,
                Fe = parseInt(ee[fe++]) * Me + Pe,
                ge = parseInt(ee[fe++]) * Me + Be;
              Qe.quadraticCurveTo(Fe, ge, Ee, Ne);
              break
            }
            case "b": {
              const Ee = parseInt(ee[fe++]) * Me + Pe,
                Ne = parseInt(ee[fe++]) * Me + Be,
                Fe = parseInt(ee[fe++]) * Me + Pe,
                ge = parseInt(ee[fe++]) * Me + Be,
                Ue = parseInt(ee[fe++]) * Me + Pe,
                Ke = parseInt(ee[fe++]) * Me + Be;
              Qe.bezierCurveTo(Fe, ge, Ue, Ke, Ee, Ne);
              break
            }
          }
        }
      }
      return Qe.extractHoles(), {
        offsetX: Ne.ha * Me,
        shapePath: Qe
      }
    }

    function uB(ee, Me, Pe, Be) {
      const fe = Array.from(ee),
        Ee = Me / Be.resolution,
        Ne = (Be.boundingBox.yMax - Be.boundingBox.yMin + Be.underlineThickness) * Ee,
        Qe = [];
      let Fe = 0,
        ge = 0;
      for (let Ue = 0; Ue < fe.length; Ue++) {
        const ee = fe[Ue];
        if ("\n" === ee) Fe = 0, ge -= Ne;
        else {
          const Me = RB(ee, Ee, Fe, ge, Pe, Be);
          Me && (Fe += Me.offsetX, Qe.push(Me.shapePath))
        }
      }
      return Qe
    }
    class ZB {
      static ConvertPoints(ee, Me) {
        if (ee.length && Array.isArray(ee) && "number" === typeof ee[0]) return [ee];
        if (ee.length && Array.isArray(ee[0]) && "number" === typeof ee[0][0]) return ee;
        if (ee.length && !Array.isArray(ee[0]) && ee[0] instanceof Le.v) {
          const Me = [];
          for (let Pe = 0; Pe < ee.length; Pe++) {
            const Be = ee[Pe];
            Me.push(Be.x, Be.y, Be.z)
          }
          return [Me]
        }
        if (ee.length > 0 && Array.isArray(ee[0]) && ee[0].length > 0 && ee[0][0] instanceof Le.v) {
          const Me = [],
            Pe = ee;
          for (const ee of Pe) Me.push(ee.flatMap((ee => [ee.x, ee.y, ee.z])));
          return Me
        }
        if (ee instanceof Float32Array) {
          if (Me?.floatArrayStride) {
            const Pe = [],
              Be = 3 * Me.floatArrayStride;
            for (let Me = 0; Me < ee.length; Me += Be) {
              const fe = new Array(Be);
              for (let Pe = 0; Pe < Be; Pe++) fe[Pe] = ee[Me + Pe];
              Pe.push(fe)
            }
            return Pe
          }
          return [Array.from(ee)]
        }
        if (ee.length && ee[0] instanceof Float32Array) {
          const Me = [];
          for (const Pe of ee) Me.push(Array.from(Pe));
          return Me
        }
        return []
      }
      static OmitZeroLengthPredicate(ee, Me, Pe) {
        const Be = [];
        return Me.subtract(ee).lengthSquared() > 0 && Be.push([ee, Me]), Pe.subtract(Me).lengthSquared() > 0 && Be.push([Me, Pe]), ee.subtract(Pe).lengthSquared() > 0 && Be.push([Pe, ee]), 0 === Be.length ? null : Be
      }
      static OmitDuplicatesPredicate(ee, Me, Pe, Be) {
        const fe = [];
        return ZB._SearchInPoints(ee, Me, Be) || fe.push([ee, Me]), ZB._SearchInPoints(Me, Pe, Be) || fe.push([Me, Pe]), ZB._SearchInPoints(Pe, ee, Be) || fe.push([Pe, ee]), 0 === fe.length ? null : fe
      }
      static _SearchInPoints(ee, Me, Pe) {
        for (const Be of Pe)
          for (let Pe = 0; Pe < Be.length; Pe++)
            if (Be[Pe]?.equals(ee) && (Be[Pe + 1]?.equals(Me) || Be[Pe - 1]?.equals(Me))) return !0;
        return !1
      }
      static MeshesToLines(ee, Me) {
        const Pe = [];
        for (let Be = 0; Be < ee.length; Be++) {
          const fe = ee[Be],
            Ee = fe.getVerticesData(Ce.k.PositionKind),
            Ne = fe.VEe();
          if (Ee && Ne)
            for (let ee = 0, Qe = 0; ee < Ne.length; ee++) {
              const Fe = 3 * Ne[Qe++],
                ge = 3 * Ne[Qe++],
                Ue = 3 * Ne[Qe++],
                Ke = new Le.v(Ee[Fe], Ee[Fe + 1], Ee[Fe + 2]),
                ke = new Le.v(Ee[ge], Ee[ge + 1], Ee[ge + 2]),
                ie = new Le.v(Ee[Ue], Ee[Ue + 1], Ee[Ue + 2]);
              if (Me) {
                const Qe = Me(Ke, ke, ie, Pe, ee, Fe, fe, Be, Ee, Ne);
                if (Qe)
                  for (const ee of Qe) Pe.push(ee)
              } else Pe.push([Ke, ke], [ke, ie], [ie, Ke])
            }
        }
        return Pe
      }
      static ToVector3Array(ee) {
        if (Array.isArray(ee[0])) {
          const Me = [],
            Pe = ee;
          for (const ee of Pe) {
            const Pe = [];
            for (let Me = 0; Me < ee.length; Me += 3) Pe.push(new Le.v(ee[Me], ee[Me + 1], ee[Me + 2]));
            Me.push(Pe)
          }
          return Me
        }
        const Me = ee,
          Pe = [];
        for (let Be = 0; Be < Me.length; Be += 3) Pe.push(new Le.v(Me[Be], Me[Be + 1], Me[Be + 2]));
        return Pe
      }
      static ToNumberArray(ee) {
        return ee.flatMap((ee => [ee.x, ee.y, ee.z]))
      }
      static GetPointsCountInfo(ee) {
        const Me = new Array(ee.length);
        let Pe = 0;
        for (let Be = ee.length; Be--;) Me[Be] = ee[Be].length / 3, Pe += Me[Be];
        return {
          total: Pe,
          counts: Me
        }
      }
      static GetLineLength(ee) {
        if (0 === ee.length) return 0;
        let Me;
        Me = "number" === typeof ee[0] ? ZB.ToVector3Array(ee) : ee;
        const Pe = Le.o.qd[0];
        let Be = 0;
        for (let fe = 0; fe < Me.length - 1; fe++) {
          const ee = Me[fe];
          Be += Me[fe + 1].subtractToRef(ee, Pe).length()
        }
        return Be
      }
      static GetLineLengthArray(ee, Me) {
        const Pe = Me ? new Float32Array(Me, 0, ee.length / 3) : new Float32Array(ee.length / 3);
        let Be = 0;
        for (let fe = 0, Ee = ee.length / 3 - 1; fe < Ee; fe++) {
          let Me = ee[3 * fe + 0],
            Ee = ee[3 * fe + 1],
            Ne = ee[3 * fe + 2];
          Me -= ee[3 * fe + 3], Ee -= ee[3 * fe + 4], Ne -= ee[3 * fe + 5];
          Be += Math.sqrt(Me * Me + Ee * Ee + Ne * Ne), Pe[fe + 1] = Be
        }
        return Pe
      }
      static SegmentizeSegmentByCount(ee, Me, Pe) {
        const Be = [],
          fe = Me.subtract(ee),
          Ee = Le.o.qd[0];
        Ee.XMe(Pe);
        const Ne = Le.o.qd[1];
        fe.divideToRef(Ee, Ne);
        let Qe = ee.clone();
        Be.push(Qe);
        for (let Fe = 0; Fe < Pe; Fe++) Qe = Qe.clone(), Be.push(Qe.addInPlace(Ne));
        return Be
      }
      static SegmentizeLineBySegmentLength(ee, Me) {
        const Pe = ee[0] instanceof Le.v ? ZB.GetLineSegments(ee) : "number" === typeof ee[0] ? ZB.GetLineSegments(ZB.ToVector3Array(ee)) : ee,
          Be = [];
        for (const fe of Pe)
          if (fe.length > Me) {
            const ee = ZB.SegmentizeSegmentByCount(fe.point1, fe.point2, Math.ceil(fe.length / Me));
            for (const Me of ee) Be.push(Me)
          } else Be.push(fe.point1), Be.push(fe.point2);
        return Be
      }
      static SegmentizeLineBySegmentCount(ee, Me) {
        const Pe = "number" === typeof ee[0] ? ZB.ToVector3Array(ee) : ee,
          Be = ZB.GetLineLength(Pe) / Me;
        return ZB.SegmentizeLineBySegmentLength(Pe, Be)
      }
      static GetLineSegments(ee) {
        const Me = [];
        for (let Pe = 0; Pe < ee.length - 1; Pe++) {
          const Be = ee[Pe],
            fe = ee[Pe + 1],
            Ee = fe.subtract(Be).length();
          Me.push({
            point1: Be,
            point2: fe,
            length: Ee
          })
        }
        return Me
      }
      static GetMinMaxSegmentLength(ee) {
        const Me = ZB.GetLineSegments(ee).sort((ee => ee.length));
        return {
          min: Me[0].length,
          max: Me[Me.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fe = Me * Pe;
        let Ee = 0,
          Ne = 0;
        const Qe = ee.length;
        for (let ge = 0; ge < Qe; ge++) {
          if (fe <= Ee + ee[ge].length) {
            Ne = ge;
            break
          }
          Ee += ee[ge].length
        }
        const Fe = (fe - Ee) / ee[Ne].length;
        return ee[Ne].point2.subtractToRef(ee[Ne].point1, Le.o.qd[0]), Le.o.qd[0].scaleToRef(Fe, Le.o.qd[1]), Be || Le.o.qd[1].addInPlace(ee[Ne].point1), Le.o.qd[1].clone()
      }
      static GetCircleLinePoints(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ee,
          fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / Me;
        const Ee = [];
        for (let Ne = 0; Ne <= Me; Ne++) Ee.push(new Le.v(Math.cos(Ne * fe) * ee, Math.sin(Ne * fe) * Be, Pe));
        return Ee
      }
      static GetBezierLinePoints(ee, Me, Pe, Be) {
        return mB.e.CreateQuadraticBezier(ee, Me, Pe, Be).getPoints().flatMap((ee => [ee.x, ee.y, ee.z]))
      }
      static GetArrowCap(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [ee.clone(), ee.add(Me.multiplyByFloats(Pe, Pe, Pe))],
          widths: [Be, fe, Ee, Ne]
        }
      }
      static GetPointsFromText(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const Ne = [],
          Qe = uB(ee, Me, Pe, Be);
        for (const Fe of Qe) {
          for (const ee of Fe.paths) {
            const Me = [],
              Pe = ee.getPoints();
            for (const ee of Pe) Me.push(ee.x, ee.y, fe);
            Ne.push(Me)
          }
          if (Ee)
            for (const ee of Fe.holes) {
              const Me = [],
                Pe = ee.getPoints();
              for (const ee of Pe) Me.push(ee.x, ee.y, fe);
              Ne.push(Me)
            }
        }
        return Ne
      }
      static Color3toRGBAUint8(ee) {
        const Me = new Uint8Array(4 * ee.length);
        for (let Pe = 0, Be = 0; Pe < ee.length; Pe++) Me[Be++] = 255 * ee[Pe].r, Me[Be++] = 255 * ee[Pe].g, Me[Be++] = 255 * ee[Pe].b, Me[Be++] = 255;
        return Me
      }
      static CreateColorsTexture(ee, Me, Pe, Be) {
        const fe = Be.xd().getCaps().maxTextureSize ?? 1,
          Ee = Me.length > fe ? fe : Me.length,
          Ne = Math.ceil(Me.length / fe);
        Ne > 1 && (Me = [...Me, ...Array(Ee * Ne - Me.length).fill(Me[0])]);
        const Qe = ZB.Color3toRGBAUint8(Me),
          Fe = new Ie.e(Qe, Ee, Ne, UP.b.TEXTUREFORMAT_RGBA, Be, !1, !0, Pe);
        return Fe.name = ee, Fe
      }
      static PrepareEmptyColorsTexture(ee) {
        if (!dB.EmptyColorsTexture) {
          const Me = new Uint8Array(4);
          dB.EmptyColorsTexture = new Ie.e(Me, 1, 1, UP.b.TEXTUREFORMAT_RGBA, ee, !1, !1, Ie.e.NEAREST_NEAREST), dB.EmptyColorsTexture.name = "grlEmptyColorsTexture", dB.EmptyColorsTexture.zW.addOnce((() => {
            dB.EmptyColorsTexture = null
          }))
        }
        return dB.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        dB.EmptyColorsTexture?.dispose(), dB.EmptyColorsTexture = null
      }
      static BooleanToNumber(ee) {
        return ee ? 1 : 0
      }
    }
    class SB extends We.b {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class rB extends Ye.d {
      isCompatible(ee) {
        return !0
      }
      constructor(ee, Me, Pe) {
        Pe = Pe || {
          color: dB.DEFAULT_COLOR
        };
        const Be = new SB;
        Be.GREASED_LINE_HAS_COLOR = !!Pe.color && !Pe.useColors, Be.GREASED_LINE_SIZE_ATTENUATION = Pe.sizeAttenuation ?? !1, Be.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === Pe.colorDistributionType, Be.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (Me ?? ee.oW()).useRightHandedSystem, Be.GREASED_LINE_CAMERA_FACING = Pe.cameraFacing ?? !0, super(ee, rB.GREASED_LINE_MATERIAL_NAME, 200, Be, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = Pe?.forceGLSL || rB.ForceGLSL, this._scene = Me ?? ee.oW(), this._engine = this._scene.xd(), this._cameraFacing = Pe.cameraFacing ?? !0, this.visibility = Pe.visibility ?? 1, this.useDash = Pe.useDash ?? !1, this.dashRatio = Pe.dashRatio ?? .5, this.dashOffset = Pe.dashOffset ?? 0, this.width = Pe.width ? Pe.width : Pe.sizeAttenuation ? dB.DEFAULT_WIDTH_ATTENUATED : dB.DEFAULT_WIDTH, this._sizeAttenuation = Pe.sizeAttenuation ?? !1, this.colorMode = Pe.colorMode ?? 0, this._color = Pe.color ?? null, this.useColors = Pe.useColors ?? !1, this._colorsDistributionType = Pe.colorDistributionType ?? 0, this.colorsSampling = Pe.colorsSampling ?? Ie.e.NEAREST_NEAREST, this._colors = Pe.colors ?? null, this.dashCount = Pe.dashCount ?? 1, this.resolution = Pe.resolution ?? new Le.s(this._engine.getRenderWidth(), this._engine.getRenderHeight()), Pe.colorsTexture ? this.colorsTexture = Pe.colorsTexture : this._colors ? this.colorsTexture = ZB.CreateColorsTexture(`${ee.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? dB.DEFAULT_COLOR, ZB.PrepareEmptyColorsTexture(this._scene)), this._engine.zW.add((() => {
          ZB.DisposeEmptyColorsTexture()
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
        const Me = [{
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
        return this._cameraFacing && Me.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === ee && Me.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: Me,
          vertex: this._cameraFacing && this._isGLSL(ee) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(ee) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(ee) {
        if (this._cameraFacing) {
          ee.pMe("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || ee.pMe("viewProjection", this._scene.getTransformMatrix());
          const Me = Le.o.Vector4[0];
          Me.x = this._aspect, Me.y = this._resolution.x, Me.z = this._resolution.y, Me.w = this.width, ee.updateVector4("grl_aspect_resolution_lineWidth", Me)
        }
        const Me = Le.o.Vector4[0];
        Me.x = ZB.BooleanToNumber(this.useDash), Me.y = this._dashArray, Me.z = this.dashOffset, Me.w = this.dashRatio, ee.updateVector4("grl_dashOptions", Me);
        const Pe = Le.o.Vector4[1];
        Pe.x = this.colorMode, Pe.y = this.visibility, Pe.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, Pe.w = ZB.BooleanToNumber(this.useColors), ee.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", Pe), this._color && ee.updateColor3("grl_singleColor", this._color);
        const Be = this.colorsTexture ?? dB.EmptyColorsTexture;
        ee.setTexture("grl_colors", Be), ee.updateFloat2("grl_textureSize", Be?.getSize().width ?? 1, Be?.getSize().height ?? 1)
      }
      prepareDefines(ee, Me, Pe) {
        ee.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, ee.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, ee.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, ee.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = Me.useRightHandedSystem, ee.GREASED_LINE_CAMERA_FACING = this._cameraFacing, ee.GREASED_LINE_USE_OFFSETS = !!Pe.offsets
      }
      getClassName() {
        return rB.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(Me) ? function(ee, Me) {
          if ("vertex" === ee) {
            const ee = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return Me && (ee["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), ee
          }
          return "fragment" === ee ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(ee, this._cameraFacing) : function(ee, Me) {
          if ("vertex" === ee) {
            const ee = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return Me && (ee["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), ee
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this._colors?.length ?? 0;
        if (this._colors = ee, null !== ee && 0 !== ee.length) {
          if (!Me || Pe)
            if (this.colorsTexture && Be === ee.length && !Pe) {
              const Me = ZB.Color3toRGBAUint8(ee);
              this.colorsTexture.update(Me)
            } else this.colorsTexture?.dispose(), this.colorsTexture = ZB.CreateColorsTexture(`${this._material.name}-colors-texture`, ee, this.colorsSampling, this._scene)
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== ee || null !== this._color && null === ee ? (this._color = ee, Me || this.markAllDefinesAsDirty()) : this._color = ee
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
          Me = {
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
        return this._colors && (Me.colors = this._colors), this._color && (Me.color = this._color), ee.greasedLineMaterialOptions = Me, ee
      }
      parse(ee, Me, Pe) {
        super.parse(ee, Me, Pe);
        const Be = ee.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), Be.color && this.setColor(Be.color, !0), Be.colorDistributionType && (this.colorsDistributionType = Be.colorDistributionType), Be.colors && (this.colors = Be.colors), Be.colorsSampling && (this.colorsSampling = Be.colorsSampling), Be.colorMode && (this.colorMode = Be.colorMode), Be.useColors && (this.useColors = Be.useColors), Be.visibility && (this.visibility = Be.visibility), Be.useDash && (this.useDash = Be.useDash), Be.dashCount && (this.dashCount = Be.dashCount), Be.dashRatio && (this.dashRatio = Be.dashRatio), Be.dashOffset && (this.dashOffset = Be.dashOffset), Be.width && (this.width = Be.width), Be.sizeAttenuation && (this.sizeAttenuation = Be.sizeAttenuation), Be.resolution && (this.resolution = Be.resolution), this.colors ? this.colorsTexture = ZB.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, Me) : ZB.PrepareEmptyColorsTexture(Me), this.markAllDefinesAsDirty()
      }
      copyTo(ee) {
        const Me = ee;
        Me.colorsTexture?.dispose(), this._colors && (Me.colorsTexture = ZB.CreateColorsTexture(`${Me._material.name}-colors-texture`, this._colors, Me.colorsSampling, this._scene)), Me.setColor(this.color, !0), Me.colorsDistributionType = this.colorsDistributionType, Me.colorsSampling = this.colorsSampling, Me.colorMode = this.colorMode, Me.useColors = this.useColors, Me.visibility = this.visibility, Me.useDash = this.useDash, Me.dashCount = this.dashCount, Me.dashRatio = this.dashRatio, Me.dashOffset = this.dashOffset, Me.width = this.width, Me.sizeAttenuation = this.sizeAttenuation, Me.resolution = this.resolution, Me.markAllDefinesAsDirty()
      }
      _isGLSL(ee) {
        return 0 === ee || this._forceGLSL
      }
    }
    rB.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", rB.ForceGLSL = !1;
    var IB = Pe(43411),
      DB = Pe(43423),
      bB = Pe(41285),
      vB = Pe(43480),
      nB = Pe(42855);
    class AB extends vB.l {
      constructor(ee, Me, Be) {
        const fe = Me.xd(),
          Ee = fe.isWebGPU && !(Be.forceGLSL || AB.ForceGLSL),
          Ne = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        Me.useRightHandedSystem && Ne.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const Qe = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        Be.cameraFacing ? (Ne.push("GREASED_LINE_CAMERA_FACING"), Qe.push("grl_previousAndSide", "grl_nextAndCounters")) : (Qe.push("grl_slopes"), Qe.push("grl_counters"));
        const Fe = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (Ee || Fe.push("world", "viewProjection", "view", "projection"), super(ee, Me, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: Ee ? ["Scene", "Mesh"] : void 0,
            attributes: Qe,
            uniforms: Fe,
            samplers: Ee ? [] : ["grlColors"],
            defines: Ne,
            extraInitializationsAsync: async () => {
              Ee ? await Promise.all([Pe.e(668).then((() => Pe(66570))), Pe.e(724).then((() => Pe(66575)))]) : await Promise.all([Pe.e(661).then((() => Pe(66578))), Pe.e(725).then((() => Pe(66586)))])
            },
            shaderLanguage: Ee ? 1 : 0
          }), this._color = qe.b.White(), this._colorsDistributionType = 0, this._colorsTexture = null, Be = Be || {
            color: dB.DEFAULT_COLOR
          }, this.visibility = Be.visibility ?? 1, this.useDash = Be.useDash ?? !1, this.dashRatio = Be.dashRatio ?? .5, this.dashOffset = Be.dashOffset ?? 0, this.dashCount = Be.dashCount ?? 1, this.width = Be.width ? Be.width : Be.sizeAttenuation && Be.cameraFacing ? dB.DEFAULT_WIDTH_ATTENUATED : dB.DEFAULT_WIDTH, this.sizeAttenuation = Be.sizeAttenuation ?? !1, this.color = Be.color ?? qe.b.White(), this.useColors = Be.useColors ?? !1, this.colorsDistributionType = Be.colorDistributionType ?? 0, this.colorsSampling = Be.colorsSampling ?? Ie.e.NEAREST_NEAREST, this.colorMode = Be.colorMode ?? 0, this._colors = Be.colors ?? null, this._cameraFacing = Be.cameraFacing ?? !0, this.resolution = Be.resolution ?? new Le.s(fe.getRenderWidth(), fe.getRenderHeight()), Be.colorsTexture ? this.colorsTexture = Be.colorsTexture : this._colors ? this.colorsTexture = ZB.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, Me) : (this._color = this._color ?? dB.DEFAULT_COLOR, this.colorsTexture = ZB.PrepareEmptyColorsTexture(Me)), Ee) {
          const ee = new nB.b;
          ee.setParameters(), ee.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", ee)
        }
        fe.zW.add((() => {
          ZB.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== dB.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new Le.s(this._colorMode, this._colorsDistributionType))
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
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = this._colors?.length ?? 0;
        if (this._colors = ee, null !== ee && 0 !== ee.length) {
          if (!Me || Pe)
            if (this._colorsTexture && Be === ee.length && !Pe) {
              const Me = ZB.Color3toRGBAUint8(ee);
              this._colorsTexture.update(Me)
            } else this._colorsTexture && this._colorsTexture !== dB.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = ZB.CreateColorsTexture(`${this.name}-colors-texture`, ee, this.colorsSampling, this.oW())
        } else {
          this._colorsTexture && this._colorsTexture !== dB.EmptyColorsTexture && this._colorsTexture.dispose();
          const ee = this.oW();
          ee && (this.colorsTexture = ZB.PrepareEmptyColorsTexture(ee))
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
        this._useColors = ee, this.setFloat("grlUseColors", ZB.BooleanToNumber(ee))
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
        this._useDash = ee, this.setFloat("grlUseDash", ZB.BooleanToNumber(ee))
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
        this._sizeAttenuation = ee, this.setFloat("grlSizeAttenuation", ZB.BooleanToNumber(ee))
      }
      get color() {
        return this._color
      }
      set color(ee) {
        this.setColor(ee)
      }
      setColor(ee) {
        ee = ee ?? dB.DEFAULT_COLOR, this._color = ee, this.setColor3("grlColor", ee)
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
          Me = {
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
        return this._colors && (Me.colors = this._colors), ee.greasedLineMaterialOptions = Me, ee
      }
      parse(ee, Me, Pe) {
        const Be = ee.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), Be.color && (this.color = Be.color), Be.colorDistributionType && (this.colorsDistributionType = Be.colorDistributionType), Be.colorsSampling && (this.colorsSampling = Be.colorsSampling), Be.colorMode && (this.colorMode = Be.colorMode), Be.useColors && (this.useColors = Be.useColors), Be.visibility && (this.visibility = Be.visibility), Be.useDash && (this.useDash = Be.useDash), Be.dashCount && (this.dashCount = Be.dashCount), Be.dashRatio && (this.dashRatio = Be.dashRatio), Be.dashOffset && (this.dashOffset = Be.dashOffset), Be.width && (this.width = Be.width), Be.sizeAttenuation && (this.sizeAttenuation = Be.sizeAttenuation), Be.resolution && (this.resolution = Be.resolution), Be.colors ? this.colorsTexture = ZB.CreateColorsTexture(`${this.name}-colors-texture`, Be.colors, this.colorsSampling, this.oW()) : this.colorsTexture = ZB.PrepareEmptyColorsTexture(Me), this._cameraFacing = Be.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var aB, oB, wB;
    AB.ForceGLSL = !1,
      function(ee) {
        ee[ee.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", ee[ee.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(aB || (aB = {})),
      function(ee) {
        ee[ee.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", ee[ee.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", ee[ee.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(oB || (oB = {})),
      function(ee) {
        ee[ee.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", ee[ee.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", ee[ee.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", ee[ee.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", ee[ee.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(wB || (wB = {}));
    class JB extends IB.c {
      constructor(ee, Me, Pe) {
        super(ee, Me, null, null, !1, !1), this.name = ee, this._options = Pe, this._lazy = !1, this._updatable = !1, this._engine = Me.xd(), this._lazy = Pe.lazy ?? !1, this._updatable = Pe.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = Pe.colorPointers ?? [], this._widths = Pe.widths ?? new Array(Pe.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(ee) {
        let Me = 0;
        for (const Be of this._points) Me += Be.length;
        const Pe = Me / 3 * 2 - this._widths.length;
        for (let Be = 0; Be < Pe; Be++) this._widths.push(ee)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.pd && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(ee, Me) {
        for (const Pe of ee) this._points.push(Pe);
        this._lazy || this.setPoints(this._points, Me)
      }
      dispose(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(ee, Me)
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
        this.material instanceof AB && this.material.setDefine("GREASED_LINE_USE_OFFSETS", ee?.length > 0), this._offsets = ee, this._offsetsBuffer ? this._offsetsBuffer.update(ee) : this._createOffsetsBuffer(ee)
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
        if (this.material && this.material instanceof AB) return this.material;
        const ee = this.material?.pluginManager?.getPlugin(rB.GREASED_LINE_MATERIAL_NAME);
        return ee || void 0
      }
      get points() {
        const ee = [];
        return bB.c.DeepCopy(this._points, ee), ee
      }
      setPoints(ee, Me) {
        this._points = ZB.ConvertPoints(ee, Me?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), Me?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, Me)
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
        const Me = new DB.c;
        return Me.positions = this._vertexPositions, Me.indices = this._indices, Me.uvs = this._uvs, ee && (Me.normals = [], DB.c.ComputeNormals(this._vertexPositions, this._indices, Me.normals)), Me.applyToMesh(this, this._options.updatable), Me
      }
      _createOffsetsBuffer(ee) {
        const Me = this._scene.xd(),
          Pe = new Ce.c(Me, ee, this._updatable, 3);
        this.setVerticesBuffer(Pe.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = Pe
      }
    }
    class XB {
      constructor(ee, Me) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = ee, this.wasAddedByNoopNode = Me
      }
      getIndicesAccessor(ee, Me, Pe, Be, fe) {
        return this._indicesAccessorMap.get(ee)?.get(Me)?.get(Pe)?.get(Be)?.get(fe)
      }
      setIndicesAccessor(ee, Me, Pe, Be, fe, Ee) {
        let Ne = this._indicesAccessorMap.get(ee);
        Ne || (Ne = new Map, this._indicesAccessorMap.set(ee, Ne));
        let Qe = Ne.get(Me);
        Qe || (Qe = new Map, Ne.set(Me, Qe));
        let Fe = Qe.get(Pe);
        Fe || (Fe = new Map, Qe.set(Pe, Fe));
        let ge = Fe.get(Be);
        ge || (ge = new Map, Fe.set(Be, ge)), ge.set(fe, Ee)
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
      setVertexBufferView(ee, Me) {
        this._vertexBufferViewMap.set(ee, Me)
      }
      setRemappedBufferView(ee, Me, Pe) {
        this._remappedBufferView.set(ee, new Map), this._remappedBufferView.get(ee).set(Me, Pe)
      }
      getRemappedBufferView(ee, Me) {
        return this._remappedBufferView.get(ee)?.get(Me)
      }
      getVertexAccessor(ee, Me, Pe) {
        return this._vertexAccessorMap.get(ee)?.get(Me)?.get(Pe)
      }
      setVertexAccessor(ee, Me, Pe, Be) {
        let fe = this._vertexAccessorMap.get(ee);
        fe || (fe = new Map, this._vertexAccessorMap.set(ee, fe));
        let Ee = fe.get(Me);
        Ee || (Ee = new Map, fe.set(Me, Ee)), Ee.set(Pe, Be)
      }
      hasVertexColorAlpha(ee) {
        return this._vertexMapColorAlpha.get(ee) || !1
      }
      setHasVertexColorAlpha(ee, Me) {
        return this._vertexMapColorAlpha.set(ee, Me)
      }
      getMesh(ee) {
        return this._meshMap.get(ee)
      }
      setMesh(ee, Me) {
        this._meshMap.set(ee, Me)
      }
      bindMorphDataToMesh(ee, Me) {
        const Pe = this._meshMorphTargetMap.get(ee) || [];
        this._meshMorphTargetMap.set(ee, Pe), -1 === Pe.indexOf(Me) && Pe.push(Me)
      }
      getMorphTargetsFromMesh(ee) {
        return this._meshMorphTargetMap.get(ee)
      }
    }
    class lB {
      _ApplyExtension(ee, Me, Pe, Be) {
        if (Pe >= Me.length) return Promise.resolve(ee);
        const fe = Be(Me[Pe], ee);
        return fe ? fe.then((async ee => ee ? await this._ApplyExtension(ee, Me, Pe + 1, Be) : null)) : this._ApplyExtension(ee, Me, Pe + 1, Be)
      }
      _ApplyExtensions(ee, Me) {
        const Pe = [];
        for (const Be of lB._ExtensionNames) Pe.push(this._extensions[Be]);
        return this._ApplyExtension(ee, Pe, 0, Me)
      }
      _extensionsPostExportNodeAsync(ee, Me, Pe, Be, fe) {
        return this._ApplyExtensions(Me, ((Me, Ee) => Me.postExportNodeAsync && Me.postExportNodeAsync(ee, Ee, Pe, Be, fe, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(ee, Me, Pe) {
        return this._ApplyExtensions(Me, ((Me, Be) => Me.postExportMaterialAsync && Me.postExportMaterialAsync(ee, Be, Pe)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        return await Promise.all(lB._ExtensionNames.map((async fe => {
          const Ee = this._extensions[fe];
          if (Ee.postExportMaterialAdditionalTexturesAsync) {
            const fe = await Ee.postExportMaterialAdditionalTexturesAsync(ee, Me, Pe);
            Be.push(...fe)
          }
        }))), Be
      }
      _extensionsPostExportTextures(ee, Me, Pe) {
        for (const Be of lB._ExtensionNames) {
          const fe = this._extensions[Be];
          fe.postExportTexture && fe.postExportTexture(ee, Me, Pe)
        }
      }
      _extensionsPostExportMeshPrimitive(ee) {
        for (const Me of lB._ExtensionNames) {
          const Pe = this._extensions[Me];
          Pe.postExportMeshPrimitive && Pe.postExportMeshPrimitive(ee, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const ee of lB._ExtensionNames) {
          const Me = this._extensions[ee];
          Me.preGenerateBinaryAsync && await Me.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(ee) {
        for (const Me of lB._ExtensionNames) {
          const Pe = this._extensions[Me];
          Pe.enabled && ee(Pe)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((ee => {
          var Me, Pe, Be;
          ee.wasUsed && ((Me = this._glTF).extensionsUsed || (Me.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(ee.name) && this._glTF.extensionsUsed.push(ee.name), ee.required && ((Pe = this._glTF).extensionsRequired || (Pe.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(ee.name) && this._glTF.extensionsRequired.push(ee.name)), (Be = this._glTF).extensions || (Be.extensions = {}), ee.onExporting && ee.onExporting())
        }))
      }
      _loadExtensions() {
        for (const ee of lB._ExtensionNames) {
          const Me = lB._ExtensionFactories[ee](this);
          this._extensions[ee] = Me
        }
      }
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : me.c.LastCreatedScene,
          Me = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${de.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new oP(this), this._extensions = {}, this._bufferManager = new PB, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !ee) throw new Error("No scene available to export");
        this._babylonScene = ee, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: ee => ee?.bC?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...Me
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
      static RegisterExtension(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        lB.UnregisterExtension(ee) && fe.Tools.Warn(`Extension with the name ${ee} already exists`), lB._ExtensionFactories[ee] = Me;
        const Be = Pe ?? 0;
        lB._ExtensionOrders[ee] = Be;
        let Ee = lB._ExtensionNames.length;
        for (let fe = 0; fe < lB._ExtensionNames.length; fe++) {
          const ee = lB._ExtensionNames[fe];
          if (Be < lB._ExtensionOrders[ee]) {
            Ee = fe;
            break
          }
        }
        lB._ExtensionNames.splice(Ee, 0, ee)
      }
      static UnregisterExtension(ee) {
        if (!lB._ExtensionFactories[ee]) return !1;
        delete lB._ExtensionFactories[ee], delete lB._ExtensionOrders[ee];
        const Me = lB._ExtensionNames.indexOf(ee);
        return -1 !== Me && lB._ExtensionNames.splice(Me, 1), !0
      }
      _generateJSON(ee, Me, Pe) {
        const Be = {
          byteLength: ee
        };
        return Be.byteLength && (this._glTF.buffers = [Be]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.PO = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (Be.uri = Me + ".bin"), Pe ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(ee) {
        const Me = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Pe = this._generateJSON(Me.byteLength, ee, !0),
          Be = new Blob([Me], {
            type: "application/octet-stream"
          }),
          fe = ee + ".gltf",
          Ee = ee + ".bin",
          Ne = new ge;
        if (Ne.files[fe] = Pe, Ne.files[Ee] = Be, this._imageData)
          for (const Qe in this._imageData) Ne.files[Qe] = this._imageData[Qe];
        return Ne
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(ee) {
        const Me = ee % 4;
        return 0 === Me ? Me : 4 - Me
      }
      async generateGLBAsync(ee) {
        this._shouldUseGlb = !0;
        const Me = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const Pe = this._generateJSON(Me.byteLength),
          Be = ee + ".glb";
        let fe, Ee = Pe.length;
        if ("undefined" !== typeof TextEncoder) {
          fe = (new TextEncoder).encode(Pe), Ee = fe.length
        }
        const Ne = this._getPadding(Ee),
          Qe = this._getPadding(Me.byteLength),
          Fe = 28 + Ee + Ne + Me.byteLength + Qe,
          Ue = new eB(Fe);
        if (Ue.writeUInt32(1179937895), Ue.writeUInt32(2), Ue.writeUInt32(Fe), Ue.writeUInt32(Ee + Ne), Ue.writeUInt32(1313821514), fe) Ue.writeTypedArray(fe);
        else {
          const ee = "_".charCodeAt(0);
          for (let Me = 0; Me < Ee; ++Me) {
            const Be = Pe.charCodeAt(Me);
            Be != Pe.codePointAt(Me) ? Ue.writeUInt8(ee) : Ue.writeUInt8(Be)
          }
        }
        for (let ge = 0; ge < Ne; ++ge) Ue.writeUInt8(32);
        Ue.writeUInt32(Me.byteLength + Qe), Ue.writeUInt32(5130562), Ue.writeTypedArray(Me);
        for (let ge = 0; ge < Qe; ++ge) Ue.writeUInt8(0);
        const Ke = new ge;
        return Ke.files[Be] = new Blob([Ue.getOutputData()], {
          type: "application/octet-stream"
        }), Ke
      }
      _setNodeTransformation(ee, Me, Pe) {
        if (Me.getPivotPoint().equalsWithEpsilon(VP, XP.e) || fe.Tools.Warn("Pivot points are not supported in the glTF serializer"), !Me.position.equalsWithEpsilon(VP, XP.e)) {
          const fe = Be.TmpVectors.qd[0].tV(Me.position);
          Pe && HP(fe), ee.translation = fe.GEe()
        }
        Me.uK.equalsWithEpsilon(LP, XP.e) || (ee.scale = Me.uK.GEe());
        const Ee = Me.rotationQuaternion?.clone() || Be.Quaternion.FromEulerAngles(Me.rotation.x, Me.rotation.y, Me.rotation.z);
        Ee.equalsWithEpsilon(yP, XP.e) || (Pe && qP(Ee), ee.rotation = Ee.normalize().GEe())
      }
      _setCameraTransformation(ee, Me, Pe) {
        const fe = Be.TmpVectors.qd[0],
          Ee = Be.TmpVectors.Quaternion[0],
          Ne = Me.getWorldMatrix();
        if (Me.parent) {
          const ee = Me.parent.getWorldMatrix().invertToRef(Be.TmpVectors.Matrix[0]);
          Ne.multiplyToRef(ee, Be.TmpVectors.Matrix[1]).decompose(void 0, Ee, fe)
        } else Ne.decompose(void 0, Ee, fe);
        fe.equalsWithEpsilon(VP, XP.e) || (Pe && HP(fe), ee.translation = fe.GEe()), Pe && qP(Ee), this._babylonScene.useRightHandedSystem || zP(Ee), Ee.equalsWithEpsilon(yP, XP.e) || (ee.rotation = Ee.GEe())
      }
      _listAvailableCameras() {
        for (const ee of this._babylonScene.cameras) {
          const Me = {
            type: ee.mode === BB.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (ee.name && (Me.name = ee.name), "perspective" === Me.type) Me.perspective = {
            aspectRatio: ee.xd().getAspectRatio(ee),
            yfov: ee.fovMode === BB.d.FOVMODE_VERTICAL_FIXED ? ee.fov : ee.fov * ee.xd().getAspectRatio(ee),
            znear: ee.minZ,
            zfar: ee.maxZ
          };
          else if ("orthographic" === Me.type) {
            const Pe = ee.orthoLeft && ee.orthoRight ? .5 * (ee.orthoRight - ee.orthoLeft) : .5 * ee.xd().getRenderWidth(),
              Be = ee.orthoBottom && ee.orthoTop ? .5 * (ee.orthoTop - ee.orthoBottom) : .5 * ee.xd().getRenderHeight();
            Me.orthographic = {
              xmag: Pe,
              ymag: Be,
              znear: ee.minZ,
              zfar: ee.maxZ
            }
          }
          this._camerasMap.set(ee, Me)
        }
      }
      _exportAndAssignCameras() {
        const ee = Array.from(this._camerasMap.values());
        for (const Me of ee) {
          const ee = this._nodesCameraMap.get(Me);
          if (void 0 !== ee) {
            this._cameras.push(Me);
            for (const Me of ee) Me.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const ee of this._babylonScene.skeletons) {
          if (ee.bones.length <= 0) continue;
          const Me = {
            joints: []
          };
          this._skinMap.set(ee, Me)
        }
      }
      _exportAndAssignSkeletons(ee) {
        for (const Pe of this._babylonScene.skeletons) {
          if (Pe.bones.length <= 0) continue;
          const Ee = this._skinMap.get(Pe);
          if (void 0 == Ee) continue;
          const Ne = {};
          let Qe = -1;
          for (let ee = 0; ee < Pe.bones.length; ++ee) {
            const Me = Pe.bones[ee],
              Be = Me.getIndex() ?? ee; - 1 !== Be && (Ne[Be] = Me, Be > Qe && (Qe = Be))
          }
          const Fe = [];
          for (let Pe = 0; Pe <= Qe; ++Pe) {
            const Qe = Ne[Pe],
              ge = Qe.getTransformNode(),
              Ue = ge ? this._nodeMap.get(ge) : void 0;
            if (void 0 === Ue) {
              fe.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            Ee.joints.push(Ue);
            const Ke = Qe.getAbsoluteInverseBindMatrix().clone();
            ee.has(ge) && (Me = Ke, lP.invertToRef(Be.TmpVectors.Matrix[0]).multiplyToRef(Me, Me).multiplyToRef(lP, Me)), Fe.push(Ke)
          }
          const ge = this._nodesSkinMap.get(Ee);
          if (Ee.joints.length > 0 && void 0 !== ge) {
            const ee = new Float32Array(16 * Fe.length);
            Fe.forEach(((Me, Pe) => {
              ee.set(Me.m, 16 * Pe)
            }));
            const Me = this._bufferManager.createBufferView(ee);
            this._accessors.push(this._bufferManager.createAccessor(Me, "MAT4", 5126, Fe.length)), Ee.inverseBindMatrices = this._accessors.length - 1, this._skins.push(Ee);
            const Pe = this._skins.length - 1;
            for (const Be of ge) Be.skin = Pe
          }
        }
        var Me
      }
      async _exportSceneAsync() {
        const ee = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const Me = this._options.metadataSelector(this._babylonScene.metadata);
          Me && (ee.extras = Me)
        }
        const Me = new Array,
          Pe = new Array,
          Be = new Array,
          fe = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let Ee;
        if (fe && !this._options.includeCoordinateSystemConversionNodes)
          for (const ge of this._babylonScene.animationGroups)
            for (const ee of ge.targetedAnimations) {
              const Me = ee.target;
              Me instanceof Ke.e && !Me.parent && (Ee ?? (Ee = new Set)).add(Me)
            }
        for (const ge of this._babylonScene.rootNodes) {
          const ee = ge.animations,
            Ne = !!ee && ee.length > 0 || Ee?.has(ge);
          fe && !this._options.includeCoordinateSystemConversionNodes && GP(ge, this._babylonScene.useRightHandedSystem) && !Ne ? Be.push(...ge.getChildren()) : this._babylonScene.useRightHandedSystem ? Me.push(ge) : Pe.push(ge)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const Ne = new XB(!0, !1);
        ee.nodes.push(...await this._exportNodesAsync(Pe, Ne));
        const Qe = new XB(!1, !1);
        ee.nodes.push(...await this._exportNodesAsync(Me, Qe));
        const Fe = new XB(!1, !0);
        ee.nodes.push(...await this._exportNodesAsync(Be, Fe)), ee.nodes.length && this._scenes.push(ee), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(Ne.getNodesSet()), this._babylonScene.animationGroups.length && KB._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Ne.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(ee) {
        return this._nodeMap.get(ee)
      }
      _getAnimationIndex(ee) {
        return this._animationGroupMap.get(ee)
      }
      _getCameraIndex(ee) {
        const Me = this._camerasMap.get(ee);
        if (!Me) return;
        const Pe = this._cameras.indexOf(Me);
        return Pe >= 0 ? Pe : void 0
      }
      _getMaterialIndex(ee) {
        return this._materialMap.get(ee)
      }
      _getRootIndex(ee, Me) {
        switch (ee) {
          case "nodes":
            return this._getNodeIndex(Me);
          case "animations":
            return this._getAnimationIndex(Me);
          case "cameras":
            return this._getCameraIndex(Me);
          case "materials":
            return this._getMaterialIndex(Me);
          case "meshes": {
            const ee = this._getNodeIndex(Me);
            return void 0 === ee ? void 0 : this._nodes[ee]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(Me)?.index;
          case "images": {
            const ee = this._materialExporter.getTextureInfo(Me)?.index;
            if (void 0 === ee) return;
            const Pe = this._textures[ee];
            for (const Me of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const ee = Pe?.extensions?.[Me]?.source;
              if ("number" === typeof ee) return ee
            }
            return Pe?.source
          }
          case "samplers": {
            const ee = this._materialExporter.getTextureInfo(Me)?.index;
            return void 0 === ee ? void 0 : this._textures[ee]?.sampler
          }
          case "skins": {
            const ee = this._skinMap.get(Me),
              Pe = ee ? this._skins.indexOf(ee) : -1;
            return Pe >= 0 ? Pe : void 0
          }
          case "scenes":
            return Me === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(ee, Me, Pe) {
        const Be = this._nodes[ee];
        if (!Be) throw new Error(`Cannot write ${Me}: glTF node ${ee} does not exist.`);
        Be.extensions || (Be.extensions = {}), Be.extensions[Me] = Pe
      }
      _shouldExportNode(ee) {
        let Me = this._shouldExportNodeMap.get(ee);
        return void 0 === Me && (Me = this._options.shouldExportNode(ee), this._shouldExportNodeMap.set(ee, Me)), Me
      }
      async _exportNodesAsync(ee, Me) {
        const Pe = new Array;
        this._exportBuffers(ee, Me);
        for (const Be of ee) await this._exportNodeAsync(Be, Pe, Me);
        return Pe
      }
      _collectBuffers(ee, Me, Pe, Be, fe) {
        if (this._shouldExportNode(ee) && ee instanceof ke.e && ee.geometry) {
          const Ee = ee.geometry.getVertexBuffers();
          if (Ee)
            for (const Be in Ee) {
              if (!TP(Be)) continue;
              const Ne = Ee[Be];
              fe.setHasVertexColorAlpha(Ne, ee.hasVertexAlpha);
              const Qe = Ne._buffer,
                Fe = Me.get(Qe) || [];
              Me.set(Qe, Fe), -1 === Fe.indexOf(Ne) && Fe.push(Ne);
              const ge = Pe.get(Ne) || [];
              Pe.set(Ne, ge), -1 === ge.indexOf(ee) && ge.push(ee)
            }
          const Ne = ee.morphTargetManager;
          if (Ne)
            for (let Me = 0; Me < Ne.numTargets; Me++) {
              const Pe = Ne.getTarget(Me),
                fe = Be.get(Pe) || [];
              Be.set(Pe, fe), -1 === fe.indexOf(ee) && fe.push(ee)
            }
        }
        for (const Ee of ee.getChildren()) this._collectBuffers(Ee, Me, Pe, Be, fe)
      }
      _exportBuffers(ee, Me) {
        const Pe = new Map,
          Be = new Map,
          fe = new Map;
        for (const Qe of ee) this._collectBuffers(Qe, Pe, Be, fe, Me);
        const Ee = Array.from(Pe.keys());
        for (const Qe of Ee) {
          const ee = Qe.getData();
          if (!ee) throw new Error("Buffer data is not available");
          const fe = Pe.get(Qe);
          if (!fe) continue;
          const Ee = fe[0].byteStride;
          if (fe.some((ee => ee.byteStride !== Ee))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const Ne = jP(ee).slice();
          for (const Me of fe) {
            const ee = Be.get(Me),
              {
                byteOffset: Pe,
                byteStride: fe,
                componentCount: Ee,
                type: Qe,
                count: Fe,
                normalized: ge,
                kind: Ke
              } = WP(Me, ee);
            switch (Ke) {
              case Ue.g.NormalKind:
              case Ue.g.TangentKind:
                (0, wP.j)(Ne, Pe, fe, Ee, Qe, Fe, ge, (ee => {
                  const Me = Math.sqrt(ee[0] * ee[0] + ee[1] * ee[1] + ee[2] * ee[2]);
                  if (Me > 0) {
                    const Pe = 1 / Me;
                    ee[0] *= Pe, ee[1] *= Pe, ee[2] *= Pe
                  }
                }));
                break;
              case Ue.g.ColorKind: {
                const Me = ee.filter((ee => ee.material instanceof EB.StandardMaterial || null == ee.material)).length;
                if (0 == Me) break;
                if (Me != ee.length) {
                  Ae.d.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                Qe == Ue.g.UNSIGNED_BYTE && Ae.d.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const Be = new Oe.Color3,
                  Ke = new Oe.d,
                  ke = this._babylonScene.xd().useExactSrgbConversions;
                (0, wP.j)(Ne, Pe, fe, Ee, Qe, Fe, ge, (ee => {
                  3 === ee.length ? (Be.sU(ee, 0), Be.toLinearSpaceToRef(Be, ke), Be.toArray(ee, 0)) : (Ke.sU(ee, 0), Ke.toLinearSpaceToRef(Ke, ke), Ke.toArray(ee, 0))
                }))
              }
            }
          }
          if (Me.convertToRightHanded) {
            for (const ee of fe) {
              const Me = Be.get(ee),
                {
                  byteOffset: Pe,
                  byteStride: fe,
                  componentCount: Ee,
                  type: Qe,
                  count: Fe,
                  normalized: ge,
                  kind: Ke
                } = WP(ee, Me);
              switch (Ke) {
                case Ue.g.PositionKind:
                case Ue.g.NormalKind:
                case Ue.g.TangentKind:
                  (0, wP.j)(Ne, Pe, fe, Ee, Qe, Fe, ge, (ee => {
                    ee[0] = -ee[0]
                  }))
              }
            }
            Me.convertedToRightHandedBuffers.set(Qe, Ne)
          }
          const Fe = this._bufferManager.createBufferView(Ne, Ee);
          Me.setVertexBufferView(Qe, Fe);
          const ge = new Map;
          for (const Me of fe) {
            const ee = Be.get(Me),
              {
                kind: Pe,
                totalVertices: fe
              } = WP(Me, ee);
            switch (Pe) {
              case Ue.g.MatricesIndicesKind:
              case Ue.g.MatricesIndicesExtraKind:
                if (Me.type == Ue.g.FLOAT) {
                  const ee = Me.getFloatData(fe);
                  null !== ee && ge.set(Me, ee)
                }
            }
          }
          0 !== ge.size && Ae.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const Ke = Array.from(ge.keys());
          for (const Pe of Ke) {
            const ee = ge.get(Pe);
            if (!ee) continue;
            const Be = ee.some((ee => ee >= 256)),
              fe = new(Be ? Uint16Array : Uint8Array)(ee.length);
            for (let Me = 0; Me < ee.length; Me++) fe[Me] = ee[Me];
            const Ee = this._bufferManager.createBufferView(fe, 4 * (Be ? 2 : 1));
            Me.setRemappedBufferView(Qe, Pe, Ee)
          }
        }
        const Ne = Array.from(fe.keys());
        for (const Qe of Ne) {
          const ee = fe.get(Qe);
          if (!ee) continue;
          const Pe = kB(Qe, ee[0], this._bufferManager, this._bufferViews, this._accessors, Me.convertToRightHanded);
          for (const Be of ee) Me.bindMorphDataToMesh(Be, Pe)
        }
      }
      async _exportNodeAsync(ee, Me, Pe) {
        let Be = this._nodeMap.get(ee);
        if (void 0 !== Be) return void(Me.includes(Be) || Me.push(Be));
        const fe = await this._createNodeAsync(ee, Pe);
        if (fe) {
          Be = this._nodes.length, this._nodes.push(fe), this._nodeMap.set(ee, Be), Pe.pushExportedNode(ee), Me.push(Be);
          const Ee = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            Ne = [];
          this._babylonScene.animationGroups.length || (KB._CreateMorphTargetAnimationFromMorphTargetAnimations(ee, Ee, Ne, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Pe.convertToRightHanded, this._options.shouldExportAnimation), ee.animations.length && KB._CreateNodeAnimationFromNodeAnimations(ee, Ee, Ne, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, Pe.convertToRightHanded, this._options.shouldExportAnimation)), Ee.channels.length && Ee.samplers.length && this._animations.push(Ee), Ne.forEach((ee => {
            ee.channels.length && ee.samplers.length && this._animations.push(ee)
          }))
        }
        const Ee = fe ? [] : Me;
        for (const Ne of ee.getChildren()) await this._exportNodeAsync(Ne, Ee, Pe);
        fe && Ee.length && (fe.children = Ee)
      }
      async _createNodeAsync(ee, Me) {
        if (!this._shouldExportNode(ee)) return null;
        const Pe = {};
        if (ee.name && (Pe.name = ee.name), ee.metadata) {
          const Me = this._options.metadataSelector(ee.metadata);
          Me && (Pe.extras = Me)
        }
        if (ee instanceof Ke.e && (this._setNodeTransformation(Pe, ee, Me.convertToRightHanded), ee instanceof ke.e)) {
          const Be = ee instanceof ie.c ? ee.Bge : ee;
          if (Be.aJ && Be.aJ.length > 0 && (Pe.mesh = await this._exportMeshAsync(Be, Me)), ee.skeleton) {
            const Me = this._skinMap.get(ee.skeleton);
            void 0 !== Me && (void 0 === this._nodesSkinMap.get(Me) && this._nodesSkinMap.set(Me, []), this._nodesSkinMap.get(Me)?.push(Pe))
          }
        }
        if (ee instanceof JP.c) {
          const Be = this._camerasMap.get(ee);
          if (Be) {
            void 0 === this._nodesCameraMap.get(Be) && this._nodesCameraMap.set(Be, []), this._setCameraTransformation(Pe, ee, Me.convertToRightHanded);
            const fe = ee.parent;
            if (null !== fe && cP(ee, fe)) {
              const ee = this._nodeMap.get(fe);
              if (void 0 !== ee) {
                const Me = this._nodes[ee];
                return pP(Pe, Me), this._nodesCameraMap.get(Be)?.push(Me), null
              }
            }
            this._nodesCameraMap.get(Be)?.push(Pe)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", Pe, ee, this._nodeMap, Me.convertToRightHanded) ? Pe : (Ae.d.Warn(`Not exporting node ${ee.name}`), null)
      }
      _exportIndices(ee, Me, Pe, Be, fe, Ne, Qe, Fe, ge) {
        let Ue = null;
        ge.mode = function(ee) {
          switch (ee) {
            case Ee.b.TriangleFillMode:
              return 4;
            case Ee.b.TriangleStripDrawMode:
              return 5;
            case Ee.b.TriangleFanDrawMode:
              return 6;
            case Ee.b.PointListDrawMode:
            case Ee.b.PointFillMode:
              return 0;
            case Ee.b.LineLoopDrawMode:
              return 2;
            case Ee.b.LineListDrawMode:
              return 1;
            case Ee.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${ee}`)
        }(Ne);
        const Ke = Qe !== Ee.b.CounterClockWiseSideOrientation && function(ee) {
          switch (ee) {
            case Ee.b.TriangleFillMode:
            case Ee.b.TriangleStripDrawMode:
            case Ee.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(Ne);
        if (Ke) {
          if (Ne === Ee.b.TriangleStripDrawMode || Ne === Ee.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const Qe = Me ? new Uint32Array(Be) : new Uint16Array(Be);
          if (ee)
            for (let Me = 0; Me + 2 < Be; Me += 3) Qe[Me] = ee[Pe + Me] + fe, Qe[Me + 1] = ee[Pe + Me + 2] + fe, Qe[Me + 2] = ee[Pe + Me + 1] + fe;
          else
            for (let ee = 0; ee + 2 < Be; ee += 3) Qe[ee] = ee, Qe[ee + 1] = ee + 2, Qe[ee + 2] = ee + 1;
          Ue = Qe
        } else if (ee && 0 !== fe) {
          const Ee = Me ? new Uint32Array(Be) : new Uint16Array(Be);
          for (let Me = 0; Me < Be; Me++) Ee[Me] = ee[Pe + Me] + fe;
          Ue = Ee
        } else ee && (Ue = function(ee, Me, Pe, Be) {
          let fe = ee;
          return 0 === Me && Pe === ee.length || (fe = Array.isArray(ee) ? ee.slice(Me, Me + Pe) : ee.subarray(Me, Me + Pe)), fe instanceof Int32Array ? new Uint32Array(fe.buffer, fe.byteOffset, fe.length) : Array.isArray(fe) ? Be ? new Uint32Array(fe) : new Uint16Array(fe) : fe
        }(ee, Pe, Be, Me));
        if (Ue) {
          let Ee = Fe.getIndicesAccessor(ee, Pe, Be, fe, Ke);
          if (void 0 === Ee) {
            const Ne = this._bufferManager.createBufferView(Ue),
              Qe = Me ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(Ne, "SCALAR", Qe, Be, 0)), Ee = this._accessors.length - 1, Fe.setIndicesAccessor(ee, Pe, Be, fe, Ke, Ee)
          }
          ge.indices = Ee
        }
      }
      _exportVertexBuffer(ee, Me, Pe, Be, fe, Ee) {
        const Ne = ee.getKind();
        if (!TP(Ne)) return;
        if (Ne.startsWith("uv") && !this._options.exportUnusedUVs && (!Me || !this._materialNeedsUVsSet.has(Me))) return;
        let Qe = fe.getVertexAccessor(ee, Pe, Be);
        if (void 0 === Qe) {
          const Me = fe.convertedToRightHandedBuffers.get(ee._buffer) || ee._buffer.getData(),
            Ee = Ne === Ue.g.PositionKind ? function(ee, Me, Pe, Be) {
              const {
                byteOffset: fe,
                byteStride: Ee,
                type: Ne,
                normalized: Qe
              } = Me, Fe = Me.getSize(), ge = new Array(Fe).fill(1 / 0), Ue = new Array(Fe).fill(-1 / 0);
              return (0, wP.j)(ee, fe + Pe * Ee, Ee, Fe, Ne, Be * Fe, Qe, (ee => {
                for (let Me = 0; Me < Fe; Me++) ge[Me] = Math.min(ge[Me], ee[Me]), Ue[Me] = Math.max(Ue[Me], ee[Me])
              })), {
                min: ge,
                max: Ue
              }
            }(Me, ee, Pe, Be) : void 0,
            Fe = (Ne === Ue.g.MatricesIndicesKind || Ne === Ue.g.MatricesIndicesExtraKind) && ee.type === Ue.g.FLOAT,
            ge = Fe ? Ue.g.UNSIGNED_BYTE : ee.type,
            Ke = Fe ? void 0 : ee.normalized,
            ke = Fe ? fe.getRemappedBufferView(ee._buffer, ee) : fe.getVertexBufferView(ee._buffer),
            ie = ee.byteOffset + Pe * ee.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(ke, function(ee, Me) {
            if (ee == Ue.g.ColorKind) return Me ? "VEC4" : "VEC3";
            switch (ee) {
              case Ue.g.PositionKind:
              case Ue.g.NormalKind:
                return "VEC3";
              case Ue.g.TangentKind:
              case Ue.g.MatricesIndicesKind:
              case Ue.g.MatricesIndicesExtraKind:
              case Ue.g.MatricesWeightsKind:
              case Ue.g.MatricesWeightsExtraKind:
                return "VEC4";
              case Ue.g.UVKind:
              case Ue.g.UV2Kind:
              case Ue.g.UV3Kind:
              case Ue.g.UV4Kind:
              case Ue.g.UV5Kind:
              case Ue.g.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${ee}`)
          }(Ne, fe.hasVertexColorAlpha(ee)), ge, Be, ie, Ee, Ke)), Qe = this._accessors.length - 1, fe.setVertexAccessor(ee, Pe, Be, Qe)
        }
        Ee.attributes[function(ee) {
          switch (ee) {
            case Ue.g.PositionKind:
              return "POSITION";
            case Ue.g.NormalKind:
              return "NORMAL";
            case Ue.g.TangentKind:
              return "TANGENT";
            case Ue.g.ColorKind:
              return "COLOR_0";
            case Ue.g.UVKind:
              return "TEXCOORD_0";
            case Ue.g.UV2Kind:
              return "TEXCOORD_1";
            case Ue.g.UV3Kind:
              return "TEXCOORD_2";
            case Ue.g.UV4Kind:
              return "TEXCOORD_3";
            case Ue.g.UV5Kind:
              return "TEXCOORD_4";
            case Ue.g.UV6Kind:
              return "TEXCOORD_5";
            case Ue.g.MatricesIndicesKind:
              return "JOINTS_0";
            case Ue.g.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case Ue.g.MatricesWeightsKind:
              return "WEIGHTS_0";
            case Ue.g.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${ee}`)
        }(Ne)] = Qe
      }
      async _exportMaterialAsync(ee, Me, Pe, Be) {
        let fe = this._materialMap.get(ee);
        if (void 0 === fe) {
          const Be = Me && Object.keys(Me).some((ee => ee.startsWith("uv")));
          if ((ee = ee instanceof fB.c ? ee.fPe[Pe.materialIndex] : ee) instanceof IM) fe = await this._materialExporter.exportPBRMaterialAsync(ee, Be);
          else if (ee instanceof EB.StandardMaterial) fe = await this._materialExporter.exportStandardMaterialAsync(ee, Be);
          else {
            if (!(ee instanceof hM)) return void Ae.d.Warn(`Unsupported material '${ee.name}' with type ${ee.getClassName()}`);
            fe = await this._materialExporter.exportOpenPBRMaterialAsync(ee, Be)
          }
          this._materialMap.set(ee, fe)
        }
        Be.material = fe
      }
      async _exportMeshAsync(ee, Me) {
        let Pe = Me.getMesh(ee);
        if (void 0 !== Pe) return Pe;
        const Be = {
          primitives: []
        };
        Pe = this._meshes.length, this._meshes.push(Be), Me.setMesh(ee, Pe);
        const fe = ee.isUnIndexed ? null : ee.VEe(),
          Ne = ee.geometry?.getVertexBuffers(),
          Qe = Me.getMorphTargetsFromMesh(ee),
          Fe = ee instanceof iB.d,
          ge = ee instanceof JB,
          Ue = ee.aJ;
        if (Ne && Ue && Ue.length > 0)
          for (const Ke of Ue) {
            const Pe = {
                attributes: {}
              },
              Ue = Ke.jd() || this._babylonScene.defaultMaterial;
            if (ge) {
              const Me = {
                  name: Ue.name
                },
                Be = ee,
                fe = Oe.Color3.White(),
                Ee = Be.material?.alpha ?? 1,
                Ne = Be.greasedLineMaterial?.color ?? fe;
              (!Ne.equalsWithEpsilon(fe, XP.e) || Ee < 1) && (Me.pbrMetallicRoughness = {
                baseColorFactor: [...Ne.GEe(), Ee]
              }), this._materials.push(Me), Pe.material = this._materials.length - 1
            } else if (Fe) {
              const Me = {
                  name: Ue.name
                },
                Be = ee;
              (!Be.color.equalsWithEpsilon(Oe.Color3.White(), XP.e) || Be.alpha < 1) && (Me.pbrMetallicRoughness = {
                baseColorFactor: [...Be.color.GEe(), Be.alpha]
              }), this._materials.push(Me), Pe.material = this._materials.length - 1
            } else await this._exportMaterialAsync(Ue, Ne, Ke, Pe);
            const ke = Fe || ge ? Ee.b.LineListDrawMode : ee.overrideRenderingFillMode ?? Ue.fillMode;
            let ie = Ue._getEffectiveOrientation(ee);
            Me.wasAddedByNoopNode && !ee.oW().useRightHandedSystem && (ie = ie === Ee.b.ClockWiseSideOrientation ? Ee.b.CounterClockWiseSideOrientation : Ee.b.ClockWiseSideOrientation), this._exportIndices(fe, fe ? (0, wP.d)(fe, Ke.indexCount, Ke.indexStart, Ke.verticesStart) : Ke.verticesCount > 65535, fe ? Ke.indexStart : Ke.verticesStart, fe ? Ke.indexCount : Ke.verticesCount, -Ke.verticesStart, ke, ie, Me, Pe);
            for (const ee of Object.values(Ne)) this._exportVertexBuffer(ee, Ue, Ke.verticesStart, Ke.verticesCount, Me, Pe);
            if (Qe) {
              Pe.targets = [];
              for (const ee of Qe) Pe.targets.push(ee.attributes)
            }
            Be.primitives.push(Pe), this._extensionsPostExportMeshPrimitive(Pe)
          }
        if (Qe) {
          Be.weights = [], Be.extras || (Be.extras = {}), Be.extras.targetNames = [];
          for (const ee of Qe) Be.weights.push(ee.influence), Be.extras.targetNames.push(ee.name)
        }
        return Pe
      }
    }
    lB._ExtensionNames = new Array, lB._ExtensionFactories = {}, lB._ExtensionOrders = {};
    class GB {
      static async GLTFAsync(ee, Me, Pe) {
        Pe && Pe.exportWithoutWaitingForScene || await ee.whenReadyAsync();
        const Be = new lB(ee, Pe),
          fe = await Be.generateGLTFAsync(Me.replace(/\.[^/.]+$/, ""));
        return Be.dispose(), fe
      }
      static async GLBAsync(ee, Me, Pe) {
        Pe && Pe.exportWithoutWaitingForScene || await ee.whenReadyAsync();
        const Be = new lB(ee, Pe),
          fe = await Be.generateGLBAsync(Me.replace(/\.[^/.]+$/, ""));
        return Be.dispose(), fe
      }
    }
    const VB = "EXT_mesh_gpu_instancing";

    function yB(ee, Me) {
      const Pe = new Float32Array(3 * Me);
      for (let Be = 0; Be < Me; Be++) Pe[3 * Be + 0] = ee[4 * Be + 0], Pe[3 * Be + 1] = ee[4 * Be + 1], Pe[3 * Be + 2] = ee[4 * Be + 2];
      return Pe
    }
    class LB {
      constructor(ee) {
        this.name = VB, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(ee, Me, Pe, Be, fe, Ee) {
        return await new Promise((ee => {
          if (Me && Pe instanceof IB.c && Pe.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const ee = Le.v.Zero(),
              Be = Le.g.Identity(),
              Ne = Le.v.One(),
              Qe = Pe.thinInstanceGetWorldMatrices(),
              Fe = Le.o.qd[2],
              ge = Le.o.Quaternion[1],
              Ue = Le.o.qd[3];
            let Ke = !1,
              ke = !1,
              ie = !1;
            const de = new Float32Array(3 * Pe.WMe),
              me = new Float32Array(4 * Pe.WMe),
              Oe = new Float32Array(3 * Pe.WMe);
            let Re = 0;
            for (const Me of Qe) Me.decompose(Ue, ge, Fe), fe && (HP(Fe), qP(ge)), de.set(Fe.GEe(), 3 * Re), me.set(ge.normalize().GEe(), 4 * Re), Oe.set(Ue.GEe(), 3 * Re), Ke = Ke || !Fe.equalsWithEpsilon(ee), ke = ke || !ge.equalsWithEpsilon(Be), ie = ie || !Ue.equalsWithEpsilon(Ne), Re++;
            const ue = {
              attributes: {}
            };
            Ke && (ue.attributes.TRANSLATION = this._buildAccessor(de, "VEC3", Pe.WMe, Ee)), ke && (ue.attributes.ROTATION = this._buildAccessor(me, "VEC4", Pe.WMe, Ee)), ie && (ue.attributes.SCALE = this._buildAccessor(Oe, "VEC3", Pe.WMe, Ee));
            let Ze = Pe._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (Ze) {
              const ee = Pe.WMe,
                Me = "VEC3";
              Pe.hasVertexAlpha && Ze.length === 4 * ee ? (this._instanceColorWarned || (Ae.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), Ze = yB(Ze, ee)) : Ze.length === 4 * ee && (Ze = yB(Ze, ee)), Ze.length === 3 * ee && (ue.attributes._COLOR_0 = this._buildAccessor(Ze, Me, ee, Ee))
            }
            Me.extensions = Me.extensions || {}, Me.extensions[VB] = ue
          }
          ee(Me)
        }))
      }
      _buildAccessor(ee, Me, Pe, Be) {
        const fe = Be.createBufferView(ee),
          Ee = Be.createAccessor(fe, Me, 5126, Pe);
        return this._exporter._accessors.push(Ee), this._exporter._accessors.length - 1
      }
    }
    let CB = !1;

    function WB() {
      CB || (CB = !0, lB.RegisterExtension(VB, (ee => new LB(ee))))
    }
    Pe(43497);
    WB();
    var YB = Pe(55520);

    function TB(ee, Me, Pe, Be) {
      const fe = ee;
      let Ee = null,
        Ne = null,
        Qe = null,
        Fe = null;
      const ge = {},
        Ue = Me.find((ee => "POSITION" === ee.dracoName));
      if (!Ue) throw new Error("Draco: Missing position attribute for encoding.");
      if (!Pe) {
        const ee = Ue.data.length / Ue.size;
        Pe = new(ee > 65535 ? Uint32Array : Uint16Array)(ee);
        for (let Me = 0; Me < ee; Me++) Pe[Me] = Me
      }
      try {
        Ee = new fe.Encoder, Ne = new fe.MeshBuilder, Qe = new fe.Mesh, Ne.AddFacesToMesh(Qe, Pe.length / 3, Pe);
        const ee = new Map([
          [Float32Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddFloatAttribute(Me, Pe, Be, fe, Ee)],
          [Uint32Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddUInt32Attribute(Me, Pe, Be, fe, Ee)],
          [Uint16Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddUInt16Attribute(Me, Pe, Be, fe, Ee)],
          [Uint8Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddUInt8Attribute(Me, Pe, Be, fe, Ee)],
          [Int32Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddInt32Attribute(Me, Pe, Be, fe, Ee)],
          [Int16Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddInt16Attribute(Me, Pe, Be, fe, Ee)],
          [Int8Array, (ee, Me, Pe, Be, fe, Ee) => ee.AddInt8Attribute(Me, Pe, Be, fe, Ee)]
        ]);
        for (const Pe of Me) {
          Pe.data instanceof Uint8ClampedArray && (Pe.data = new Uint8Array(Pe.data));
          const Me = ee.get(Pe.data.constructor),
            Fe = Pe.data.length / Pe.size;
          ge[Pe.kind] = Me(Ne, Qe, fe[Pe.dracoName], Fe, Pe.size, Pe.data), Be.quantizationBits && Be.quantizationBits[Pe.dracoName] && Ee.SetAttributeQuantization(fe[Pe.dracoName], Be.quantizationBits[Pe.dracoName])
        }
        Be.method && Ee.SetEncodingMethod(fe[Be.method]), void 0 !== Be.encodeSpeed && void 0 !== Be.decodeSpeed && Ee.SetSpeedOptions(Be.encodeSpeed, Be.decodeSpeed), Fe = new fe.DracoInt8Array;
        const Ue = Ee.EncodeMeshToDracoBuffer(Qe, Fe);
        if (Ue <= 0) throw new Error("Draco: Failed to encode.");
        const Ke = new Int8Array(Ue);
        for (let Me = 0; Me < Ue; Me++) Ke[Me] = Fe.GetValue(Me);
        return {
          data: Ke,
          attributeIds: ge
        }
      } finally {
        Qe && fe.destroy(Qe), Ne && fe.destroy(Ne), Ee && fe.destroy(Ee), Fe && fe.destroy(Fe)
      }
    }

    function xB() {
      let ee;
      onmessage = Me => {
        const Pe = Me.data;
        switch (Pe.id) {
          case "init": {
            Pe.url && importScripts(Pe.url);
            const Me = Pe.wasmBinary ? {
              wasmBinary: Pe.wasmBinary
            } : {};
            ee = DracoEncoderModule(Me), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!ee) throw new Error("Draco: Encoder module is not available.");
            ee.then((ee => {
              const Me = TB(ee, Pe.attributes, Pe.indices, Pe.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: Me
              }, Me ? [Me.data.buffer] : void 0)
            })).catch((ee => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: ee.message
              })
            }))
        }
      }
    }
    class HB {
      constructor(ee) {
        if (ee.workerPool) return void(this._workerPoolPromise = Promise.resolve(ee.workerPool));
        const Me = ee.wasmBinary,
          Pe = ee.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          Be = Pe && "function" === typeof Worker && "function" === typeof URL,
          fe = Be || !ee.jsModule,
          Ee = ee.wasmUrl && ee.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: fe ? bM.f.GetBabylonScriptURL(ee.wasmUrl, !0) : "",
            wasmBinaryPromise: Me ? Promise.resolve(Me) : bM.f.LoadFileAsync(bM.f.GetBabylonScriptURL(ee.wasmBinaryUrl, !0))
          } : {
            url: fe ? bM.f.GetBabylonScriptURL(ee.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        Be ? this._workerPoolPromise = Ee.wasmBinaryPromise.then((ee => {
          const Me = this._getWorkerContent(),
            Be = URL.createObjectURL(new Blob([Me], {
              type: "application/javascript"
            }));
          return new YB.c(Pe, (() => async function(ee, Me, Pe) {
            return await new Promise(((Be, fe) => {
              const Ee = Me => {
                  ee.removeEventListener("error", Ee), ee.removeEventListener("message", Ne), fe(Me)
                },
                Ne = Me => {
                  "initDone" === Me.data.id && (ee.removeEventListener("error", Ee), ee.removeEventListener("message", Ne), Be(ee))
                };
              if (ee.addEventListener("error", Ee), ee.addEventListener("message", Ne), Me) {
                const Be = Me.slice(0);
                ee.postMessage({
                  id: "init",
                  url: Pe,
                  wasmBinary: Be
                }, [Be])
              } else ee.postMessage({
                id: "init",
                url: Pe
              })
            }))
          }(new Worker(Be), ee, Ee.url)))
        })) : this._modulePromise = Ee.wasmBinaryPromise.then((async Me => {
          if (!this._isModuleAvailable() && !ee.jsModule) {
            if (!Ee.url) throw new Error("Draco codec module is not available");
            await bM.f.LoadBabylonScriptAsync(Ee.url)
          }
          return await this._createModuleAsync(Me, ee.jsModule)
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

    function qB() {
      const ee = ee => !!ee && "object" === typeof ee;
      for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
      return Pe.reduce(((Me, Pe) => {
        const Be = Object.keys(Pe);
        for (const fe of Be) {
          const Be = Me[fe],
            Ee = Pe[fe];
          Array.isArray(Be) && Array.isArray(Ee) ? Me[fe] = Be.concat(Ee) : ee(Be) && ee(Ee) ? Me[fe] = qB(Be, Ee) : Me[fe] = Ee
        }
        return Me
      }), {})
    }

    function zB(ee) {
      return ee === Ce.k.PositionKind ? "POSITION" : ee === Ce.k.NormalKind ? "NORMAL" : ee === Ce.k.ColorKind ? "COLOR" : ee.startsWith(Ce.k.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const pB = {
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
    class cB extends HB {
      static get DefaultAvailable() {
        return !!((ee = cB.DefaultConfiguration).wasmUrl && (ee.wasmBinary || ee.wasmBinaryUrl) && "object" === typeof WebAssembly || ee.fallbackUrl);
        var ee
      }
      static get Default() {
        return cB._Default ?? (cB._Default = new cB), cB._Default
      }
      static ResetDefault(ee) {
        cB._Default && (ee || cB._Default.dispose(), cB._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(ee, Me) {
        return {
          module: await (Me || DracoEncoderModule)({
            wasmBinary: ee
          })
        }
      }
      _getWorkerContent() {
        return `${TB}(${xB})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cB.DefaultConfiguration)
      }
      async _encodeAsync(ee, Me, Pe) {
        const Be = Pe ? qB(pB, Pe) : pB;
        if (this._workerPoolPromise) {
          const Pe = await this._workerPoolPromise;
          return await new Promise(((fe, Ee) => {
            Pe.push(((Pe, Ne) => {
              const Qe = ee => {
                  Pe.removeEventListener("error", Qe), Pe.removeEventListener("message", Fe), Ee(ee), Ne()
                },
                Fe = ee => {
                  "encodeMeshSuccess" === ee.data.id ? (Pe.removeEventListener("error", Qe), Pe.removeEventListener("message", Fe), fe(ee.data.encodedMeshData), Ne()) : "encodeMeshError" === ee.data.id && (Pe.removeEventListener("error", Qe), Pe.removeEventListener("message", Fe), Ee(new Error(ee.data.errorMessage)), Ne())
                };
              Pe.addEventListener("error", Qe), Pe.addEventListener("message", Fe);
              const ge = [];
              for (const Me of ee) ge.push(Me.data.buffer);
              Me && ge.push(Me.buffer), Pe.postMessage({
                id: "encodeMesh",
                attributes: ee,
                indices: Me,
                options: Be
              }, ge)
            }))
          }))
        }
        if (this._modulePromise) {
          return TB((await this._modulePromise).module, ee, Me, Be)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(ee, Me) {
        if (0 == ee.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        ee instanceof IB.c && ee.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === Me?.method && (Ae.d.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), Me.method = "MESH_SEQUENTIAL_ENCODING");
        const Pe = function(ee) {
            let Me = ee.VEe(void 0, !0);
            return !Me || Me instanceof Uint32Array || Me instanceof Uint16Array || (Me = ((0, wP.d)(Me, Me.length) ? Uint32Array : Uint16Array).from(Me)), Me
          }(ee),
          Be = function(ee, Me) {
            const Pe = [];
            for (const Be of ee.getVerticesDataKinds()) {
              if (Me?.includes(Be)) {
                if (Be === Ce.k.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const fe = ee.getVertexBuffer(Be),
                Ee = fe.getSize(),
                Ne = (0, wP.r)(fe.getData(), Ee, fe.type, fe.byteOffset, fe.byteStride, ee.getTotalVertices(), !0);
              Pe.push({
                kind: Be,
                dracoName: zB(Be),
                size: Ee,
                data: Ne
              })
            }
            return Pe
          }(ee, Me?.excludedAttributes);
        return await this._encodeAsync(Be, Pe, Me)
      }
    }
    cB.DefaultConfiguration = {
      wasmUrl: `${bM.f._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${bM.f._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${bM.f._DefaultCdnUrl}/draco_encoder.js`
    }, cB._Default = null;
    const jB = "KHR_draco_mesh_compression";
    class sB {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = jB, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === ee.options.meshCompressionMethod && cB.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(ee, Me, Pe) {
        if (!this.enabled) return;
        if (4 !== ee.mode && 5 !== ee.mode) return void Ae.d.Warn("Cannot compress primitive with mode " + ee.mode + ".");
        const Be = [],
          fe = [];
        let Ee = null;
        if (void 0 !== ee.indices) {
          const Ne = Pe[ee.indices],
            Qe = Me.getBufferView(Ne);
          Ee = Me.getData(Qe).slice(), Be.push(Qe), fe.push(Ne)
        }
        const Ne = [];
        for (const [Ue, Ke] of Object.entries(ee.attributes)) {
          const ee = Pe[Ke],
            Ee = Me.getBufferView(ee),
            Fe = YP(ee.type),
            ge = (0, wP.r)(Me.getData(Ee), Fe, ee.componentType, ee.byteOffset || 0, Ee.byteStride || (0, wP.o)(ee.componentType) * Fe, ee.count, !0);
          Ne.push({
            kind: Ue,
            dracoName: (Qe = Ue, "POSITION" === Qe ? "POSITION" : "NORMAL" === Qe ? "NORMAL" : Qe.startsWith("COLOR") ? "COLOR" : Qe.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: YP(ee.type),
            data: ge
          }), Be.push(Ee), fe.push(ee)
        }
        var Qe;
        const Fe = {
            method: ee.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          ge = cB.Default._encodeAsync(Ne, Ee, Fe).then((Pe => {
            const Ee = {
                bufferView: -1,
                attributes: Pe.attributeIds
              },
              Ne = Me.createBufferView(Pe.data);
            Me.setBufferView(Ee, Ne);
            for (const ee of Be) this._bufferViewsUsed.add(ee);
            for (const ee of fe) this._accessorsUsed.add(ee);
            ee.extensions || (ee.extensions = {}), ee.extensions[jB] = Ee
          })).catch((ee => {
            Ae.d.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + ee.message)
          }));
        this._encodePromises.push(ge), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(ee) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((Me => {
          ee.getPropertiesWithBufferView(Me).every((ee => this._accessorsUsed.has(ee))) && ee.removeBufferView(Me)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let hB = !1;

    function tB() {
      hB || (hB = !0, lB.RegisterExtension(jB, (ee => new sB(ee))))
    }
    tB();
    var ef = Pe(55237);
    const Mf = "KHR_lights_punctual",
      Pf = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Bf = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ff = Le.v.Backward();
    class Ef {
      constructor(ee) {
        this.name = Mf, this.enabled = !0, this.required = !1, this._exporter = ee
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Mf] = this._lights
      }
      async postExportNodeAsync(ee, Me, Pe, Be, fe) {
        return await new Promise((Ee => {
          if (!(Pe instanceof UB.e)) return void Ee(Me);
          const Ne = Pe.getTypeID() == UB.e.LIGHTTYPEID_POINTLIGHT ? "point" : Pe.getTypeID() == UB.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : Pe.getTypeID() == UB.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!Ne || !(Pe instanceof ef.d)) return Ae.d.Warn(`${ee}: Light ${Pe.name} is not supported in ${Mf}`), void Ee(Me);
          if (Pe.falloffType !== UB.e.FALLOFF_GLTF && Ae.d.Warn(`${ee}: Light falloff for ${Pe.name} does not match the ${Mf} specification!`), !Pe.position.Fge(0, 0, 0)) {
            const ee = Le.o.qd[0].tV(Pe.position);
            fe && HP(ee), Me.translation = ee.GEe()
          }
          if ("point" !== Ne) {
            const ee = Pe.direction.normalizeToRef(Le.o.qd[0]);
            fe && HP(ee);
            const Be = Le.g.FromUnitVectorsToRef(ff, ee, Le.o.Quaternion[0]);
            Le.g.IsIdentity(Be) || (Me.rotation = Be.GEe())
          }
          const Qe = {
            type: Ne,
            name: Pe.name,
            color: Pe.diffuse.GEe(),
            intensity: Pe.intensity,
            range: Pe.range
          };
          if (sP(Qe, Pf), "spot" === Ne) {
            const ee = Pe;
            Qe.spot = {
              innerConeAngle: ee.innerAngle / 2,
              outerConeAngle: ee.angle / 2
            }, sP(Qe.spot, Bf)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Qe);
          const Fe = {
              light: this._lights.lights.length - 1
            },
            ge = Pe.parent;
          if (ge && cP(Pe, ge)) {
            const ee = Be.get(ge);
            if (ee) {
              const Pe = this._exporter._nodes[ee];
              return pP(Me, Pe), Pe.extensions || (Pe.extensions = {}), Pe.extensions[Mf] = Fe, void Ee(null)
            }
          }
          Me.extensions || (Me.extensions = {}), Me.extensions[Mf] = Fe, Ee(Me)
        }))
      }
    }
    let Nf = !1;

    function Qf() {
      Nf || (Nf = !0, lB.RegisterExtension(Mf, (ee => new Ef(ee))))
    }
    Qf();
    const Ff = "KHR_interactivity";
    class gf {
      constructor(ee) {
        this._exporter = ee, this.name = Ff, this.enabled = !!ee.options.khrInteractivity, this.required = ee.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var ee, Me, Pe;
        const Be = this._exporter.options.khrInteractivity;
        if (!Be) return;
        const fe = Be.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: ee => this._exporter._getNodeIndex(ee),
          getAnimationIndex: ee => this._exporter._getAnimationIndex(ee),
          getCameraIndex: ee => this._exporter._getCameraIndex(ee),
          getMaterialIndex: ee => this._exporter._getMaterialIndex(ee),
          getRootIndex: (ee, Me) => this._exporter._getRootIndex(ee, Me),
          setNodeExtension: (ee, Me, Pe) => this._exporter._setNodeExtension(ee, Me, Pe)
        });
        this._exporter._glTF.extensions[Ff] = fe;
        for (const Ee of Be.additionalExtensionsUsed)(ee = this._exporter._glTF).extensionsUsed || (ee.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ee) && this._exporter._glTF.extensionsUsed.push(Ee);
        for (const Ee of Be.additionalExtensionsRequired)(Me = this._exporter._glTF).extensionsUsed || (Me.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(Ee) && this._exporter._glTF.extensionsUsed.push(Ee), (Pe = this._exporter._glTF).extensionsRequired || (Pe.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(Ee) && this._exporter._glTF.extensionsRequired.push(Ee)
      }
    }
    let Uf = !1;

    function Kf() {
      Uf || (Uf = !0, lB.RegisterExtension(Ff, (ee => new gf(ee)), 200))
    }
    Kf();
    const kf = "EXT_lights_area",
      df = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      mf = {
        aspect: 1
      },
      Of = Le.v.Backward();
    class Rf {
      constructor(ee) {
        this.name = kf, this.enabled = !0, this.required = !1, this._exporter = ee
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[kf] = this._lights
      }
      async postExportNodeAsync(ee, Me, Pe, Be, fe) {
        return await new Promise((Ee => {
          if (!(Pe instanceof UB.e)) return void Ee(Me);
          const Ne = Pe.getTypeID() == UB.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!Ne) return Ae.d.Warn(`${ee}: Light ${Pe.name} is not supported in ${kf}`), void Ee(Me);
          const Qe = Pe;
          if (Qe.falloffType !== UB.e.FALLOFF_GLTF && Ae.d.Warn(`${ee}: Light falloff for ${Pe.name} does not match the ${kf} specification!`), !Qe.position.Fge(0, 0, 0)) {
            const ee = Le.o.qd[0].tV(Qe.position);
            fe && HP(ee), Me.translation = ee.GEe()
          }
          const Fe = Le.v.Forward();
          fe && HP(Fe);
          const ge = Le.g.FromUnitVectorsToRef(Of, Fe, Le.o.Quaternion[0]);
          Le.g.IsIdentity(ge) || (Me.rotation = ge.GEe());
          const Ue = {
            type: Ne,
            name: Qe.name,
            color: Qe.diffuse.GEe(),
            intensity: Qe.intensity,
            size: Qe.height,
            rect: {
              aspect: Qe.width / Qe.height
            }
          };
          sP(Ue, df), Ue.rect && sP(Ue.rect, mf), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(Ue);
          const Ke = {
              light: this._lights.lights.length - 1
            },
            ke = Pe.parent;
          if (ke && cP(Qe, ke)) {
            const ee = Be.get(ke);
            if (ee) {
              const Pe = this._exporter._nodes[ee];
              return pP(Me, Pe), Pe.extensions || (Pe.extensions = {}), Pe.extensions[kf] = Ke, void Ee(null)
            }
          }
          Me.extensions || (Me.extensions = {}), Me.extensions[kf] = Ke, Ee(Me)
        }))
      }
    }
    let uf = !1;

    function Zf() {
      uf || (uf = !0, lB.RegisterExtension(kf, (ee => new Rf(ee))))
    }
    Zf();
    const Sf = "KHR_materials_anisotropy";
    class rf {
      constructor(ee) {
        this.name = Sf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof IM) {
          if (Pe.anisotropy.isEnabled && !Pe.anisotropy.legacy) return Pe.anisotropy.texture && Be.push(Pe.anisotropy.texture), Be
        } else if (Pe instanceof hM && Pe.specularRoughnessAnisotropy > 0) {
          const ee = function(ee) {
            const Me = ee.specularRoughnessAnisotropyTexture,
              Pe = ee.geometryTangentTexture;
            return `${Me&&Me.getInternalTexture()?Me.getInternalTexture().uniqueId:"NoStrength"}_${Pe&&Pe.getInternalTexture()?Pe.getInternalTexture().uniqueId:"NoTangent"}`
          }(Pe);
          if (this._anisoTexturesMap[ee]) Be.push(this._anisoTexturesMap[ee]);
          else {
            const Me = await async function(ee) {
              const Me = ee.oW(),
                Pe = ee.specularRoughnessAnisotropyTexture,
                Be = ee.geometryTangentTexture;
              return Pe || Be ? await NP("AnisotropyTexture", gP(Be ? QP(Be, 0) : FP(1), Be ? QP(Be, 1) : FP(0), Pe ? QP(Pe, 0) : FP(1)), Me) : null
            }(Pe);
            Me && (Be.push(Me), this._anisoTexturesMap[ee] = Me)
          }
          return Be
        }
        return []
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          var Be;
          if (Pe instanceof IM) {
            if (!Pe.anisotropy.isEnabled || Pe.anisotropy.legacy) return void ee(Me);
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const Be = this._exporter._materialExporter.getTextureInfo(Pe.anisotropy.texture),
              fe = {
                anisotropyStrength: Pe.anisotropy.intensity,
                anisotropyRotation: Pe.anisotropy.angle,
                anisotropyTexture: Be ?? void 0
              };
            null !== fe.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[Sf] = fe
          } else if (Pe instanceof hM && Pe.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            let fe = Pe.specularRoughnessTexture;
            Pe._useRoughnessFromMetallicTextureGreen && (fe = Pe.baseMetalnessTexture);
            const Ee = this._anisoTexturesMap[Pe.id];
            if (!fe && !Ee) {
              let Be = Pe.specularRoughness,
                fe = Pe.specularRoughnessAnisotropy;
              if (!Pe._useGltfStyleAnisotropy) {
                const ee = function(ee, Me) {
                  const Pe = ee * ee,
                    Be = Pe * Math.sqrt(2 / (1 + (1 - Me) * (1 - Me))),
                    fe = (1 - Me) * Be;
                  return {
                    newBaseRoughness: Math.sqrt(fe),
                    newAnisotropyStrength: Math.min(Math.sqrt((Be - Pe) / Math.max(1 - Pe, 1e-4)), 1)
                  }
                }(Pe.specularRoughness, Pe.specularRoughnessAnisotropy);
                Be = ee.newBaseRoughness, fe = ee.newAnisotropyStrength
              }
              Me.pbrMetallicRoughness && (Me.pbrMetallicRoughness.roughnessFactor = Be);
              const Ee = {
                anisotropyStrength: fe,
                anisotropyRotation: Pe.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return Me.extensions[Sf] = Ee, ee(Me)
            }
            const Ne = Ee ? this._exporter._materialExporter.getTextureInfo(Ee) : null,
              Qe = {
                anisotropyStrength: Pe.specularRoughnessAnisotropy,
                anisotropyRotation: Pe.geometryTangentAngle,
                anisotropyTexture: Ne || void 0,
                extensions: {}
              };
            Pe._useGltfStyleAnisotropy || (Me.extensions.KHR_materials_openpbr = {}, (Be = this._exporter._glTF).extensionsUsed || (Be.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[Sf] = Qe
          }
          ee(Me)
        }))
      }
    }
    let If = !1;

    function Df() {
      If || (If = !0, lB.RegisterExtension(Sf, (ee => new rf(ee))))
    }
    Df();
    const bf = "KHR_materials_clearcoat";

    function vf(ee, Me) {
      const Pe = new oe.d(Me.name, Me.oW());
      return Pe._texture = ee, Pe.coordinatesIndex = Me.coordinatesIndex, Me instanceof oe.d && (Pe.uOffset = Me.uOffset, Pe.vOffset = Me.vOffset, Pe.uScale = Me.uScale, Pe.vScale = Me.vScale, Pe.wAng = Me.wAng), Pe.wrapU = Me.wrapU, Pe.wrapV = Me.wrapV, Pe
    }
    class nf {
      constructor(ee) {
        this.name = bf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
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
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof IM) {
          if (Pe.clearCoat.isEnabled) return Pe.clearCoat.texture && Be.push(Pe.clearCoat.texture), !Pe.clearCoat.useRoughnessFromMainTexture && Pe.clearCoat.textureRoughness && Be.push(Pe.clearCoat.textureRoughness), Pe.clearCoat.bumpTexture && Be.push(Pe.clearCoat.bumpTexture), Be
        } else if (Pe instanceof hM && Pe.coatWeight > 0) {
          let ee = !1;
          if (Pe.coatWeightTexture ? Pe.coatRoughnessTexture ? Pe._useCoatRoughnessFromGreenChannel && Pe.coatWeightTexture.getInternalTexture() === Pe.coatRoughnessTexture.getInternalTexture() ? (Be.push(Pe.coatWeightTexture), Be.push(Pe.coatRoughnessTexture)) : ee = !0 : Be.push(Pe.coatWeightTexture) : Pe.coatRoughnessTexture && (Pe._useCoatRoughnessFromGreenChannel ? Be.push(Pe.coatRoughnessTexture) : ee = !0), ee) {
            const ee = function(ee) {
              const Me = ee.coatWeightTexture,
                Pe = Me && Me.getInternalTexture() ? Me.getInternalTexture().uniqueId : "NoCoat",
                Be = ee.coatRoughnessTexture;
              return `${Pe}_${Be&&Be.getInternalTexture()?Be.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Pe);
            if (!this._cachedInternalTexturesMap[ee]) {
              const Me = await async function(ee) {
                const Me = ee.oW(),
                  Pe = ee.coatWeightTexture,
                  Be = ee.coatRoughnessTexture;
                return Pe || Be ? (await NP("CoatTexture", gP(Pe ? QP(Pe, 0) : FP(1), Be ? QP(Be, ee._useCoatRoughnessFromGreenChannel ? 1 : 0) : FP(1)), Me)).getInternalTexture() : null
              }(Pe);
              Me && (this._cachedInternalTexturesMap[ee] = Me)
            }
            this._cachedInternalTexturesMap[ee] && (Pe.coatWeightTexture && (this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId] = vf(this._cachedInternalTexturesMap[ee], Pe.coatWeightTexture), Be.push(this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId])), Pe.coatRoughnessTexture && (this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId] = vf(this._cachedInternalTexturesMap[ee], Pe.coatRoughnessTexture), Be.push(this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId])))
          }
          return Pe.geometryCoatNormalTexture && Be.push(Pe.geometryCoatNormalTexture), Be
        }
        return []
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof IM) {
            if (!Pe.clearCoat.isEnabled) return void ee(Me);
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const Be = this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.texture);
            let fe;
            fe = Pe.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.textureRoughness), Pe.clearCoat.isTintEnabled && bM.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Pe.name}`), Pe.clearCoat.remapF0OnInterfaceChange && bM.f.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${Pe.name}`);
            const Ee = this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.bumpTexture),
              Ne = {
                clearcoatFactor: Pe.clearCoat.intensity,
                clearcoatTexture: Be ?? void 0,
                clearcoatRoughnessFactor: Pe.clearCoat.roughness,
                clearcoatRoughnessTexture: fe ?? void 0,
                clearcoatNormalTexture: Ee ?? void 0
              };
            null === Ne.clearcoatTexture && null === Ne.clearcoatRoughnessTexture && null === Ne.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[bf] = Ne
          } else if (Pe instanceof hM) {
            if (0 == Pe.coatWeight) return void ee(Me);
            let Be, fe, Ee, Ne;
            this._wasUsed = !0, Me.extensions = Me.extensions || {}, Pe.coatWeightTexture && (Be = this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId], fe = this._exporter._materialExporter.getTextureInfo(Be)), Pe.coatRoughnessTexture && (Ee = this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId], Ne = this._exporter._materialExporter.getTextureInfo(Ee)), Pe.coatColorTexture && bM.f.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${Pe.name}`);
            const Qe = this._exporter._materialExporter.getTextureInfo(Pe.geometryCoatNormalTexture),
              Fe = {
                clearcoatFactor: Pe.coatWeight,
                clearcoatTexture: fe ?? void 0,
                clearcoatRoughnessFactor: Pe.coatRoughness,
                clearcoatRoughnessTexture: Ne ?? void 0,
                clearcoatNormalTexture: Qe ?? void 0
              };
            null === Fe.clearcoatTexture && null === Fe.clearcoatRoughnessTexture && null === Fe.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[bf] = Fe
          }
          ee(Me)
        }))
      }
    }
    let Af = !1;

    function af() {
      Af || (Af = !0, lB.RegisterExtension(bf, (ee => new nf(ee))))
    }
    af();
    const of = "KHR_materials_coat";

    function wf(ee) {
      const Me = ee.coatRoughnessAnisotropyTexture,
        Pe = ee.geometryCoatTangentTexture;
      return `${Me&&Me.getInternalTexture()?Me.getInternalTexture().uniqueId:"NoStrength"}_${Pe&&Pe.getInternalTexture()?Pe.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function Jf(ee, Me) {
      const Pe = new oe.d(Me.name, Me.oW());
      return Pe._texture = ee, Pe.coordinatesIndex = Me.coordinatesIndex, Me instanceof oe.d && (Pe.uOffset = Me.uOffset, Pe.vOffset = Me.vOffset, Pe.uScale = Me.uScale, Pe.vScale = Me.vScale, Pe.wAng = Me.wAng), Pe.wrapU = Me.wrapU, Pe.wrapV = Me.wrapV, Pe
    }
    class Xf {
      constructor(ee) {
        this.name = of, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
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
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof IM) {
          if (Pe.clearCoat.isEnabled) return Pe.clearCoat.texture && Be.push(Pe.clearCoat.texture), !Pe.clearCoat.useRoughnessFromMainTexture && Pe.clearCoat.textureRoughness && Be.push(Pe.clearCoat.textureRoughness), Pe.clearCoat.bumpTexture && Be.push(Pe.clearCoat.bumpTexture), Pe.clearCoat.tintTexture && Be.push(Pe.clearCoat.tintTexture), Be
        } else if (Pe instanceof hM && Pe.coatWeight > 0) {
          let ee = !1;
          if (Pe.coatWeightTexture ? Pe.coatRoughnessTexture ? Pe._useCoatRoughnessFromGreenChannel && Pe.coatWeightTexture.getInternalTexture() === Pe.coatRoughnessTexture.getInternalTexture() ? (Be.push(Pe.coatWeightTexture), Be.push(Pe.coatRoughnessTexture)) : ee = !0 : Be.push(Pe.coatWeightTexture) : Pe.coatRoughnessTexture && (Pe._useCoatRoughnessFromGreenChannel ? Be.push(Pe.coatRoughnessTexture) : ee = !0), ee) {
            const ee = function(ee) {
              const Me = ee.coatWeightTexture,
                Pe = Me && Me.getInternalTexture() ? Me.getInternalTexture().uniqueId : "NoCoat",
                Be = ee.coatRoughnessTexture;
              return `${Pe}_${Be&&Be.getInternalTexture()?Be.getInternalTexture().uniqueId:"NoRoughness"}`
            }(Pe);
            if (!this._cachedInternalTexturesMap[ee]) {
              const Me = await async function(ee) {
                const Me = ee.oW(),
                  Pe = ee.coatWeightTexture,
                  Be = ee.coatRoughnessTexture;
                return Pe || Be ? (await NP("CoatTexture", gP(Pe ? QP(Pe, 0) : FP(1), Be ? QP(Be, ee._useCoatRoughnessFromGreenChannel ? 1 : 0) : FP(1)), Me)).getInternalTexture() : null
              }(Pe);
              Me && (this._cachedInternalTexturesMap[ee] = Me)
            }
            this._cachedInternalTexturesMap[ee] && (Pe.coatWeightTexture && (this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId] = Jf(this._cachedInternalTexturesMap[ee], Pe.coatWeightTexture), Be.push(this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId])), Pe.coatRoughnessTexture && (this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId] = Jf(this._cachedInternalTexturesMap[ee], Pe.coatRoughnessTexture), Be.push(this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId])))
          }
          if (Pe.geometryCoatNormalTexture && Be.push(Pe.geometryCoatNormalTexture), Pe.coatColorTexture && Be.push(Pe.coatColorTexture), Pe.coatRoughnessAnisotropy > 0) {
            const ee = wf(Pe);
            if (this._mergedTexturesMap[ee]) Be.push(this._mergedTexturesMap[ee]);
            else {
              const Me = await async function(ee) {
                const Me = ee.oW(),
                  Pe = ee.coatRoughnessAnisotropyTexture,
                  Be = ee.geometryCoatTangentTexture;
                return Pe || Be ? await NP("AnisotropyTexture", gP(Be ? QP(Be, 0) : FP(1), Be ? QP(Be, 1) : FP(0), Pe ? QP(Pe, 0) : FP(1)), Me) : null
              }(Pe);
              Me && (Be.push(Me), this._mergedTexturesMap[ee] = Me)
            }
            return Be
          }
          return Be
        }
        return []
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          var Be;
          if (Pe instanceof IM) {
            if (!Pe.clearCoat.isEnabled) return void ee(Me);
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const Be = this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.texture);
            let fe, Ee;
            fe = Pe.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.textureRoughness), Pe.clearCoat.isTintEnabled && (Ee = this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.tintTexture));
            const Ne = this._exporter._materialExporter.getTextureInfo(Pe.clearCoat.bumpTexture),
              Qe = Pe.clearCoat.indexOfRefraction,
              Fe = {
                coatFactor: Pe.clearCoat.intensity,
                coatTexture: Be ?? void 0,
                coatRoughnessFactor: Pe.clearCoat.roughness,
                coatRoughnessTexture: fe ?? void 0,
                coatNormalTexture: Ne ?? void 0,
                coatColorFactor: Pe.clearCoat.tintColor.GEe(),
                coatColorTexture: Ee ?? void 0,
                coatIor: 1.5 !== Qe ? Qe : void 0
              };
            null === Fe.coatTexture && null === Fe.coatRoughnessTexture && null === Fe.coatRoughnessTexture && null === Fe.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[of] = Fe
          } else if (Pe instanceof hM) {
            if (0 == Pe.coatWeight) return void ee(Me);
            let fe, Ee, Ne, Qe;
            this._wasUsed = !0, Me.extensions = Me.extensions || {}, Pe.coatWeightTexture && (fe = this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[Pe.coatWeightTexture.uniqueId] : Pe.coatWeightTexture, Ee = this._exporter._materialExporter.getTextureInfo(fe)), Pe.coatRoughnessTexture && (Ne = this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Pe.coatRoughnessTexture.uniqueId] : Pe.coatRoughnessTexture, Qe = this._exporter._materialExporter.getTextureInfo(Ne));
            const Fe = this._exporter._materialExporter.getTextureInfo(Pe.geometryCoatNormalTexture),
              ge = this._exporter._materialExporter.getTextureInfo(Pe.coatColorTexture),
              Ue = Pe.coatIor,
              Ke = Pe.coatDarkening,
              ke = Pe.coatRoughnessTexture,
              ie = wf(Pe),
              de = this._mergedTexturesMap[ie];
            let me, Oe = 0,
              Re = 0;
            if (Pe.coatRoughnessAnisotropy > 0) {
              if (ke || de) {
                const ee = de ? this._exporter._materialExporter.getTextureInfo(de) : null;
                Oe = Pe.coatRoughnessAnisotropy, Re = Pe.geometryCoatTangentAngle, me = ee || void 0
              } else {
                let ee = Pe.coatRoughness,
                  Be = Pe.coatRoughnessAnisotropy;
                if (!Pe._useGltfStyleAnisotropy) {
                  const Me = function(ee, Me) {
                    const Pe = ee * ee,
                      Be = Pe * Math.sqrt(2 / (1 + (1 - Me) * (1 - Me))),
                      fe = (1 - Me) * Be;
                    return {
                      newBaseRoughness: Math.sqrt(fe),
                      newAnisotropyStrength: Math.min(Math.sqrt((Be - Pe) / Math.max(1 - Pe, 1e-4)), 1)
                    }
                  }(Pe.coatRoughness, Pe.coatRoughnessAnisotropy);
                  ee = Me.newBaseRoughness, Be = Me.newAnisotropyStrength
                }
                Me.pbrMetallicRoughness && (Me.pbrMetallicRoughness.roughnessFactor = ee), Oe = Be, Re = Pe.geometryCoatTangentAngle + .5 * Math.PI, me = void 0
              }
              Pe._useGltfStyleAnisotropy || (Me.extensions.KHR_materials_openpbr = {}, (Be = this._exporter._glTF).extensionsUsed || (Be.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const ue = {
              coatFactor: Pe.coatWeight,
              coatTexture: Ee ?? void 0,
              coatRoughnessFactor: Pe.coatRoughness,
              coatRoughnessTexture: Qe ?? void 0,
              coatNormalTexture: Fe ?? void 0,
              coatColorFactor: Pe.coatColor.GEe(),
              coatColorTexture: ge ?? void 0,
              coatIor: 1.5 !== Ue ? Ue : void 0,
              coatDarkeningFactor: 1 !== Ke ? Ke : void 0,
              coatAnisotropyRotation: Re,
              coatAnisotropyStrength: Oe,
              coatAnisotropyTexture: me
            };
            null === ue.coatTexture && null === ue.coatRoughnessTexture && null === ue.coatRoughnessTexture && null === ue.coatAnisotropyTexture && null === ue.coatColorTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[of] = ue
          }
          ee(Me)
        }))
      }
    }
    let lf = !1;

    function Gf() {
      lf || (lf = !0, lB.RegisterExtension(of, (ee => new Xf(ee))))
    }
    Gf();
    let Vf = (() => {
      var ee, Me, Pe, Be, fe, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe, Re, ue, Ze, Se, re, Ie, De, be, Ae, ae, oe, we, Je, Xe, Ge, Ve, ye, Le, Ce, We, Ye, Te, xe, He, ze, pe, ce, je, se, he, te, eM, MM, PM, BM, fM, EM, NM, QM, FM, gM, UM, KM, kM, iM, dM, mM, OM, RM, uM, ZM;
      let SM, rM, bM, vM, nM, AM, aM, oM, wM, JM, XM, lM, GM, VM, yM, LM, CM, WM, YM, TM, xM, HM, qM, zM, pM, cM, jM, sM, hM, tM, eP, MP, PP, BP, fP, EP, NP, QP, FP, gP, UP, KP, kP, iP, dP, mP, OP, RP, uP, ZP, SP, rP, IP, DP, bP, vP, nP, AP, aP, oP, wP, JP, XP, lP, GP, VP, yP, LP, CP = IM,
        WP = [],
        YP = [],
        TP = [],
        xP = [],
        HP = [],
        qP = [],
        zP = [],
        pP = [],
        cP = [],
        jP = [],
        sP = [],
        hP = [],
        tP = [],
        eB = [],
        MB = [],
        PB = [],
        BB = [],
        fB = [],
        EB = [],
        NB = [],
        QB = [],
        FB = [],
        gB = [],
        UB = [],
        KB = [],
        kB = [],
        iB = [],
        dB = [],
        mB = [],
        OB = [],
        RB = [],
        uB = [],
        ZB = [],
        SB = [],
        rB = [],
        IB = [],
        DB = [],
        bB = [],
        vB = [],
        nB = [],
        AB = [],
        aB = [],
        oB = [],
        wB = [],
        JB = [],
        XB = [],
        lB = [],
        GB = [],
        VB = [],
        yB = [],
        LB = [],
        CB = [],
        WB = [],
        YB = [],
        TB = [],
        xB = [],
        HB = [],
        qB = [],
        zB = [],
        pB = [],
        cB = [],
        jB = [],
        sB = [],
        hB = [],
        tB = [],
        ef = [],
        Mf = [],
        Pf = [],
        Bf = [],
        ff = [],
        Ef = [],
        Nf = [],
        Qf = [],
        Ff = [],
        gf = [],
        Uf = [],
        Kf = [],
        kf = [],
        df = [],
        mf = [],
        Of = [],
        Rf = [],
        uf = [],
        Zf = [],
        Sf = [],
        rf = [],
        If = [],
        Df = [],
        bf = [],
        vf = [],
        nf = [],
        Af = [],
        af = [],
        of = [],
        wf = [],
        Jf = [],
        Xf = [],
        lf = [],
        Gf = [],
        Vf = [],
        yf = [],
        Lf = [],
        Cf = [],
        Wf = [],
        Yf = [],
        Tf = [],
        xf = [],
        Hf = [],
        qf = [],
        zf = [],
        pf = [],
        jf = [],
        sf = [],
        hf = [],
        tf = [],
        eE = [],
        ME = [],
        PE = [],
        BE = [],
        fE = [],
        EE = [],
        NE = [],
        QE = [],
        FE = [],
        gE = [],
        UE = [],
        KE = [],
        kE = [],
        iE = [],
        dE = [],
        mE = [],
        OE = [],
        RE = [];
      return ee = class extends CP {
        get directIntensity() {
          return (0, ve.d)(this, Me, "f")
        }
        set directIntensity(ee) {
          (0, ve.g)(this, Me, ee, "f")
        }
        get emissiveIntensity() {
          return (0, ve.d)(this, Pe, "f")
        }
        set emissiveIntensity(ee) {
          (0, ve.g)(this, Pe, ee, "f")
        }
        get environmentIntensity() {
          return (0, ve.d)(this, Be, "f")
        }
        set environmentIntensity(ee) {
          (0, ve.g)(this, Be, ee, "f")
        }
        get specularIntensity() {
          return (0, ve.d)(this, fe, "f")
        }
        set specularIntensity(ee) {
          (0, ve.g)(this, fe, ee, "f")
        }
        get disableBumpMap() {
          return (0, ve.d)(this, Ne, "f")
        }
        set disableBumpMap(ee) {
          (0, ve.g)(this, Ne, ee, "f")
        }
        get albedoTexture() {
          return (0, ve.d)(this, Qe, "f")
        }
        set albedoTexture(ee) {
          (0, ve.g)(this, Qe, ee, "f")
        }
        get baseWeightTexture() {
          return (0, ve.d)(this, Fe, "f")
        }
        set baseWeightTexture(ee) {
          (0, ve.g)(this, Fe, ee, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, ve.d)(this, ge, "f")
        }
        set baseDiffuseRoughnessTexture(ee) {
          (0, ve.g)(this, ge, ee, "f")
        }
        get ambientTexture() {
          return (0, ve.d)(this, Ue, "f")
        }
        set ambientTexture(ee) {
          (0, ve.g)(this, Ue, ee, "f")
        }
        get ambientTextureStrength() {
          return (0, ve.d)(this, Ke, "f")
        }
        set ambientTextureStrength(ee) {
          (0, ve.g)(this, Ke, ee, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, ve.d)(this, ke, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(ee) {
          (0, ve.g)(this, ke, ee, "f")
        }
        get opacityTexture() {
          return (0, ve.d)(this, ie, "f")
        }
        set opacityTexture(ee) {
          (0, ve.g)(this, ie, ee, "f")
        }
        get reflectionTexture() {
          return (0, ve.d)(this, de, "f")
        }
        set reflectionTexture(ee) {
          (0, ve.g)(this, de, ee, "f")
        }
        get emissiveTexture() {
          return (0, ve.d)(this, me, "f")
        }
        set emissiveTexture(ee) {
          (0, ve.g)(this, me, ee, "f")
        }
        get reflectivityTexture() {
          return (0, ve.d)(this, Oe, "f")
        }
        set reflectivityTexture(ee) {
          (0, ve.g)(this, Oe, ee, "f")
        }
        get metallicTexture() {
          return (0, ve.d)(this, Re, "f")
        }
        set metallicTexture(ee) {
          (0, ve.g)(this, Re, ee, "f")
        }
        get metallic() {
          return (0, ve.d)(this, ue, "f")
        }
        set metallic(ee) {
          (0, ve.g)(this, ue, ee, "f")
        }
        get roughness() {
          return (0, ve.d)(this, Ze, "f")
        }
        set roughness(ee) {
          (0, ve.g)(this, Ze, ee, "f")
        }
        get metallicF0Factor() {
          return (0, ve.d)(this, Se, "f")
        }
        set metallicF0Factor(ee) {
          (0, ve.g)(this, Se, ee, "f")
        }
        get metallicReflectanceColor() {
          return (0, ve.d)(this, re, "f")
        }
        set metallicReflectanceColor(ee) {
          (0, ve.g)(this, re, ee, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, ve.d)(this, Ie, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(ee) {
          (0, ve.g)(this, Ie, ee, "f")
        }
        get metallicReflectanceTexture() {
          return (0, ve.d)(this, De, "f")
        }
        set metallicReflectanceTexture(ee) {
          (0, ve.g)(this, De, ee, "f")
        }
        get reflectanceTexture() {
          return (0, ve.d)(this, be, "f")
        }
        set reflectanceTexture(ee) {
          (0, ve.g)(this, be, ee, "f")
        }
        get microSurfaceTexture() {
          return (0, ve.d)(this, Ae, "f")
        }
        set microSurfaceTexture(ee) {
          (0, ve.g)(this, Ae, ee, "f")
        }
        get bumpTexture() {
          return (0, ve.d)(this, ae, "f")
        }
        set bumpTexture(ee) {
          (0, ve.g)(this, ae, ee, "f")
        }
        get lightmapTexture() {
          return (0, ve.d)(this, oe, "f")
        }
        set lightmapTexture(ee) {
          (0, ve.g)(this, oe, ee, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(ee) {
          this.subSurface.refractionTexture = ee, ee ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, ve.d)(this, we, "f")
        }
        set ambientColor(ee) {
          (0, ve.g)(this, we, ee, "f")
        }
        get albedoColor() {
          return (0, ve.d)(this, Je, "f")
        }
        set albedoColor(ee) {
          (0, ve.g)(this, Je, ee, "f")
        }
        get baseWeight() {
          return (0, ve.d)(this, Xe, "f")
        }
        set baseWeight(ee) {
          (0, ve.g)(this, Xe, ee, "f")
        }
        get baseDiffuseRoughness() {
          return (0, ve.d)(this, Ge, "f")
        }
        set baseDiffuseRoughness(ee) {
          (0, ve.g)(this, Ge, ee, "f")
        }
        get reflectivityColor() {
          return (0, ve.d)(this, Ve, "f")
        }
        set reflectivityColor(ee) {
          (0, ve.g)(this, Ve, ee, "f")
        }
        get reflectionColor() {
          return (0, ve.d)(this, ye, "f")
        }
        set reflectionColor(ee) {
          (0, ve.g)(this, ye, ee, "f")
        }
        get emissiveColor() {
          return (0, ve.d)(this, Le, "f")
        }
        set emissiveColor(ee) {
          (0, ve.g)(this, Le, ee, "f")
        }
        get microSurface() {
          return (0, ve.d)(this, Ce, "f")
        }
        set microSurface(ee) {
          (0, ve.g)(this, Ce, ee, "f")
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
          return (0, ve.d)(this, We, "f")
        }
        set useLightmapAsShadowmap(ee) {
          (0, ve.g)(this, We, ee, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, ve.d)(this, Ye, "f")
        }
        set useAlphaFromAlbedoTexture(ee) {
          (0, ve.g)(this, Ye, ee, "f")
        }
        get forceAlphaTest() {
          return (0, ve.d)(this, Te, "f")
        }
        set forceAlphaTest(ee) {
          (0, ve.g)(this, Te, ee, "f")
        }
        get alphaCutOff() {
          return (0, ve.d)(this, xe, "f")
        }
        set alphaCutOff(ee) {
          (0, ve.g)(this, xe, ee, "f")
        }
        get useSpecularOverAlpha() {
          return (0, ve.d)(this, He, "f")
        }
        set useSpecularOverAlpha(ee) {
          (0, ve.g)(this, He, ee, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, ve.d)(this, ze, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(ee) {
          (0, ve.g)(this, ze, ee, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, ve.d)(this, pe, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(ee) {
          (0, ve.g)(this, pe, ee, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, ve.d)(this, ce, "f")
        }
        set useRoughnessFromMetallicTextureGreen(ee) {
          (0, ve.g)(this, ce, ee, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, ve.d)(this, je, "f")
        }
        set useMetallnessFromMetallicTextureBlue(ee) {
          (0, ve.g)(this, je, ee, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, ve.d)(this, se, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(ee) {
          (0, ve.g)(this, se, ee, "f")
        }
        get useAmbientInGrayScale() {
          return (0, ve.d)(this, he, "f")
        }
        set useAmbientInGrayScale(ee) {
          (0, ve.g)(this, he, ee, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, ve.d)(this, te, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(ee) {
          (0, ve.g)(this, te, ee, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === IM.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(ee) {
          ee !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? IM.LIGHTFALLOFF_PHYSICAL : IM.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === IM.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(ee) {
          ee !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = ee ? IM.LIGHTFALLOFF_GLTF : IM.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, ve.d)(this, eM, "f")
        }
        set useRadianceOverAlpha(ee) {
          (0, ve.g)(this, eM, ee, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, ve.d)(this, MM, "f")
        }
        set useObjectSpaceNormalMap(ee) {
          (0, ve.g)(this, MM, ee, "f")
        }
        get useParallax() {
          return (0, ve.d)(this, PM, "f")
        }
        set useParallax(ee) {
          (0, ve.g)(this, PM, ee, "f")
        }
        get useParallaxOcclusion() {
          return (0, ve.d)(this, BM, "f")
        }
        set useParallaxOcclusion(ee) {
          (0, ve.g)(this, BM, ee, "f")
        }
        get parallaxScaleBias() {
          return (0, ve.d)(this, fM, "f")
        }
        set parallaxScaleBias(ee) {
          (0, ve.g)(this, fM, ee, "f")
        }
        get disableLighting() {
          return (0, ve.d)(this, EM, "f")
        }
        set disableLighting(ee) {
          (0, ve.g)(this, EM, ee, "f")
        }
        get forceIrradianceInFragment() {
          return (0, ve.d)(this, NM, "f")
        }
        set forceIrradianceInFragment(ee) {
          (0, ve.g)(this, NM, ee, "f")
        }
        get maxSimultaneousLights() {
          return (0, ve.d)(this, QM, "f")
        }
        set maxSimultaneousLights(ee) {
          (0, ve.g)(this, QM, ee, "f")
        }
        get invertNormalMapX() {
          return (0, ve.d)(this, FM, "f")
        }
        set invertNormalMapX(ee) {
          (0, ve.g)(this, FM, ee, "f")
        }
        get invertNormalMapY() {
          return (0, ve.d)(this, gM, "f")
        }
        set invertNormalMapY(ee) {
          (0, ve.g)(this, gM, ee, "f")
        }
        get twoSidedLighting() {
          return (0, ve.d)(this, UM, "f")
        }
        set twoSidedLighting(ee) {
          (0, ve.g)(this, UM, ee, "f")
        }
        get useAlphaFresnel() {
          return (0, ve.d)(this, KM, "f")
        }
        set useAlphaFresnel(ee) {
          (0, ve.g)(this, KM, ee, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, ve.d)(this, kM, "f")
        }
        set useLinearAlphaFresnel(ee) {
          (0, ve.g)(this, kM, ee, "f")
        }
        get environmentBRDFTexture() {
          return (0, ve.d)(this, iM, "f")
        }
        set environmentBRDFTexture(ee) {
          (0, ve.g)(this, iM, ee, "f")
        }
        get forceNormalForward() {
          return (0, ve.d)(this, dM, "f")
        }
        set forceNormalForward(ee) {
          (0, ve.g)(this, dM, ee, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, ve.d)(this, mM, "f")
        }
        set enableSpecularAntiAliasing(ee) {
          (0, ve.g)(this, mM, ee, "f")
        }
        get useHorizonOcclusion() {
          return (0, ve.d)(this, OM, "f")
        }
        set useHorizonOcclusion(ee) {
          (0, ve.g)(this, OM, ee, "f")
        }
        get useRadianceOcclusion() {
          return (0, ve.d)(this, RM, "f")
        }
        set useRadianceOcclusion(ee) {
          (0, ve.g)(this, RM, ee, "f")
        }
        get unlit() {
          return (0, ve.d)(this, uM, "f")
        }
        set unlit(ee) {
          (0, ve.g)(this, uM, ee, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, ve.d)(this, ZM, "f")
        }
        set applyDecalMapAfterDetailMap(ee) {
          (0, ve.g)(this, ZM, ee, "f")
        }
        constructor(Ee, ne) {
          super(Ee, ne, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), Me.set(this, ((0, ve.m)(this, WP), (0, ve.m)(this, YP, 1))), Pe.set(this, ((0, ve.m)(this, TP), (0, ve.m)(this, xP, 1))), Be.set(this, ((0, ve.m)(this, HP), (0, ve.m)(this, qP, 1))), fe.set(this, ((0, ve.m)(this, zP), (0, ve.m)(this, pP, 1))), Ne.set(this, ((0, ve.m)(this, cP), (0, ve.m)(this, jP, !1))), Qe.set(this, ((0, ve.m)(this, sP), (0, ve.m)(this, hP, void 0))), Fe.set(this, ((0, ve.m)(this, tP), (0, ve.m)(this, eB, void 0))), ge.set(this, ((0, ve.m)(this, MB), (0, ve.m)(this, PB, void 0))), Ue.set(this, ((0, ve.m)(this, BB), (0, ve.m)(this, fB, void 0))), Ke.set(this, ((0, ve.m)(this, EB), (0, ve.m)(this, NB, 1))), ke.set(this, ((0, ve.m)(this, QB), (0, ve.m)(this, FB, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), ie.set(this, ((0, ve.m)(this, gB), (0, ve.m)(this, UB, void 0))), de.set(this, ((0, ve.m)(this, KB), (0, ve.m)(this, kB, void 0))), me.set(this, ((0, ve.m)(this, iB), (0, ve.m)(this, dB, void 0))), Oe.set(this, ((0, ve.m)(this, mB), (0, ve.m)(this, OB, void 0))), Re.set(this, ((0, ve.m)(this, RB), (0, ve.m)(this, uB, void 0))), ue.set(this, ((0, ve.m)(this, ZB), (0, ve.m)(this, SB, void 0))), Ze.set(this, ((0, ve.m)(this, rB), (0, ve.m)(this, IB, void 0))), Se.set(this, ((0, ve.m)(this, DB), (0, ve.m)(this, bB, 1))), re.set(this, ((0, ve.m)(this, vB), (0, ve.m)(this, nB, qe.b.White()))), Ie.set(this, ((0, ve.m)(this, AB), (0, ve.m)(this, aB, !1))), De.set(this, ((0, ve.m)(this, oB), (0, ve.m)(this, wB, void 0))), be.set(this, ((0, ve.m)(this, JB), (0, ve.m)(this, XB, void 0))), Ae.set(this, ((0, ve.m)(this, lB), (0, ve.m)(this, GB, void 0))), ae.set(this, ((0, ve.m)(this, VB), (0, ve.m)(this, yB, void 0))), oe.set(this, ((0, ve.m)(this, LB), (0, ve.m)(this, CB, void 0))), we.set(this, ((0, ve.m)(this, WB), (0, ve.m)(this, YB, new qe.b(0, 0, 0)))), Je.set(this, ((0, ve.m)(this, TB), (0, ve.m)(this, xB, new qe.b(1, 1, 1)))), Xe.set(this, ((0, ve.m)(this, HB), (0, ve.m)(this, qB, 1))), Ge.set(this, ((0, ve.m)(this, zB), (0, ve.m)(this, pB, void 0))), Ve.set(this, ((0, ve.m)(this, cB), (0, ve.m)(this, jB, new qe.b(1, 1, 1)))), ye.set(this, ((0, ve.m)(this, sB), (0, ve.m)(this, hB, new qe.b(1, 1, 1)))), Le.set(this, ((0, ve.m)(this, tB), (0, ve.m)(this, ef, new qe.b(0, 0, 0)))), Ce.set(this, ((0, ve.m)(this, Mf), (0, ve.m)(this, Pf, 1))), We.set(this, ((0, ve.m)(this, Bf), (0, ve.m)(this, ff, !1))), Ye.set(this, ((0, ve.m)(this, Ef), (0, ve.m)(this, Nf, !1))), Te.set(this, ((0, ve.m)(this, Qf), (0, ve.m)(this, Ff, !1))), xe.set(this, ((0, ve.m)(this, gf), (0, ve.m)(this, Uf, .4))), He.set(this, ((0, ve.m)(this, Kf), (0, ve.m)(this, kf, !0))), ze.set(this, ((0, ve.m)(this, df), (0, ve.m)(this, mf, !1))), pe.set(this, ((0, ve.m)(this, Of), (0, ve.m)(this, Rf, !0))), ce.set(this, ((0, ve.m)(this, uf), (0, ve.m)(this, Zf, !1))), je.set(this, ((0, ve.m)(this, Sf), (0, ve.m)(this, rf, !1))), se.set(this, ((0, ve.m)(this, If), (0, ve.m)(this, Df, !1))), he.set(this, ((0, ve.m)(this, bf), (0, ve.m)(this, vf, !1))), te.set(this, ((0, ve.m)(this, nf), (0, ve.m)(this, Af, !1))), eM.set(this, ((0, ve.m)(this, af), (0, ve.m)(this, of, !0))), MM.set(this, ((0, ve.m)(this, wf), (0, ve.m)(this, Jf, !1))), PM.set(this, ((0, ve.m)(this, Xf), (0, ve.m)(this, lf, !1))), BM.set(this, ((0, ve.m)(this, Gf), (0, ve.m)(this, Vf, !1))), fM.set(this, ((0, ve.m)(this, yf), (0, ve.m)(this, Lf, .05))), EM.set(this, ((0, ve.m)(this, Cf), (0, ve.m)(this, Wf, !1))), NM.set(this, ((0, ve.m)(this, Yf), (0, ve.m)(this, Tf, !1))), QM.set(this, ((0, ve.m)(this, xf), (0, ve.m)(this, Hf, 4))), FM.set(this, ((0, ve.m)(this, qf), (0, ve.m)(this, zf, !1))), gM.set(this, ((0, ve.m)(this, pf), (0, ve.m)(this, jf, !1))), UM.set(this, ((0, ve.m)(this, sf), (0, ve.m)(this, hf, !1))), KM.set(this, ((0, ve.m)(this, tf), (0, ve.m)(this, eE, !1))), kM.set(this, ((0, ve.m)(this, ME), (0, ve.m)(this, PE, !1))), iM.set(this, ((0, ve.m)(this, BE), (0, ve.m)(this, fE, null))), dM.set(this, ((0, ve.m)(this, EE), (0, ve.m)(this, NE, !1))), mM.set(this, ((0, ve.m)(this, QE), (0, ve.m)(this, FE, !1))), OM.set(this, ((0, ve.m)(this, gE), (0, ve.m)(this, UE, !0))), RM.set(this, ((0, ve.m)(this, KE), (0, ve.m)(this, kE, !0))), uM.set(this, ((0, ve.m)(this, iE), (0, ve.m)(this, dE, !1))), ZM.set(this, ((0, ve.m)(this, mE), (0, ve.m)(this, OE, !1))), (0, ve.m)(this, RE), this._environmentBRDFTexture = le(this.oW())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(Me) {
          let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fe = DM.e.Clone((() => new ee(Me, this.oW())), this, {
            cloneTexturesOnlyOnce: Pe
          });
          return fe.id = Me, fe.name = Me, this.stencil.copyTo(fe.stencil), this._clonePlugins(fe, Be), fe
        }
        serialize() {
          const ee = super.serialize();
          return ee.customType = "BABYLON.PBRMaterial", ee
        }
        static Parse(Me, Pe, Be) {
          const fe = DM.e.Parse((() => new ee(Me.name, Pe)), Me, Pe, Be);
          return Me.stencil && fe.stencil.parse(Me.stencil, Pe, Be), Ee.b._ParsePlugins(Me, fe, Pe, Be), Me.clearCoat && fe.clearCoat.parse(Me.clearCoat, Pe, Be), Me.anisotropy && fe.anisotropy.parse(Me.anisotropy, Pe, Be), Me.brdf && fe.brdf.parse(Me.brdf, Pe, Be), Me.sheen && fe.sheen.parse(Me.sheen, Pe, Be), Me.subSurface && fe.subSurface.parse(Me.subSurface, Pe, Be), Me.iridescence && fe.iridescence.parse(Me.iridescence, Pe, Be), fe
        }
      }, Me = new WeakMap, Pe = new WeakMap, Be = new WeakMap, fe = new WeakMap, Ne = new WeakMap, Qe = new WeakMap, Fe = new WeakMap, ge = new WeakMap, Ue = new WeakMap, Ke = new WeakMap, ke = new WeakMap, ie = new WeakMap, de = new WeakMap, me = new WeakMap, Oe = new WeakMap, Re = new WeakMap, ue = new WeakMap, Ze = new WeakMap, Se = new WeakMap, re = new WeakMap, Ie = new WeakMap, De = new WeakMap, be = new WeakMap, Ae = new WeakMap, ae = new WeakMap, oe = new WeakMap, we = new WeakMap, Je = new WeakMap, Xe = new WeakMap, Ge = new WeakMap, Ve = new WeakMap, ye = new WeakMap, Le = new WeakMap, Ce = new WeakMap, We = new WeakMap, Ye = new WeakMap, Te = new WeakMap, xe = new WeakMap, He = new WeakMap, ze = new WeakMap, pe = new WeakMap, ce = new WeakMap, je = new WeakMap, se = new WeakMap, he = new WeakMap, te = new WeakMap, eM = new WeakMap, MM = new WeakMap, PM = new WeakMap, BM = new WeakMap, fM = new WeakMap, EM = new WeakMap, NM = new WeakMap, QM = new WeakMap, FM = new WeakMap, gM = new WeakMap, UM = new WeakMap, KM = new WeakMap, kM = new WeakMap, iM = new WeakMap, dM = new WeakMap, mM = new WeakMap, OM = new WeakMap, RM = new WeakMap, uM = new WeakMap, ZM = new WeakMap, (() => {
        const Me = "function" === typeof Symbol && Symbol.metadata ? Object.create(CP[Symbol.metadata] ?? null) : void 0;
        SM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], rM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], bM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], vM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], nM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], AM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], aM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], oM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], wM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], JM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], XM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], lM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], GM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], VM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], yM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], LM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], CM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], WM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], YM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], TM = [(0, ne.l)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], xM = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], HM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], qM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], zM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], pM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], cM = [(0, ne.A)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty", null)], jM = [(0, ne.l)("ambient"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], sM = [(0, ne.l)("albedo"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], hM = [(0, ne.L)("baseWeight"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], tM = [(0, ne.L)("baseDiffuseRoughness"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], eP = [(0, ne.l)("reflectivity"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], MP = [(0, ne.l)("reflection"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], PP = [(0, ne.l)("emissive"), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], BP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], fP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], EP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], NP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], QP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesAndMiscDirty")], FP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], gP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], UP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], KP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], kP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], iP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], dP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], mP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], OP = [(0, ne.L)()], RP = [(0, ne.L)()], uP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], SP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], rP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], IP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], DP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsLightsDirty")], bP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsLightsDirty")], nP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], AP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], aP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], oP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], JP = [(0, ne.g)("_markAllSubMeshesAsTexturesDirty")], XP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], GP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], VP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], LP = [(0, ne.L)(), (0, ne.g)("_markAllSubMeshesAsMiscDirty")], (0, ve.j)(ee, null, SM, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "directIntensity" in ee,
            get: ee => ee.directIntensity,
            set: (ee, Me) => {
              ee.directIntensity = Me
            }
          },
          metadata: Me
        }, YP, TP), (0, ve.j)(ee, null, rM, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveIntensity" in ee,
            get: ee => ee.emissiveIntensity,
            set: (ee, Me) => {
              ee.emissiveIntensity = Me
            }
          },
          metadata: Me
        }, xP, HP), (0, ve.j)(ee, null, bM, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "environmentIntensity" in ee,
            get: ee => ee.environmentIntensity,
            set: (ee, Me) => {
              ee.environmentIntensity = Me
            }
          },
          metadata: Me
        }, qP, zP), (0, ve.j)(ee, null, vM, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: ee => "specularIntensity" in ee,
            get: ee => ee.specularIntensity,
            set: (ee, Me) => {
              ee.specularIntensity = Me
            }
          },
          metadata: Me
        }, pP, cP), (0, ve.j)(ee, null, nM, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableBumpMap" in ee,
            get: ee => ee.disableBumpMap,
            set: (ee, Me) => {
              ee.disableBumpMap = Me
            }
          },
          metadata: Me
        }, jP, sP), (0, ve.j)(ee, null, AM, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoTexture" in ee,
            get: ee => ee.albedoTexture,
            set: (ee, Me) => {
              ee.albedoTexture = Me
            }
          },
          metadata: Me
        }, hP, tP), (0, ve.j)(ee, null, aM, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseWeightTexture" in ee,
            get: ee => ee.baseWeightTexture,
            set: (ee, Me) => {
              ee.baseWeightTexture = Me
            }
          },
          metadata: Me
        }, eB, MB), (0, ve.j)(ee, null, oM, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseRoughnessTexture" in ee,
            get: ee => ee.baseDiffuseRoughnessTexture,
            set: (ee, Me) => {
              ee.baseDiffuseRoughnessTexture = Me
            }
          },
          metadata: Me
        }, PB, BB), (0, ve.j)(ee, null, wM, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTexture" in ee,
            get: ee => ee.ambientTexture,
            set: (ee, Me) => {
              ee.ambientTexture = Me
            }
          },
          metadata: Me
        }, fB, EB), (0, ve.j)(ee, null, JM, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTextureStrength" in ee,
            get: ee => ee.ambientTextureStrength,
            set: (ee, Me) => {
              ee.ambientTextureStrength = Me
            }
          },
          metadata: Me
        }, NB, QB), (0, ve.j)(ee, null, XM, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientTextureImpactOnAnalyticalLights" in ee,
            get: ee => ee.ambientTextureImpactOnAnalyticalLights,
            set: (ee, Me) => {
              ee.ambientTextureImpactOnAnalyticalLights = Me
            }
          },
          metadata: Me
        }, FB, gB), (0, ve.j)(ee, null, lM, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "opacityTexture" in ee,
            get: ee => ee.opacityTexture,
            set: (ee, Me) => {
              ee.opacityTexture = Me
            }
          },
          metadata: Me
        }, UB, KB), (0, ve.j)(ee, null, GM, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectionTexture" in ee,
            get: ee => ee.reflectionTexture,
            set: (ee, Me) => {
              ee.reflectionTexture = Me
            }
          },
          metadata: Me
        }, kB, iB), (0, ve.j)(ee, null, VM, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveTexture" in ee,
            get: ee => ee.emissiveTexture,
            set: (ee, Me) => {
              ee.emissiveTexture = Me
            }
          },
          metadata: Me
        }, dB, mB), (0, ve.j)(ee, null, yM, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectivityTexture" in ee,
            get: ee => ee.reflectivityTexture,
            set: (ee, Me) => {
              ee.reflectivityTexture = Me
            }
          },
          metadata: Me
        }, OB, RB), (0, ve.j)(ee, null, LM, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicTexture" in ee,
            get: ee => ee.metallicTexture,
            set: (ee, Me) => {
              ee.metallicTexture = Me
            }
          },
          metadata: Me
        }, uB, ZB), (0, ve.j)(ee, null, CM, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallic" in ee,
            get: ee => ee.metallic,
            set: (ee, Me) => {
              ee.metallic = Me
            }
          },
          metadata: Me
        }, SB, rB), (0, ve.j)(ee, null, WM, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "roughness" in ee,
            get: ee => ee.roughness,
            set: (ee, Me) => {
              ee.roughness = Me
            }
          },
          metadata: Me
        }, IB, DB), (0, ve.j)(ee, null, YM, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicF0Factor" in ee,
            get: ee => ee.metallicF0Factor,
            set: (ee, Me) => {
              ee.metallicF0Factor = Me
            }
          },
          metadata: Me
        }, bB, vB), (0, ve.j)(ee, null, TM, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicReflectanceColor" in ee,
            get: ee => ee.metallicReflectanceColor,
            set: (ee, Me) => {
              ee.metallicReflectanceColor = Me
            }
          },
          metadata: Me
        }, nB, AB), (0, ve.j)(ee, null, xM, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useOnlyMetallicFromMetallicReflectanceTexture" in ee,
            get: ee => ee.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (ee, Me) => {
              ee.useOnlyMetallicFromMetallicReflectanceTexture = Me
            }
          },
          metadata: Me
        }, aB, oB), (0, ve.j)(ee, null, HM, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "metallicReflectanceTexture" in ee,
            get: ee => ee.metallicReflectanceTexture,
            set: (ee, Me) => {
              ee.metallicReflectanceTexture = Me
            }
          },
          metadata: Me
        }, wB, JB), (0, ve.j)(ee, null, qM, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectanceTexture" in ee,
            get: ee => ee.reflectanceTexture,
            set: (ee, Me) => {
              ee.reflectanceTexture = Me
            }
          },
          metadata: Me
        }, XB, lB), (0, ve.j)(ee, null, zM, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "microSurfaceTexture" in ee,
            get: ee => ee.microSurfaceTexture,
            set: (ee, Me) => {
              ee.microSurfaceTexture = Me
            }
          },
          metadata: Me
        }, GB, VB), (0, ve.j)(ee, null, pM, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "bumpTexture" in ee,
            get: ee => ee.bumpTexture,
            set: (ee, Me) => {
              ee.bumpTexture = Me
            }
          },
          metadata: Me
        }, yB, LB), (0, ve.j)(ee, null, cM, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "lightmapTexture" in ee,
            get: ee => ee.lightmapTexture,
            set: (ee, Me) => {
              ee.lightmapTexture = Me
            }
          },
          metadata: Me
        }, CB, WB), (0, ve.j)(ee, null, jM, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "ambientColor" in ee,
            get: ee => ee.ambientColor,
            set: (ee, Me) => {
              ee.ambientColor = Me
            }
          },
          metadata: Me
        }, YB, TB), (0, ve.j)(ee, null, sM, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "albedoColor" in ee,
            get: ee => ee.albedoColor,
            set: (ee, Me) => {
              ee.albedoColor = Me
            }
          },
          metadata: Me
        }, xB, HB), (0, ve.j)(ee, null, hM, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseWeight" in ee,
            get: ee => ee.baseWeight,
            set: (ee, Me) => {
              ee.baseWeight = Me
            }
          },
          metadata: Me
        }, qB, zB), (0, ve.j)(ee, null, tM, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: ee => "baseDiffuseRoughness" in ee,
            get: ee => ee.baseDiffuseRoughness,
            set: (ee, Me) => {
              ee.baseDiffuseRoughness = Me
            }
          },
          metadata: Me
        }, pB, cB), (0, ve.j)(ee, null, eP, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectivityColor" in ee,
            get: ee => ee.reflectivityColor,
            set: (ee, Me) => {
              ee.reflectivityColor = Me
            }
          },
          metadata: Me
        }, jB, sB), (0, ve.j)(ee, null, MP, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "reflectionColor" in ee,
            get: ee => ee.reflectionColor,
            set: (ee, Me) => {
              ee.reflectionColor = Me
            }
          },
          metadata: Me
        }, hB, tB), (0, ve.j)(ee, null, PP, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: ee => "emissiveColor" in ee,
            get: ee => ee.emissiveColor,
            set: (ee, Me) => {
              ee.emissiveColor = Me
            }
          },
          metadata: Me
        }, ef, Mf), (0, ve.j)(ee, null, BP, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: ee => "microSurface" in ee,
            get: ee => ee.microSurface,
            set: (ee, Me) => {
              ee.microSurface = Me
            }
          },
          metadata: Me
        }, Pf, Bf), (0, ve.j)(ee, null, fP, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLightmapAsShadowmap" in ee,
            get: ee => ee.useLightmapAsShadowmap,
            set: (ee, Me) => {
              ee.useLightmapAsShadowmap = Me
            }
          },
          metadata: Me
        }, ff, Ef), (0, ve.j)(ee, null, EP, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlphaFromAlbedoTexture" in ee,
            get: ee => ee.useAlphaFromAlbedoTexture,
            set: (ee, Me) => {
              ee.useAlphaFromAlbedoTexture = Me
            }
          },
          metadata: Me
        }, Nf, Qf), (0, ve.j)(ee, null, NP, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceAlphaTest" in ee,
            get: ee => ee.forceAlphaTest,
            set: (ee, Me) => {
              ee.forceAlphaTest = Me
            }
          },
          metadata: Me
        }, Ff, gf), (0, ve.j)(ee, null, QP, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: ee => "alphaCutOff" in ee,
            get: ee => ee.alphaCutOff,
            set: (ee, Me) => {
              ee.alphaCutOff = Me
            }
          },
          metadata: Me
        }, Uf, Kf), (0, ve.j)(ee, null, FP, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useSpecularOverAlpha" in ee,
            get: ee => ee.useSpecularOverAlpha,
            set: (ee, Me) => {
              ee.useSpecularOverAlpha = Me
            }
          },
          metadata: Me
        }, kf, df), (0, ve.j)(ee, null, gP, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMicroSurfaceFromReflectivityMapAlpha" in ee,
            get: ee => ee.useMicroSurfaceFromReflectivityMapAlpha,
            set: (ee, Me) => {
              ee.useMicroSurfaceFromReflectivityMapAlpha = Me
            }
          },
          metadata: Me
        }, mf, Of), (0, ve.j)(ee, null, UP, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMetallicTextureAlpha" in ee,
            get: ee => ee.useRoughnessFromMetallicTextureAlpha,
            set: (ee, Me) => {
              ee.useRoughnessFromMetallicTextureAlpha = Me
            }
          },
          metadata: Me
        }, Rf, uf), (0, ve.j)(ee, null, KP, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRoughnessFromMetallicTextureGreen" in ee,
            get: ee => ee.useRoughnessFromMetallicTextureGreen,
            set: (ee, Me) => {
              ee.useRoughnessFromMetallicTextureGreen = Me
            }
          },
          metadata: Me
        }, Zf, Sf), (0, ve.j)(ee, null, kP, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: ee => "useMetallnessFromMetallicTextureBlue" in ee,
            get: ee => ee.useMetallnessFromMetallicTextureBlue,
            set: (ee, Me) => {
              ee.useMetallnessFromMetallicTextureBlue = Me
            }
          },
          metadata: Me
        }, rf, If), (0, ve.j)(ee, null, iP, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAmbientOcclusionFromMetallicTextureRed" in ee,
            get: ee => ee.useAmbientOcclusionFromMetallicTextureRed,
            set: (ee, Me) => {
              ee.useAmbientOcclusionFromMetallicTextureRed = Me
            }
          },
          metadata: Me
        }, Df, bf), (0, ve.j)(ee, null, dP, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAmbientInGrayScale" in ee,
            get: ee => ee.useAmbientInGrayScale,
            set: (ee, Me) => {
              ee.useAmbientInGrayScale = Me
            }
          },
          metadata: Me
        }, vf, nf), (0, ve.j)(ee, null, mP, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAutoMicroSurfaceFromReflectivityMap" in ee,
            get: ee => ee.useAutoMicroSurfaceFromReflectivityMap,
            set: (ee, Me) => {
              ee.useAutoMicroSurfaceFromReflectivityMap = Me
            }
          },
          metadata: Me
        }, Af, af), (0, ve.j)(ee, null, OP, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ee => "usePhysicalLightFalloff" in ee,
            get: ee => ee.usePhysicalLightFalloff
          },
          metadata: Me
        }, null, WP), (0, ve.j)(ee, null, RP, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: ee => "useGLTFLightFalloff" in ee,
            get: ee => ee.useGLTFLightFalloff
          },
          metadata: Me
        }, null, WP), (0, ve.j)(ee, null, uP, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRadianceOverAlpha" in ee,
            get: ee => ee.useRadianceOverAlpha,
            set: (ee, Me) => {
              ee.useRadianceOverAlpha = Me
            }
          },
          metadata: Me
        }, of, wf), (0, ve.j)(ee, null, ZP, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "useObjectSpaceNormalMap" in ee,
            get: ee => ee.useObjectSpaceNormalMap,
            set: (ee, Me) => {
              ee.useObjectSpaceNormalMap = Me
            }
          },
          metadata: Me
        }, Jf, Xf), (0, ve.j)(ee, null, SP, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: ee => "useParallax" in ee,
            get: ee => ee.useParallax,
            set: (ee, Me) => {
              ee.useParallax = Me
            }
          },
          metadata: Me
        }, lf, Gf), (0, ve.j)(ee, null, rP, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useParallaxOcclusion" in ee,
            get: ee => ee.useParallaxOcclusion,
            set: (ee, Me) => {
              ee.useParallaxOcclusion = Me
            }
          },
          metadata: Me
        }, Vf, yf), (0, ve.j)(ee, null, IP, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: ee => "parallaxScaleBias" in ee,
            get: ee => ee.parallaxScaleBias,
            set: (ee, Me) => {
              ee.parallaxScaleBias = Me
            }
          },
          metadata: Me
        }, Lf, Cf), (0, ve.j)(ee, null, DP, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: ee => "disableLighting" in ee,
            get: ee => ee.disableLighting,
            set: (ee, Me) => {
              ee.disableLighting = Me
            }
          },
          metadata: Me
        }, Wf, Yf), (0, ve.j)(ee, null, bP, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceIrradianceInFragment" in ee,
            get: ee => ee.forceIrradianceInFragment,
            set: (ee, Me) => {
              ee.forceIrradianceInFragment = Me
            }
          },
          metadata: Me
        }, Tf, xf), (0, ve.j)(ee, null, vP, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: ee => "maxSimultaneousLights" in ee,
            get: ee => ee.maxSimultaneousLights,
            set: (ee, Me) => {
              ee.maxSimultaneousLights = Me
            }
          },
          metadata: Me
        }, Hf, qf), (0, ve.j)(ee, null, nP, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertNormalMapX" in ee,
            get: ee => ee.invertNormalMapX,
            set: (ee, Me) => {
              ee.invertNormalMapX = Me
            }
          },
          metadata: Me
        }, zf, pf), (0, ve.j)(ee, null, AP, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: ee => "invertNormalMapY" in ee,
            get: ee => ee.invertNormalMapY,
            set: (ee, Me) => {
              ee.invertNormalMapY = Me
            }
          },
          metadata: Me
        }, jf, sf), (0, ve.j)(ee, null, aP, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: ee => "twoSidedLighting" in ee,
            get: ee => ee.twoSidedLighting,
            set: (ee, Me) => {
              ee.twoSidedLighting = Me
            }
          },
          metadata: Me
        }, hf, tf), (0, ve.j)(ee, null, oP, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ee => "useAlphaFresnel" in ee,
            get: ee => ee.useAlphaFresnel,
            set: (ee, Me) => {
              ee.useAlphaFresnel = Me
            }
          },
          metadata: Me
        }, eE, ME), (0, ve.j)(ee, null, wP, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: ee => "useLinearAlphaFresnel" in ee,
            get: ee => ee.useLinearAlphaFresnel,
            set: (ee, Me) => {
              ee.useLinearAlphaFresnel = Me
            }
          },
          metadata: Me
        }, PE, BE), (0, ve.j)(ee, null, JP, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: ee => "environmentBRDFTexture" in ee,
            get: ee => ee.environmentBRDFTexture,
            set: (ee, Me) => {
              ee.environmentBRDFTexture = Me
            }
          },
          metadata: Me
        }, fE, EE), (0, ve.j)(ee, null, XP, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: ee => "forceNormalForward" in ee,
            get: ee => ee.forceNormalForward,
            set: (ee, Me) => {
              ee.forceNormalForward = Me
            }
          },
          metadata: Me
        }, NE, QE), (0, ve.j)(ee, null, lP, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: ee => "enableSpecularAntiAliasing" in ee,
            get: ee => ee.enableSpecularAntiAliasing,
            set: (ee, Me) => {
              ee.enableSpecularAntiAliasing = Me
            }
          },
          metadata: Me
        }, FE, gE), (0, ve.j)(ee, null, GP, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useHorizonOcclusion" in ee,
            get: ee => ee.useHorizonOcclusion,
            set: (ee, Me) => {
              ee.useHorizonOcclusion = Me
            }
          },
          metadata: Me
        }, UE, KE), (0, ve.j)(ee, null, VP, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: ee => "useRadianceOcclusion" in ee,
            get: ee => ee.useRadianceOcclusion,
            set: (ee, Me) => {
              ee.useRadianceOcclusion = Me
            }
          },
          metadata: Me
        }, kE, iE), (0, ve.j)(ee, null, yP, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: ee => "unlit" in ee,
            get: ee => ee.unlit,
            set: (ee, Me) => {
              ee.unlit = Me
            }
          },
          metadata: Me
        }, dE, mE), (0, ve.j)(ee, null, LP, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: ee => "applyDecalMapAfterDetailMap" in ee,
            get: ee => ee.applyDecalMapAfterDetailMap,
            set: (ee, Me) => {
              ee.applyDecalMapAfterDetailMap = Me
            }
          },
          metadata: Me
        }, OE, RE), Me && Object.defineProperty(ee, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Me
        })
      })(), ee.PBRMATERIAL_OPAQUE = IM.PBRMATERIAL_OPAQUE, ee.PBRMATERIAL_ALPHATEST = IM.PBRMATERIAL_ALPHATEST, ee.PBRMATERIAL_ALPHABLEND = IM.PBRMATERIAL_ALPHABLEND, ee.PBRMATERIAL_ALPHATESTANDBLEND = IM.PBRMATERIAL_ALPHATESTANDBLEND, ee.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = IM.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, ee
    })();
    const yf = "KHR_materials_diffuse_transmission";

    function Lf(ee, Me) {
      const Pe = Me.subSurface;
      let Be = null;
      return Pe.translucencyIntensityTexture ? Be = Pe.translucencyIntensityTexture : Pe.thicknessTexture && Pe.useMaskFromThicknessTexture && (Be = Pe.thicknessTexture), Be && !Pe.useGltfStyleTextures ? (Ae.d.Warn(`${ee}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${Me.name}`, 1), null) : Be
    }
    class Cf {
      constructor(ee) {
        this.name = yf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
          const Me = Lf(ee, Pe);
          return Me && Be.push(Me), Pe.subSurface.translucencyColorTexture && Be.push(Pe.subSurface.translucencyColorTexture), Be
        }
        return Be
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Me = ee.subSurface;
        return !!Me.isTranslucencyEnabled && (!ee.unlit && !Me.useAlbedoToTintTranslucency && Me.useGltfStyleTextures && 1 === Me.volumeIndexOfRefraction && 0 === Me.minimumThickness && 0 === Me.maximumThickness)
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((Be => {
          if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            const Be = Pe.subSurface,
              fe = Lf(ee, Pe),
              Ee = 0 == Be.translucencyIntensity ? void 0 : Be.translucencyIntensity,
              Ne = this._exporter._materialExporter.getTextureInfo(fe) ?? void 0,
              Qe = !Be.translucencyColor || Be.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : Be.translucencyColor.GEe(),
              Fe = this._exporter._materialExporter.getTextureInfo(Be.translucencyColorTexture) ?? void 0,
              ge = {
                diffuseTransmissionFactor: Ee,
                diffuseTransmissionTexture: Ne,
                diffuseTransmissionColorFactor: Qe,
                diffuseTransmissionColorTexture: Fe
              };
            (Ne || Fe) && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions = Me.extensions || {}, Me.extensions[yf] = ge
          }
          Be(Me)
        }))
      }
    }
    let Wf = !1;

    function Yf() {
      Wf || (Wf = !0, lB.RegisterExtension(yf, (ee => new Cf(ee))))
    }
    Yf();
    const Tf = "KHR_materials_dispersion";
    class xf {
      constructor() {
        this.name = Tf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Me = ee.subSurface;
        return !(!Me.isRefractionEnabled && !Me.isDispersionEnabled)
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            const ee = {
              dispersion: Pe.subSurface.dispersion
            };
            Me.extensions = Me.extensions || {}, Me.extensions[Tf] = ee
          }
          ee(Me)
        }))
      }
    }
    let Hf = !1;

    function qf() {
      Hf || (Hf = !0, lB.RegisterExtension(Tf, (() => new xf)))
    }
    qf();
    const zf = "KHR_materials_emissive_strength";
    class pf {
      constructor() {
        this.name = zf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(ee, Me, Pe) {
        return await new Promise((ee => {
          if (!(Pe instanceof Vf)) return ee(Me);
          const Be = Pe.emissiveColor.scale(Pe.emissiveIntensity),
            fe = Math.max(...Be.GEe());
          if (fe > 1) {
            Me.emissiveFactor = Be.scale(1 / fe).GEe(), this._wasUsed = !0;
            const ee = {
              emissiveStrength: fe
            };
            Me.extensions || (Me.extensions = {}), Me.extensions[zf] = ee
          } else Me.emissiveFactor = Be.GEe();
          return ee(Me)
        }))
      }
    }
    let jf = !1;

    function sf() {
      jf || (jf = !0, lB.RegisterExtension(zf, (() => new pf)))
    }
    sf();
    const hf = "KHR_materials_ior";
    class tf {
      constructor() {
        this.name = hf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(ee) {
        return !ee.unlit && (ee instanceof hM ? 1.5 != ee.specularIor : ee instanceof Vf && (void 0 != ee.indexOfRefraction && 1.5 != ee.indexOfRefraction))
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            const ee = {
              ior: Pe.indexOfRefraction
            };
            Me.extensions = Me.extensions || {}, Me.extensions[hf] = ee
          } else if (Pe instanceof hM && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            const ee = {
              ior: Pe.specularIor
            };
            Me.extensions = Me.extensions || {}, Me.extensions[hf] = ee
          }
          ee(Me)
        }))
      }
    }
    let eE = !1;

    function ME() {
      eE || (eE = !0, lB.RegisterExtension(hf, (() => new tf)))
    }
    ME();
    const PE = "KHR_materials_iridescence";
    class BE {
      constructor(ee) {
        this.name = PE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof IM) {
          if (Pe.iridescence.isEnabled) return Pe.iridescence.texture && Be.push(Pe.iridescence.texture), Pe.iridescence.thicknessTexture && Pe.iridescence.thicknessTexture !== Pe.iridescence.texture && Be.push(Pe.iridescence.thicknessTexture), Be
        } else if (Pe instanceof hM && Pe.thinFilmWeight > 0) return Pe.thinFilmWeightTexture && Be.push(Pe.thinFilmWeightTexture), Pe.thinFilmThicknessTexture && Pe.thinFilmThicknessTexture !== Pe.thinFilmWeightTexture && Be.push(Pe.thinFilmThicknessTexture), Be;
        return []
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof IM) {
            if (!Pe.iridescence.isEnabled) return void ee(Me);
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const Be = this._exporter._materialExporter.getTextureInfo(Pe.iridescence.texture),
              fe = this._exporter._materialExporter.getTextureInfo(Pe.iridescence.thicknessTexture),
              Ee = {
                iridescenceFactor: Pe.iridescence.intensity,
                iridescenceIor: Pe.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: Pe.iridescence.minimumThickness,
                iridescenceThicknessMaximum: Pe.iridescence.maximumThickness,
                iridescenceTexture: Be ?? void 0,
                iridescenceThicknessTexture: fe ?? void 0
              };
            null === Ee.iridescenceTexture && null === Ee.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[PE] = Ee
          } else if (Pe instanceof hM) {
            if (Pe.thinFilmWeight <= 0) return void ee(Me);
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const Be = this._exporter._materialExporter.getTextureInfo(Pe.thinFilmWeightTexture),
              fe = this._exporter._materialExporter.getTextureInfo(Pe.thinFilmThicknessTexture),
              Ee = {
                iridescenceFactor: Pe.thinFilmWeight,
                iridescenceIor: Pe.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * Pe.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * Pe.thinFilmThickness,
                iridescenceTexture: Be ?? void 0,
                iridescenceThicknessTexture: fe ?? void 0
              };
            null === Ee.iridescenceTexture && null === Ee.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[PE] = Ee
          }
          ee(Me)
        }))
      }
    }
    let fE = !1;

    function EE() {
      fE || (fE = !0, lB.RegisterExtension(PE, (ee => new BE(ee))))
    }
    EE();
    const NE = "KHR_materials_sheen";
    class QE {
      constructor(ee) {
        this.name = NE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        return Pe instanceof Vf && Pe.sheen.isEnabled && Pe.sheen.texture ? [Pe.sheen.texture] : []
      }
      async postExportMaterialAsync(ee, Me, Pe) {
        return await new Promise((ee => {
          if (Pe instanceof Vf) {
            if (!Pe.sheen.isEnabled) return void ee(Me);
            this._wasUsed = !0, null == Me.extensions && (Me.extensions = {});
            const Be = {
              sheenColorFactor: Pe.sheen.color.GEe(),
              sheenRoughnessFactor: Pe.sheen.roughness ?? 0
            };
            null === Be.sheenColorTexture && null === Be.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Pe.sheen.texture && (Be.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(Pe.sheen.texture) ?? void 0), Pe.sheen.textureRoughness && !Pe.sheen.useRoughnessFromMainTexture ? Be.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Pe.sheen.textureRoughness) ?? void 0 : Pe.sheen.texture && Pe.sheen.useRoughnessFromMainTexture && (Be.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Pe.sheen.texture) ?? void 0), Me.extensions[NE] = Be
          }
          ee(Me)
        }))
      }
    }
    let FE = !1;

    function gE() {
      FE || (FE = !0, lB.RegisterExtension(NE, (ee => new QE(ee))))
    }
    gE();
    const UE = "KHR_materials_fuzz";

    function KE(ee, Me) {
      const Pe = new oe.d(Me.name, Me.oW());
      return Pe._texture = ee, Pe.coordinatesIndex = Me.coordinatesIndex, Me instanceof oe.d && (Pe.uOffset = Me.uOffset, Pe.vOffset = Me.vOffset, Pe.uScale = Me.uScale, Pe.vScale = Me.vScale, Pe.wAng = Me.wAng), Pe.wrapU = Me.wrapU, Pe.wrapV = Me.wrapV, Pe
    }
    class kE {
      constructor(ee) {
        this.name = UE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = ee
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
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        if (Pe instanceof hM) {
          const ee = [];
          if (Pe.fuzzWeight > 0) {
            Pe.fuzzWeightTexture && ee.push(Pe.fuzzWeightTexture);
            let Me = !1;
            if (Pe.fuzzRoughnessTexture && (Pe._useFuzzRoughnessFromTextureAlpha ? ee.push(Pe.fuzzRoughnessTexture) : Me = !0), Pe.fuzzColorTexture && !Me && ee.push(Pe.fuzzColorTexture), Me) {
              const Me = function(ee) {
                const Me = ee.fuzzColorTexture,
                  Pe = Me && Me.getInternalTexture() ? Me.getInternalTexture().uniqueId : "NoFuzzColor",
                  Be = ee.fuzzRoughnessTexture;
                return `FuzzColor_${Pe}_FuzzRoughness_${Be&&Be.getInternalTexture()?Be.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(Pe);
              if (!this._cachedInternalTexturesMap[Me]) {
                const ee = await async function(ee) {
                  const Me = ee.oW(),
                    Pe = ee.fuzzColorTexture,
                    Be = ee.fuzzRoughnessTexture;
                  return Pe || Be ? (await NP("FuzzTexture", gP(Pe ? QP(Pe, 0) : FP(1), Pe ? QP(Pe, 1) : FP(1), Pe ? QP(Pe, 2) : FP(1), Be ? QP(Be, ee._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : FP(1)), Me)).getInternalTexture() : null
                }(Pe);
                ee && (this._cachedInternalTexturesMap[Me] = ee)
              }
              this._cachedInternalTexturesMap[Me] && (Pe.fuzzColorTexture && (this._mergedTexturesMap[Pe.fuzzColorTexture.uniqueId] = KE(this._cachedInternalTexturesMap[Me], Pe.fuzzColorTexture), ee.push(this._mergedTexturesMap[Pe.fuzzColorTexture.uniqueId])), Pe.fuzzRoughnessTexture && (this._mergedTexturesMap[Pe.fuzzRoughnessTexture.uniqueId] = KE(this._cachedInternalTexturesMap[Me], Pe.fuzzRoughnessTexture), ee.push(this._mergedTexturesMap[Pe.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return ee
        }
        return []
      }
      async postExportMaterialAsync(ee, Me, Pe) {
        return await new Promise((ee => {
          if (Pe instanceof hM) {
            if (0 == Pe.fuzzWeight) return void ee(Me);
            this._wasUsed = !0, null == Me.extensions && (Me.extensions = {});
            const Be = {
              fuzzFactor: Pe.fuzzWeight,
              fuzzColorFactor: Pe.fuzzColor.GEe(),
              fuzzRoughnessFactor: Pe.fuzzRoughness
            };
            let fe, Ee;
            Pe.fuzzWeightTexture && (Be.fuzzTexture = this._exporter._materialExporter.getTextureInfo(Pe.fuzzWeightTexture) ?? void 0), Pe.fuzzColorTexture && (fe = this._mergedTexturesMap[Pe.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[Pe.fuzzColorTexture.uniqueId] : Pe.fuzzColorTexture, Be.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(fe) ?? void 0), Pe.fuzzRoughnessTexture && (Ee = this._mergedTexturesMap[Pe.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[Pe.fuzzRoughnessTexture.uniqueId] : Pe.fuzzRoughnessTexture, Be.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(Ee) ?? void 0), null === Be.fuzzColorTexture && null === Be.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[UE] = Be
          }
          ee(Me)
        }))
      }
    }
    let iE = !1;

    function dE() {
      iE || (iE = !0, lB.RegisterExtension(UE, (ee => new kE(ee))))
    }
    dE();
    const mE = "KHR_materials_specular";
    class OE {
      constructor(ee) {
        this.name = mE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        return Pe instanceof Vf && this._isExtensionEnabled(Pe) ? (Pe.metallicReflectanceTexture && Be.push(Pe.metallicReflectanceTexture), Pe.reflectanceTexture && Be.push(Pe.reflectanceTexture), Be) : Be
      }
      _isExtensionEnabled(ee) {
        return !ee.unlit && (void 0 != ee.metallicF0Factor && 1 != ee.metallicF0Factor || void 0 != ee.metallicReflectanceColor && !ee.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(ee))
      }
      _hasTexturesExtension(ee) {
        return null != ee.metallicReflectanceTexture || null != ee.reflectanceTexture
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          var Be;
          if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0, Me.extensions = Me.extensions || {};
            const ee = this._exporter._materialExporter.getTextureInfo(Pe.metallicReflectanceTexture) ?? void 0,
              Be = this._exporter._materialExporter.getTextureInfo(Pe.reflectanceTexture) ?? void 0,
              fe = {
                specularFactor: 1 == Pe.metallicF0Factor ? void 0 : Pe.metallicF0Factor,
                specularTexture: ee,
                specularColorFactor: Pe.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : Pe.metallicReflectanceColor.GEe(),
                specularColorTexture: Be
              };
            this._hasTexturesExtension(Pe) && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[mE] = fe
          } else if (Pe instanceof hM) {
            Me.extensions = Me.extensions || {};
            const fe = this._exporter._materialExporter.getTextureInfo(Pe.specularWeightTexture) ?? void 0,
              Ee = this._exporter._materialExporter.getTextureInfo(Pe.specularColorTexture) ?? void 0,
              Ne = 1 == Pe.specularWeight ? void 0 : Pe.specularWeight,
              Qe = Pe.specularColor.equalsFloats(1, 1, 1) ? void 0 : Pe.specularColor.GEe();
            if (!Ee && !fe && void 0 === Ne && void 0 === Qe) return ee(Me);
            this._wasUsed = !0;
            const Fe = {
                specularEdgeColorEnabled: !0
              },
              ge = {
                specularFactor: Ne,
                specularTexture: fe,
                specularColorFactor: Qe,
                specularColorTexture: Ee,
                extensions: {}
              };
            ge.extensions.EXT_materials_specular_edge_color = Fe, (Be = this._exporter._glTF).extensionsUsed || (Be.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (fe || Ee) && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[mE] = ge
          }
          ee(Me)
        }))
      }
    }
    let RE = !1;

    function uE() {
      RE || (RE = !0, lB.RegisterExtension(mE, (ee => new OE(ee))))
    }
    uE();
    const ZE = "KHR_materials_transmission";
    class SE {
      constructor(ee) {
        this.name = ZE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof Vf) {
          if (this._isExtensionEnabled(Pe)) return Pe.subSurface.refractionIntensityTexture && Pe.subSurface.useGltfStyleTextures && Be.push(Pe.subSurface.refractionIntensityTexture), Be
        } else Pe instanceof hM && (Pe.transmissionWeight > 0 && Pe.transmissionWeightTexture && (Be.push(Pe.transmissionWeightTexture), Pe.transmissionColorTexture && Be.push(Pe.transmissionColorTexture)), Pe.subsurfaceWeight > 0 && Pe.subsurfaceWeightTexture && Be.push(Pe.subsurfaceWeightTexture));
        return Be
      }
      _isExtensionEnabled(ee) {
        if (ee instanceof hM && !ee.unlit) return ee.transmissionWeight > 0 || ee.subsurfaceWeight > 0;
        if (ee instanceof Vf && !ee.unlit) {
          const Me = ee.subSurface;
          return Me.isRefractionEnabled && void 0 != Me.refractionIntensity && 0 != Me.refractionIntensity || null != Me.refractionIntensityTexture && Me.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(ee, Me, Pe) {
        if (!this._isExtensionEnabled(Pe)) return Me;
        if (Pe instanceof Vf) {
          this._wasUsed = !0;
          const Be = Pe.subSurface,
            fe = {
              transmissionFactor: 0 === Be.refractionIntensity ? void 0 : Be.refractionIntensity
            };
          if (Be.refractionIntensityTexture)
            if (Be.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(Pe);
              const ee = this._exporter._materialExporter.getTextureInfo(Be.refractionIntensityTexture);
              ee && (fe.transmissionTexture = ee)
            } else Ae.d.Warn(`${ee}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          Me.extensions || (Me.extensions = {}), Me.extensions[ZE] = fe
        } else if (Pe instanceof hM) {
          this._wasUsed = !0;
          const ee = {
            transmissionFactor: (1 - Pe.transmissionWeight) * Pe.subsurfaceWeight + Pe.transmissionWeight
          };
          if (Pe.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Pe);
            const Me = this._exporter._materialExporter.getTextureInfo(Pe.transmissionWeightTexture);
            Me && (ee.transmissionTexture = Me)
          } else if (Pe.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(Pe);
            const Me = this._exporter._materialExporter.getTextureInfo(Pe.subsurfaceWeightTexture);
            Me && (ee.transmissionTexture = Me)
          }
          if (0 == Pe.transmissionDepth && (!Pe.transmissionColor.equals(qe.b.White()) || Pe.transmissionColorTexture) && Me.pbrMetallicRoughness && (Me.pbrMetallicRoughness.baseColorFactor || (Me.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), Me.pbrMetallicRoughness.baseColorFactor[0] *= Pe.transmissionColor.r, Me.pbrMetallicRoughness.baseColorFactor[1] *= Pe.transmissionColor.g, Me.pbrMetallicRoughness.baseColorFactor[2] *= Pe.transmissionColor.b, Pe.transmissionColorTexture && !Me.pbrMetallicRoughness.baseColorTexture)) {
            const ee = this._exporter._materialExporter.getTextureInfo(Pe.transmissionColorTexture);
            ee && (Me.pbrMetallicRoughness.baseColorTexture = ee, this._exporter._materialNeedsUVsSet.add(Pe))
          }
          Me.extensions || (Me.extensions = {}), Me.extensions[ZE] = ee
        }
        return Me
      }
    }
    let rE = !1;

    function IE() {
      rE || (rE = !0, lB.RegisterExtension(ZE, (ee => new SE(ee))))
    }
    IE();
    var DE = Pe(43277);
    const bE = "KHR_materials_unlit";
    class vE {
      constructor() {
        this.name = bE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          let Be = !1;
          Pe instanceof Vf ? Be = Pe.unlit : Pe instanceof DE.h && (Be = Pe.disableLighting), Be && (this._wasUsed = !0, null == Me.extensions && (Me.extensions = {}), Me.extensions[bE] = {}), ee(Me)
        }))
      }
    }
    let nE = !1;

    function AE() {
      nE || (nE = !0, lB.RegisterExtension(bE, (() => new vE)))
    }
    AE();
    const aE = "KHR_materials_volume";
    class oE {
      constructor(ee) {
        this.name = aE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof Vf) {
          if (this._isExtensionEnabled(Pe)) return Pe.subSurface.thicknessTexture && Be.push(Pe.subSurface.thicknessTexture), Be
        } else Pe instanceof hM && (Pe.transmissionWeight > 0 || Pe.subsurfaceWeight > 0) && Pe.geometryThicknessTexture && Be.push(Pe.geometryThicknessTexture);
        return Be
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Me = ee.subSurface;
        return !(!Me.isRefractionEnabled && !Me.isTranslucencyEnabled) && (void 0 != Me.maximumThickness && 0 != Me.maximumThickness || void 0 != Me.tintColorAtDistance && Me.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != Me.tintColor && Me.tintColor != qe.b.White() || this._hasTexturesExtension(ee))
      }
      _hasTexturesExtension(ee) {
        return null != ee.subSurface.thicknessTexture
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof Vf && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            const ee = Pe.subSurface,
              Be = {
                thicknessFactor: 0 == ee.maximumThickness ? void 0 : ee.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(ee.thicknessTexture) ?? void 0,
                attenuationDistance: ee.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : ee.tintColorAtDistance,
                attenuationColor: ee.tintColor.equalsFloats(1, 1, 1) ? void 0 : ee.tintColor.GEe()
              };
            this._hasTexturesExtension(Pe) && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions = Me.extensions || {}, Me.extensions[aE] = Be
          } else if (Pe instanceof hM) {
            const ee = Pe.transmissionWeight > 0 && !Pe.geometryThinWalled,
              Be = Pe.subsurfaceWeight > 0 && !Pe.geometryThinWalled;
            if (ee || Be) {
              this._wasUsed = !0;
              const fe = Pe.geometryThickness,
                Ee = this._exporter._materialExporter.getTextureInfo(Pe.geometryThicknessTexture) ?? void 0;
              let Ne;
              Ee && this._exporter._materialNeedsUVsSet.add(Pe);
              const Qe = qe.b.White().GEe();
              if (ee && Pe.transmissionDepth > 0) {
                const ee = 1 / Pe.transmissionDepth;
                let Me = new Le.v(-Math.log(Pe.transmissionColor.r) * ee, -Math.log(Pe.transmissionColor.g) * ee, -Math.log(Pe.transmissionColor.b) * ee);
                const Be = new Le.v(Pe.transmissionScatter.r * ee, Pe.transmissionScatter.g * ee, Pe.transmissionScatter.b * ee),
                  fe = Me.subtract(Be),
                  Ee = Math.min(fe.x, fe.y, fe.z);
                Ee < 0 && (fe.x = fe.x - Ee, fe.y = fe.y - Ee, fe.z = fe.z - Ee), Me = fe.add(Be);
                Ne = 1 / Math.max(Me.x, Me.y, Me.z), Qe[0] = Math.exp(-Me.x * Ne), Qe[1] = Math.exp(-Me.y * Ne), Qe[2] = Math.exp(-Me.z * Ne)
              } else Ne = Number.MAX_VALUE, Qe[0] = 1, Qe[1] = 1, Qe[2] = 1;
              let Fe = 1;
              const ge = qe.b.White().GEe();
              if (Be) {
                const ee = Pe.subsurfaceRadius,
                  Me = Pe.subsurfaceRadiusScale,
                  Be = new Le.v(Me.r, Me.g, Me.b).multiplyByFloats(ee, ee, ee),
                  fe = new Le.v(1 / Math.max(Be.x, 1e-6), 1 / Math.max(Be.y, 1e-6), 1 / Math.max(Be.z, 1e-6));
                Fe = 1 / Math.max(fe.x, fe.y, fe.z), ge[0] = Math.exp(-fe.x * Fe), ge[1] = Math.exp(-fe.y * Fe), ge[2] = Math.exp(-fe.z * Fe)
              }
              const Ue = (1 - Pe.transmissionWeight) * Pe.subsurfaceWeight,
                Ke = Ue + Pe.transmissionWeight,
                ke = 1 / Math.max(Ke, 1e-6),
                ie = Pe.transmissionWeight * ke,
                de = Ue * ke,
                me = Qe.map(((ee, Me) => ee * ie + ge[Me] * de)),
                Oe = {
                  thicknessFactor: fe,
                  thicknessTexture: Ee,
                  attenuationDistance: Ne * ie + Fe * de,
                  attenuationColor: me
                };
              Me.extensions = Me.extensions || {}, Me.extensions[aE] = Oe
            }
          }
          ee(Me)
        }))
      }
    }
    let wE = !1;

    function JE() {
      wE || (wE = !0, lB.RegisterExtension(aE, (ee => new oE(ee))))
    }
    JE();
    const XE = "KHR_materials_volume_scatter";
    class lE {
      constructor(ee) {
        this.name = XE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        return Pe instanceof hM && (Pe.transmissionWeight > 0 && Pe.transmissionScatterTexture && Be.push(Pe.transmissionScatterTexture), Pe.subsurfaceWeight > 0 && Pe.subsurfaceColorTexture && Be.push(Pe.subsurfaceColorTexture)), Be
      }
      _isExtensionEnabled(ee) {
        if (ee.unlit) return !1;
        const Me = ee.transmissionWeight > 0 && !ee.geometryThinWalled && ee.transmissionDepth > 0 && !ee.transmissionScatter.equals(qe.b.Black()),
          Pe = ee.subsurfaceWeight > 0 && !ee.geometryThinWalled;
        return !(!Me && !Pe)
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          if (Pe instanceof hM && this._isExtensionEnabled(Pe)) {
            this._wasUsed = !0;
            let ee = Le.v.Zero(),
              Be = 0;
            if (Pe.transmissionWeight > 0) {
              ee = function(ee) {
                const Me = new Le.v(Math.sqrt(1 - ee.x), Math.sqrt(1 - ee.y), Math.sqrt(1 - ee.z)),
                  Pe = new Le.v(1, 1, 1),
                  Be = Pe.subtract(Me),
                  fe = Pe.subtract(new Le.v(.139, .139, .139).multiplyInPlace(Me)),
                  Ee = Pe.add(new Le.v(1.17, 1.17, 1.17).multiplyInPlace(Me));
                return Be.multiplyInPlace(fe).divideInPlace(Ee)
              }(new Le.v(Pe.transmissionScatter.r, Pe.transmissionScatter.g, Pe.transmissionScatter.b)), Be = Pe.transmissionScatterAnisotropy
            }
            const fe = Le.v.Zero();
            let Ee = 0;
            Pe.subsurfaceWeight > 0 && (fe.set(Pe.subsurfaceColor.r, Pe.subsurfaceColor.g, Pe.subsurfaceColor.b), Ee = Pe.subsurfaceScatterAnisotropy);
            const Ne = (1 - Pe.transmissionWeight) * Pe.subsurfaceWeight,
              Qe = Ne + Pe.transmissionWeight,
              Fe = 1 / Math.max(Qe, 1e-6),
              ge = Pe.transmissionWeight * Fe,
              Ue = Ne * Fe,
              Ke = {
                multiscatterColorFactor: ee.multiplyByFloats(ge, ge, ge).addInPlace(fe.multiplyByFloats(Ue, Ue, Ue)).GEe(),
                scatterAnisotropy: Be * ge + Ee * Ue
              };
            if (Pe.subsurfaceWeight > 0 && Pe.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(Pe);
              const ee = this._exporter._materialExporter.getTextureInfo(Pe.subsurfaceColorTexture);
              ee && (Ke.multiscatterColorTexture = ee)
            } else if (Pe.transmissionWeight > 0 && Pe.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(Pe);
              const ee = this._exporter._materialExporter.getTextureInfo(Pe.transmissionScatterTexture);
              ee && (Ke.multiscatterColorTexture = ee)
            }
            Me.extensions = Me.extensions || {}, Me.extensions[XE] = Ke
          }
          ee(Me)
        }))
      }
    }
    let GE = !1;

    function VE() {
      GE || (GE = !0, lB.RegisterExtension(XE, (ee => new lE(ee)), 101))
    }
    VE();
    const yE = "KHR_materials_diffuse_roughness";
    class LE {
      constructor(ee) {
        this.name = yE, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(ee, Me, Pe) {
        const Be = [];
        if (Pe instanceof IM) {
          if (Pe._baseDiffuseRoughness) return Pe._baseDiffuseRoughnessTexture && Be.push(Pe._baseDiffuseRoughnessTexture), Be
        } else if (Pe instanceof hM && Pe.baseDiffuseRoughness) return Pe.baseDiffuseRoughnessTexture && Be.push(Pe.baseDiffuseRoughnessTexture), Be;
        return []
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          let Be = null,
            fe = null;
          if (Pe instanceof IM ? (Be = Pe._baseDiffuseRoughness, fe = Pe._baseDiffuseRoughnessTexture) : Pe instanceof hM && (Be = Pe.baseDiffuseRoughness, fe = Pe.baseDiffuseRoughnessTexture), !Be) return void ee(Me);
          this._wasUsed = !0, Me.extensions = Me.extensions || {};
          const Ee = {
            diffuseRoughnessFactor: Be,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(fe) ?? void 0
          };
          null !== Ee.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(Pe), Me.extensions[yE] = Ee, ee(Me)
        }))
      }
    }
    let CE = !1;

    function WE() {
      CE || (CE = !0, lB.RegisterExtension(yE, (ee => new LE(ee))))
    }
    WE();
    const YE = "KHR_materials_openpbr";
    class TE {
      constructor() {
        this.name = YE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(ee, Me, Pe) {
        return new Promise((ee => {
          Pe instanceof hM && (this._wasUsed = !0, Me.extensions = Me.extensions || {}, Me.extensions[YE] = {}), ee(Me)
        }))
      }
    }
    let xE = !1;

    function HE() {
      xE || (xE = !0, lB.RegisterExtension(YE, (() => new TE)))
    }
    HE();
    const qE = "KHR_texture_transform";
    class zE {
      constructor() {
        this.name = qE, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(ee, Me, Pe) {
        if (Pe.oW() || bM.f.Warn(`${ee}: "scene" is not defined for Babylon texture ${Pe.name}!`), (0 !== Pe.uAng || 0 !== Pe.vAng) && (bM.f.Warn(`${ee}: Texture ${Pe.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== Pe.uRotationCenter || 0 !== Pe.vRotationCenter)) return;
        const Be = {};
        let fe = !1;
        if (0 === Pe.uOffset && 0 === Pe.vOffset || (Be.offset = [Pe.uOffset, Pe.vOffset], fe = !0), 1 === Pe.uScale && 1 === Pe.vScale || (Be.scale = [Pe.uScale, Pe.vScale], fe = !0), 0 !== Pe.wAng) {
          if (0 !== Pe.uRotationCenter || 0 !== Pe.vRotationCenter) {
            if (Pe.homogeneousRotationInUVTransform && Pe.uScale !== Pe.vScale) return void bM.f.Warn(`${ee}: Texture ${Pe.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${qE}.`);
            bM.f.Warn(`${ee}: Texture ${Pe.name} with non-origin rotation center will be exported using an adjusted offset with ${qE}.`), Be.offset = function(ee) {
              const {
                uOffset: Me,
                vOffset: Pe,
                uRotationCenter: Be,
                vRotationCenter: fe,
                uScale: Ee,
                vScale: Ne,
                wAng: Qe
              } = ee, Fe = Math.cos(Qe), ge = Math.sin(Qe), Ue = Be * Ee, Ke = fe * Ne;
              return [Me + (Ue * (1 - Fe) + Ke * ge), Pe + (Ke * (1 - Fe) - Ue * ge)]
            }(Pe)
          }
          Be.rotation = -Pe.wAng, fe = !0
        }
        0 !== Pe.coordinatesIndex && (Be.texCoord = Pe.coordinatesIndex, fe = !0), fe && (this._wasUsed = !0, Me.extensions || (Me.extensions = {}), Me.extensions[qE] = Be)
      }
    }
    let pE = !1;

    function cE() {
      pE || (pE = !0, lB.RegisterExtension(qE, (() => new zE)))
    }
    cE();
    var jE = Pe(43056);
    const sE = "KHR_texture_basisu";
    class hE {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = sE, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Me) {
        const Pe = this._exporter._textures[Me.index],
          Be = Pe.source;
        if (void 0 === Be) return;
        const fe = this._exporter._images[Be];
        "image/ktx2" === (fe.mimeType || (0, jE.i)(fe.uri)) && (Pe.source = void 0, Pe.extensions || (Pe.extensions = {}), Pe.extensions[sE] = {
          source: Be
        }, this._wasUsed = !0)
      }
    }
    let tE = !1;

    function eN() {
      tE || (tE = !0, lB.RegisterExtension(sE, (ee => new hE(ee))))
    }
    eN();
    const MN = "EXT_texture_webp";
    class PN {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = MN, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Me) {
        const Pe = this._exporter._textures[Me.index],
          Be = Pe.source;
        if (void 0 === Be) return;
        const fe = this._exporter._images[Be];
        "image/webp" === (fe.mimeType || (0, jE.i)(fe.uri)) && (Pe.source = void 0, Pe.extensions || (Pe.extensions = {}), Pe.extensions[MN] = {
          source: Be
        }, this._wasUsed = !0)
      }
    }
    let BN = !1;

    function fN() {
      BN || (BN = !0, lB.RegisterExtension(MN, (ee => new PN(ee))))
    }
    fN();
    const EN = "EXT_texture_avif";
    class NN {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(ee) {
        this.name = EN, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = ee
      }
      dispose() {}
      postExportTexture(ee, Me) {
        const Pe = this._exporter._textures[Me.index],
          Be = Pe.source;
        if (void 0 === Be) return;
        const fe = this._exporter._images[Be];
        "image/avif" === (fe.mimeType || (0, jE.i)(fe.uri)) && (Pe.source = void 0, Pe.extensions || (Pe.extensions = {}), Pe.extensions[EN] = {
          source: Be
        }, this._wasUsed = !0)
      }
    }
    let QN = !1;

    function FN() {
      QN || (QN = !0, lB.RegisterExtension(EN, (ee => new NN(ee))))
    }
    FN();
    class gN {
      static CreateSTL(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          Ee = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Qe = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fe = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const ge = function(ee, Me, Pe) {
            const fe = [3 * ee[Pe], 3 * ee[Pe + 1], 3 * ee[Pe + 2]],
              Ee = [new Be.qd(Me[fe[0]], Me[fe[0] + 2], Me[fe[0] + 1]), new Be.qd(Me[fe[1]], Me[fe[1] + 2], Me[fe[1] + 1]), new Be.qd(Me[fe[2]], Me[fe[2] + 2], Me[fe[2] + 1])],
              Ne = Ee[0].subtract(Ee[1]),
              Qe = Ee[2].subtract(Ee[1]);
            return {
              v: Ee,
              n: Be.qd.Cross(Qe, Ne).normalize()
            }
          },
          Ke = function(ee, Me, Pe, Be) {
            return Me = ke(ee, Me, Pe.x, Be), Me = ke(ee, Me, Pe.y, Be), ke(ee, Me, Pe.z, Be)
          },
          ke = function(ee, Me, Pe, Be) {
            return ee.setFloat32(Me, Pe, Be), Me + 4
          },
          de = function(ee) {
            if (Qe) {
              let Me = ee;
              ee instanceof ie.c && (Me = ee.Bge);
              const Pe = Me.getVerticesData(Ue.g.PositionKind, !0, !0);
              if (!Pe) return [];
              const fe = Be.qd.Zero();
              let Ee;
              for (Ee = 0; Ee < Pe.length; Ee += 3) Be.qd.TransformCoordinatesFromFloatsToRef(Pe[Ee], Pe[Ee + 1], Pe[Ee + 2], ee.computeWorldMatrix(!0), fe).toArray(Pe, Ee);
              return Pe
            }
            return ee.getVerticesData(Ue.g.PositionKind) || []
          };
        Qe && (Ne = !0);
        let me = "",
          Oe = 0,
          Re = 0;
        if (fe) {
          for (let Pe = 0; Pe < ee.length; Pe++) {
            const Me = ee[Pe].VEe();
            Oe += Me ? Me.length / 3 : 0
          }
          const Me = new ArrayBuffer(84 + 50 * Oe);
          me = new DataView(Me), Re += 80, me.setUint32(Re, Oe, Ee), Re += 4
        } else Fe || (me = "solid stlmesh\r\n");
        for (let Be = 0; Be < ee.length; Be++) {
          const Me = ee[Be];
          !fe && Fe && (me += "solid " + Me.name + "\r\n"), !Ne && Me instanceof gB.c && Me.bakeCurrentTransformIntoVertices();
          const Pe = de(Me),
            Qe = Me.VEe() || [];
          for (let ee = 0; ee < Qe.length; ee += 3) {
            const Me = ge(Qe, Pe, ee);
            fe ? (Re = Ke(me, Re, Me.n, Ee), Re = Ke(me, Re, Me.v[0], Ee), Re = Ke(me, Re, Me.v[1], Ee), Re = Ke(me, Re, Me.v[2], Ee), Re += 2) : (me += "\tfacet normal " + Me.n.x + " " + Me.n.y + " " + Me.n.z + "\r\n", me += "\t\touter loop\r\n", me += "\t\t\tvertex " + Me.v[0].x + " " + Me.v[0].y + " " + Me.v[0].z + "\r\n", me += "\t\t\tvertex " + Me.v[1].x + " " + Me.v[1].y + " " + Me.v[1].z + "\r\n", me += "\t\t\tvertex " + Me.v[2].x + " " + Me.v[2].y + " " + Me.v[2].z + "\r\n", me += "\t\tendloop\r\n", me += "\tendfacet\r\n")
          }!fe && Fe && (me += "endsolid " + name + "\r\n")
        }
        if (fe || Fe || (me += "endsolid stlmesh"), Me) {
          const ee = document.createElement("a"),
            Me = new Blob([me], {
              type: "application/octet-stream"
            });
          ee.href = window.URL.createObjectURL(Me), ee.download = Pe + ".stl", ee.click()
        }
        return me
      }
    }

    function UN(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fe = [];
      for (let Ee = 0; Ee < ee.length / Pe; Ee++) {
        const Ne = ee[Ee * Pe] * (Be ? -1 : 1),
          Qe = ee[Ee * Pe + 1],
          Fe = ee[Ee * Pe + 2];
        fe.push(`(${Ne.toPrecision(Me.precision)}, ${Qe.toPrecision(Me.precision)}, ${Fe.toPrecision(Me.precision)})`)
      }
      return fe.join(", ")
    }

    function KN(ee, Me) {
      const Pe = [];
      for (let Be = 0; Be < ee.length / 2; Be++) {
        const fe = ee[2 * Be],
          Ee = ee[2 * Be + 1];
        Pe.push(`(${fe.toPrecision(Me.precision)}, ${(1-Ee).toPrecision(Me.precision)})`)
      }
      return Pe.join(", ")
    }

    function kN(ee, Me, Pe, Be) {
      const fe = ee.getVerticesData(Ue.g.PositionKind),
        Ee = ee.getVerticesData(Ue.g.NormalKind);
      if (fe && Ee) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${Pe}"\n\t\tint[] faceVertexCounts = [${function(ee){const Me=ee.VEe()?.length?ee.getTotalIndices():ee.getTotalVertices();return Array(Me/3).fill(3).join(", ")}(ee)}]\n\t\tint[] faceVertexIndices = [${function(ee){const Me=ee.VEe(),Pe=Me?.length??ee.getTotalVertices(),Be=[];if(null!==Me)for(let fe=0;fe<Pe;fe++)Be.push(Me[fe]);else for(let fe=0;fe<Pe;fe++)Be.push(fe);return Be.join(", ")}(ee)}]\n\t\tnormal3f[] normals = [${UN(Ee,Me,void 0,Be)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${UN(fe,Me,void 0,Be)}]\n        ${function(ee,Me){let Pe="";for(let fe=0;fe<4;fe++){const Be=fe>0?fe:"",Ee=ee.getVerticesData(Ue.g.UVKind+(Be?Be+1:""));Ee&&(Pe+=`\n\t\ttexCoord2f[] primvars:st${Be} = [${KN(Ee,Me)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const Be=ee.getVerticesData(Ue.g.ColorKind);return Be&&(Pe+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        UN(Be, Me, Be.length / ee.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),Pe}(ee,Me)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function iN(ee, Me, Pe, Be) {
      return `\n        def "Geometry"\n        {\n        ${kN(ee,Me,Pe,Be)}\n        }\n        `
    }

    function dN(ee) {
      let Me = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return Me += ee, fflate.strToU8(Me)
    }

    function mN(ee) {
      const Me = ee.m;
      return `( ${ON(Me,0)}, ${ON(Me,4)}, ${ON(Me,8)}, ${ON(Me,12)} )`
    }

    function ON(ee, Me) {
      return `(${ee[Me+0]}, ${ee[Me+1]}, ${ee[Me+2]}, ${ee[Me+3]})`
    }

    function RN(ee, Me) {
      const Pe = "Object_" + ee.uniqueId,
        Be = mN(Me);
      return `def Xform "${Pe}" (\n\tprepend references = @./geometries/Geometry_${ee.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${Be}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${ee.material.uniqueId}>\n}\n\n`
    }

    function uN(ee) {
      switch (ee) {
        case De.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case De.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case De.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function ZN(ee) {
      return `(${ee.x}, ${ee.y})`
    }

    function SN(ee) {
      return `(${ee.r}, ${ee.g}, ${ee.b})`
    }

    function rN(ee) {
      return "image/jpeg" === ee || "image/png" === ee
    }

    function IN(ee, Me, Pe, fe, Ee, Ne) {
      const Qe = ee.getInternalTexture().uniqueId + "_" + ee.invertY,
        ge = ee.mimeType || (0, Fe.c)(ee.getInternalTexture()?.url ?? ""),
        Ue = rN(ge) ? ge : "image/png",
        Ke = "image/jpeg" === Ue ? "jpg" : "png";
      Ee[Qe] = {
        texture: ee,
        mimeType: Ue,
        ext: Ke
      };
      const ke = ee.coordinatesIndex > 0 ? "st" + ee.coordinatesIndex : "st",
        ie = new Be.Vector2(ee.uScale, ee.vScale),
        de = new Be.Vector2(ee.uOffset, ee.vOffset),
        me = ee.wAng,
        Oe = Math.sin(me),
        Re = Math.cos(me);
      return de.y = 1 - de.y - ie.y, de.x += Oe * ie.x, de.y += (1 - Re) * ie.y, `\n    def Shader "PrimvarReader_${Pe}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${ke}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${Pe}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${Me.uniqueId}/PrimvarReader_${Pe}.outputs:result>\n        float inputs:rotation = ${(me*(180/Math.PI)).toFixed(Ne.precision)}\n        float2 inputs:scale = ${ZN(ie)}\n        float2 inputs:translation = ${ZN(de)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${ee.uniqueId}_${Pe}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${Qe}.${Ke}@\n        float2 inputs:st.connect = </Root/Materials/Material_${Me.uniqueId}/Transform2d_${Pe}.outputs:result>\n        ${fe?"float4 inputs:scale = "+function(ee){return`(${ee.r}, ${ee.g}, ${ee.b}, 1.0)`}(fe):""}\n        token inputs:sourceColorSpace = "${ee.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${uN(ee.wrapU)}"\n        token inputs:wrapT = "${uN(ee.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${Me.needAlphaBlending()||Me.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function DN(ee, Me, Pe) {
      const Be = "\t\t\t",
        fe = [],
        Ee = [],
        {
          diffuseMap: Ne,
          diffuse: Qe,
          alphaCutOff: Fe,
          emissiveMap: ge,
          emissive: Ue,
          normalMap: Ke,
          roughnessMap: ke,
          roughnessChannel: ie,
          roughness: de,
          metalnessMap: me,
          metalnessChannel: Re,
          metalness: ue,
          aoMap: Ze,
          aoMapChannel: Se,
          aoMapIntensity: re,
          alphaMap: Ie,
          ior: De,
          clearCoatEnabled: be,
          clearCoat: ve,
          clearCoatMap: ne,
          clearCoatRoughness: Ae,
          clearCoatRoughnessMap: ae
        } = function(ee) {
          const Me = {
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
          return ee instanceof EB.StandardMaterial ? {
            ...Me,
            diffuseMap: ee.diffuseTexture,
            diffuse: ee.diffuseColor,
            alphaCutOff: ee.alphaCutOff,
            emissiveMap: ee.emissiveTexture,
            emissive: ee.emissiveColor,
            roughness: 1,
            alphaMap: ee.opacityTexture
          } : ee instanceof IM ? {
            ...Me,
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
          } : Me
        }(ee);
      return null !== Ne ? (fe.push(`${Be}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ne.uniqueId}_diffuse.outputs:rgb>`), ee.needAlphaBlending() ? fe.push(`${Be}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ne.uniqueId}_diffuse.outputs:a>`) : ee.needAlphaTesting() && (fe.push(`${Be}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ne.uniqueId}_diffuse.outputs:a>`), fe.push(`${Be}float inputs:opacityThreshold = ${Fe}`)), Ee.push(IN(Ne, ee, "diffuse", Qe, Me, Pe))) : fe.push(`${Be}color3f inputs:diffuseColor = ${SN(Qe||Oe.Color3.White())}`), null !== ge ? (fe.push(`${Be}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ge.uniqueId}_emissive.outputs:rgb>`), Ee.push(IN(ge, ee, "emissive", Ue, Me, Pe))) : Ue && Ue.toLuminance() > 0 && fe.push(`${Be}color3f inputs:emissiveColor = ${SN(Ue)}`), null !== Ke && (fe.push(`${Be}normal3f inputs:normal.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ke.uniqueId}_normal.outputs:rgb>`), Ee.push(IN(Ke, ee, "normal", null, Me, Pe))), null !== Ze && (fe.push(`${Be}float inputs:occlusion.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ze.uniqueId}_occlusion.outputs:${Se}>`), Ee.push(IN(Ze, ee, "occlusion", new Oe.Color3(re, re, re), Me, Pe))), null !== ke ? (fe.push(`${Be}float inputs:roughness.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ke.uniqueId}_roughness.outputs:${ie}>`), Ee.push(IN(ke, ee, "roughness", new Oe.Color3(de, de, de), Me, Pe))) : fe.push(`${Be}float inputs:roughness = ${de}`), null !== me ? (fe.push(`${Be}float inputs:metallic.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${me.uniqueId}_metallic.outputs:${Re}>`), Ee.push(IN(me, ee, "metallic", new Oe.Color3(ue, ue, ue), Me, Pe))) : fe.push(`${Be}float inputs:metallic = ${ue}`), null !== Ie ? (fe.push(`${Be}float inputs:opacity.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${Ie.uniqueId}_opacity.outputs:r>`), fe.push(`${Be}float inputs:opacityThreshold = 0.0001`), Ee.push(IN(Ie, ee, "opacity", null, Me, Pe))) : fe.push(`${Be}float inputs:opacity = ${ee.alpha}`), be && (null !== ne ? (fe.push(`${Be}float inputs:clearcoat.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ne.uniqueId}_clearcoat.outputs:r>`), Ee.push(IN(ne, ee, "clearcoat", new Oe.Color3(ve, ve, ve), Me, Pe))) : fe.push(`${Be}float inputs:clearcoat = ${ve}`), null !== ae ? (fe.push(`${Be}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${ee.uniqueId}/Texture_${ae.uniqueId}_clearcoatRoughness.outputs:g>`), Ee.push(IN(ae, ee, "clearcoatRoughness", new Oe.Color3(Ae, Ae, Ae), Me, Pe))) : fe.push(`${Be}float inputs:clearcoatRoughness = ${Ae}`)), fe.push(`${Be}float inputs:ior = ${De}`), `\n\tdef Material "Material_${ee.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${fe.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${ee.uniqueId}/PreviewSurface.outputs:surface>\n\n${Ee.join("\n")}\n\n\t}\n`
    }

    function bN(ee) {
      ee.computeWorldMatrix(!0);
      const Me = ee.getWorldMatrix().clone(),
        Pe = ee.oW().useRightHandedSystem;
      let Be = ee.material?._getEffectiveOrientation(ee) ?? ee.sideOrientation,
        Ne = !Pe,
        Qe = ee.parent;
      for (; Qe;) {
        if (GP(Qe, Pe) && null === Qe.parent) {
          Pe || (Me.multiplyToRef(Qe.getWorldMatrix().invert(), Me), Be = Be === Ee.b.ClockWiseSideOrientation ? Ee.b.CounterClockWiseSideOrientation : Ee.b.ClockWiseSideOrientation), Ne = !1;
          break
        }
        Qe = Qe.parent
      }
      return Me.determinant() < 0 && fe.Tools.Warn(`Mesh ${ee.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: Me,
        windingOrder: Be === Ee.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: Ne
      }
    }
    async function vN(ee, Me, Pe) {
      const Ee = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...Me
      };
      "undefined" === typeof fflate && await fe.Tools.LoadScriptAsync(Ee.fflateUrl);
      const Ne = {};
      Ne[Ee.modelFileName] = null;
      let Qe = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      Qe += function(ee) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===ee.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${ee.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${ee.planeAnchoringAlignment}"`:""}\n            `
      }(Ee);
      const Fe = {};
      for (const Be of ee.meshes) {
        if (0 === Be.getTotalVertices()) continue;
        const ee = Be,
          Me = ee.geometry,
          ge = ee.material;
        if (!ge || !Me || Pe && !Pe(ee)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(ge.getClassName())) {
          const Pe = "geometries/Geometry_" + Me.uniqueId + ".usda",
            {
              matrix: Be,
              windingOrder: fe,
              convertToRightHanded: Ue
            } = bN(ee);
          if (!(Pe in Ne)) {
            const ee = iN(Me, Ee, fe, Ue);
            Ne[Pe] = dN(ee)
          }
          ge.uniqueId in Fe || (Fe[ge.uniqueId] = ge), Qe += RN(ee, Be)
        } else fe.Tools.Warn("USDZExportAsync does not support this material type: " + ge.getClassName())
      }
      ee.activeCamera && Ee.exportCamera && (Qe += function(ee, Me) {
        const Pe = "Camera_" + ee.uniqueId,
          fe = mN(Be.Matrix.RotationY(Math.PI).multiply(ee.getWorldMatrix()));
        if (ee.mode === De.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${Pe}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${fe}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ee.minZ.toPrecision(Me.precision)}, ${ee.maxZ.toPrecision(Me.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(ee.orthoLeft||1)+Math.abs(ee.orthoRight||1))).toPrecision(Me.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(ee.orthoTop||1)+Math.abs(ee.orthoBottom||1))).toPrecision(Me.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const Be = ee.xd().getAspectRatio(ee),
            Ee = Me.cameraSensorWidth || 35;
          return `def Camera "${Pe}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${fe}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${ee.minZ.toPrecision(Me.precision)}, ${ee.maxZ.toPrecision(Me.precision)})\n\t\t\tfloat focalLength = ${(Ee/(2*Math.tan(.5*ee.fov))).toPrecision(Me.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(Ee*Be).toPrecision(Me.precision)}\n\t\t\tfloat verticalAperture = ${(Ee/Be).toPrecision(Me.precision)}            \n\t\t}\n\t\n\t`
        }
      }(ee.activeCamera, Ee)), Qe += "\n            }\n        }";
      const ge = {};
      Qe += function(ee, Me, Pe) {
        const Be = [];
        for (const fe in ee) {
          const Ee = ee[fe];
          Be.push(DN(Ee, Me, Pe))
        }
        return `\n    def "Materials"\n{\n${Be.join("")}\n}\n\n`
      }(Fe, ge, Ee), Qe += "\n    }", Ne[Ee.modelFileName] = fflate.strToU8(Qe);
      for (const Be in ge) {
        const {
          texture: ee,
          ext: Me,
          mimeType: Pe
        } = ge[Be], fe = await RP(ee);
        if (fe && rN(fe.mimeType) && fe.mimeType === Pe) Ne[`textures/Texture_${Be}.${Me}`] = new Uint8Array(fe.data);
        else {
          const fe = ee.getSize(),
            Ee = await (0, Se.f)(ee),
            Qe = await be.DumpTools.DumpDataAsync(fe.width, fe.height, Ee, Pe, void 0, !1, !0);
          Ne[`textures/Texture_${Be}.${Me}`] = new Uint8Array(Qe).slice()
        }
      }
      let Ue = 0;
      for (const Be in Ne) {
        const ee = Ne[Be];
        if (!ee) continue;
        Ue += 34 + Be.length;
        const Me = 63 & Ue;
        if (4 !== Me) {
          const Pe = new Uint8Array(64 - Me);
          Ne[Be] = [ee, {
            extra: {
              12345: Pe
            }
          }]
        }
        Ue = ee.length
      }
      return fflate.zipSync(Ne, {
        level: 0
      })
    }
    var nN = Pe(43901);
    class AN {
      static Export(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (!ee || 0 === ee.bones.length) throw new Error("Invalid or empty skeleton provided");
        let Be = Me;
        Me && 0 !== Me.length || (Be = ee.animations.map((ee => ee.name)));
        let fe = null;
        for (const ge of Be) {
          const Me = ee.getAnimationRange(ge);
          Me && (fe = fe ? new nN.e("animation-range", Math.min(fe.from, Me.from), Math.max(fe.to, Me.to)) : Me)
        }
        if (!fe && (ee.animations.length > 0 && (fe = ee.getAnimationRange(ee.animations[0].name)), !fe)) throw new Error("No animation range found in skeleton");
        const Ee = Pe || 1 / (ee.animations[0]?.framePerSecond || 30),
          Ne = this._BuildBoneHierarchy(ee, Be);
        let Qe = 0;
        for (const ge of Ne) ge.positionKeys.length > 0 && (Qe = Math.max(Qe, ge.positionKeys.length)), ge.rotationKeys.length > 0 && (Qe = Math.max(Qe, ge.rotationKeys.length));
        0 === Qe && (Qe = Math.floor((fe.to - fe.from) / Ee) + 1);
        let Fe = "";
        return Fe += "HIERARCHY\n", Fe += this._ExportHierarchy(Ne, 0), Fe += "MOTION\n", Fe += `Frames: ${Qe}\n`, Fe += `Frame Time: ${Ee.toFixed(6)}\n`, Fe += this._ExportMotionData(Ne, Qe, 0, Be), Fe
      }
      static _BuildBoneHierarchy(ee, Me) {
        const Pe = new Map,
          Be = [];
        for (const fe of ee.bones) {
          const ee = {
            bone: fe,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          Pe.set(fe, ee)
        }
        for (const fe of ee.bones) {
          const ee = Pe.get(fe);
          if (fe.animations.length > 0)
            for (const Pe of fe.animations) Me.includes(Pe.name) && ("position" === Pe.targetProperty ? (ee.hasPositionChannels = !0, ee.positionKeys.push(...Pe.getKeys())) : "rotationQuaternion" === Pe.targetProperty && (ee.hasRotationChannels = !0, ee.rotationKeys.push(...Pe.getKeys())));
          if (fe.getParent()) {
            const Me = Pe.get(fe.getParent());
            Me && Me.children.push(ee)
          } else Be.push(ee)
        }
        return Be
      }
      static _ExportHierarchy(ee, Me) {
        let Pe = "";
        const Be = "    ".repeat(Me);
        for (const fe of ee) {
          const ee = fe.bone;
          if (this._IsEndSite(fe)) {
            Pe += `${Be}End Site\n`, Pe += `${Be}{\n`;
            const Me = this._GetBoneOffset(ee);
            Pe += `${Be}    OFFSET ${Me.x.toFixed(6)} ${Me.y.toFixed(6)} ${Me.z.toFixed(6)}\n`, Pe += `${Be}}\n`
          } else {
            Pe += `${0===Me?"ROOT":`${Be}JOINT`} ${ee.name}\n`, Pe += `${Be}{\n`;
            const Ee = this._GetBoneOffset(ee);
            Pe += `${Be}    OFFSET ${Ee.x.toFixed(6)} ${Ee.y.toFixed(6)} ${Ee.z.toFixed(6)}\n`;
            const Ne = [];
            fe.hasPositionChannels && Ne.push("Xposition", "Yposition", "Zposition"), fe.hasRotationChannels && Ne.push("Zrotation", "Xrotation", "Yrotation"), Ne.length > 0 && (Pe += `${Be}    CHANNELS ${Ne.length} ${Ne.join(" ")}\n`), fe.children.length > 0 && (Pe += this._ExportHierarchy(fe.children, Me + 1)), Pe += `${Be}}\n`
          }
        }
        return Pe
      }
      static _IsEndSite(ee) {
        return 0 === ee.children.length
      }
      static _GetBoneOffset(ee) {
        try {
          if (!ee.getParent()) return ee.getRestMatrix().getTranslation();
          return ee.getLocalMatrix().getTranslation()
        } catch (Me) {
          return Be.qd.Zero()
        }
      }
      static _ExportMotionData(ee, Me, Pe, Be) {
        let fe = "";
        for (let Ee = 0; Ee < Me; Ee++) {
          const Me = [];
          this._CollectFrameValues(ee, Ee + Pe, Me, Be), fe += Me.map((ee => ee.toFixed(6))).join(" ") + "\n"
        }
        return fe
      }
      static _CollectFrameValues(ee, Me, Pe, Be) {
        for (const fe of ee)
          if (!this._IsEndSite(fe)) {
            if (fe.hasPositionChannels) {
              const ee = this._GetPositionAtFrameIndex(fe.positionKeys, Me);
              Pe.push(ee.x, ee.y, ee.z)
            }
            if (fe.hasRotationChannels) {
              const ee = this._GetRotationAtFrameIndex(fe.rotationKeys, Me),
                Be = this._QuaternionToEuler(ee);
              Pe.push(Be.z, Be.x, Be.y)
            }
            fe.children.length > 0 && this._CollectFrameValues(fe.children, Me, Pe, Be)
          }
      }
      static _GetPositionAtFrameIndex(ee, Me) {
        if (0 === ee.length) return Be.qd.Zero();
        return ee[Math.max(0, Math.min(Me, ee.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(ee, Me) {
        if (0 === ee.length) return Be.Quaternion.Identity();
        return ee[Math.max(0, Math.min(Me, ee.length - 1))].value.clone()
      }
      static _QuaternionToEuler(ee) {
        const Me = new Be.Matrix;
        ee.toRotationMatrix(Me);
        const Pe = Me.m;
        let Ee, Ne, Qe;
        const Fe = Math.sqrt(Pe[0] * Pe[0] + Pe[1] * Pe[1]);
        return Fe > XP.e ? (Ee = Math.atan2(Pe[6], Pe[10]), Ne = Math.atan2(-Pe[2], Fe), Qe = Math.atan2(Pe[1], Pe[0])) : (Ee = Math.atan2(-Pe[9], Pe[5]), Ne = Math.atan2(-Pe[2], Fe), Qe = 0), new Be.qd(fe.Tools.ToDegrees(Ee), fe.Tools.ToDegrees(Ne), fe.Tools.ToDegrees(Qe))
      }
    }

    function aN(ee) {
      return "string" === typeof ee?.name
    }
    const oN = Symbol("__xml:meta$__"),
      wN = Symbol("__xml:name$__");

    function JN(ee, Me) {
      Object.prototype.hasOwnProperty.call(ee.metadata, oN) || (ee.metadata[oN] = []), ee.metadata[oN].push(Me)
    }

    function XN(ee) {
      return (Me, Pe) => {
        Me[wN] = ee
      }
    }

    function lN() {
      return (ee, Me) => JN(Me, {
        kind: "none",
        prop: String(Me.name),
        ignore: !0
      })
    }

    function GN(ee) {
      return (Me, Pe) => JN(Pe, {
        kind: "attr",
        prop: String(Pe.name),
        ...ee
      })
    }

    function VN(ee) {
      return (Me, Pe) => JN(Pe, {
        kind: "elem",
        prop: String(Pe.name),
        ...ee
      })
    }

    function yN(ee) {
      const Me = "function" === typeof ee ? ee : ee?.constructor,
        Pe = Me?.[Symbol.metadata];
      if (!Pe) return [];
      const Be = [];
      let fe = Pe;
      for (; fe;) Object.prototype.hasOwnProperty.call(fe, oN) && Be.push(...fe[oN]), fe = Object.getPrototypeOf(fe);
      return Be
    }

    function LN(ee) {
      const Me = ee?.constructor?.[wN];
      return Me || void 0
    }

    function CN(ee) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(ee)
    }

    function WN(ee) {
      if (aN(ee)) return ee;
      const Me = (ee ?? "").trim();
      if (!Me) return {
        name: ""
      };
      const Pe = Me.indexOf(":");
      if (-1 === Pe) return {
        name: Me
      };
      if (-1 !== Me.indexOf(":", Pe + 1)) return {
        name: Me
      };
      const Be = Me.slice(0, Pe),
        fe = Me.slice(Pe + 1);
      return CN(Be) && CN(fe) ? {
        ns: Be,
        name: fe
      } : {
        name: Me
      }
    }

    function YN(ee, Me) {
      return Me ? `${Me}:${ee}` : ee
    }
    const TN = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      xN = Object.freeze({
        number: TN
      });

    function HN(ee) {
      const Me = ee?.eps ?? TN.eps;
      return {
        eps: Me,
        maxDecimalsCap: ee?.maxDecimalsCap ?? TN.maxDecimalsCap,
        trimTrailingZeros: ee?.trimTrailingZeros ?? TN.trimTrailingZeros,
        fixedDecimals: ee?.fixedDecimals,
        allowScientific: ee?.allowScientific ?? TN.allowScientific,
        snapNearZero: ee?.snapNearZero ?? TN.snapNearZero,
        zeroThreshold: ee?.zeroThreshold ?? Me,
        perAttributeEps: ee?.perAttributeEps
      }
    }

    function qN(ee) {
      return {
        number: HN(ee?.number)
      }
    }
    class zN {
      constructor(ee) {
        if (this.o = ee, this._o = ee.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(ee) {
        if (!Number.isFinite(ee)) throw new Error(`Cannot format non-finite number: ${ee}`);
        const Me = this._o,
          Pe = this._clampInt(Me.maxDecimalsCap ?? 15, 0, 20),
          Be = Me.trimTrailingZeros ?? !0,
          fe = Me.snapNearZero ?? !0,
          Ee = Me.zeroThreshold ?? Me.eps,
          Ne = 1 / Me.eps;
        let Qe, Fe = Math.round(ee * Ne) / Ne;
        if (Object.is(Fe, -0) && (Fe = 0), fe && Math.abs(Fe) <= Ee && (Fe = 0), Qe = void 0 !== Me.fixedDecimals ? this._clampInt(Me.fixedDecimals, 0, Pe) : this._clampInt(Math.ceil(-Math.log10(Me.eps)), 0, Pe), Me.allowScientific, 0 === Qe) return String(Math.trunc(Fe));
        let ge = Fe.toFixed(Qe);
        if (Be && void 0 === Me.fixedDecimals && (ge = ge.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(ge)) throw new Error(`Scientific notation not allowed in XML output: ${ge}`);
        return ge
      }
      _clampInt(ee, Me, Pe) {
        return Number.isFinite(ee) ? (ee = Math.trunc(ee), Math.max(Me, Math.min(Pe, ee))) : Me
      }
    }

    function pN(ee) {
      return ee instanceof Date
    }

    function cN(ee) {
      return "string" === typeof ee
    }

    function jN(ee) {
      return "string" === typeof ee || "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || pN(ee)
    }

    function sN(ee) {
      return "number" === typeof ee || "boolean" === typeof ee || "bigint" === typeof ee || pN(ee)
    }
    class hN {
      constructor(ee, Me) {
        this._ns = new Map, this._prefixCount = 0, this._builder = ee, this._format = qN(Me), this._nFmt = new zN(this._format)
      }
      withNamespace() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        for (const Be of Me) this._assignNamespace(Be);
        return this
      }
      serialize(ee, Me) {
        if (!(Me = Me ?? LN(ee))) throw new Error("can not find name for given object");
        const Pe = WN(Me);
        Pe.ns && this._assignNamespace(Pe.ns, "xmlns"), this._gatherNamespaces(ee, new WeakSet);
        const Be = this._builder.ele(null, Pe.name);
        for (const [fe, Ee] of Array.from(this._ns.entries())) Be.att("xmlns", Ee, fe);
        this._writeObjectContent(Be, ee, (new WeakSet).add(ee)), this._builder.end()
      }
      _writeObject(ee, Me, Pe) {
        if (Pe.has(Me)) return;
        if (Pe.add(Me), Array.isArray(Me)) {
          for (const Be of Me) sN(Be) || (cN(Be) ? this._builder.text(Be) : this._writeObject(ee, Be, Pe));
          return
        }
        const Be = LN(Me);
        if (!Be) return;
        const fe = WN(Be),
          Ee = this._getPrefix(fe),
          Ne = YN(fe.name, Ee);
        ee.ele(null, Ne), this._writeObjectContent(ee, Me, Pe), this._builder.end()
      }
      _getPrefix(ee) {
        if (ee.ns) {
          const Me = this._ns.get(ee.ns.toLowerCase());
          if ("xmlns" !== Me) return Me
        }
      }
      _writeObjectContent(ee, Me, Pe) {
        const Be = yN(Me) ?? [],
          fe = new Map;
        for (const Ne of Be) {
          const ee = fe.get(Ne.prop) ?? [];
          ee.push(Ne), fe.set(Ne.prop, ee)
        }
        const Ee = Object.keys(Me).sort(((ee, Me) => {
          const Pe = (fe.get(ee) ?? []).some((ee => "attr" === ee.kind));
          return Pe === (fe.get(Me) ?? []).some((ee => "attr" === ee.kind)) ? 0 : Pe ? -1 : 1
        }));
        for (const Ne of Ee) {
          const Be = Me[Ne];
          if (null === Be || void 0 === Be) continue;
          const Ee = fe.get(Ne);
          if (Ee) {
            if (Ee.some((ee => !0 === ee.ignore || "none" === ee.kind))) continue;
            for (const Me of Ee) {
              const Pe = Me.name ?? Me.prop.toLowerCase();
              if (Pe) switch (Me.kind) {
                case "attr": {
                  let fe = null;
                  if ("number" === typeof Be && this._nFmt && (fe = this._nFmt.toString(Be)), Me.formatter) {
                    fe = new Me.formatter(this._format).toString(Be)
                  }
                  if (fe = fe ?? Be.toString(), fe) {
                    const Me = WN(Pe),
                      Be = this._getPrefix(Me),
                      Ee = YN(Me.name, Be);
                    ee.att(null, Ee, fe)
                  }
                  break
                }
              }
            }
          } else sN(Be) || (cN(Be) ? this._builder.text(Be) : this._writeObject(ee, Be, Pe))
        }
      }
      _gatherNamespaces(ee, Me) {
        if (Me.has(ee)) return;
        if (Me.add(ee), Array.isArray(ee)) {
          for (const Pe of ee) jN(Pe) || this._gatherNamespaces(Pe, Me);
          return
        }
        const Pe = LN(ee);
        Pe && this._assignNamespace(Pe);
        const Be = yN(ee) ?? [],
          fe = new Map;
        for (const Ne of Be) {
          const ee = fe.get(Ne.prop) ?? [];
          ee.push(Ne), fe.set(Ne.prop, ee)
        }
        const Ee = [];
        for (const Ne of Object.keys(ee)) {
          const Me = ee[Ne];
          if (null === Me || void 0 === Me) continue;
          const Pe = fe.get(Ne);
          if (Pe) {
            if (Pe.some((ee => !0 === ee.ignore || "none" === ee.kind))) continue;
            for (const ee of Pe) ee.name && this._assignNamespace(ee.name)
          }
          Ee.push(Me)
        }
        for (const Ne of Ee) jN(Ne) || this._gatherNamespaces(Ne, Me)
      }
      _assignNamespace(ee, Me) {
        const Pe = WN(ee);
        if (Pe?.ns) {
          const ee = Pe.ns.toLowerCase();
          this._ns.get(ee) || this._ns.set(ee, Me ?? this._buildNsPrefix(ee))
        } else if ("xmlns" === Me) {
          const ee = Pe.name.toLowerCase();
          this._ns.get(ee) || this._ns.set(ee, Me ?? this._buildNsPrefix(ee))
        }
      }
      _buildNsPrefix(ee) {
        let Me, Pe = !1;
        do {
          Me = "ns" + this._prefixCount++;
          for (const ee of Array.from(this._ns.values()))
            if (ee === Me) {
              Pe = !0;
              break
            }
        } while (Pe);
        return Me
      }
    }
    class tN {}
    var eQ;
    tN.OpenTag = "<", tN.CloseTag = ">", tN.Slash = "/", tN.Question = "?", tN.Quote = '"', tN.Equal = "=", tN.Space = " ", tN.Semicolon = ":", tN.Dec = "<?xml", tN.Xml = "xml", tN.Xmlns = "xmlns", tN.Xsi = "xsi", tN.VersionKeyword = "version", tN.EncodingKeyword = "encoding", tN.StandaloneKeyword = "standalone",
      function(ee) {
        ee[ee.Declaration = 0] = "Declaration", ee[ee.Tag = 1] = "Tag", ee[ee.Attribute = 2] = "Attribute", ee[ee.Text = 3] = "Text"
      }(eQ || (eQ = {}));
    class MQ {
      constructor(ee) {
        this._ctxStack = [], this._d = 0, this._w = ee
      }
      dec(ee, Me, Pe) {
        return this._w.write(tN.Dec), this._writeAttStr(tN.VersionKeyword, ee), Me && this._writeAttStr(tN.EncodingKeyword, Me), void 0 !== Pe && this._writeAttStr(tN.StandaloneKeyword, Pe ? "yes" : "no"), this._w.write(tN.Question, tN.CloseTag), this
      }
      att(ee, Me, Pe) {
        const Be = this._peekContext();
        if (!Be) throw new Error("att() without open element");
        if (Be.closed) throw new Error(`att() after start tag closed for <${Be.name}>`);
        if (this._isXmlnsDecl(ee, Me)) {
          if (Me === tN.Xmlns) Be.defaultNs = Pe, this._registerNamespace(Be, "", Pe), this._writeAttStr(tN.Xmlns, Pe);
          else if (ee) this._registerNamespace(Be, Me, Pe), this._writeAttStr(`${ee}:${Me}`, Pe);
          else {
            const ee = Me.slice(6);
            this._registerNamespace(Be, ee, Pe), this._writeAttStr(Me, Pe)
          }
          return Be.lastToken = eQ.Attribute, this
        }
        let fe = Me;
        if (ee) {
          fe = `${this._ensurePrefixDeclared(Be,ee)}:${Me}`
        }
        return Be.lastToken = eQ.Attribute, this._writeAttStr(fe, Pe), this
      }
      ele(ee, Me) {
        const Pe = this._peekContext();
        Pe && this._closeOpenTagIfNeeded(Pe);
        let Be = Me;
        if (ee) {
          Be = `${this._lookupPrefix(ee)??ee}:${Me}`
        }
        return this._pushContext(Be, ++this._d), this._w.write(tN.OpenTag, Be), this
      }
      text(ee) {
        const Me = this._peekContext();
        if (!Me) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(Me), Me.lastToken = eQ.Text, this._w.write(this._escText(ee)), this
      }
      end() {
        const ee = this._popContext();
        return ee && (this._d--, ee.closed ? this._w.write(tN.OpenTag, tN.Slash, ee.name, tN.CloseTag) : this._w.write(tN.Slash, tN.CloseTag)), this
      }
      _pushContext(ee, Me) {
        const Pe = new MQ.Context(ee, Me);
        return this._ctxStack.push(Pe), Pe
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
      _writeAttStr(ee, Me) {
        this._w.write(tN.Space, ee, tN.Equal, tN.Quote, this._escAttr(Me), tN.Quote)
      }
      _lookupPrefix(ee) {
        let Me = this._ctxStack.length - 1;
        if (Me >= 0)
          do {
            const Pe = this._ctxStack[Me--],
              Be = Pe.ns2prefix?.get(ee);
            if (Be) return Be
          } while (Me >= 0)
      }
      _escText(ee) {
        return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(ee) {
        return this._escText(ee).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(ee, Me) {
        if (ee) return ee === tN.Xmlns;
        const Pe = Me.length,
          Be = tN.Xmlns.length;
        return Pe >= Be && (Me.startsWith(tN.Xmlns) && (Me.length == Be || Me[Be] == tN.Semicolon))
      }
      _registerNamespace(ee, Me, Pe) {
        if (Me === tN.Xml || Me === tN.Xmlns) throw new Error(`reserved prefix '${Me}'`);
        const Be = ee.prefix2ns.get(Me);
        if (Be && Be !== Pe) throw new Error(`prefix '${Me}' already bound to a different namespace`);
        ee.ns2prefix.get(Pe) || ee.ns2prefix.set(Pe, Me), ee.prefix2ns.set(Me, Pe)
      }
      _allocPrefix(ee) {
        let Me = 1;
        for (;;) {
          const Pe = "ns" + Me++;
          if (!ee.prefix2ns.has(Pe)) return Pe
        }
      }
      _ensurePrefixDeclared(ee, Me) {
        const Pe = this._lookupPrefix(Me);
        if (Pe) return Pe;
        if (ee.closed) throw new Error(`can not declare namespace after start tag closed for <${ee.name}>`);
        const Be = this._allocPrefix(ee);
        return this._writeAttStr(`${tN.Xmlns}:${Be}`, Me), this._registerNamespace(ee, Be, Me), Be
      }
      _closeOpenTagIfNeeded(ee) {
        ee.closed || (this._w.write(tN.CloseTag), ee.closed = !0)
      }
    }
    MQ.Context = class {
      constructor(ee, Me) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = ee, this.depth = Me
      }
    };
    class PQ {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        if (0 === Me.length) return this;
        const Be = Me.join("");
        return this._chunks.push(Be), this.count += Be.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class BQ {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = ee, this._opts = Me, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        if (0 === Me.length) return this;
        const Be = Me.join("");
        if (0 === Be.length) return this;
        this._pending += Be, this._pendingChars += Be.length;
        const fe = this._opts.flushChars ?? 65536;
        return this._pendingChars >= fe && this.flush(), this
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
    const fQ = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      EQ = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var NQ, QQ;
    ! function(ee) {
      ee.micron = "micron", ee.millimeter = "millimeter", ee.centimeter = "centimeter", ee.inch = "inch", ee.foot = "foot", ee.meter = "meter"
    }(NQ || (NQ = {})),
    function(ee) {
      ee.model = "model", ee.solidsupport = "solidsupport", ee.support = "support", ee.surface = "surface", ee.other = "other"
    }(QQ || (QQ = {}));
    const FQ = "http://schemas.openxmlformats.org/package/2006/content-types",
      gQ = "http://schemas.openxmlformats.org/package/2006/relationships";
    var UQ;
    ! function(ee) {
      ee.Relationships = "application/vnd.openxmlformats-package.relationships+xml", ee.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", ee.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", ee.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", ee.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", ee.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", ee.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", ee.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", ee.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", ee.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", ee.Png = "image/png", ee.Jpeg = "image/jpeg", ee.Tiff = "image/tiff", ee.Xml = "application/xml"
    }(UQ || (UQ = {}));
    const KQ = "_rels/",
      kQ = "3D/",
      iQ = "3dmodel.model",
      dQ = ".rels",
      mQ = "[Content_Types].xml";
    class OQ {
      static IsKnown(ee) {
        return OQ.Known.has(ee)
      }
      static IsThreeDimModel(ee) {
        return ee === OQ.ThreeDimModel
      }
    }
    OQ.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", OQ.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", OQ.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", OQ.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", OQ.Known = new Set([OQ.ThreeDimModel, OQ.Thumbnail, OQ.PrintTicket, OQ.MustPreserve]);
    let RQ = (() => {
        let ee, Me, Pe = [XN({
            ns: FQ,
            name: "Types"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfContentTypes"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      uQ = (() => {
        let ee, Me, Pe, Be, fe = [XN({
            ns: FQ,
            name: "Default"
          })],
          Ee = [],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [];
        Me = class {
          constructor(ee, Me) {
            this.ext = (0, ve.m)(this, Ne, void 0), this.ct = ((0, ve.m)(this, Qe), (0, ve.m)(this, Fe, void 0)), (0, ve.m)(this, ge), this.ext = ee, this.ct = Me
          }
        };
        return (0, ve.n)(Me, "ThreeMfContentType"), (() => {
          const Ue = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: {
              ns: FQ,
              name: "Extension"
            }
          })], Be = [GN({
            name: {
              ns: FQ,
              name: "ContentType"
            }
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: ee => "ext" in ee,
              get: ee => ee.ext,
              set: (ee, Me) => {
                ee.ext = Me
              }
            },
            metadata: Ue
          }, Ne, Qe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: ee => "ct" in ee,
              get: ee => ee.ct,
              set: (ee, Me) => {
                ee.ct = Me
              }
            },
            metadata: Ue
          }, Fe, ge), (0, ve.j)(null, ee = {
            value: Me
          }, fe, {
            kind: "class",
            name: Me.name,
            metadata: Ue
          }, null, Ee), Me = ee.value, Ue && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ue
          }), (0, ve.m)(Me, Ee)
        })(), Me
      })(),
      ZQ = (() => {
        let ee, Me, Pe = [XN({
            ns: gQ,
            name: "Relationships"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.items = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfRelationships"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      SQ = (() => {
        let ee, Me, Pe, Be, fe, Ee = [XN({
            ns: gQ,
            name: "Relationship"
          })],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        Me = class {
          constructor(ee, Me, Pe) {
            this.id = (0, ve.m)(this, Qe, void 0), this.type = ((0, ve.m)(this, Fe), (0, ve.m)(this, ge, void 0)), this.target = ((0, ve.m)(this, Ue), (0, ve.m)(this, Ke, void 0)), (0, ve.m)(this, ke), this.id = ee, this.type = Me, this.target = Pe
          }
        };
        return (0, ve.n)(Me, "ThreeMfRelationship"), (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "Id"
          })], Be = [GN({
            name: "Type"
          })], fe = [GN({
            name: "Target"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Me) => {
                ee.id = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Me) => {
                ee.type = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: ee => "target" in ee,
              get: ee => ee.target,
              set: (ee, Me) => {
                ee.target = Me
              }
            },
            metadata: ie
          }, Ke, ke), (0, ve.j)(null, ee = {
            value: Me
          }, Ee, {
            kind: "class",
            name: Me.name,
            metadata: ie
          }, null, Ne), Me = ee.value, ie && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          }), (0, ve.m)(Me, Ne)
        })(), Me
      })();
    class rQ {
      constructor(ee, Me, Pe) {
        this.contentTypes = ee, this.relationships = Me, this.model = Pe
      }
    }
    class IQ {
      static Zero() {
        return new IQ([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(ee) {
        this.values = ee
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class DQ {
      constructor(ee) {
        this.o = ee, this._f = new zN(ee)
      }
      toString(ee) {
        return ee.values.map((ee => this._f.toString(ee))).join(" ")
      }
    }
    let bQ = (() => {
        let ee, Me, Pe, Be, fe, Ee = [XN({
            ns: fQ,
            name: "model"
          })],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        Me = class {
          constructor() {
            this.unit = (0, ve.m)(this, Qe, NQ.millimeter), this.requiredextensions = ((0, ve.m)(this, Fe), (0, ve.m)(this, ge, void 0)), this.recommendedextensions = ((0, ve.m)(this, Ue), (0, ve.m)(this, Ke, void 0)), this.metadata = (0, ve.m)(this, ke)
          }
        };
        return (0, ve.n)(Me, "ThreeMfModel"), (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "unit"
          })], Be = [GN({
            name: "requiredextensions"
          })], fe = [GN({
            name: "recommendedextensions"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: ee => "unit" in ee,
              get: ee => ee.unit,
              set: (ee, Me) => {
                ee.unit = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "requiredextensions" in ee,
              get: ee => ee.requiredextensions,
              set: (ee, Me) => {
                ee.requiredextensions = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: ee => "recommendedextensions" in ee,
              get: ee => ee.recommendedextensions,
              set: (ee, Me) => {
                ee.recommendedextensions = Me
              }
            },
            metadata: ie
          }, Ke, ke), (0, ve.j)(null, ee = {
            value: Me
          }, Ee, {
            kind: "class",
            name: Me.name,
            metadata: ie
          }, null, Ne), Me = ee.value, ie && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          })
        })(), Me.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, ve.m)(Me, Ne), Me
      })(),
      vQ = (() => {
        let ee, Me, Pe, Be, fe, Ee = [XN({
            ns: fQ,
            name: "meta"
          })],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        Me = class {
          constructor(ee, Me, Pe, Be) {
            this.name = (0, ve.m)(this, Qe, void 0), this.preserve = ((0, ve.m)(this, Fe), (0, ve.m)(this, ge, void 0)), this.type = ((0, ve.m)(this, Ue), (0, ve.m)(this, Ke, void 0)), this.value = (0, ve.m)(this, ke), this.name = ee, this.value = Me, this.preserve = Pe, this.type = Be
          }
        };
        return (0, ve.n)(Me, "ThreeMfMeta"), (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "name"
          })], Be = [GN({
            name: "preserve"
          })], fe = [GN({
            name: "type"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Me) => {
                ee.name = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: ee => "preserve" in ee,
              get: ee => ee.preserve,
              set: (ee, Me) => {
                ee.preserve = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Me) => {
                ee.type = Me
              }
            },
            metadata: ie
          }, Ke, ke), (0, ve.j)(null, ee = {
            value: Me
          }, Ee, {
            kind: "class",
            name: Me.name,
            metadata: ie
          }, null, Ne), Me = ee.value, ie && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          }), (0, ve.m)(Me, Ne)
        })(), Me
      })(),
      nQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "metadatagroup"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfMetadataGroup"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      AQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "resources"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.object = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfResources"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      aQ = (() => {
        let ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge = [XN({
            ns: fQ,
            name: "object"
          })],
          Ue = [],
          Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [],
          Re = [],
          ue = [],
          Ze = [],
          Se = [],
          re = [],
          Ie = [],
          De = [],
          be = [];
        Me = class {
          constructor(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QQ.model;
            this.id = (0, ve.m)(this, Ke, void 0), this.type = ((0, ve.m)(this, ke), (0, ve.m)(this, ie, void 0)), this.thumbnail = ((0, ve.m)(this, de), (0, ve.m)(this, me, void 0)), this.partnumber = ((0, ve.m)(this, Oe), (0, ve.m)(this, Re, void 0)), this.name = ((0, ve.m)(this, ue), (0, ve.m)(this, Ze, void 0)), this.pid = ((0, ve.m)(this, Se), (0, ve.m)(this, re, void 0)), this.pindex = ((0, ve.m)(this, Ie), (0, ve.m)(this, De, void 0)), this.metadatagroup = (0, ve.m)(this, be), this.id = ee, this.type = Me
          }
        };
        return (0, ve.n)(Me, "ThreeMfObject"), (() => {
          const ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "id"
          })], Be = [GN({
            name: "type"
          })], fe = [GN({
            name: "thumbnail"
          })], Ee = [GN({
            name: "partnumber"
          })], Ne = [GN({
            name: "name"
          })], Qe = [GN({
            name: "pid"
          })], Fe = [GN({
            name: "pindex"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Me) => {
                ee.id = Me
              }
            },
            metadata: ne
          }, Ke, ke), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: ee => "type" in ee,
              get: ee => ee.type,
              set: (ee, Me) => {
                ee.type = Me
              }
            },
            metadata: ne
          }, ie, de), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: ee => "thumbnail" in ee,
              get: ee => ee.thumbnail,
              set: (ee, Me) => {
                ee.thumbnail = Me
              }
            },
            metadata: ne
          }, me, Oe), (0, ve.j)(null, null, Ee, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "partnumber" in ee,
              get: ee => ee.partnumber,
              set: (ee, Me) => {
                ee.partnumber = Me
              }
            },
            metadata: ne
          }, Re, ue), (0, ve.j)(null, null, Ne, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Me) => {
                ee.name = Me
              }
            },
            metadata: ne
          }, Ze, Se), (0, ve.j)(null, null, Qe, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ee => "pid" in ee,
              get: ee => ee.pid,
              set: (ee, Me) => {
                ee.pid = Me
              }
            },
            metadata: ne
          }, re, Ie), (0, ve.j)(null, null, Fe, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: ee => "pindex" in ee,
              get: ee => ee.pindex,
              set: (ee, Me) => {
                ee.pindex = Me
              }
            },
            metadata: ne
          }, De, be), (0, ve.j)(null, ee = {
            value: Me
          }, ge, {
            kind: "class",
            name: Me.name,
            metadata: ne
          }, null, Ue), Me = ee.value, ne && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ne
          }), (0, ve.m)(Me, Ue)
        })(), Me
      })(),
      oQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "mesh"
          })],
          Be = [];
        Me = class {
          constructor(ee, Me) {
            this.vertices = ee ?? new wQ, this.triangles = Me ?? new XQ
          }
        };
        return (0, ve.n)(Me, "ThreeMfMesh"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      wQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "vertices"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfVertices"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      JQ = (() => {
        let ee, Me, Pe, Be, fe, Ee = [XN({
            ns: fQ,
            name: "vertex"
          })],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        Me = class {
          constructor() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, ve.m)(this, Qe, void 0), this.y = ((0, ve.m)(this, Fe), (0, ve.m)(this, ge, void 0)), this.z = ((0, ve.m)(this, Ue), (0, ve.m)(this, Ke, void 0)), (0, ve.m)(this, ke), this.x = ee, this.y = Me, this.z = Pe
          }
        };
        return (0, ve.n)(Me, "ThreeMfVertex"), (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "x"
          })], Be = [GN({
            name: "y"
          })], fe = [GN({
            name: "z"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: ee => "x" in ee,
              get: ee => ee.x,
              set: (ee, Me) => {
                ee.x = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: ee => "y" in ee,
              get: ee => ee.y,
              set: (ee, Me) => {
                ee.y = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: ee => "z" in ee,
              get: ee => ee.z,
              set: (ee, Me) => {
                ee.z = Me
              }
            },
            metadata: ie
          }, Ke, ke), (0, ve.j)(null, ee = {
            value: Me
          }, Ee, {
            kind: "class",
            name: Me.name,
            metadata: ie
          }, null, Ne), Me = ee.value, ie && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          }), (0, ve.m)(Me, Ne)
        })(), Me
      })(),
      XQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "triangles"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfTriangles"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      lQ = (() => {
        let ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge = [XN({
            ns: fQ,
            name: "triangle"
          })],
          Ue = [],
          Ke = [],
          ke = [],
          ie = [],
          de = [],
          me = [],
          Oe = [],
          Re = [],
          ue = [],
          Ze = [],
          Se = [],
          re = [],
          Ie = [],
          De = [],
          be = [];
        Me = class {
          constructor(ee, Me, Pe) {
            this.v1 = (0, ve.m)(this, Ke, void 0), this.v2 = ((0, ve.m)(this, ke), (0, ve.m)(this, ie, void 0)), this.v3 = ((0, ve.m)(this, de), (0, ve.m)(this, me, void 0)), this.p1 = ((0, ve.m)(this, Oe), (0, ve.m)(this, Re, void 0)), this.p2 = ((0, ve.m)(this, ue), (0, ve.m)(this, Ze, void 0)), this.p3 = ((0, ve.m)(this, Se), (0, ve.m)(this, re, void 0)), this.pid = ((0, ve.m)(this, Ie), (0, ve.m)(this, De, void 0)), (0, ve.m)(this, be), this.v1 = ee, this.v2 = Me, this.v3 = Pe
          }
        };
        return (0, ve.n)(Me, "ThreeMfTriangle"), (() => {
          const ne = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "v1"
          })], Be = [GN({
            name: "v2"
          })], fe = [GN({
            name: "v3"
          })], Ee = [GN({
            name: "p1"
          })], Ne = [GN({
            name: "p2"
          })], Qe = [GN({
            name: "p3"
          })], Fe = [GN({
            name: "pid"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: ee => "v1" in ee,
              get: ee => ee.v1,
              set: (ee, Me) => {
                ee.v1 = Me
              }
            },
            metadata: ne
          }, Ke, ke), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: ee => "v2" in ee,
              get: ee => ee.v2,
              set: (ee, Me) => {
                ee.v2 = Me
              }
            },
            metadata: ne
          }, ie, de), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: ee => "v3" in ee,
              get: ee => ee.v3,
              set: (ee, Me) => {
                ee.v3 = Me
              }
            },
            metadata: ne
          }, me, Oe), (0, ve.j)(null, null, Ee, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: ee => "p1" in ee,
              get: ee => ee.p1,
              set: (ee, Me) => {
                ee.p1 = Me
              }
            },
            metadata: ne
          }, Re, ue), (0, ve.j)(null, null, Ne, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: ee => "p2" in ee,
              get: ee => ee.p2,
              set: (ee, Me) => {
                ee.p2 = Me
              }
            },
            metadata: ne
          }, Ze, Se), (0, ve.j)(null, null, Qe, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: ee => "p3" in ee,
              get: ee => ee.p3,
              set: (ee, Me) => {
                ee.p3 = Me
              }
            },
            metadata: ne
          }, re, Ie), (0, ve.j)(null, null, Fe, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: ee => "pid" in ee,
              get: ee => ee.pid,
              set: (ee, Me) => {
                ee.pid = Me
              }
            },
            metadata: ne
          }, De, be), (0, ve.j)(null, ee = {
            value: Me
          }, ge, {
            kind: "class",
            name: Me.name,
            metadata: ne
          }, null, Ue), Me = ee.value, ne && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ne
          }), (0, ve.m)(Me, Ue)
        })(), Me
      })(),
      GQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "components"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.component = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfComponents"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      VQ = (() => {
        let ee, Me, Pe, Be, fe = [XN({
            ns: fQ,
            name: "component"
          })],
          Ee = [],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [];
        Me = class {
          constructor(ee, Me) {
            this.objectid = (0, ve.m)(this, Ne, void 0), this.transform = ((0, ve.m)(this, Qe), (0, ve.m)(this, Fe, void 0)), (0, ve.m)(this, ge), this.objectid = ee, this.transform = Me
          }
        };
        return (0, ve.n)(Me, "ThreeMfComponent"), (() => {
          const Ue = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "objectid"
          })], Be = [GN({
            name: "transform",
            formatter: DQ
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ee => "objectid" in ee,
              get: ee => ee.objectid,
              set: (ee, Me) => {
                ee.objectid = Me
              }
            },
            metadata: Ue
          }, Ne, Qe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ee => "transform" in ee,
              get: ee => ee.transform,
              set: (ee, Me) => {
                ee.transform = Me
              }
            },
            metadata: Ue
          }, Fe, ge), (0, ve.j)(null, ee = {
            value: Me
          }, fe, {
            kind: "class",
            name: Me.name,
            metadata: Ue
          }, null, Ee), Me = ee.value, Ue && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ue
          }), (0, ve.m)(Me, Ee)
        })(), Me
      })(),
      yQ = (() => {
        let ee, Me, Pe, Be = [XN({
            ns: fQ,
            name: "basematerials"
          })],
          fe = [],
          Ee = [],
          Ne = [];
        Me = class {
          constructor(ee) {
            this.id = (0, ve.m)(this, Ee, void 0), this.base = ((0, ve.m)(this, Ne), []), this.id = ee
          }
        };
        return (0, ve.n)(Me, "ThreeMfBaseMaterials"), (() => {
          const Qe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "id"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: ee => "id" in ee,
              get: ee => ee.id,
              set: (ee, Me) => {
                ee.id = Me
              }
            },
            metadata: Qe
          }, Ee, Ne), (0, ve.j)(null, ee = {
            value: Me
          }, Be, {
            kind: "class",
            name: Me.name,
            metadata: Qe
          }, null, fe), Me = ee.value, Qe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Qe
          }), (0, ve.m)(Me, fe)
        })(), Me
      })(),
      LQ = (() => {
        let ee, Me, Pe, Be, fe = [XN({
            ns: fQ,
            name: "base"
          })],
          Ee = [],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [];
        Me = class {
          constructor(ee, Me) {
            this.name = (0, ve.m)(this, Ne, void 0), this.displaycolor = ((0, ve.m)(this, Qe), (0, ve.m)(this, Fe, void 0)), (0, ve.m)(this, ge), this.name = ee, this.displaycolor = Me
          }
        };
        return (0, ve.n)(Me, "ThreeMfBase"), (() => {
          const Ue = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "name"
          })], Be = [GN({
            name: "displaycolor"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: ee => "name" in ee,
              get: ee => ee.name,
              set: (ee, Me) => {
                ee.name = Me
              }
            },
            metadata: Ue
          }, Ne, Qe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: ee => "displaycolor" in ee,
              get: ee => ee.displaycolor,
              set: (ee, Me) => {
                ee.displaycolor = Me
              }
            },
            metadata: Ue
          }, Fe, ge), (0, ve.j)(null, ee = {
            value: Me
          }, fe, {
            kind: "class",
            name: Me.name,
            metadata: Ue
          }, null, Ee), Me = ee.value, Ue && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: Ue
          }), (0, ve.m)(Me, Ee)
        })(), Me
      })(),
      CQ = (() => {
        let ee, Me, Pe = [XN({
            ns: fQ,
            name: "build"
          })],
          Be = [];
        Me = class {
          constructor() {
            this.item = []
          }
        };
        return (0, ve.n)(Me, "ThreeMfBuild"), (() => {
          const fe = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, ve.j)(null, ee = {
            value: Me
          }, Pe, {
            kind: "class",
            name: Me.name,
            metadata: fe
          }, null, Be), Me = ee.value, fe && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fe
          }), (0, ve.m)(Me, Be)
        })(), Me
      })(),
      WQ = (() => {
        let ee, Me, Pe, Be, fe, Ee = [XN({
            ns: fQ,
            name: "item"
          })],
          Ne = [],
          Qe = [],
          Fe = [],
          ge = [],
          Ue = [],
          Ke = [],
          ke = [];
        Me = class {
          constructor(ee, Me, Pe) {
            this.objectid = (0, ve.m)(this, Qe, void 0), this.transform = ((0, ve.m)(this, Fe), (0, ve.m)(this, ge, void 0)), this.partnumber = ((0, ve.m)(this, Ue), (0, ve.m)(this, Ke, void 0)), this.metadatagroup = (0, ve.m)(this, ke), this.objectid = ee, this.transform = Me, this.partnumber = Pe
          }
        };
        return (0, ve.n)(Me, "ThreeMfItem"), (() => {
          const ie = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          Pe = [GN({
            name: "objectid"
          })], Be = [GN({
            name: "transform",
            formatter: DQ
          })], fe = [GN({
            name: "partnumber"
          })], (0, ve.j)(null, null, Pe, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: ee => "objectid" in ee,
              get: ee => ee.objectid,
              set: (ee, Me) => {
                ee.objectid = Me
              }
            },
            metadata: ie
          }, Qe, Fe), (0, ve.j)(null, null, Be, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: ee => "transform" in ee,
              get: ee => ee.transform,
              set: (ee, Me) => {
                ee.transform = Me
              }
            },
            metadata: ie
          }, ge, Ue), (0, ve.j)(null, null, fe, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: ee => "partnumber" in ee,
              get: ee => ee.partnumber,
              set: (ee, Me) => {
                ee.partnumber = Me
              }
            },
            metadata: ie
          }, Ke, ke), (0, ve.j)(null, ee = {
            value: Me
          }, Ee, {
            kind: "class",
            name: Me.name,
            metadata: ie
          }, null, Ne), Me = ee.value, ie && Object.defineProperty(Me, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: ie
          }), (0, ve.m)(Me, Ne)
        })(), Me
      })();
    class YQ {
      constructor(ee, Me) {
        this._object = new aQ(ee, Me)
      }
      withName(ee) {
        return this._object.name = ee, this
      }
      withThumbnail(ee) {
        return this._object.thumbnail = ee, this
      }
      withProperty(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = ee, this._object.id = Me, this
      }
      build() {
        return this._object
      }
      reset(ee, Me) {
        this._object = new aQ(ee, Me)
      }
    }
    class TQ extends YQ {
      constructor(ee) {
        super(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QQ.model), this._object.content = new GQ
      }
      withComponent(ee, Me) {
        return this._object.content.component.push(new VQ(ee, Me)), this
      }
    }
    class xQ extends YQ {
      constructor(ee) {
        super(ee, QQ.model)
      }
      withPostProcessHandlers(ee, Me) {
        return this._vh = ee, this._th = Me, this
      }
      withData(ee) {
        return this._object.content = this._buildMesh(ee), this
      }
      withMaterial(ee, Me) {
        return this._object.pid = ee, this._object.pindex = Me, this
      }
      _buildMesh(ee) {
        const Me = this._buildVertices(ee.positions),
          Pe = this._buildTriangle(ee.indices);
        return new oQ(Me, Pe)
      }
      _buildVertices(ee) {
        const Me = new wQ;
        if (ee)
          for (let Pe = 0; Pe < ee.length;) {
            const Be = ee[Pe++],
              fe = ee[Pe++],
              Ee = ee[Pe++];
            let Ne = new JQ(Be, fe, Ee);
            this._vh && (Ne = this._vh(Ne)), Me.vertex.push(Ne)
          }
        return Me
      }
      _buildTriangle(ee) {
        const Me = new XQ;
        if (ee)
          for (let Pe = 0; Pe < ee.length;) {
            const Be = ee[Pe++],
              fe = ee[Pe++],
              Ee = ee[Pe++];
            let Ne = new lQ(Be, fe, Ee);
            this._th && (Ne = this._th(Ne)), Me.triangle.push(Ne)
          }
        return Me
      }
    }
    class HQ {
      constructor(ee) {
        this._m = new yQ(ee)
      }
      withColor(ee, Me) {
        this._m.base = this._m.base ?? [];
        let Pe = this._m.base.find((Me => Me.name.toLowerCase() === ee.toLowerCase()));
        return Pe ? (Pe.displaycolor = this._rgbaToHex(Me), this) : (Pe = new LQ(ee, this._rgbaToHex(Me)), this._m.base.push(Pe), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(ee) {
        const Me = ee => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(ee, 1 / 2.2)))),
          Pe = Me(ee.r).toString(16).padStart(2, "0").toUpperCase(),
          Be = Me(ee.g).toString(16).padStart(2, "0").toUpperCase(),
          fe = Me(ee.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof ee.a) {
          return `#${Pe}${Be}${fe}${Math.round(Math.min(255,Math.max(0,255*ee.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${Pe}${Be}${fe}`
      }
    }
    class qQ {
      constructor() {
        this._model = new bQ, this._objects = new Map
      }
      withMetaData(ee, Me, Pe, Be) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new vQ(ee, Me, Pe, Be)), this
      }
      withMaterial(ee) {
        return ee instanceof HQ && (ee = ee.build()), ee && (this._model.resources = this._model.resources ?? new AQ, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(ee)), this
      }
      withMesh(ee) {
        return ee instanceof xQ && (ee = ee.build()), this._model.resources = this._model.resources ?? new AQ, this._model.resources.object.push(ee), this
      }
      withComponents(ee) {
        return ee instanceof TQ && (ee = ee.build()), this._model.resources = this._model.resources ?? new AQ, this._model.resources.object.push(ee), this
      }
      withBuild(ee, Me, Pe) {
        return this._model.build = this._model.build ?? new CQ, this._model.build.item?.push(new WQ(ee, Me, Pe)), this
      }
      withUnit(ee) {
        return this._model.unit = ee, this
      }
      reset() {
        return this._model = new bQ, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    qQ.KnownMetaSet = new Set(bQ.KnownMeta.map((ee => ee.toLowerCase())));
    class zQ {
      withContentType(ee) {
        this._cts || (this._cts = new RQ);
        const Me = this._cts.items;
        return Me.some((Me => Me.ext === ee.ext && Me.ct === ee.ct)) || Me.push(ee), this
      }
      withRelationship(ee) {
        this._rs || (this._rs = new ZQ);
        const Me = this._rs.items;
        return Me.some((Me => Me.id === ee.id)) || Me.push(ee), this.withContentType(new uQ("rels", UQ.Relationships)), this
      }
      withModel(ee) {
        return ee instanceof qQ && (ee = ee.build()), this._m = ee, this.withContentType(new uQ("model", UQ.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const ee = `${kQ}${iQ}`;
        if (!this._rs) {
          const Me = `/${ee}`;
          this.withRelationship(new SQ("rel0", OQ.ThreeDimModel, Me))
        }
        return new rQ(this._cts, this._rs, this._m)
      }
    }
    class pQ {
      constructor(ee) {
        this._o = ee
      }
      get options() {
        return this._o
      }
      async serializeAsync(ee) {
        const Me = await this.ensureZipLibReadyAsync();
        if (!Me) return;
        const Pe = Me.Zip,
          Be = Me.ZipDeflate;
        if (!Pe || !Be) throw new Error("fflate Zip / ZipDeflate not available");
        const fe = function(ee, Me, Pe) {
          const fe = new Be(Me, {
            level: 6
          });
          ee.add(fe);
          const Ee = function(ee) {
              return {
                push: (Me, Pe) => ee.push(Me, Pe)
              }
            }(fe),
            Ne = new BQ(Ee),
            Qe = new MQ(Ne).dec("1.0", "UTF-8");
          new hN(Qe).serialize(Pe), Ne.finish()
        };
        for (var Ee = arguments.length, Ne = new Array(Ee > 1 ? Ee - 1 : 0), Qe = 1; Qe < Ee; Qe++) Ne[Qe - 1] = arguments[Qe];
        const Fe = this.toDocument(...Ne);
        if (!Fe) return;
        const ge = new Pe(ee);
        fe(ge, mQ, Fe.contentTypes), fe(ge, `${KQ}${dQ}`, Fe.relationships), fe(ge, `${kQ}${iQ}`, Fe.model), ge.end()
      }
      toDocument() {
        const ee = (new qQ).withUnit(this._o?.unit ?? NQ.millimeter);
        if (this.options.metadata)
          for (const fe in this.options.metadata) ee.withMetaData(fe, this.options.metadata[fe]);
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return (new zQ).withModel(this.toModel(ee, ...Pe)).build()
      }
    }
    class cQ {
      static async SerializeToMemoryAsync(ee) {
        const Me = new Array;
        let Pe = 0;
        for (var Be = arguments.length, fe = new Array(Be > 1 ? Be - 1 : 0), Ee = 1; Ee < Be; Ee++) fe[Ee - 1] = arguments[Ee];
        if (await ee.serializeAsync((function(ee, Be, fe) {
            Me.push(Be), Pe += Be.length
          }), ...fe), !Pe) return;
        const Ne = new Uint8Array(Pe);
        let Qe = 0;
        for (const Fe of Me) Ne.set(Fe, Qe), Qe += Fe.length;
        return Ne
      }
    }
    class jQ {}
    jQ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class sQ {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = ee, this._to = Me, this._step = Pe, this._i = ee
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
    class hQ extends pQ {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...hQ.DefaultOptions,
          ...ee
        })
      }
      toModel(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        Pe = Pe.filter((ee => ee instanceof gB.c || ee instanceof ie.c));
        const fe = new sQ,
          Ee = ee,
          Ne = new Map,
          Qe = this.options.exportInstances ? [] : null;
        for (let Fe = 0; Fe < Pe.length; Fe++) {
          const ee = Pe[Fe];
          if (ee instanceof ie.c) {
            Qe?.push(ee);
            continue
          }
          const Me = ee.name || `mesh${Fe}`,
            Be = ee.getWorldMatrix(),
            ge = this._handleBabylonTo3mfMatrixTransformToRef(Be, IQ.Zero()),
            Ue = ee.aJ;
          if (void 0 === Ue) continue;
          const Ke = 1 == Ue.length;
          for (let Pe = 0; Pe < Ue.length; Pe++) {
            const Be = Ue[Pe],
              Qe = this._extractSubMesh(ee, Be);
            if (Qe) {
              const ee = Ke ? `${Me}` : `${Me}_${Pe}`,
                Fe = new xQ(fe.next()).withData(Qe).withName(ee).build();
              Ee.withMesh(Fe), Ee.withBuild(Fe.id, ge), Ne.set(Be, Fe)
            }
          }
        }
        if (Qe && Qe.length) {
          const ee = this._groupBy(Qe, (ee => ee.Bge));
          for (const [Me, Pe] of Array.from(ee.entries()))
            if (Pe && Pe.length)
              for (let ee = 0; ee < Pe.length; ee++) {
                const Be = Pe[ee].getWorldMatrix(),
                  fe = Me.aJ;
                for (let ee = 0; ee < fe.length; ee++) {
                  const Me = fe[ee],
                    Pe = Ne.get(Me);
                  Pe && Ee.withBuild(Pe.id, this._handleBabylonTo3mfMatrixTransformToRef(Be, IQ.Zero()))
                }
              }
        }
        return Ee.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const ee = globalThis;
          return ee.fflate || await fe.Tools.LoadScriptAsync(jQ.FFLATEUrl), ee.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(ee, Me) {
        const Pe = ee.VEe();
        if (!Pe) return;
        const Be = ee.getVerticesData(hQ._PositionKind);
        if (!Be) return;
        if (0 == Me.indexStart && Me.indexCount == Pe.length) return {
          positions: Be,
          indices: Pe
        };
        const fe = Me.indexStart,
          Ee = new Map,
          Ne = [],
          Qe = new Uint32Array(Me.indexCount);
        for (let Fe = 0; Fe < Me.indexCount; Fe++) {
          const ee = Pe[fe + Fe];
          let Me = Ee.get(ee);
          if (void 0 === Me) {
            Me = Ee.size, Ee.set(ee, Me);
            const Pe = 3 * ee;
            Ne.push(Be[Pe], Be[Pe + 1], Be[Pe + 2])
          }
          Qe[Fe] = Me
        }
        return {
          positions: new Float32Array(Ne),
          indices: Qe
        }
      }
      _groupBy(ee, Me) {
        const Pe = new Map;
        for (const Be of ee) {
          const ee = Me(Be),
            fe = Pe.get(ee);
          fe ? fe.push(Be) : Pe.set(ee, [Be])
        }
        return Pe
      }
      _handleBabylonTo3mfMatrixTransformToRef(ee, Me) {
        const Pe = ee.multiplyToRef(hQ._R_BJS_TO_3MF, Le.e.Zero()).m;
        return Me.values = [Pe[0], Pe[1], Pe[2], Pe[4], Pe[5], Pe[6], Pe[8], Pe[9], Pe[10], Pe[12], Pe[13], Pe[14]], Me
      }
    }
    hQ.DefaultOptions = {
      unit: NQ.meter,
      exportInstances: !1
    }, hQ._PositionKind = "position", hQ._R_BJS_TO_3MF = Le.e.RotationX(Math.PI / 2).multiply(Le.e.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);