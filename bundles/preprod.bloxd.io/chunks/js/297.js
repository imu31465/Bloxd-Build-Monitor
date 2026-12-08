export const id = 297;
export const ids = [297, 302];
export const modules = {
  57891: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(57818),
      fP = RP(44543);
    let sP = !1;

    function SP() {
      sP || (sP = !0, fP.e.prototype._sphericalPolynomialTargetSize = 0, fP.e.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(fP.e.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = AP.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((PP => {
              this._texture._sphericalPolynomial = PP, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(PP) {
          this._texture && (this._texture._sphericalPolynomial = PP)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  41084: (PP, JP, RP) => {
    RP.d(JP, {
      Color3: () => AP.c,
      c: () => AP.g
    });
    var AP = RP(41088);
    (0, AP.h)()
  },
  41681: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(41688);
    class fP {
      static GetPlanes(PP) {
        const JP = [];
        for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
        return fP.GetPlanesToRef(PP, JP), JP
      }
      static GetNearPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
      }
      static GetFarPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
      }
      static GetLeftPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
      }
      static GetRightPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
      }
      static GetTopPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
      }
      static GetBottomPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
      }
      static GetPlanesToRef(PP, JP) {
        fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
      }
      static IsPointInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; RP++)
          if (JP[RP].dotCoordinate(PP) < 0) return !1;
        return !0
      }
    }
  },
  41688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP, fP) {
        this.normal = new AP.s(PP, JP, RP), this.d = fP
      }
      sGP() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let PP = this.normal.getHashCode();
        return PP = 397 * PP ^ this.d, PP
      }
      normalize() {
        const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let JP = 0;
        return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
      }
      transform(PP) {
        const JP = fP._TmpMatrix;
        PP.invertToRef(JP);
        const RP = JP.m,
          AP = this.normal.x,
          sP = this.normal.y,
          SP = this.normal.z,
          GP = this.d,
          lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
          wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
          IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
          gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
        return new fP(lP, wP, IP, gP)
      }
      dotCoordinate(PP) {
        return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
      }
      copyFromPoints(PP, JP, RP) {
        const AP = JP.x - PP.x,
          fP = JP.y - PP.y,
          sP = JP.z - PP.z,
          SP = RP.x - PP.x,
          GP = RP.y - PP.y,
          lP = RP.z - PP.z,
          wP = fP * lP - sP * GP,
          IP = sP * SP - AP * lP,
          gP = AP * GP - fP * SP,
          jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
        let vP;
        return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
      }
      isFrontFacingTo(PP, JP) {
        return AP.s.Dot(this.normal, PP) <= JP
      }
      signedDistanceTo(PP) {
        return AP.s.Dot(PP, this.normal) + this.d
      }
      static FromArray(PP) {
        return new fP(PP[0], PP[1], PP[2], PP[3])
      }
      static FromPoints(PP, JP, RP) {
        const AP = new fP(0, 0, 0, 0);
        return AP.copyFromPoints(PP, JP, RP), AP
      }
      static FromPositionAndNormal(PP, JP) {
        const RP = new fP(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(PP, JP, RP)
      }
      static FromPositionAndNormalToRef(PP, JP, RP) {
        return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
      }
      static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
        const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
        return AP.s.Dot(RP, JP) + fP
      }
    }
    fP._TmpMatrix = AP.d.Identity()
  },
  40965: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Matrix: () => AP.d,
      Quaternion: () => AP.g,
      RegisterMathVector: () => AP.j,
      TmpVectors: () => AP.m,
      Vector2: () => AP.o,
      Cy: () => AP.s,
      Vector4: () => AP.v
    });
    var AP = RP(40968);
    (0, AP.j)()
  },
  42036: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP, AP) {
        this.x = PP, this.y = JP, this.width = RP, this.height = AP
      }
      toGlobal(PP, JP) {
        return new AP(this.x * PP, this.y * JP, this.width * PP, this.height * JP)
      }
      toGlobalToRef(PP, JP, RP) {
        return RP.x = this.x * PP, RP.y = this.y * JP, RP.width = this.width * PP, RP.height = this.height * JP, this
      }
      clone() {
        return new AP(this.x, this.y, this.width, this.height)
      }
    }
  },
  57818: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(40968),
      fP = RP(41003),
      sP = RP(44538),
      SP = RP(40976),
      GP = RP(41088);
    class lP {
      constructor(PP, JP, RP, AP) {
        this.name = PP, this.worldAxisForNormal = JP, this.worldAxisForFileX = RP, this.worldAxisForFileY = AP
      }
    }
    class wP {
      static _NearestPow2Floor(PP) {
        return PP <= 1 ? 1 : 1 << Math.floor(Math.log2(PP))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(PP) {
        if (!PP.isCube) return null;
        PP.YM()?.Ky().flushFramebuffer();
        const JP = PP.getSize().width,
          RP = PP._sphericalPolynomialTargetSize,
          AP = RP > 0 ? this._NearestPow2Floor(RP) : 0,
          fP = !PP.noMipmap && !0 === PP._texture?.generateMipMaps,
          sP = AP > 0 && AP < JP && fP,
          SP = sP ? Math.max(0, Math.round(Math.log2(JP / AP))) : 0,
          GP = sP ? Math.max(1, Math.floor(JP / Math.pow(2, SP))) : JP,
          lP = PP.readPixels(0, SP, void 0, !1),
          wP = PP.readPixels(1, SP, void 0, !1);
        let IP, gP;
        PP.isRenderTarget ? (IP = PP.readPixels(3, SP, void 0, !1), gP = PP.readPixels(2, SP, void 0, !1)) : (IP = PP.readPixels(2, SP, void 0, !1), gP = PP.readPixels(3, SP, void 0, !1));
        const jP = PP.readPixels(4, SP, void 0, !1),
          vP = PP.readPixels(5, SP, void 0, !1),
          yP = PP.gammaSpace,
          zP = AP > 0 && AP < JP && !sP;
        return new Promise((PP => {
          Promise.all([wP, lP, IP, gP, jP, vP]).then((RP => {
            let [fP, sP, SP, lP, wP, IP] = RP, gP = GP;
            if (zP) {
              const PP = 4;
              fP = this._DownsampleFace(fP, JP, AP, PP), sP = this._DownsampleFace(sP, JP, AP, PP), SP = this._DownsampleFace(SP, JP, AP, PP), lP = this._DownsampleFace(lP, JP, AP, PP), wP = this._DownsampleFace(wP, JP, AP, PP), IP = this._DownsampleFace(IP, JP, AP, PP), gP = AP
            }
            const jP = {
              size: gP,
              right: sP,
              left: fP,
              up: SP,
              down: lP,
              front: wP,
              back: IP,
              format: 5,
              type: fP instanceof Float32Array ? 1 : 0,
              gammaSpace: yP
            };
            PP(this.ConvertCubeMapToSphericalPolynomial(jP))
          }))
        }))
      }
      static _AreaElement(PP, JP) {
        return Math.atan2(PP * JP, Math.sqrt(PP * PP + JP * JP + 1))
      }
      static _DownsampleFace(PP, JP, RP, AP) {
        const fP = PP instanceof Float32Array ? PP : Float32Array.from(PP),
          sP = RP * RP * AP,
          SP = new Float32Array(sP),
          GP = JP / RP,
          lP = 1 / (GP * GP);
        for (let IP = 0; IP < RP; IP++) {
          const PP = Math.floor(IP * GP),
            sP = Math.floor((IP + 1) * GP);
          for (let wP = 0; wP < RP; wP++) {
            const gP = Math.floor(wP * GP),
              jP = Math.floor((wP + 1) * GP),
              vP = (IP * RP + wP) * AP;
            for (let RP = 0; RP < AP; RP++) {
              let GP = 0;
              for (let SP = PP; SP < sP; SP++)
                for (let PP = gP; PP < jP; PP++) GP += fP[(SP * JP + PP) * AP + RP];
              SP[vP + RP] = GP * lP
            }
          }
        }
        if (PP instanceof Float32Array) return SP;
        const wP = new(0, PP.constructor)(sP);
        for (let IP = 0; IP < sP; IP++) wP[IP] = SP[IP] + .5 | 0;
        return wP
      }
      static ConvertCubeMapToSphericalPolynomial(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const RP = JP > 0 ? this._NearestPow2Floor(JP) : 0;
        if (RP > 0 && PP.size > RP) {
          const JP = 5 === PP.format ? 4 : 3,
            AP = ["right", "left", "up", "down", "front", "back"],
            fP = {};
          for (const sP of AP) fP[sP] = this._DownsampleFace(PP[sP], PP.size, RP, JP);
          PP = {
            ...PP,
            ...fP,
            size: RP
          }
        }
        const AP = new sP.b;
        let lP = 0;
        const wP = 2 / PP.size,
          IP = wP,
          gP = .5 * wP,
          jP = gP - 1;
        for (let sP = 0; sP < 6; sP++) {
          const JP = this._FileFaces[sP],
            RP = PP[JP.name];
          let vP = jP;
          const yP = 5 === PP.format ? 4 : 3;
          for (let sP = 0; sP < PP.size; sP++) {
            let zP = jP;
            for (let IP = 0; IP < PP.size; IP++) {
              const jP = JP.worldAxisForFileX.scale(zP).add(JP.worldAxisForFileY.scale(vP)).add(JP.worldAxisForNormal);
              jP.normalize();
              const pP = this._AreaElement(zP - gP, vP - gP) - this._AreaElement(zP - gP, vP + gP) - this._AreaElement(zP + gP, vP - gP) + this._AreaElement(zP + gP, vP + gP);
              let xP = RP[sP * PP.size * yP + IP * yP + 0],
                LP = RP[sP * PP.size * yP + IP * yP + 1],
                HP = RP[sP * PP.size * yP + IP * yP + 2];
              isNaN(xP) && (xP = 0), isNaN(LP) && (LP = 0), isNaN(HP) && (HP = 0), 0 === PP.type && (xP /= 255, LP /= 255, HP /= 255), PP.gammaSpace && (xP = Math.pow((0, fP.Clamp)(xP), SP.j), LP = Math.pow((0, fP.Clamp)(LP), SP.j), HP = Math.pow((0, fP.Clamp)(HP), SP.j));
              const ZP = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const PP = Math.max(xP, LP, HP);
                if (PP > ZP) {
                  const JP = ZP / PP;
                  xP *= JP, LP *= JP, HP *= JP
                }
              } else xP = (0, fP.Clamp)(xP, 0, ZP), LP = (0, fP.Clamp)(LP, 0, ZP), HP = (0, fP.Clamp)(HP, 0, ZP);
              const nP = new GP.c(xP, LP, HP);
              AP.addLight(jP, nP, pP), lP += pP, zP += wP
            }
            vP += IP
          }
        }
        const vP = 6 * (4 * Math.PI) / 6 / lP;
        return AP.scaleInPlace(vP), AP.convertIncidentRadianceToIrradiance(), AP.convertIrradianceToLambertianRadiance(), sP.f.FromHarmonics(AP)
      }
    }
    wP._FileFaces = [new lP("right", new AP.s(1, 0, 0), new AP.s(0, 0, -1), new AP.s(0, -1, 0)), new lP("left", new AP.s(-1, 0, 0), new AP.s(0, 0, 1), new AP.s(0, -1, 0)), new lP("up", new AP.s(0, 1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, 1)), new lP("down", new AP.s(0, -1, 0), new AP.s(1, 0, 0), new AP.s(0, 0, -1)), new lP("front", new AP.s(0, 0, 1), new AP.s(1, 0, 0), new AP.s(0, -1, 0)), new lP("back", new AP.s(0, 0, -1), new AP.s(-1, 0, 0), new AP.s(0, -1, 0))], wP.MAX_HDRI_VALUE = 4096, wP.PRESERVE_CLAMPED_COLORS = !1
  },
  57690: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP.h,
      d: () => AP.q
    });
    var AP = RP(44591);
    (0, AP.v)()
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  57856: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(57846),
      fP = RP(57865);
    class sP {
      static ExpandRGBDTexture(PP) {
        const JP = PP._texture;
        if (!JP || !PP.isRGBD) return;
        const fP = JP.Ky(),
          sP = fP.getCaps(),
          SP = JP.isReady;
        let GP = !1;
        sP.textureHalfFloatRender && sP.textureHalfFloatLinearFiltering ? (GP = !0, JP.type = 2) : sP.textureFloatRender && sP.textureFloatLinearFiltering && (GP = !0, JP.type = 1), GP && (JP.isReady = !1, JP._isRGBD = !1, JP.invertY = !1);
        const lP = async () => {
          const sP = fP.isWebGPU,
            SP = sP ? 1 : 0;
          JP.isReady = !1, sP ? await RP.e(704).then((() => RP(68365))) : await RP.e(686).then((() => RP(68372)));
          const GP = new AP.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, fP, !1, void 0, JP.type, void 0, null, !1, void 0, SP);
          GP.externalTextureSamplerBinding = !0;
          const lP = fP.createRenderTargetTexture(JP.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: JP.samplingMode,
            type: JP.type,
            format: 5
          });
          GP.onEffectCreatedObservable.addOnce((RP => {
            RP.executeWhenCompiled((() => {
              GP.onApply = PP => {
                PP._bindTexture("textureSampler", JP), PP.setFloat2("scale", 1, 1)
              }, PP.YM()?.postProcessManager.directRender([GP], lP, !0), fP.restoreDefaultFramebuffer(), fP._releaseTexture(JP), GP && GP.dispose(), lP._swapAndDie(JP), JP.isReady = !0
            }))
          }))
        };
        GP && (SP ? lP() : PP.onLoadObservable.addOnce(lP))
      }
      static async EncodeTextureToRGBD(PP, JP) {
        let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return JP.Ky().isWebGPU ? await RP.e(705).then((() => RP(68389))) : await RP.e(687).then((() => RP(68383))), await (0, fP.d)("rgbdEncode", PP, JP, AP, 1, 5)
      }
    }
  },
  68222: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AsyncLoop: () => AP.c,
      RegisterTools: () => AP.d,
      Tools: () => AP.e,
      className: () => AP.g
    });
    var AP = RP(44651);
    (0, AP.d)()
  },
  57909: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    class AP {
      constructor(PP) {
        this._pendingActions = new Array, this._workerInfos = PP.map((PP => ({
          workerPromise: Promise.resolve(PP),
          idle: !0
        })))
      }
      dispose() {
        for (const PP of this._workerInfos) PP.workerPromise.then((PP => {
          PP.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(PP) {
        this._executeOnIdleWorker(PP) || this._pendingActions.push(PP)
      }
      _executeOnIdleWorker(PP) {
        for (const JP of this._workerInfos)
          if (JP.idle) return this._execute(JP, PP), !0;
        return !1
      }
      _execute(PP, JP) {
        PP.idle = !1, PP.workerPromise.then((RP => {
          JP(RP, (() => {
            const JP = this._pendingActions.shift();
            JP ? this._execute(PP, JP) : PP.idle = !0
          }))
        }))
      }
    }
    class fP extends AP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fP.DefaultOptions;
        super([]), this._maxWorkers = PP, this._createWorkerAsync = JP, this._options = RP
      }
      push(PP) {
        if (!this._executeOnIdleWorker(PP))
          if (this._workerInfos.length < this._maxWorkers) {
            const JP = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(JP), this._execute(JP, PP)
          } else this._pendingActions.push(PP)
      }
      _execute(PP, JP) {
        PP.timeoutId && (clearTimeout(PP.timeoutId), delete PP.timeoutId), super._execute(PP, ((RP, AP) => {
          JP(RP, (() => {
            AP(), PP.idle && (PP.timeoutId = setTimeout((() => {
              PP.workerPromise.then((PP => {
                PP.terminate()
              }));
              const JP = this._workerInfos.indexOf(PP); - 1 !== JP && this._workerInfos.splice(JP, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    fP.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  68253: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AbstractThreeMfSerializer: () => bG,
      BVHExporter: () => mS,
      ContentTypeFileName: () => xG,
      DefaultXmlSerializerFormatOptions: () => CS,
      DefaultXmlSerializerNumberOptions: () => QS,
      EXT_lights_area: () => pf,
      EXT_mesh_gpu_instancing: () => kA,
      EXT_texture_avif: () => lS,
      EXT_texture_webp: () => fS,
      GLTF2Export: () => NA,
      GLTFData: () => wP,
      GetXmlFieldMeta: () => qS,
      GetXmlName: () => eS,
      IsQualifiedName: () => OS,
      KHR_draco_mesh_compression: () => VA,
      KHR_interactivity: () => wf,
      KHR_lights_punctual: () => sf,
      KHR_materials_anisotropy: () => Zf,
      KHR_materials_clearcoat: () => af,
      KHR_materials_coat: () => Xf,
      KHR_materials_diffuse_roughness: () => es,
      KHR_materials_diffuse_transmission: () => ef,
      KHR_materials_dispersion: () => Qf,
      KHR_materials_emissive_strength: () => tf,
      KHR_materials_fuzz: () => ys,
      KHR_materials_ior: () => uf,
      KHR_materials_iridescence: () => fs,
      KHR_materials_openpbr: () => Qs,
      KHR_materials_sheen: () => ls,
      KHR_materials_specular: () => Ls,
      KHR_materials_transmission: () => Ds,
      KHR_materials_unlit: () => is,
      KHR_materials_volume: () => rs,
      KHR_materials_volume_scatter: () => cs,
      KHR_texture_basisu: () => PS,
      KHR_texture_transform: () => ts,
      Known3mfRelationshipTypes: () => LG,
      KnownI3mfContentType: () => jG,
      Matrix3d: () => hG,
      MatrixFormatter: () => aG,
      ModelFileName: () => zG,
      NumberFormatter: () => tS,
      OBJExport: () => SP,
      Object3dDirName: () => yG,
      OpenXmlContentTypesNamespace: () => IG,
      OpenXmlRelationshipsNamespace: () => gG,
      RegisterEXT_lights_area: () => Lf,
      RegisterEXT_mesh_gpu_instancing: () => eA,
      RegisterEXT_texture_avif: () => IS,
      RegisterEXT_texture_webp: () => SS,
      RegisterKHR_draco_mesh_compression: () => uA,
      RegisterKHR_interactivity: () => gf,
      RegisterKHR_lights_punctual: () => Gf,
      RegisterKHR_materials_anisotropy: () => Df,
      RegisterKHR_materials_clearcoat: () => Wf,
      RegisterKHR_materials_coat: () => Nf,
      RegisterKHR_materials_diffuse_roughness: () => Ks,
      RegisterKHR_materials_diffuse_transmission: () => Kf,
      RegisterKHR_materials_dispersion: () => Mf,
      RegisterKHR_materials_emissive_strength: () => Vf,
      RegisterKHR_materials_fuzz: () => ps,
      RegisterKHR_materials_ior: () => Rs,
      RegisterKHR_materials_iridescence: () => Ss,
      RegisterKHR_materials_openpbr: () => Ms,
      RegisterKHR_materials_sheen: () => Is,
      RegisterKHR_materials_specular: () => Zs,
      RegisterKHR_materials_transmission: () => hs,
      RegisterKHR_materials_unlit: () => ms,
      RegisterKHR_materials_volume: () => os,
      RegisterKHR_materials_volume_scatter: () => ks,
      RegisterKHR_texture_basisu: () => RS,
      RegisterKHR_texture_transform: () => Vs,
      RelationshipDirName: () => vG,
      RelationshipFileName: () => pG,
      ResolveFormatOptions: () => US,
      ResolveNumberOptions: () => MS,
      STLExport: () => gS,
      ST_ObjectType: () => wG,
      ST_Unit: () => lG,
      StringXmlWriter: () => fG,
      ThreeDimModelNamespace: () => SG,
      ThreeMf: () => VG,
      ThreeMfBase: () => eG,
      ThreeMfBaseMaterials: () => qG,
      ThreeMfBuild: () => dG,
      ThreeMfComponent: () => kG,
      ThreeMfComponents: () => FG,
      ThreeMfComponentsBuilder: () => QG,
      ThreeMfContentType: () => ZG,
      ThreeMfContentTypes: () => HG,
      ThreeMfDocument: () => TG,
      ThreeMfDocumentBuilder: () => tG,
      ThreeMfItem: () => KG,
      ThreeMfMaterialBuilder: () => MG,
      ThreeMfMesh: () => rG,
      ThreeMfMeshBuilder: () => CG,
      ThreeMfMeta: () => iG,
      ThreeMfMetadataGroup: () => WG,
      ThreeMfModel: () => YG,
      ThreeMfModelBuilder: () => UG,
      ThreeMfObject: () => OG,
      ThreeMfObjectBuilder: () => BG,
      ThreeMfRelationship: () => DG,
      ThreeMfRelationships: () => nG,
      ThreeMfResources: () => mG,
      ThreeMfSerializer: () => Pl,
      ThreeMfSerializerGlobalConfiguration: () => EG,
      ThreeMfTriangle: () => cG,
      ThreeMfTriangles: () => NG,
      ThreeMfVertex: () => oG,
      ThreeMfVertices: () => XG,
      ToQualifiedString: () => BS,
      TokenType: () => RG,
      TriangleSetsNamespace: () => GG,
      USDZExportAsync: () => iS,
      Utf8XmlWriterToBytes: () => sG,
      XmlAttr: () => FS,
      XmlBuilder: () => AG,
      XmlElem: () => kS,
      XmlIgnore: () => cS,
      XmlName: () => NS,
      XmlNameToParts: () => KS,
      XmlSerializer: () => PG,
      _ConvertToGLTFPBRMetallicRoughness: () => aR,
      _SolveMetallic: () => hR,
      __IGLTFExporterExtension: () => GP
    });
    var AP = RP(40965),
      fP = RP(68222),
      sP = RP(44842);
    class SP {
      static OBJ(PP, JP, RP, SP) {
        const GP = [];
        let lP = 1,
          wP = 1;
        JP && (RP || (RP = "mat"), GP.push("mtllib " + RP + ".mtl"));
        for (let IP = 0; IP < PP.length; IP++) {
          const RP = PP[IP],
            gP = RP.name || `mesh${IP}}`;
          GP.push(`o ${gP}`);
          let jP = null;
          if (SP) {
            const PP = RP.computeWorldMatrix(!0);
            jP = new AP.Matrix, PP.invertToRef(jP), RP.bakeTransformIntoVertices(PP)
          }
          if (JP) {
            const PP = RP.material;
            PP && GP.push("usemtl " + PP.id)
          }
          const vP = RP.geometry;
          if (!vP) {
            fP.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const yP = vP.getVerticesData("position"),
            zP = vP.getVerticesData("normal"),
            pP = vP.getVerticesData("uv"),
            xP = vP.SGP();
          let LP = 0,
            HP = 0;
          if (!yP || !xP) {
            fP.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const ZP = PP[0].YM().useRightHandedSystem ? 1 : -1;
          for (let PP = 0; PP < yP.length; PP += 3) GP.push("v " + yP[PP] * ZP + " " + yP[PP + 1] + " " + yP[PP + 2]), LP++;
          if (null != zP)
            for (let PP = 0; PP < zP.length; PP += 3) GP.push("vn " + zP[PP] * ZP + " " + zP[PP + 1] + " " + zP[PP + 2]);
          if (null != pP)
            for (let PP = 0; PP < pP.length; PP += 2) GP.push("vt " + pP[PP] + " " + pP[PP + 1]), HP++;
          const nP = ["", "", ""],
            DP = (RP.material || RP.YM().defaultMaterial)._getEffectiveOrientation(RP),
            [TP, hP] = DP === sP.c.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let PP = 0; PP < xP.length; PP += 3) {
            const JP = [String(xP[PP] + lP), String(xP[PP + TP] + lP), String(xP[PP + hP] + lP)],
              RP = [String(xP[PP] + wP), String(xP[PP + TP] + wP), String(xP[PP + hP] + wP)],
              AP = JP,
              fP = null != pP ? RP : nP,
              sP = null != zP ? JP : nP;
            GP.push("f " + AP[0] + "/" + fP[0] + "/" + sP[0] + " " + AP[1] + "/" + fP[1] + "/" + sP[1] + " " + AP[2] + "/" + fP[2] + "/" + sP[2])
          }
          SP && jP && RP.bakeTransformIntoVertices(jP), lP += LP, wP += HP
        }
        return GP.join("\n")
      }
      static MTL(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const RP = [],
          AP = PP.material;
        RP.push("newmtl " + JP), RP.push("  Ns " + AP.specularPower.toFixed(4)), RP.push("  Ni 1.5000"), RP.push("  d " + AP.alpha.toFixed(4)), RP.push("  Tr 0.0000"), RP.push("  Tf 1.0000 1.0000 1.0000"), RP.push("  illum 2"), RP.push("  Ka " + AP.ambientColor.r.toFixed(4) + " " + AP.ambientColor.g.toFixed(4) + " " + AP.ambientColor.b.toFixed(4)), RP.push("  Kd " + AP.diffuseColor.r.toFixed(4) + " " + AP.diffuseColor.g.toFixed(4) + " " + AP.diffuseColor.b.toFixed(4)), RP.push("  Ks " + AP.specularColor.r.toFixed(4) + " " + AP.specularColor.g.toFixed(4) + " " + AP.specularColor.b.toFixed(4)), RP.push("  Ke " + AP.emissiveColor.r.toFixed(4) + " " + AP.emissiveColor.g.toFixed(4) + " " + AP.emissiveColor.b.toFixed(4));
        AP.ambientTexture && RP.push("  map_Ka " + AP.ambientTexture.name), AP.diffuseTexture && RP.push("  map_Kd " + AP.diffuseTexture.name), AP.specularTexture && RP.push("  map_Ks " + AP.specularTexture.name), AP.bumpTexture && RP.push("  map_bump -imfchan z " + AP.bumpTexture.name), AP.opacityTexture && RP.push("  map_d " + AP.opacityTexture.name);
        return RP.join("\n")
      }
    }
    var GP = 0,
      lP = RP(57690);
    class wP {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const PP in this.files) {
          const JP = this.files[PP],
            RP = new Blob([JP], {
              type: (0, lP.b)(PP)
            });
          fP.Tools.Download(RP, PP)
        }
      }
    }
    var IP = RP(45675),
      gP = RP(45623),
      jP = RP(57682),
      vP = RP(45641),
      yP = RP(44379),
      zP = RP(40988),
      pP = RP(41084),
      xP = RP(41003);
    const LP = xP.HighestCommonFactor,
      HP = {
        ...xP,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: LP
      };
    var ZP = RP(57865),
      nP = RP(45655),
      DP = RP(57642),
      TP = RP(57651),
      hP = RP(57884);
    (0, hP.RegisterDumpTools)();
    var aP = RP(44547),
      YP = RP(44553),
      iP = RP(42702),
      WP = RP(44662),
      mP = RP(45023),
      OP = RP(57856);
    let rP = 0;
    const XP = (PP, JP, RP, AP) => {
        if (!PP[RP]) {
          const fP = PP.useDelayedTextureLoading;
          PP.useDelayedTextureLoading = !1;
          const sP = PP._blockEntityCollection;
          PP._blockEntityCollection = !1;
          const SP = mP.h.CreateFromBase64String(JP, AP + rP++, PP, !0, !1, mP.h.BILINEAR_SAMPLINGMODE);
          PP._blockEntityCollection = sP;
          const GP = PP.Ky().getLoadedTexturesCache(),
            lP = GP.indexOf(SP.getInternalTexture()); - 1 !== lP && GP.splice(lP, 1), SP.isRGBD = !0, SP.wrapU = mP.h.CLAMP_ADDRESSMODE, SP.wrapV = mP.h.CLAMP_ADDRESSMODE, PP[RP] = SP, PP.useDelayedTextureLoading = fP, OP.e.ExpandRGBDTexture(SP);
          const wP = PP.Ky().ey.add((() => {
            SP.isRGBD = !0;
            const JP = PP.onBeforeRenderObservable.add((() => {
              SP.isReady() && (PP.onBeforeRenderObservable.remove(JP), OP.e.ExpandRGBDTexture(SP))
            }))
          }));
          PP.PU.add((() => {
            PP.Ky().ey.remove(wP)
          }))
        }
        return PP[RP]
      },
      oP = PP => XP(PP, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      NP = PP => XP(PP, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      cP = PP => XP(PP, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var FP = RP(44646),
      kP = RP(40968),
      qP = RP(44680),
      eP = RP(44839),
      dP = RP(44912);
    class KP extends eP.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let BP = (() => {
      var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP;
      let IP, gP, jP, vP, yP, zP, pP, xP, LP, HP = dP.b,
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [];
      return PP = class extends HP {
        get useEnergyConservation() {
          return (0, aP.d)(this, JP, "f")
        }
        set useEnergyConservation(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, aP.d)(this, RP, "f")
        }
        set useSmithVisibilityHeightCorrelated(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get useSphericalHarmonics() {
          return (0, aP.d)(this, AP, "f")
        }
        set useSphericalHarmonics(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, aP.d)(this, fP, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(PP) {
          (0, aP.g)(this, fP, PP, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, aP.d)(this, sP, "f")
        }
        set mixIblRadianceWithIrradiance(PP) {
          (0, aP.g)(this, sP, PP, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, aP.d)(this, SP, "f")
        }
        set useLegacySpecularEnergyConservation(PP) {
          (0, aP.g)(this, SP, PP, "f")
        }
        get baseDiffuseModel() {
          return (0, aP.d)(this, GP, "f")
        }
        set baseDiffuseModel(PP) {
          (0, aP.g)(this, GP, PP, "f")
        }
        get dielectricSpecularModel() {
          return (0, aP.d)(this, lP, "f")
        }
        set dielectricSpecularModel(PP) {
          (0, aP.g)(this, lP, PP, "f")
        }
        get conductorSpecularModel() {
          return (0, aP.d)(this, wP, "f")
        }
        set conductorSpecularModel(PP) {
          (0, aP.g)(this, wP, PP, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(IP) {
          let gP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(IP, "PBRBRDF", 90, new KP, gP), this._useEnergyConservation = PP.DEFAULT_USE_ENERGY_CONSERVATION, JP.set(this, (0, aP.l)(this, ZP, PP.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, aP.l)(this, nP), PP.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), RP.set(this, (0, aP.l)(this, DP, PP.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, aP.l)(this, TP), PP.DEFAULT_USE_SPHERICAL_HARMONICS), AP.set(this, (0, aP.l)(this, hP, PP.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, aP.l)(this, iP), PP.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), fP.set(this, (0, aP.l)(this, WP, PP.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, aP.l)(this, mP), PP.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), sP.set(this, (0, aP.l)(this, OP, PP.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, aP.l)(this, rP), PP.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), SP.set(this, (0, aP.l)(this, XP, PP.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, aP.l)(this, oP), PP.DEFAULT_DIFFUSE_MODEL), GP.set(this, (0, aP.l)(this, NP, PP.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, aP.l)(this, cP), PP.DEFAULT_DIELECTRIC_SPECULAR_MODEL), lP.set(this, (0, aP.l)(this, FP, PP.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, aP.l)(this, kP), PP.DEFAULT_CONDUCTOR_SPECULAR_MODEL), wP.set(this, (0, aP.l)(this, qP, PP.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, aP.l)(this, eP), this._internalMarkAllSubMeshesAsMiscDirty = IP._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(PP) {
          PP.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, PP.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, PP.SPHERICAL_HARMONICS = this._useSphericalHarmonics, PP.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, PP.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, PP.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, PP.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, PP.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, PP.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, fP = new WeakMap, sP = new WeakMap, SP = new WeakMap, GP = new WeakMap, lP = new WeakMap, wP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(HP[Symbol.metadata] ?? null) : void 0;
        IP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], gP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], jP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], vP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], yP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], zP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], pP = [(0, YP.F)("baseDiffuseModel"), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], xP = [(0, YP.F)("dielectricSpecularModel"), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], LP = [(0, YP.F)("conductorSpecularModel"), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], (0, aP.j)(PP, null, IP, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: PP => "useEnergyConservation" in PP,
            get: PP => PP.useEnergyConservation,
            set: (PP, JP) => {
              PP.useEnergyConservation = JP
            }
          },
          metadata: JP
        }, ZP, nP), (0, aP.j)(PP, null, gP, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: PP => "useSmithVisibilityHeightCorrelated" in PP,
            get: PP => PP.useSmithVisibilityHeightCorrelated,
            set: (PP, JP) => {
              PP.useSmithVisibilityHeightCorrelated = JP
            }
          },
          metadata: JP
        }, DP, TP), (0, aP.j)(PP, null, jP, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: PP => "useSphericalHarmonics" in PP,
            get: PP => PP.useSphericalHarmonics,
            set: (PP, JP) => {
              PP.useSphericalHarmonics = JP
            }
          },
          metadata: JP
        }, hP, iP), (0, aP.j)(PP, null, vP, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: PP => "useSpecularGlossinessInputEnergyConservation" in PP,
            get: PP => PP.useSpecularGlossinessInputEnergyConservation,
            set: (PP, JP) => {
              PP.useSpecularGlossinessInputEnergyConservation = JP
            }
          },
          metadata: JP
        }, WP, mP), (0, aP.j)(PP, null, yP, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: PP => "mixIblRadianceWithIrradiance" in PP,
            get: PP => PP.mixIblRadianceWithIrradiance,
            set: (PP, JP) => {
              PP.mixIblRadianceWithIrradiance = JP
            }
          },
          metadata: JP
        }, OP, rP), (0, aP.j)(PP, null, zP, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: PP => "useLegacySpecularEnergyConservation" in PP,
            get: PP => PP.useLegacySpecularEnergyConservation,
            set: (PP, JP) => {
              PP.useLegacySpecularEnergyConservation = JP
            }
          },
          metadata: JP
        }, XP, oP), (0, aP.j)(PP, null, pP, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: PP => "baseDiffuseModel" in PP,
            get: PP => PP.baseDiffuseModel,
            set: (PP, JP) => {
              PP.baseDiffuseModel = JP
            }
          },
          metadata: JP
        }, NP, cP), (0, aP.j)(PP, null, xP, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: PP => "dielectricSpecularModel" in PP,
            get: PP => PP.dielectricSpecularModel,
            set: (PP, JP) => {
              PP.dielectricSpecularModel = JP
            }
          },
          metadata: JP
        }, FP, kP), (0, aP.j)(PP, null, LP, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: PP => "conductorSpecularModel" in PP,
            get: PP => PP.conductorSpecularModel,
            set: (PP, JP) => {
              PP.conductorSpecularModel = JP
            }
          },
          metadata: JP
        }, qP, eP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP.DEFAULT_USE_ENERGY_CONSERVATION = !0, PP.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, PP.DEFAULT_USE_SPHERICAL_HARMONICS = !0, PP.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, PP.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, PP.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, PP.DEFAULT_DIFFUSE_MODEL = 0, PP.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, PP.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, PP
    })();
    var QP = RP(44832),
      CP = RP(41088),
      MP = RP(44836),
      UP = RP(44664),
      tP = RP(44897),
      bP = RP(44891),
      VP = RP(44902),
      EP = RP(44875);
    class uP extends eP.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let PJ = (() => {
      var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP;
      let IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP = dP.b,
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [],
        qP = [],
        eP = [],
        KP = [],
        BP = [],
        QP = [],
        MP = [],
        UP = [],
        tP = [],
        VP = [],
        PJ = [],
        JJ = [],
        RJ = [],
        AJ = [],
        fJ = [],
        sJ = [],
        SJ = [],
        GJ = [];
      return PP = class extends hP {
        get isEnabled() {
          return (0, aP.d)(this, JP, "f")
        }
        set isEnabled(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get indexOfRefraction() {
          return (0, aP.d)(this, RP, "f")
        }
        set indexOfRefraction(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get texture() {
          return (0, aP.d)(this, AP, "f")
        }
        set texture(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, aP.d)(this, fP, "f")
        }
        set useRoughnessFromMainTexture(PP) {
          (0, aP.g)(this, fP, PP, "f")
        }
        get textureRoughness() {
          return (0, aP.d)(this, sP, "f")
        }
        set textureRoughness(PP) {
          (0, aP.g)(this, sP, PP, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, aP.d)(this, SP, "f")
        }
        set remapF0OnInterfaceChange(PP) {
          (0, aP.g)(this, SP, PP, "f")
        }
        get bumpTexture() {
          return (0, aP.d)(this, GP, "f")
        }
        set bumpTexture(PP) {
          (0, aP.g)(this, GP, PP, "f")
        }
        get isTintEnabled() {
          return (0, aP.d)(this, lP, "f")
        }
        set isTintEnabled(PP) {
          (0, aP.g)(this, lP, PP, "f")
        }
        get tintTexture() {
          return (0, aP.d)(this, wP, "f")
        }
        set tintTexture(PP) {
          (0, aP.g)(this, wP, PP, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(IP) {
          let gP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(IP, "PBRClearCoat", 100, new uP, gP), this._isEnabled = !1, JP.set(this, (0, aP.l)(this, iP, !1)), this.intensity = ((0, aP.l)(this, WP), (0, aP.l)(this, mP, 1)), this.roughness = ((0, aP.l)(this, OP), (0, aP.l)(this, rP, 0)), this._indexOfRefraction = ((0, aP.l)(this, XP), PP._DefaultIndexOfRefraction), RP.set(this, (0, aP.l)(this, oP, PP._DefaultIndexOfRefraction)), this._texture = ((0, aP.l)(this, NP), null), AP.set(this, (0, aP.l)(this, cP, null)), this._useRoughnessFromMainTexture = ((0, aP.l)(this, FP), !0), fP.set(this, (0, aP.l)(this, kP, !0)), this._textureRoughness = ((0, aP.l)(this, qP), null), sP.set(this, (0, aP.l)(this, eP, null)), this._remapF0OnInterfaceChange = ((0, aP.l)(this, KP), !0), SP.set(this, (0, aP.l)(this, BP, !0)), this._bumpTexture = ((0, aP.l)(this, QP), null), GP.set(this, (0, aP.l)(this, MP, null)), this._isTintEnabled = ((0, aP.l)(this, UP), !1), lP.set(this, (0, aP.l)(this, tP, !1)), this.tintColor = ((0, aP.l)(this, VP), (0, aP.l)(this, PJ, CP.c.White())), this.tintColorAtDistance = ((0, aP.l)(this, JJ), (0, aP.l)(this, RJ, 1)), this.tintThickness = ((0, aP.l)(this, AJ), (0, aP.l)(this, fJ, 1)), this._tintTexture = ((0, aP.l)(this, sJ), null), wP.set(this, (0, aP.l)(this, SJ, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, aP.l)(this, GJ), this._internalMarkAllSubMeshesAsTexturesDirty = IP._dirtyCallbacks[1]
        }
        isReadyForSubMesh(PP, JP, RP) {
          if (!this._isEnabled) return !0;
          const AP = this._material._disableBumpMap;
          if (PP._areTexturesDirty && JP.texturesEnabled) {
            if (this._texture && bP.e.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && bP.e.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (RP.getCaps().standardDerivatives && this._bumpTexture && bP.e.ClearCoatBumpTextureEnabled && !AP && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && bP.e.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(JP, RP) {
          this._isEnabled ? (JP.CLEARCOAT = !0, JP.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, JP.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, JP._areTexturesDirty && RP.texturesEnabled && (this._texture && bP.e.ClearCoatTextureEnabled ? (0, EP.W)(this._texture, JP, "CLEARCOAT_TEXTURE") : JP.CLEARCOAT_TEXTURE = !1, this._textureRoughness && bP.e.ClearCoatTextureEnabled ? (0, EP.W)(this._textureRoughness, JP, "CLEARCOAT_TEXTURE_ROUGHNESS") : JP.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && bP.e.ClearCoatBumpTextureEnabled ? (0, EP.W)(this._bumpTexture, JP, "CLEARCOAT_BUMP") : JP.CLEARCOAT_BUMP = !1, JP.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === PP._DefaultIndexOfRefraction, this._isTintEnabled ? (JP.CLEARCOAT_TINT = !0, this._tintTexture && bP.e.ClearCoatTintTextureEnabled ? ((0, EP.W)(this._tintTexture, JP, "CLEARCOAT_TINT_TEXTURE"), JP.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : JP.CLEARCOAT_TINT_TEXTURE = !1) : (JP.CLEARCOAT_TINT = !1, JP.CLEARCOAT_TINT_TEXTURE = !1))) : (JP.CLEARCOAT = !1, JP.CLEARCOAT_TEXTURE = !1, JP.CLEARCOAT_TEXTURE_ROUGHNESS = !1, JP.CLEARCOAT_BUMP = !1, JP.CLEARCOAT_TINT = !1, JP.CLEARCOAT_TINT_TEXTURE = !1, JP.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, JP.CLEARCOAT_DEFAULTIOR = !1, JP.CLEARCOAT_TEXTUREDIRECTUV = 0, JP.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, JP.CLEARCOAT_BUMPDIRECTUV = 0, JP.CLEARCOAT_REMAP_F0 = !1, JP.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, JP.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(PP, JP, RP, AP) {
          if (!this._isEnabled) return;
          const fP = AP.materialDefines,
            sP = this._material.isFrozen,
            SP = this._material._disableBumpMap,
            GP = this._material._invertNormalMapX,
            lP = this._material._invertNormalMapY;
          if (!PP.useUbo || !sP || !PP.isSync) {
            (this._texture || this._textureRoughness) && bP.e.ClearCoatTextureEnabled && (PP.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, EP.y)(this._texture, PP, "clearCoat"), this._textureRoughness && !fP.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, EP.y)(this._textureRoughness, PP, "clearCoatRoughness")), this._bumpTexture && RP.getCaps().standardDerivatives && bP.e.ClearCoatTextureEnabled && !SP && (PP.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, EP.y)(this._bumpTexture, PP, "clearCoatBump"), JP._mirroredCameraPosition ? PP.updateFloat2("vClearCoatTangentSpaceParams", GP ? 1 : -1, lP ? 1 : -1) : PP.updateFloat2("vClearCoatTangentSpaceParams", GP ? -1 : 1, lP ? -1 : 1)), this._tintTexture && bP.e.ClearCoatTintTextureEnabled && (PP.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, EP.y)(this._tintTexture, PP, "clearCoatTint")), PP.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const AP = 1 - this._indexOfRefraction,
              sP = 1 + this._indexOfRefraction,
              wP = Math.pow(-AP / sP, 2),
              IP = 1 / this._indexOfRefraction;
            PP.updateFloat4("vClearCoatRefractionParams", wP, IP, AP, sP), this._isTintEnabled && (PP.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), PP.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          JP.texturesEnabled && (this._texture && bP.e.ClearCoatTextureEnabled && PP.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !fP.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && bP.e.ClearCoatTextureEnabled && PP.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && RP.getCaps().standardDerivatives && bP.e.ClearCoatBumpTextureEnabled && !SP && PP.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && bP.e.ClearCoatTintTextureEnabled && PP.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(PP) {
          return this._texture === PP || (this._textureRoughness === PP || (this._bumpTexture === PP || this._tintTexture === PP))
        }
        getActiveTextures(PP) {
          this._texture && PP.push(this._texture), this._textureRoughness && PP.push(this._textureRoughness), this._bumpTexture && PP.push(this._bumpTexture), this._tintTexture && PP.push(this._tintTexture)
        }
        getAnimatables(PP) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && PP.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && PP.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && PP.push(this._tintTexture)
        }
        dispose(PP) {
          PP && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(PP, JP, RP) {
          return PP.CLEARCOAT_BUMP && JP.addFallback(RP++, "CLEARCOAT_BUMP"), PP.CLEARCOAT_TINT && JP.addFallback(RP++, "CLEARCOAT_TINT"), PP.CLEARCOAT && JP.addFallback(RP++, "CLEARCOAT"), RP
        }
        getSamplers(PP) {
          PP.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, fP = new WeakMap, sP = new WeakMap, SP = new WeakMap, GP = new WeakMap, lP = new WeakMap, wP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(hP[Symbol.metadata] ?? null) : void 0;
        IP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], gP = [(0, YP.F)()], jP = [(0, YP.F)()], vP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], xP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], HP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, YP.k)()], nP = [(0, YP.F)()], DP = [(0, YP.F)()], TP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], (0, aP.j)(PP, null, IP, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: JP
        }, iP, WP), (0, aP.j)(PP, null, vP, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: PP => "indexOfRefraction" in PP,
            get: PP => PP.indexOfRefraction,
            set: (PP, JP) => {
              PP.indexOfRefraction = JP
            }
          },
          metadata: JP
        }, oP, NP), (0, aP.j)(PP, null, yP, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: PP => "texture" in PP,
            get: PP => PP.texture,
            set: (PP, JP) => {
              PP.texture = JP
            }
          },
          metadata: JP
        }, cP, FP), (0, aP.j)(PP, null, zP, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRoughnessFromMainTexture" in PP,
            get: PP => PP.useRoughnessFromMainTexture,
            set: (PP, JP) => {
              PP.useRoughnessFromMainTexture = JP
            }
          },
          metadata: JP
        }, kP, qP), (0, aP.j)(PP, null, pP, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "textureRoughness" in PP,
            get: PP => PP.textureRoughness,
            set: (PP, JP) => {
              PP.textureRoughness = JP
            }
          },
          metadata: JP
        }, eP, KP), (0, aP.j)(PP, null, xP, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: PP => "remapF0OnInterfaceChange" in PP,
            get: PP => PP.remapF0OnInterfaceChange,
            set: (PP, JP) => {
              PP.remapF0OnInterfaceChange = JP
            }
          },
          metadata: JP
        }, BP, QP), (0, aP.j)(PP, null, LP, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "bumpTexture" in PP,
            get: PP => PP.bumpTexture,
            set: (PP, JP) => {
              PP.bumpTexture = JP
            }
          },
          metadata: JP
        }, MP, UP), (0, aP.j)(PP, null, HP, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isTintEnabled" in PP,
            get: PP => PP.isTintEnabled,
            set: (PP, JP) => {
              PP.isTintEnabled = JP
            }
          },
          metadata: JP
        }, tP, VP), (0, aP.j)(PP, null, TP, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintTexture" in PP,
            get: PP => PP.tintTexture,
            set: (PP, JP) => {
              PP.tintTexture = JP
            }
          },
          metadata: JP
        }, SJ, GJ), (0, aP.j)(null, null, gP, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensity" in PP,
            get: PP => PP.intensity,
            set: (PP, JP) => {
              PP.intensity = JP
            }
          },
          metadata: JP
        }, mP, OP), (0, aP.j)(null, null, jP, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "roughness" in PP,
            get: PP => PP.roughness,
            set: (PP, JP) => {
              PP.roughness = JP
            }
          },
          metadata: JP
        }, rP, XP), (0, aP.j)(null, null, ZP, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintColor" in PP,
            get: PP => PP.tintColor,
            set: (PP, JP) => {
              PP.tintColor = JP
            }
          },
          metadata: JP
        }, PJ, JJ), (0, aP.j)(null, null, nP, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintColorAtDistance" in PP,
            get: PP => PP.tintColorAtDistance,
            set: (PP, JP) => {
              PP.tintColorAtDistance = JP
            }
          },
          metadata: JP
        }, RJ, AJ), (0, aP.j)(null, null, DP, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintThickness" in PP,
            get: PP => PP.tintThickness,
            set: (PP, JP) => {
              PP.tintThickness = JP
            }
          },
          metadata: JP
        }, fJ, sJ), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP._DefaultIndexOfRefraction = 1.5, PP
    })();
    class JJ extends eP.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let RJ = (() => {
      var PP, JP, RP, AP;
      let fP, sP, SP, GP, lP, wP, IP, gP = dP.b,
        jP = [],
        vP = [],
        yP = [],
        zP = [],
        pP = [],
        xP = [],
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        iP = [];
      return PP = class extends gP {
        get isEnabled() {
          return (0, aP.d)(this, JP, "f")
        }
        set isEnabled(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get texture() {
          return (0, aP.d)(this, RP, "f")
        }
        set texture(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get thicknessTexture() {
          return (0, aP.d)(this, AP, "f")
        }
        set thicknessTexture(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(fP) {
          let sP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(fP, "PBRIridescence", 110, new JJ, sP), this._isEnabled = !1, JP.set(this, (0, aP.l)(this, jP, !1)), this.intensity = ((0, aP.l)(this, vP), (0, aP.l)(this, yP, 1)), this.minimumThickness = ((0, aP.l)(this, zP), (0, aP.l)(this, pP, PP._DefaultMinimumThickness)), this.maximumThickness = ((0, aP.l)(this, xP), (0, aP.l)(this, LP, PP._DefaultMaximumThickness)), this.indexOfRefraction = ((0, aP.l)(this, HP), (0, aP.l)(this, ZP, PP._DefaultIndexOfRefraction)), this._texture = ((0, aP.l)(this, nP), null), RP.set(this, (0, aP.l)(this, DP, null)), this._thicknessTexture = ((0, aP.l)(this, TP), null), AP.set(this, (0, aP.l)(this, hP, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, aP.l)(this, iP), this._internalMarkAllSubMeshesAsTexturesDirty = fP._dirtyCallbacks[1]
        }
        isReadyForSubMesh(PP, JP) {
          if (!this._isEnabled) return !0;
          if (PP._areTexturesDirty && JP.texturesEnabled) {
            if (this._texture && bP.e.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && bP.e.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(PP, JP) {
          this._isEnabled ? (PP.IRIDESCENCE = !0, PP._areTexturesDirty && JP.texturesEnabled && (this._texture && bP.e.IridescenceTextureEnabled ? (0, EP.W)(this._texture, PP, "IRIDESCENCE_TEXTURE") : PP.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && bP.e.IridescenceTextureEnabled ? (0, EP.W)(this._thicknessTexture, PP, "IRIDESCENCE_THICKNESS_TEXTURE") : PP.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (PP.IRIDESCENCE = !1, PP.IRIDESCENCE_TEXTURE = !1, PP.IRIDESCENCE_THICKNESS_TEXTURE = !1, PP.IRIDESCENCE_TEXTUREDIRECTUV = 0, PP.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(PP, JP) {
          if (!this._isEnabled) return;
          const RP = this._material.isFrozen;
          PP.useUbo && RP && PP.isSync || ((this._texture || this._thicknessTexture) && bP.e.IridescenceTextureEnabled && (PP.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, EP.y)(this._texture, PP, "iridescence"), this._thicknessTexture && (0, EP.y)(this._thicknessTexture, PP, "iridescenceThickness")), PP.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), JP.texturesEnabled && (this._texture && bP.e.IridescenceTextureEnabled && PP.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && bP.e.IridescenceTextureEnabled && PP.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(PP) {
          return this._texture === PP || this._thicknessTexture === PP
        }
        getActiveTextures(PP) {
          this._texture && PP.push(this._texture), this._thicknessTexture && PP.push(this._thicknessTexture)
        }
        getAnimatables(PP) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && PP.push(this._thicknessTexture)
        }
        dispose(PP) {
          PP && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(PP, JP, RP) {
          return PP.IRIDESCENCE && JP.addFallback(RP++, "IRIDESCENCE"), RP
        }
        getSamplers(PP) {
          PP.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(gP[Symbol.metadata] ?? null) : void 0;
        fP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, YP.F)()], SP = [(0, YP.F)()], GP = [(0, YP.F)()], lP = [(0, YP.F)()], wP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], IP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], (0, aP.j)(PP, null, fP, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: JP
        }, jP, vP), (0, aP.j)(PP, null, wP, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: PP => "texture" in PP,
            get: PP => PP.texture,
            set: (PP, JP) => {
              PP.texture = JP
            }
          },
          metadata: JP
        }, DP, TP), (0, aP.j)(PP, null, IP, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "thicknessTexture" in PP,
            get: PP => PP.thicknessTexture,
            set: (PP, JP) => {
              PP.thicknessTexture = JP
            }
          },
          metadata: JP
        }, hP, iP), (0, aP.j)(null, null, sP, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensity" in PP,
            get: PP => PP.intensity,
            set: (PP, JP) => {
              PP.intensity = JP
            }
          },
          metadata: JP
        }, yP, zP), (0, aP.j)(null, null, SP, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: PP => "minimumThickness" in PP,
            get: PP => PP.minimumThickness,
            set: (PP, JP) => {
              PP.minimumThickness = JP
            }
          },
          metadata: JP
        }, pP, xP), (0, aP.j)(null, null, GP, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: PP => "maximumThickness" in PP,
            get: PP => PP.maximumThickness,
            set: (PP, JP) => {
              PP.maximumThickness = JP
            }
          },
          metadata: JP
        }, LP, HP), (0, aP.j)(null, null, lP, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: PP => "indexOfRefraction" in PP,
            get: PP => PP.indexOfRefraction,
            set: (PP, JP) => {
              PP.indexOfRefraction = JP
            }
          },
          metadata: JP
        }, ZP, nP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP._DefaultMinimumThickness = 100, PP._DefaultMaximumThickness = 400, PP._DefaultIndexOfRefraction = 1.3, PP
    })();
    class AJ extends eP.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let fJ = (() => {
      var PP, JP, RP, AP;
      let fP, sP, SP, GP, lP, wP = dP.b,
        IP = [],
        gP = [],
        jP = [],
        vP = [],
        yP = [],
        zP = [],
        pP = [],
        xP = [],
        LP = [],
        HP = [];
      return PP = class extends wP {
        get isEnabled() {
          return (0, aP.d)(this, JP, "f")
        }
        set isEnabled(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        set angle(PP) {
          this.direction.x = Math.cos(PP), this.direction.y = Math.sin(PP)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, aP.d)(this, RP, "f")
        }
        set texture(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get legacy() {
          return (0, aP.d)(this, AP, "f")
        }
        set legacy(PP) {
          (0, aP.g)(this, AP, PP, "f")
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
        constructor(PP) {
          let fP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(PP, "PBRAnisotropic", 110, new AJ, fP), this._isEnabled = !1, JP.set(this, (0, aP.l)(this, IP, !1)), this.intensity = ((0, aP.l)(this, gP), (0, aP.l)(this, jP, 1)), this.direction = ((0, aP.l)(this, vP), (0, aP.l)(this, yP, new kP.o(1, 0))), this._texture = ((0, aP.l)(this, zP), null), RP.set(this, (0, aP.l)(this, pP, null)), this._legacy = ((0, aP.l)(this, xP), !1), AP.set(this, (0, aP.l)(this, LP, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, aP.l)(this, HP), this._internalMarkAllSubMeshesAsTexturesDirty = PP._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = PP._dirtyCallbacks[16]
        }
        isReadyForSubMesh(PP, JP) {
          return !this._isEnabled || !(PP._areTexturesDirty && JP.texturesEnabled && this._texture && bP.e.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(PP, JP, RP) {
          this._isEnabled ? (PP.ANISOTROPIC = this._isEnabled, this._isEnabled && !RP.isVerticesDataPresent(qP.k.TangentKind) && (PP._needUVs = !0, PP.MAINUV1 = !0), PP._areTexturesDirty && JP.texturesEnabled && (this._texture && bP.e.AnisotropicTextureEnabled ? (0, EP.W)(this._texture, PP, "ANISOTROPIC_TEXTURE") : PP.ANISOTROPIC_TEXTURE = !1), PP._areMiscDirty && (PP.ANISOTROPIC_LEGACY = this._legacy)) : (PP.ANISOTROPIC = !1, PP.ANISOTROPIC_TEXTURE = !1, PP.ANISOTROPIC_TEXTUREDIRECTUV = 0, PP.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(PP, JP) {
          if (!this._isEnabled) return;
          const RP = this._material.isFrozen;
          PP.useUbo && RP && PP.isSync || (this._texture && bP.e.AnisotropicTextureEnabled && (PP.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, EP.y)(this._texture, PP, "anisotropy")), PP.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), JP.texturesEnabled && this._texture && bP.e.AnisotropicTextureEnabled && PP.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(PP) {
          return this._texture === PP
        }
        getActiveTextures(PP) {
          this._texture && PP.push(this._texture)
        }
        getAnimatables(PP) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture)
        }
        dispose(PP) {
          PP && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(PP, JP, RP) {
          return PP.ANISOTROPIC && JP.addFallback(RP++, "ANISOTROPIC"), RP
        }
        getSamplers(PP) {
          PP.push("anisotropySampler")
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
        parse(PP, JP, RP) {
          super.parse(PP, JP, RP), void 0 === PP.legacy && (this.legacy = !0)
        }
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(wP[Symbol.metadata] ?? null) : void 0;
        fP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], sP = [(0, YP.F)()], SP = [(0, YP.C)()], GP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], lP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], (0, aP.j)(PP, null, fP, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: JP
        }, IP, gP), (0, aP.j)(PP, null, GP, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: PP => "texture" in PP,
            get: PP => PP.texture,
            set: (PP, JP) => {
              PP.texture = JP
            }
          },
          metadata: JP
        }, pP, xP), (0, aP.j)(PP, null, lP, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: PP => "legacy" in PP,
            get: PP => PP.legacy,
            set: (PP, JP) => {
              PP.legacy = JP
            }
          },
          metadata: JP
        }, LP, HP), (0, aP.j)(null, null, sP, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensity" in PP,
            get: PP => PP.intensity,
            set: (PP, JP) => {
              PP.intensity = JP
            }
          },
          metadata: JP
        }, jP, vP), (0, aP.j)(null, null, SP, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: PP => "direction" in PP,
            get: PP => PP.direction,
            set: (PP, JP) => {
              PP.direction = JP
            }
          },
          metadata: JP
        }, yP, zP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP
    })();
    class sJ extends eP.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let SJ = (() => {
      var PP, JP, RP, AP, fP, sP, SP, GP;
      let lP, wP, IP, gP, jP, vP, yP, zP, pP, xP = dP.b,
        LP = [],
        HP = [],
        ZP = [],
        nP = [],
        DP = [],
        TP = [],
        hP = [],
        iP = [],
        WP = [],
        mP = [],
        OP = [],
        rP = [],
        XP = [],
        oP = [],
        NP = [],
        cP = [],
        FP = [],
        kP = [];
      return PP = class extends xP {
        get isEnabled() {
          return (0, aP.d)(this, JP, "f")
        }
        set isEnabled(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, aP.d)(this, RP, "f")
        }
        set linkSheenWithAlbedo(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get texture() {
          return (0, aP.d)(this, AP, "f")
        }
        set texture(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, aP.d)(this, fP, "f")
        }
        set useRoughnessFromMainTexture(PP) {
          (0, aP.g)(this, fP, PP, "f")
        }
        get roughness() {
          return (0, aP.d)(this, sP, "f")
        }
        set roughness(PP) {
          (0, aP.g)(this, sP, PP, "f")
        }
        get textureRoughness() {
          return (0, aP.d)(this, SP, "f")
        }
        set textureRoughness(PP) {
          (0, aP.g)(this, SP, PP, "f")
        }
        get albedoScaling() {
          return (0, aP.d)(this, GP, "f")
        }
        set albedoScaling(PP) {
          (0, aP.g)(this, GP, PP, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(PP) {
          let lP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(PP, "Sheen", 120, new sJ, lP), this._isEnabled = !1, JP.set(this, (0, aP.l)(this, LP, !1)), this._linkSheenWithAlbedo = ((0, aP.l)(this, HP), !1), RP.set(this, (0, aP.l)(this, ZP, !1)), this.intensity = ((0, aP.l)(this, nP), (0, aP.l)(this, DP, 1)), this.color = ((0, aP.l)(this, TP), (0, aP.l)(this, hP, CP.c.White())), this._texture = ((0, aP.l)(this, iP), null), AP.set(this, (0, aP.l)(this, WP, null)), this._useRoughnessFromMainTexture = ((0, aP.l)(this, mP), !0), fP.set(this, (0, aP.l)(this, OP, !0)), this._roughness = ((0, aP.l)(this, rP), null), sP.set(this, (0, aP.l)(this, XP, null)), this._textureRoughness = ((0, aP.l)(this, oP), null), SP.set(this, (0, aP.l)(this, NP, null)), this._albedoScaling = ((0, aP.l)(this, cP), !1), GP.set(this, (0, aP.l)(this, FP, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, aP.l)(this, kP), this._internalMarkAllSubMeshesAsTexturesDirty = PP._dirtyCallbacks[1]
        }
        isReadyForSubMesh(PP, JP) {
          if (!this._isEnabled) return !0;
          if (PP._areTexturesDirty && JP.texturesEnabled) {
            if (this._texture && bP.e.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && bP.e.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(PP, JP) {
          this._isEnabled ? (PP.SHEEN = !0, PP.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, PP.SHEEN_ROUGHNESS = null !== this._roughness, PP.SHEEN_ALBEDOSCALING = this._albedoScaling, PP.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, PP._areTexturesDirty && JP.texturesEnabled && (this._texture && bP.e.SheenTextureEnabled ? ((0, EP.W)(this._texture, PP, "SHEEN_TEXTURE"), PP.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : PP.SHEEN_TEXTURE = !1, this._textureRoughness && bP.e.SheenTextureEnabled ? (0, EP.W)(this._textureRoughness, PP, "SHEEN_TEXTURE_ROUGHNESS") : PP.SHEEN_TEXTURE_ROUGHNESS = !1)) : (PP.SHEEN = !1, PP.SHEEN_TEXTURE = !1, PP.SHEEN_TEXTURE_ROUGHNESS = !1, PP.SHEEN_LINKWITHALBEDO = !1, PP.SHEEN_ROUGHNESS = !1, PP.SHEEN_ALBEDOSCALING = !1, PP.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, PP.SHEEN_GAMMATEXTURE = !1, PP.SHEEN_TEXTUREDIRECTUV = 0, PP.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(PP, JP, RP, AP) {
          if (!this._isEnabled) return;
          const fP = AP.materialDefines,
            sP = this._material.isFrozen;
          PP.useUbo && sP && PP.isSync || ((this._texture || this._textureRoughness) && bP.e.SheenTextureEnabled && (PP.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, EP.y)(this._texture, PP, "sheen"), this._textureRoughness && !fP.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, EP.y)(this._textureRoughness, PP, "sheenRoughness")), PP.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && PP.updateFloat("vSheenRoughness", this._roughness)), JP.texturesEnabled && (this._texture && bP.e.SheenTextureEnabled && PP.setTexture("sheenSampler", this._texture), this._textureRoughness && !fP.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && bP.e.SheenTextureEnabled && PP.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(PP) {
          return this._texture === PP || this._textureRoughness === PP
        }
        getActiveTextures(PP) {
          this._texture && PP.push(this._texture), this._textureRoughness && PP.push(this._textureRoughness)
        }
        getAnimatables(PP) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && PP.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && PP.push(this._textureRoughness)
        }
        dispose(PP) {
          PP && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(PP, JP, RP) {
          return PP.SHEEN && JP.addFallback(RP++, "SHEEN"), RP
        }
        getSamplers(PP) {
          PP.push("sheenSampler", "sheenRoughnessSampler")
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
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, fP = new WeakMap, sP = new WeakMap, SP = new WeakMap, GP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(xP[Symbol.metadata] ?? null) : void 0;
        lP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], wP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], IP = [(0, YP.F)()], gP = [(0, YP.k)()], jP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], vP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], yP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], zP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], pP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], (0, aP.j)(PP, null, lP, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: JP
        }, LP, HP), (0, aP.j)(PP, null, wP, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: PP => "linkSheenWithAlbedo" in PP,
            get: PP => PP.linkSheenWithAlbedo,
            set: (PP, JP) => {
              PP.linkSheenWithAlbedo = JP
            }
          },
          metadata: JP
        }, ZP, nP), (0, aP.j)(PP, null, jP, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: PP => "texture" in PP,
            get: PP => PP.texture,
            set: (PP, JP) => {
              PP.texture = JP
            }
          },
          metadata: JP
        }, WP, mP), (0, aP.j)(PP, null, vP, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRoughnessFromMainTexture" in PP,
            get: PP => PP.useRoughnessFromMainTexture,
            set: (PP, JP) => {
              PP.useRoughnessFromMainTexture = JP
            }
          },
          metadata: JP
        }, OP, rP), (0, aP.j)(PP, null, yP, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "roughness" in PP,
            get: PP => PP.roughness,
            set: (PP, JP) => {
              PP.roughness = JP
            }
          },
          metadata: JP
        }, XP, oP), (0, aP.j)(PP, null, zP, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "textureRoughness" in PP,
            get: PP => PP.textureRoughness,
            set: (PP, JP) => {
              PP.textureRoughness = JP
            }
          },
          metadata: JP
        }, NP, cP), (0, aP.j)(PP, null, pP, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: PP => "albedoScaling" in PP,
            get: PP => PP.albedoScaling,
            set: (PP, JP) => {
              PP.albedoScaling = JP
            }
          },
          metadata: JP
        }, FP, kP), (0, aP.j)(null, null, IP, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "intensity" in PP,
            get: PP => PP.intensity,
            set: (PP, JP) => {
              PP.intensity = JP
            }
          },
          metadata: JP
        }, DP, TP), (0, aP.j)(null, null, gP, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: PP => "color" in PP,
            get: PP => PP.color,
            set: (PP, JP) => {
              PP.color = JP
            }
          },
          metadata: JP
        }, hP, iP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP
    })();
    class GJ extends eP.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let lJ = (() => {
      var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP;
      let xP, LP, HP, ZP, nP, DP, TP, hP, iP, WP, mP, OP, rP, XP, oP, NP, cP, FP, qP, eP, KP, BP, QP, MP, UP, tP, VP, uP, PJ, JJ, RJ = dP.b,
        AJ = [],
        fJ = [],
        sJ = [],
        SJ = [],
        lJ = [],
        wJ = [],
        IJ = [],
        gJ = [],
        jJ = [],
        vJ = [],
        yJ = [],
        zJ = [],
        pJ = [],
        xJ = [],
        LJ = [],
        HJ = [],
        ZJ = [],
        nJ = [],
        DJ = [],
        TJ = [],
        hJ = [],
        aJ = [],
        YJ = [],
        iJ = [],
        WJ = [],
        mJ = [],
        OJ = [],
        rJ = [],
        XJ = [],
        oJ = [],
        NJ = [],
        cJ = [],
        FJ = [],
        kJ = [],
        qJ = [],
        eJ = [],
        dJ = [],
        KJ = [],
        BJ = [],
        QJ = [],
        CJ = [],
        MJ = [],
        UJ = [],
        tJ = [],
        bJ = [],
        VJ = [],
        EJ = [],
        uJ = [],
        PR = [],
        JR = [],
        RR = [],
        AR = [],
        fR = [],
        sR = [],
        SR = [],
        GR = [],
        lR = [],
        wR = [],
        IR = [],
        gR = [];
      return PP = class extends RJ {
        get isRefractionEnabled() {
          return (0, aP.d)(this, JP, "f")
        }
        set isRefractionEnabled(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get isTranslucencyEnabled() {
          return (0, aP.d)(this, RP, "f")
        }
        set isTranslucencyEnabled(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get isDispersionEnabled() {
          return (0, aP.d)(this, AP, "f")
        }
        set isDispersionEnabled(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        get isScatteringEnabled() {
          return (0, aP.d)(this, fP, "f")
        }
        set isScatteringEnabled(PP) {
          (0, aP.g)(this, fP, PP, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(PP) {
          this._scene.enableSubSurfaceForPrePass() && PP && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(PP))
        }
        get useAlbedoToTintRefraction() {
          return (0, aP.d)(this, sP, "f")
        }
        set useAlbedoToTintRefraction(PP) {
          (0, aP.g)(this, sP, PP, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, aP.d)(this, SP, "f")
        }
        set useAlbedoToTintTranslucency(PP) {
          (0, aP.g)(this, SP, PP, "f")
        }
        get thicknessTexture() {
          return (0, aP.d)(this, GP, "f")
        }
        set thicknessTexture(PP) {
          (0, aP.g)(this, GP, PP, "f")
        }
        get refractionTexture() {
          return (0, aP.d)(this, lP, "f")
        }
        set refractionTexture(PP) {
          (0, aP.g)(this, lP, PP, "f")
        }
        get indexOfRefraction() {
          return (0, aP.d)(this, wP, "f")
        }
        set indexOfRefraction(PP) {
          (0, aP.g)(this, wP, PP, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(PP) {
          const JP = PP >= 1 ? PP : -1;
          this._volumeIndexOfRefraction !== JP && (this._volumeIndexOfRefraction = JP, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, aP.d)(this, IP, "f")
        }
        set invertRefractionY(PP) {
          (0, aP.g)(this, IP, PP, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, aP.d)(this, gP, "f")
        }
        set linkRefractionWithTransparency(PP) {
          (0, aP.g)(this, gP, PP, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, aP.d)(this, jP, "f")
        }
        set useMaskFromThicknessTexture(PP) {
          (0, aP.g)(this, jP, PP, "f")
        }
        get refractionIntensityTexture() {
          return (0, aP.d)(this, vP, "f")
        }
        set refractionIntensityTexture(PP) {
          (0, aP.g)(this, vP, PP, "f")
        }
        get translucencyIntensityTexture() {
          return (0, aP.d)(this, yP, "f")
        }
        set translucencyIntensityTexture(PP) {
          (0, aP.g)(this, yP, PP, "f")
        }
        get translucencyColorTexture() {
          return (0, aP.d)(this, zP, "f")
        }
        set translucencyColorTexture(PP) {
          (0, aP.g)(this, zP, PP, "f")
        }
        get useGltfStyleTextures() {
          return (0, aP.d)(this, pP, "f")
        }
        set useGltfStyleTextures(PP) {
          (0, aP.g)(this, pP, PP, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(PP) {
          this.legacyTranslucency = PP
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
        constructor(xP) {
          let LP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(xP, "PBRSubSurface", 130, new GJ, LP), this._isRefractionEnabled = !1, JP.set(this, (0, aP.l)(this, AJ, !1)), this._isTranslucencyEnabled = ((0, aP.l)(this, fJ), !1), RP.set(this, (0, aP.l)(this, sJ, !1)), this._isDispersionEnabled = ((0, aP.l)(this, SJ), !1), AP.set(this, (0, aP.l)(this, lJ, !1)), this._isScatteringEnabled = ((0, aP.l)(this, wJ), !1), fP.set(this, (0, aP.l)(this, IJ, !1)), this._scatteringDiffusionProfileIndex = ((0, aP.l)(this, gJ), (0, aP.l)(this, jJ, 0)), this.refractionIntensity = ((0, aP.l)(this, vJ), (0, aP.l)(this, yJ, 1)), this.translucencyIntensity = ((0, aP.l)(this, zJ), (0, aP.l)(this, pJ, 1)), this._useAlbedoToTintRefraction = ((0, aP.l)(this, xJ), !1), sP.set(this, (0, aP.l)(this, LJ, !1)), this._useAlbedoToTintTranslucency = ((0, aP.l)(this, HJ), !1), SP.set(this, (0, aP.l)(this, ZJ, !1)), this._thicknessTexture = ((0, aP.l)(this, nJ), null), GP.set(this, (0, aP.l)(this, DJ, null)), this._refractionTexture = ((0, aP.l)(this, TJ), null), lP.set(this, (0, aP.l)(this, hJ, null)), this._indexOfRefraction = ((0, aP.l)(this, aJ), 1.5), wP.set(this, (0, aP.l)(this, YJ, 1.5)), this._volumeIndexOfRefraction = ((0, aP.l)(this, iJ), (0, aP.l)(this, WJ, -1)), this._invertRefractionY = ((0, aP.l)(this, mJ), !1), IP.set(this, (0, aP.l)(this, OJ, !1)), this._linkRefractionWithTransparency = ((0, aP.l)(this, rJ), !1), gP.set(this, (0, aP.l)(this, XJ, !1)), this.minimumThickness = ((0, aP.l)(this, oJ), (0, aP.l)(this, NJ, 0)), this.maximumThickness = ((0, aP.l)(this, cJ), (0, aP.l)(this, FJ, 1)), this.useThicknessAsDepth = ((0, aP.l)(this, kJ), (0, aP.l)(this, qJ, !1)), this.tintColor = ((0, aP.l)(this, eJ), (0, aP.l)(this, dJ, CP.c.White())), this.tintColorAtDistance = ((0, aP.l)(this, KJ), (0, aP.l)(this, BJ, 1)), this.dispersion = ((0, aP.l)(this, QJ), (0, aP.l)(this, CJ, 0)), this.diffusionDistance = ((0, aP.l)(this, MJ), (0, aP.l)(this, UJ, CP.c.White())), this._useMaskFromThicknessTexture = ((0, aP.l)(this, tJ), !1), jP.set(this, (0, aP.l)(this, bJ, !1)), this._refractionIntensityTexture = ((0, aP.l)(this, VJ), null), vP.set(this, (0, aP.l)(this, EJ, null)), this._translucencyIntensityTexture = ((0, aP.l)(this, uJ), null), yP.set(this, (0, aP.l)(this, PR, null)), this.translucencyColor = ((0, aP.l)(this, JR), (0, aP.l)(this, RR, null)), this._translucencyColorTexture = ((0, aP.l)(this, AR), null), zP.set(this, (0, aP.l)(this, fR, null)), this._useGltfStyleTextures = ((0, aP.l)(this, sR), !0), pP.set(this, (0, aP.l)(this, SR, !0)), this.applyAlbedoAfterSubSurface = ((0, aP.l)(this, GR), (0, aP.l)(this, lR, PP.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, aP.l)(this, wR), (0, aP.l)(this, IR, PP.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, aP.l)(this, gR), this._scene = xP.YM(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = xP._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = xP._dirtyCallbacks[32]
        }
        isReadyForSubMesh(PP, JP) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (PP._areTexturesDirty && JP.texturesEnabled) {
            if (this._thicknessTexture && bP.e.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && bP.e.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && bP.e.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && bP.e.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const PP = this._getRefractionTexture(JP);
            if (PP && bP.e.RefractionTextureEnabled && !PP.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(PP, JP) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return PP.SUBSURFACE = !1, PP.SS_DISPERSION = !1, PP.SS_TRANSLUCENCY = !1, PP.SS_SCATTERING = !1, PP.SS_REFRACTION = !1, PP.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, PP.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, PP.SS_THICKNESSANDMASK_TEXTURE = !1, PP.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, PP.SS_HAS_THICKNESS = !1, PP.SS_REFRACTIONINTENSITY_TEXTURE = !1, PP.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, PP.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, PP.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, PP.SS_REFRACTIONMAP_3D = !1, PP.SS_REFRACTIONMAP_OPPOSITEZ = !1, PP.SS_LODINREFRACTIONALPHA = !1, PP.SS_GAMMAREFRACTION = !1, PP.SS_RGBDREFRACTION = !1, PP.SS_LINEARSPECULARREFRACTION = !1, PP.SS_LINKREFRACTIONTOTRANSPARENCY = !1, PP.SS_ALBEDOFORREFRACTIONTINT = !1, PP.SS_ALBEDOFORTRANSLUCENCYTINT = !1, PP.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, PP.SS_USE_THICKNESS_AS_DEPTH = !1, PP.SS_USE_GLTF_TEXTURES = !1, PP.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, PP.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, PP.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(PP.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (PP._areTexturesDirty) {
            if (PP.SUBSURFACE = !0, PP.SS_DISPERSION = this._isDispersionEnabled, PP.SS_TRANSLUCENCY = this._isTranslucencyEnabled, PP.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, PP.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, PP.SS_SCATTERING = this._isScatteringEnabled, PP.SS_THICKNESSANDMASK_TEXTURE = !1, PP.SS_REFRACTIONINTENSITY_TEXTURE = !1, PP.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, PP.SS_HAS_THICKNESS = !1, PP.SS_USE_GLTF_TEXTURES = !1, PP.SS_REFRACTION = !1, PP.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, PP.SS_REFRACTIONMAP_3D = !1, PP.SS_GAMMAREFRACTION = !1, PP.SS_RGBDREFRACTION = !1, PP.SS_LINEARSPECULARREFRACTION = !1, PP.SS_REFRACTIONMAP_OPPOSITEZ = !1, PP.SS_LODINREFRACTIONALPHA = !1, PP.SS_LINKREFRACTIONTOTRANSPARENCY = !1, PP.SS_ALBEDOFORREFRACTIONTINT = !1, PP.SS_ALBEDOFORTRANSLUCENCYTINT = !1, PP.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, PP.SS_USE_THICKNESS_AS_DEPTH = !1, PP.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, PP.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, PP._areTexturesDirty && JP.texturesEnabled && (this._thicknessTexture && bP.e.ThicknessTextureEnabled && (0, EP.W)(this._thicknessTexture, PP, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && bP.e.RefractionIntensityTextureEnabled && (0, EP.W)(this._refractionIntensityTexture, PP, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && bP.e.TranslucencyIntensityTextureEnabled && (0, EP.W)(this._translucencyIntensityTexture, PP, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && bP.e.TranslucencyColorTextureEnabled && ((0, EP.W)(this._translucencyColorTexture, PP, "SS_TRANSLUCENCYCOLOR_TEXTURE"), PP.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), PP.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, PP.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, PP.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, PP.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && JP.texturesEnabled) {
              const RP = this._getRefractionTexture(JP);
              RP && bP.e.RefractionTextureEnabled && (PP.SS_REFRACTION = !0, PP.SS_REFRACTIONMAP_3D = RP.isCube, PP.SS_GAMMAREFRACTION = RP.gammaSpace, PP.SS_RGBDREFRACTION = RP.isRGBD, PP.SS_LINEARSPECULARREFRACTION = RP.linearSpecularLOD, PP.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && RP.isCube ? !RP.invertZ : RP.invertZ, PP.SS_LODINREFRACTIONALPHA = RP.lodLevelInAlpha, PP.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, PP.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, PP.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = RP.isCube && RP.boundingBoxSize, PP.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (PP.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(PP, JP, RP, AP) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) PP.updateFloat2("vThicknessParam", 0, 0);
            else {
              AP.getRenderingMesh().getWorldMatrix().decompose(kP.m.Cy[0]);
              const JP = Math.max(Math.abs(kP.m.Cy[0].x), Math.abs(kP.m.Cy[0].y), Math.abs(kP.m.Cy[0].z));
              PP.updateFloat2("vThicknessParam", this.minimumThickness * JP, (this.maximumThickness - this.minimumThickness) * JP)
            }
        }
        bindForSubMesh(PP, JP, RP, AP) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const fP = AP.materialDefines,
            sP = this._material.isFrozen,
            SP = this._material.realTimeFiltering,
            GP = fP.LODBASEDMICROSFURACE,
            lP = this._getRefractionTexture(JP);
          if (!PP.useUbo || !sP || !PP.isSync) {
            if (this._thicknessTexture && bP.e.ThicknessTextureEnabled && (PP.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, EP.y)(this._thicknessTexture, PP, "thickness")), this._refractionIntensityTexture && bP.e.RefractionIntensityTextureEnabled && fP.SS_REFRACTIONINTENSITY_TEXTURE && (PP.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, EP.y)(this._refractionIntensityTexture, PP, "refractionIntensity")), this._translucencyColorTexture && bP.e.TranslucencyColorTextureEnabled && fP.SS_TRANSLUCENCYCOLOR_TEXTURE && (PP.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, EP.y)(this._translucencyColorTexture, PP, "translucencyColor")), this._translucencyIntensityTexture && bP.e.TranslucencyIntensityTextureEnabled && fP.SS_TRANSLUCENCYINTENSITY_TEXTURE && (PP.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, EP.y)(this._translucencyIntensityTexture, PP, "translucencyIntensity")), lP && bP.e.RefractionTextureEnabled) {
              PP.fAP("refractionMatrix", lP.getRefractionTextureMatrix());
              let JP = 1;
              lP.isCube || lP.depth && (JP = lP.depth);
              const RP = lP.getSize().width,
                AP = this.volumeIndexOfRefraction;
              if (PP.updateFloat4("vRefractionInfos", lP.level, 1 / AP, JP, this._invertRefractionY ? -1 : 1), PP.updateFloat4("vRefractionMicrosurfaceInfos", RP, lP.lodGenerationScale, lP.lodGenerationOffset, 1 / this.indexOfRefraction), SP && PP.updateFloat2("vRefractionFilteringInfo", RP, Math.log2(RP)), lP.boundingBoxSize) {
                const JP = lP;
                PP.updateVector3("vRefractionPosition", JP.boundingBoxPosition), PP.updateVector3("vRefractionSize", JP.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && PP.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), PP.updateColor3("vDiffusionDistance", this.diffusionDistance), PP.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), PP.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), PP.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), PP.updateFloat("dispersion", this.dispersion)
          }
          JP.texturesEnabled && (this._thicknessTexture && bP.e.ThicknessTextureEnabled && PP.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && bP.e.RefractionIntensityTextureEnabled && fP.SS_REFRACTIONINTENSITY_TEXTURE && PP.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && bP.e.TranslucencyIntensityTextureEnabled && fP.SS_TRANSLUCENCYINTENSITY_TEXTURE && PP.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && bP.e.TranslucencyColorTextureEnabled && fP.SS_TRANSLUCENCYCOLOR_TEXTURE && PP.setTexture("translucencyColorSampler", this._translucencyColorTexture), lP && bP.e.RefractionTextureEnabled && (GP ? PP.setTexture("refractionSampler", lP) : (PP.setTexture("refractionSampler", lP._lodTextureMid || lP), PP.setTexture("refractionSamplerLow", lP._lodTextureLow || lP), PP.setTexture("refractionSamplerHigh", lP._lodTextureHigh || lP))))
        }
        _getRefractionTexture(PP) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? PP.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(PP) {
          bP.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && PP.push(this._refractionTexture)
        }
        hasTexture(PP) {
          return this._thicknessTexture === PP || (this._refractionTexture === PP || (this._refractionIntensityTexture === PP || (this._translucencyIntensityTexture === PP || this._translucencyColorTexture === PP)))
        }
        hasRenderTargetTextures() {
          return !!(bP.e.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(PP) {
          this._thicknessTexture && PP.push(this._thicknessTexture), this._refractionTexture && PP.push(this._refractionTexture), this._refractionIntensityTexture && PP.push(this._refractionIntensityTexture), this._translucencyColorTexture && PP.push(this._translucencyColorTexture), this._translucencyIntensityTexture && PP.push(this._translucencyIntensityTexture)
        }
        getAnimatables(PP) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && PP.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && PP.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && PP.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && PP.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && PP.push(this._translucencyIntensityTexture)
        }
        dispose(PP) {
          PP && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(PP, JP, RP) {
          return PP.SS_SCATTERING && JP.addFallback(RP++, "SS_SCATTERING"), PP.SS_TRANSLUCENCY && JP.addFallback(RP++, "SS_TRANSLUCENCY"), RP
        }
        getSamplers(PP) {
          PP.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, fP = new WeakMap, sP = new WeakMap, SP = new WeakMap, GP = new WeakMap, lP = new WeakMap, wP = new WeakMap, IP = new WeakMap, gP = new WeakMap, jP = new WeakMap, vP = new WeakMap, yP = new WeakMap, zP = new WeakMap, pP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(RJ[Symbol.metadata] ?? null) : void 0;
        xP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], LP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], HP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], ZP = [(0, YP.F)(), (0, YP.d)("_markScenePrePassDirty")], nP = [(0, YP.F)()], DP = [(0, YP.F)()], TP = [(0, YP.F)()], hP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], iP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], WP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], mP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], OP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], rP = [(0, YP.F)()], XP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], oP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], NP = [(0, YP.F)()], cP = [(0, YP.F)()], FP = [(0, YP.F)()], qP = [(0, YP.k)()], eP = [(0, YP.F)()], KP = [(0, YP.F)()], BP = [(0, YP.k)()], QP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], MP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], UP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], tP = [(0, YP.k)()], VP = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], uP = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], PJ = [(0, YP.F)()], JJ = [(0, YP.F)()], (0, aP.j)(PP, null, xP, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isRefractionEnabled" in PP,
            get: PP => PP.isRefractionEnabled,
            set: (PP, JP) => {
              PP.isRefractionEnabled = JP
            }
          },
          metadata: JP
        }, AJ, fJ), (0, aP.j)(PP, null, LP, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isTranslucencyEnabled" in PP,
            get: PP => PP.isTranslucencyEnabled,
            set: (PP, JP) => {
              PP.isTranslucencyEnabled = JP
            }
          },
          metadata: JP
        }, sJ, SJ), (0, aP.j)(PP, null, HP, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isDispersionEnabled" in PP,
            get: PP => PP.isDispersionEnabled,
            set: (PP, JP) => {
              PP.isDispersionEnabled = JP
            }
          },
          metadata: JP
        }, lJ, wJ), (0, aP.j)(PP, null, ZP, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isScatteringEnabled" in PP,
            get: PP => PP.isScatteringEnabled,
            set: (PP, JP) => {
              PP.isScatteringEnabled = JP
            }
          },
          metadata: JP
        }, IJ, gJ), (0, aP.j)(PP, null, hP, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAlbedoToTintRefraction" in PP,
            get: PP => PP.useAlbedoToTintRefraction,
            set: (PP, JP) => {
              PP.useAlbedoToTintRefraction = JP
            }
          },
          metadata: JP
        }, LJ, HJ), (0, aP.j)(PP, null, iP, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAlbedoToTintTranslucency" in PP,
            get: PP => PP.useAlbedoToTintTranslucency,
            set: (PP, JP) => {
              PP.useAlbedoToTintTranslucency = JP
            }
          },
          metadata: JP
        }, ZJ, nJ), (0, aP.j)(PP, null, WP, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "thicknessTexture" in PP,
            get: PP => PP.thicknessTexture,
            set: (PP, JP) => {
              PP.thicknessTexture = JP
            }
          },
          metadata: JP
        }, DJ, TJ), (0, aP.j)(PP, null, mP, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "refractionTexture" in PP,
            get: PP => PP.refractionTexture,
            set: (PP, JP) => {
              PP.refractionTexture = JP
            }
          },
          metadata: JP
        }, hJ, aJ), (0, aP.j)(PP, null, OP, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: PP => "indexOfRefraction" in PP,
            get: PP => PP.indexOfRefraction,
            set: (PP, JP) => {
              PP.indexOfRefraction = JP
            }
          },
          metadata: JP
        }, YJ, iJ), (0, aP.j)(PP, null, XP, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: PP => "invertRefractionY" in PP,
            get: PP => PP.invertRefractionY,
            set: (PP, JP) => {
              PP.invertRefractionY = JP
            }
          },
          metadata: JP
        }, OJ, rJ), (0, aP.j)(PP, null, oP, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: PP => "linkRefractionWithTransparency" in PP,
            get: PP => PP.linkRefractionWithTransparency,
            set: (PP, JP) => {
              PP.linkRefractionWithTransparency = JP
            }
          },
          metadata: JP
        }, XJ, oJ), (0, aP.j)(PP, null, QP, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "useMaskFromThicknessTexture" in PP,
            get: PP => PP.useMaskFromThicknessTexture,
            set: (PP, JP) => {
              PP.useMaskFromThicknessTexture = JP
            }
          },
          metadata: JP
        }, bJ, VJ), (0, aP.j)(PP, null, MP, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "refractionIntensityTexture" in PP,
            get: PP => PP.refractionIntensityTexture,
            set: (PP, JP) => {
              PP.refractionIntensityTexture = JP
            }
          },
          metadata: JP
        }, EJ, uJ), (0, aP.j)(PP, null, UP, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "translucencyIntensityTexture" in PP,
            get: PP => PP.translucencyIntensityTexture,
            set: (PP, JP) => {
              PP.translucencyIntensityTexture = JP
            }
          },
          metadata: JP
        }, PR, JR), (0, aP.j)(PP, null, VP, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "translucencyColorTexture" in PP,
            get: PP => PP.translucencyColorTexture,
            set: (PP, JP) => {
              PP.translucencyColorTexture = JP
            }
          },
          metadata: JP
        }, fR, sR), (0, aP.j)(PP, null, uP, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: PP => "useGltfStyleTextures" in PP,
            get: PP => PP.useGltfStyleTextures,
            set: (PP, JP) => {
              PP.useGltfStyleTextures = JP
            }
          },
          metadata: JP
        }, SR, GR), (0, aP.j)(null, null, nP, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: PP => "_scatteringDiffusionProfileIndex" in PP,
            get: PP => PP._scatteringDiffusionProfileIndex,
            set: (PP, JP) => {
              PP._scatteringDiffusionProfileIndex = JP
            }
          },
          metadata: JP
        }, jJ, vJ), (0, aP.j)(null, null, DP, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "refractionIntensity" in PP,
            get: PP => PP.refractionIntensity,
            set: (PP, JP) => {
              PP.refractionIntensity = JP
            }
          },
          metadata: JP
        }, yJ, zJ), (0, aP.j)(null, null, TP, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "translucencyIntensity" in PP,
            get: PP => PP.translucencyIntensity,
            set: (PP, JP) => {
              PP.translucencyIntensity = JP
            }
          },
          metadata: JP
        }, pJ, xJ), (0, aP.j)(null, null, rP, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: PP => "_volumeIndexOfRefraction" in PP,
            get: PP => PP._volumeIndexOfRefraction,
            set: (PP, JP) => {
              PP._volumeIndexOfRefraction = JP
            }
          },
          metadata: JP
        }, WJ, mJ), (0, aP.j)(null, null, NP, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: PP => "minimumThickness" in PP,
            get: PP => PP.minimumThickness,
            set: (PP, JP) => {
              PP.minimumThickness = JP
            }
          },
          metadata: JP
        }, NJ, cJ), (0, aP.j)(null, null, cP, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: PP => "maximumThickness" in PP,
            get: PP => PP.maximumThickness,
            set: (PP, JP) => {
              PP.maximumThickness = JP
            }
          },
          metadata: JP
        }, FJ, kJ), (0, aP.j)(null, null, FP, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: PP => "useThicknessAsDepth" in PP,
            get: PP => PP.useThicknessAsDepth,
            set: (PP, JP) => {
              PP.useThicknessAsDepth = JP
            }
          },
          metadata: JP
        }, qJ, eJ), (0, aP.j)(null, null, qP, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintColor" in PP,
            get: PP => PP.tintColor,
            set: (PP, JP) => {
              PP.tintColor = JP
            }
          },
          metadata: JP
        }, dJ, KJ), (0, aP.j)(null, null, eP, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: PP => "tintColorAtDistance" in PP,
            get: PP => PP.tintColorAtDistance,
            set: (PP, JP) => {
              PP.tintColorAtDistance = JP
            }
          },
          metadata: JP
        }, BJ, QJ), (0, aP.j)(null, null, KP, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: PP => "dispersion" in PP,
            get: PP => PP.dispersion,
            set: (PP, JP) => {
              PP.dispersion = JP
            }
          },
          metadata: JP
        }, CJ, MJ), (0, aP.j)(null, null, BP, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: PP => "diffusionDistance" in PP,
            get: PP => PP.diffusionDistance,
            set: (PP, JP) => {
              PP.diffusionDistance = JP
            }
          },
          metadata: JP
        }, UJ, tJ), (0, aP.j)(null, null, tP, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "translucencyColor" in PP,
            get: PP => PP.translucencyColor,
            set: (PP, JP) => {
              PP.translucencyColor = JP
            }
          },
          metadata: JP
        }, RR, AR), (0, aP.j)(null, null, PJ, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: PP => "applyAlbedoAfterSubSurface" in PP,
            get: PP => PP.applyAlbedoAfterSubSurface,
            set: (PP, JP) => {
              PP.applyAlbedoAfterSubSurface = JP
            }
          },
          metadata: JP
        }, lR, wR), (0, aP.j)(null, null, JJ, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: PP => "legacyTranslucency" in PP,
            get: PP => PP.legacyTranslucency,
            set: (PP, JP) => {
              PP.legacyTranslucency = JP
            }
          },
          metadata: JP
        }, IR, gR), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, PP.DEFAULT_LEGACY_TRANSLUCENCY = !1, PP
    })();
    var wJ = RP(44907),
      IJ = RP(44884),
      gJ = RP(44919),
      jJ = RP(44924),
      vJ = RP(44926),
      yJ = RP(44935),
      zJ = RP(44943),
      pJ = RP(44947),
      xJ = RP(44430);
    const LJ = {
      effect: null,
      subMesh: null
    };
    class HJ extends((0, zJ.d)((0, yJ.e)(eP.c))) {}
    class ZJ extends((0, MP.d)(HJ)) {
      constructor(PP) {
        super(PP), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class nJ extends((0, pJ.b)(tP.c)) {}
    let DJ = (() => {
      var PP, JP;
      let AP, fP = nJ,
        SP = [],
        GP = [];
      return PP = class extends fP {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(PP) {
          this._realTimeFiltering = PP, this.LsP(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(PP) {
          this._realTimeFilteringQuality = PP, this.LsP(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, aP.d)(this, JP, "f")
        }
        set debugMode(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        constructor(RP, AP) {
          super(RP, AP, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || PP.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new kP.v(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = PP.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = CP.c.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new CP.c(0, 0, 0), this._albedoColor = new CP.c(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new CP.c(1, 1, 1), this._reflectionColor = new CP.c(1, 1, 1), this._emissiveColor = new CP.c(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = PP.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new WP.i(16), this._globalAmbientColor = new CP.c(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, JP.set(this, (0, aP.l)(this, SP, 0)), this.debugLimit = ((0, aP.l)(this, GP), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new BP(this), this.clearCoat = new PJ(this), this.iridescence = new RJ(this), this.anisotropy = new fJ(this), this.sheen = new SJ(this), this.subSurface = new lJ(this), this.detailMap = new wJ.d(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), bP.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = oP(this.YM()), this.prePassConfiguration = new QP.b
        }
        get hasRenderTargetTextures() {
          return !!(bP.e.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === PP.PBRMATERIAL_OPAQUE || this._transparencyMode === PP.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === PP.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== PP.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(PP, JP, RP) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const AP = JP._drawWrapper;
          if (AP.effect && this.isFrozen && AP._wasPreviouslyReady && AP._wasPreviouslyUsingInstances === RP) return !0;
          JP.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), JP.materialDefines = new ZJ(this._eventInfo.defineNames));
          const fP = JP.materialDefines;
          if (this._isReadyForSubMesh(JP)) return !0;
          const sP = this.YM(),
            SP = sP.Ky();
          if (fP._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, sP.texturesEnabled)) {
            if (this._albedoTexture && bP.e.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && bP.e.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && bP.e.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && bP.e.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && bP.e.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const PP = this._getReflectionTexture();
            if (PP && bP.e.ReflectionTextureEnabled) {
              if (!PP.isReadyOrNotBlocking()) return !1;
              if (PP.irradianceTexture) {
                if (!PP.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!PP.sphericalPolynomial && PP.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && bP.e.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && bP.e.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (bP.e.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (SP.getCaps().standardDerivatives && this._bumpTexture && bP.e.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && bP.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = fP, this._eventInfo.subMesh = JP, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (fP._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (fP.AREALIGHTUSED || fP.CLUSTLIGHT_BATCH)
            for (let gP = 0; gP < PP.lightSources.length; gP++)
              if (!PP.lightSources[gP]._isReady()) return !1;
          if (SP.getCaps().standardDerivatives || PP.isVerticesDataPresent(qP.k.NormalKind) || (PP.createNormals(!0), iP.e.Warn("PBRMaterial: Normals have been created for the mesh: " + PP.name)), !(0, EP.b)(sP, PP, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const GP = JP.effect,
            lP = fP._areLightsDisposed,
            wP = this._prepareEffect(PP, JP.getRenderingMesh(), fP, this.onCompiled, this.onError, RP, null);
          let IP = !1;
          if (wP)
            if (this._onEffectCreatedObservable && (LJ.effect = wP, LJ.subMesh = JP, this._onEffectCreatedObservable.notifyObservers(LJ)), this.allowShaderHotSwapping && GP && !wP.isReady()) {
              if (fP.markAsUnprocessed(), IP = this.isFrozen, lP) return fP._areLightsDisposed = !0, !1
            } else sP.resetCachedMaterial(), JP.setEffect(wP, fP, this._materialContext);
          return !(!JP.effect || !JP.effect.isReady()) && (fP._renderId = sP.getRenderId(), AP._wasPreviouslyReady = !IP, AP._wasPreviouslyUsingInstances = !!RP, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(JP, RP, AP) {
          let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(JP, RP, AP, SP, GP), !AP.isDirty) return null;
          AP.markAsProcessed();
          const lP = this.YM().Ky(),
            wP = new VP.c;
          let IP = 0;
          AP.USESPHERICALINVERTEX && wP.addFallback(IP++, "USESPHERICALINVERTEX"), AP.FOG && wP.addFallback(IP, "FOG"), AP.SPECULARAA && wP.addFallback(IP, "SPECULARAA"), AP.POINTSIZE && wP.addFallback(IP, "POINTSIZE"), AP.LOGARITHMICDEPTH && wP.addFallback(IP, "LOGARITHMICDEPTH"), AP.PARALLAX && wP.addFallback(IP, "PARALLAX"), AP.PARALLAX_RHS && wP.addFallback(IP, "PARALLAX_RHS"), AP.PARALLAXOCCLUSION && wP.addFallback(IP++, "PARALLAXOCCLUSION"), AP.ENVIRONMENTBRDF && wP.addFallback(IP++, "ENVIRONMENTBRDF"), AP.TANGENT && wP.addFallback(IP++, "TANGENT"), AP.BUMP && wP.addFallback(IP++, "BUMP"), IP = (0, EP.z)(AP, wP, this._maxSimultaneousLights, IP), AP.SPECULARTERM && wP.addFallback(IP++, "SPECULARTERM"), AP.USESPHERICALFROMREFLECTIONMAP && wP.addFallback(IP++, "USESPHERICALFROMREFLECTIONMAP"), AP.USEIRRADIANCEMAP && wP.addFallback(IP++, "USEIRRADIANCEMAP"), AP.LIGHTMAP && wP.addFallback(IP++, "LIGHTMAP"), AP.NORMAL && wP.addFallback(IP++, "NORMAL"), AP.AMBIENT && wP.addFallback(IP++, "AMBIENT"), AP.EMISSIVE && wP.addFallback(IP++, "EMISSIVE"), AP.VERTEXCOLOR && wP.addFallback(IP++, "VERTEXCOLOR"), AP.MORPHTARGETS && wP.addFallback(IP++, "MORPHTARGETS"), AP.MULTIVIEW && wP.addFallback(0, "MULTIVIEW");
          const gP = [qP.k.PositionKind];
          AP.NORMAL && gP.push(qP.k.NormalKind), AP.TANGENT && gP.push(qP.k.TangentKind);
          for (let PP = 1; PP <= 6; ++PP) AP["UV" + PP] && gP.push(`uv${1===PP?"":PP}`);
          AP.VERTEXCOLOR && gP.push(qP.k.ColorKind), (0, EP.E)(gP, JP, AP, wP), (0, EP.I)(gP, AP), (0, EP.K)(gP, JP, AP), (0, EP.B)(gP, JP, AP);
          let jP = "pbr";
          const vP = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            yP = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, EP.fb)(vP, yP, !0);
          const zP = ["Material", "Scene", "Mesh"],
            pP = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: AP.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = wP, this._eventInfo.fallbackRank = IP, this._eventInfo.defines = AP, this._eventInfo.uniforms = vP, this._eventInfo.attributes = gP, this._eventInfo.samplers = yP, this._eventInfo.uniformBuffersNames = zP, this._eventInfo.customCode = void 0, this._eventInfo.mesh = JP, this._eventInfo.indexParameters = pP, this._callbackPluginEventGeneric(128, this._eventInfo), vJ.d.AddUniformsAndSamplers(vP, yP), QP.b.AddUniforms(vP), QP.b.AddSamplers(yP), (0, IJ.e)(vP), this._useVertexPulling) {
            const PP = RP?.geometry;
            PP && (this._vertexPullingMetadata = (0, gJ.e)(PP), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((PP, JP) => {
              vP.push(`vp_${JP}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          UP.d && (UP.d.PrepareUniforms(vP, AP), UP.d.PrepareSamplers(yP, AP)), (0, EP.hb)({
            uniformsNames: vP,
            uniformBuffersNames: zP,
            samplers: yP,
            defines: AP,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const xP = {};
          this.customShaderNameResolve && (jP = this.customShaderNameResolve(jP, vP, zP, yP, AP, gP, xP));
          const LP = AP.toString(),
            HP = lP.createEffect(jP, {
              attributes: gP,
              uniformsNames: vP,
              uniformBuffersNames: zP,
              samplers: yP,
              defines: LP,
              fallbacks: wP,
              onCompiled: fP,
              onError: sP,
              indexParameters: pP,
              processFinalCode: xP.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: AP.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: PP._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, lP);
          return this._eventInfo.customCode = void 0, HP
        }
        _prepareDefines(JP, RP, AP) {
          let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const SP = RP.hasThinInstances,
            GP = this.YM(),
            lP = GP.Ky();
          (0, EP.U)(GP, JP, AP, !0, this._maxSimultaneousLights, this._disableLighting), AP._needNormals = !0, (0, EP.Z)(GP, AP);
          const wP = this.needAlphaBlendingForMesh(JP) && this.YM().useOrderIndependentTransparency;
          if ((0, EP.bb)(GP, AP, this.canRenderToMRT && !wP), (0, EP.$)(GP, AP, wP), vJ.d.PrepareDefines(lP.currentRenderPassId, JP, AP), AP.METALLICWORKFLOW = this.isMetallicWorkflow(), AP._areTexturesDirty) {
            AP._needUVs = !1;
            for (let PP = 1; PP <= 6; ++PP) AP["MAINUV" + PP] = !1;
            if (GP.texturesEnabled) {
              AP.ALBEDODIRECTUV = 0, AP.BASE_WEIGHTDIRECTUV = 0, AP.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, AP.AMBIENTDIRECTUV = 0, AP.OPACITYDIRECTUV = 0, AP.EMISSIVEDIRECTUV = 0, AP.REFLECTIVITYDIRECTUV = 0, AP.MICROSURFACEMAPDIRECTUV = 0, AP.METALLIC_REFLECTANCEDIRECTUV = 0, AP.REFLECTANCEDIRECTUV = 0, AP.BUMPDIRECTUV = 0, AP.LIGHTMAPDIRECTUV = 0, lP.getCaps().textureLOD && (AP.LODBASEDMICROSFURACE = !0), this._albedoTexture && bP.e.DiffuseTextureEnabled ? ((0, EP.W)(this._albedoTexture, AP, "ALBEDO"), AP.GAMMAALBEDO = this._albedoTexture.gammaSpace) : AP.ALBEDO = !1, this._baseWeightTexture && bP.e.BaseWeightTextureEnabled ? (0, EP.W)(this._baseWeightTexture, AP, "BASE_WEIGHT") : AP.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && bP.e.BaseDiffuseRoughnessTextureEnabled ? (0, EP.W)(this._baseDiffuseRoughnessTexture, AP, "BASE_DIFFUSE_ROUGHNESS") : AP.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && bP.e.AmbientTextureEnabled ? ((0, EP.W)(this._ambientTexture, AP, "AMBIENT"), AP.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : AP.AMBIENT = !1, this._opacityTexture && bP.e.OpacityTextureEnabled ? ((0, EP.W)(this._opacityTexture, AP, "OPACITY"), AP.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : AP.OPACITY = !1;
              const PP = this._getReflectionTexture(),
                JP = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || lP.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, EP.T)(GP, PP, AP, this.realTimeFiltering, this.realTimeFilteringQuality, !JP), this._lightmapTexture && bP.e.LightmapTextureEnabled ? ((0, EP.W)(this._lightmapTexture, AP, "LIGHTMAP"), AP.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, AP.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, AP.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : AP.LIGHTMAP = !1, this._emissiveTexture && bP.e.EmissiveTextureEnabled ? ((0, EP.W)(this._emissiveTexture, AP, "EMISSIVE"), AP.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : AP.EMISSIVE = !1, bP.e.SpecularTextureEnabled ? (this._metallicTexture ? ((0, EP.W)(this._metallicTexture, AP, "REFLECTIVITY"), AP.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, AP.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, AP.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, AP.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, AP.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, EP.W)(this._reflectivityTexture, AP, "REFLECTIVITY"), AP.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, AP.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, AP.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : AP.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (AP.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, EP.W)(this._metallicReflectanceTexture, AP, "METALLIC_REFLECTANCE"), AP.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : AP.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, EP.W)(this._reflectanceTexture, AP, "REFLECTANCE"), AP.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : AP.REFLECTANCE = !1) : (AP.METALLIC_REFLECTANCE = !1, AP.REFLECTANCE = !1), this._microSurfaceTexture ? (0, EP.W)(this._microSurfaceTexture, AP, "MICROSURFACEMAP") : AP.MICROSURFACEMAP = !1) : (AP.REFLECTIVITY = !1, AP.MICROSURFACEMAP = !1), lP.getCaps().standardDerivatives && this._bumpTexture && bP.e.BumpTextureEnabled && !this._disableBumpMap ? ((0, EP.W)(this._bumpTexture, AP, "BUMP"), this._useParallax && this._albedoTexture && bP.e.DiffuseTextureEnabled ? (AP.PARALLAX = !0, AP.PARALLAX_RHS = GP.useRightHandedSystem, AP.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : AP.PARALLAX = !1, AP.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (AP.BUMP = !1, AP.PARALLAX = !1, AP.PARALLAX_RHS = !1, AP.PARALLAXOCCLUSION = !1, AP.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && bP.e.ReflectionTextureEnabled ? (AP.ENVIRONMENTBRDF = !0, AP.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (AP.ENVIRONMENTBRDF = !1, AP.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? AP.ALPHAFROMALBEDO = !0 : AP.ALPHAFROMALBEDO = !1
            }
            AP.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === PP.LIGHTFALLOFF_STANDARD ? (AP.USEPHYSICALLIGHTFALLOFF = !1, AP.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === PP.LIGHTFALLOFF_GLTF ? (AP.USEPHYSICALLIGHTFALLOFF = !1, AP.USEGLTFLIGHTFALLOFF = !0) : (AP.USEPHYSICALLIGHTFALLOFF = !0, AP.USEGLTFLIGHTFALLOFF = !1), AP.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? AP.TWOSIDEDLIGHTING = !0 : AP.TWOSIDEDLIGHTING = !1, AP.MIRRORED = !!GP._mirroredCameraPosition, AP.SPECULARAA = lP.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(AP._areTexturesDirty || AP._areMiscDirty) && (AP.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, AP.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, AP.ALPHABLEND = this.needAlphaBlendingForMesh(JP), AP.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, AP.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), AP._areTexturesDirty && (AP.TEXTURE_REPETITION_MODE = lP.version > 1 || lP.isWebGPU ? this.textureRepetitionMode : 0), AP._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(AP), AP.FORCENORMALFORWARD = this._forceNormalForward, AP.RADIANCEOCCLUSION = this._useRadianceOcclusion, AP.HORIZONOCCLUSION = this._useHorizonOcclusion, AP._areMiscDirty && ((0, EP.Y)(JP, GP, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(JP), AP, this._applyDecalMapAfterDetailMap, this._useVertexPulling, RP, this._isVertexOutputInvariant), AP.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !JP.isVerticesDataPresent(qP.k.NormalKind), AP.DEBUGMODE = this._debugMode), (0, EP.R)(GP, lP, this, AP, !!fP, sP, SP), this._eventInfo.defines = AP, this._eventInfo.mesh = JP, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, EP.P)(JP, AP, !0, !0, !0, this._transparencyMode !== PP.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(PP, JP, RP) {
          const AP = {
            clipPlane: !1,
            useInstances: !1,
            ...RP
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const RP = new ZJ(this._eventInfo.defineNames),
              fP = this._prepareEffect(PP, PP, RP, void 0, void 0, AP.useInstances, AP.clipPlane);
            this._onEffectCreatedObservable && (LJ.effect = fP, LJ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(LJ)), fP.isReady() ? JP && JP(this) : fP.onCompileObservable.add((() => {
              JP && JP(this)
            }))
          })()
        }
        buildUniformLayout() {
          const PP = this._uniformBuffer;
          PP.addUniform("vAlbedoInfos", 2), PP.addUniform("vBaseWeightInfos", 2), PP.addUniform("vBaseDiffuseRoughnessInfos", 2), PP.addUniform("vAmbientInfos", 4), PP.addUniform("vOpacityInfos", 2), PP.addUniform("vEmissiveInfos", 2), PP.addUniform("vLightmapInfos", 2), PP.addUniform("vReflectivityInfos", 3), PP.addUniform("vMicroSurfaceSamplerInfos", 2), PP.addUniform("vBumpInfos", 3), PP.addUniform("albedoMatrix", 16), PP.addUniform("baseWeightMatrix", 16), PP.addUniform("baseDiffuseRoughnessMatrix", 16), PP.addUniform("ambientMatrix", 16), PP.addUniform("opacityMatrix", 16), PP.addUniform("emissiveMatrix", 16), PP.addUniform("lightmapMatrix", 16), PP.addUniform("reflectivityMatrix", 16), PP.addUniform("microSurfaceSamplerMatrix", 16), PP.addUniform("bumpMatrix", 16), PP.addUniform("vTangentSpaceParams", 2), PP.addUniform("vAlbedoColor", 4), PP.addUniform("baseWeight", 1), PP.addUniform("baseDiffuseRoughness", 1), PP.addUniform("vLightingIntensity", 4), PP.addUniform("pointSize", 1), PP.addUniform("vReflectivityColor", 4), PP.addUniform("vEmissiveColor", 3), PP.addUniform("vAmbientColor", 3), PP.addUniform("vDebugMode", 2), PP.addUniform("vMetallicReflectanceFactors", 4), PP.addUniform("vMetallicReflectanceInfos", 2), PP.addUniform("metallicReflectanceMatrix", 16), PP.addUniform("vReflectanceInfos", 2), PP.addUniform("reflectanceMatrix", 16), PP.addUniform("cameraInfo", 4), PP.addUniform("vTextureRepetitionHexTilingParams", 4), (0, EP.cb)(PP, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(PP, JP, RP) {
          const AP = this.YM(),
            fP = RP.materialDefines;
          if (!fP) return;
          const sP = RP.effect;
          if (!sP) return;
          this._activeEffect = sP, JP.getMeshUniformBuffer().bindToEffect(sP, "Mesh"), JP.transferToEffect(PP);
          const SP = AP.Ky();
          this._uniformBuffer.bindToEffect(sP, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, AP, JP, PP, this.isFrozen), vJ.d.Bind(SP.currentRenderPassId, this._activeEffect, JP, PP, this);
          const GP = AP.activeCamera;
          GP ? this._uniformBuffer.updateFloat4("cameraInfo", GP.minZ, GP.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const lP = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", lP[0], lP[1], lP[2], lP[3]), this._eventInfo.subMesh = RP, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), fP.OBJECTSPACE_NORMALMAP && (PP.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const wP = this._mustRebind(AP, sP, RP, JP.visibility),
            IP = SP._features.needToAlwaysBindUniformBuffers;
          (0, EP.d)(JP, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, gJ.c)(this._activeEffect, this._vertexPullingMetadata);
          let gP = null;
          const jP = this._uniformBuffer;
          if (wP) {
            if (this.bindViewProjection(sP), gP = this._getReflectionTexture(), !jP.useUbo || !this.isFrozen || !jP.isSync || RP._drawWrapper._forceRebindOnNextCall) {
              if (AP.texturesEnabled && (this._albedoTexture && bP.e.DiffuseTextureEnabled && (jP.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, EP.y)(this._albedoTexture, jP, "albedo")), this._baseWeightTexture && bP.e.BaseWeightTextureEnabled && (jP.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, EP.y)(this._baseWeightTexture, jP, "baseWeight")), this._baseDiffuseRoughnessTexture && bP.e.BaseDiffuseRoughnessTextureEnabled && (jP.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, EP.y)(this._baseDiffuseRoughnessTexture, jP, "baseDiffuseRoughness")), this._ambientTexture && bP.e.AmbientTextureEnabled && (jP.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, EP.y)(this._ambientTexture, jP, "ambient")), this._opacityTexture && bP.e.OpacityTextureEnabled && (jP.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, EP.y)(this._opacityTexture, jP, "opacity")), this._emissiveTexture && bP.e.EmissiveTextureEnabled && (jP.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, EP.y)(this._emissiveTexture, jP, "emissive")), this._lightmapTexture && bP.e.LightmapTextureEnabled && (jP.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, EP.y)(this._lightmapTexture, jP, "lightmap")), bP.e.SpecularTextureEnabled && (this._metallicTexture ? (jP.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, EP.y)(this._metallicTexture, jP, "reflectivity")) : this._reflectivityTexture && (jP.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, EP.y)(this._reflectivityTexture, jP, "reflectivity")), this._metallicReflectanceTexture && (jP.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, EP.y)(this._metallicReflectanceTexture, jP, "metallicReflectance")), this._reflectanceTexture && fP.REFLECTANCE && (jP.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, EP.y)(this._reflectanceTexture, jP, "reflectance")), this._microSurfaceTexture && (jP.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, EP.y)(this._microSurfaceTexture, jP, "microSurfaceSampler"))), this._bumpTexture && SP.getCaps().standardDerivatives && bP.e.BumpTextureEnabled && !this._disableBumpMap && (jP.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, EP.y)(this._bumpTexture, jP, "bump"), AP._mirroredCameraPosition ? jP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : jP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, EP.h)(AP, fP, jP, this._reflectionColor, gP, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && jP.updateFloat("pointSize", this.pointSize), fP.METALLICWORKFLOW) {
                CP.i.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, CP.i.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const PP = this.subSurface?._indexOfRefraction ?? 1.5,
                  JP = 1;
                CP.i.Color4[0].b = PP;
                const RP = Math.pow((PP - JP) / (PP + JP), 2);
                CP.i.Color4[0].a = RP, jP.updateDirectColor4("vReflectivityColor", CP.i.Color4[0]), jP.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else jP.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              jP.updateColor3("vEmissiveColor", bP.e.EmissiveTextureEnabled ? this._emissiveColor : CP.c.BlackReadOnly), !fP.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? jP.updateColor4("vAlbedoColor", this._albedoColor, 1) : jP.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), jP.updateFloat("baseWeight", this._baseWeight), jP.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * AP.environmentIntensity, this._lightingInfos.w = this._specularIntensity, jP.updateVector4("vLightingIntensity", this._lightingInfos), AP.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), jP.updateColor3("vAmbientColor", this._globalAmbientColor), jP.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            AP.texturesEnabled && (this._albedoTexture && bP.e.DiffuseTextureEnabled && jP.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && bP.e.BaseWeightTextureEnabled && jP.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && bP.e.BaseDiffuseRoughnessTextureEnabled && jP.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && bP.e.AmbientTextureEnabled && jP.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && bP.e.OpacityTextureEnabled && jP.setTexture("opacitySampler", this._opacityTexture), (0, EP.l)(AP, fP, jP, gP, this.realTimeFiltering), fP.ENVIRONMENTBRDF && jP.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && bP.e.EmissiveTextureEnabled && jP.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && bP.e.LightmapTextureEnabled && jP.setTexture("lightmapSampler", this._lightmapTexture), bP.e.SpecularTextureEnabled && (this._metallicTexture ? jP.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && jP.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && jP.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && fP.REFLECTANCE && jP.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && jP.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && SP.getCaps().standardDerivatives && bP.e.BumpTextureEnabled && !this._disableBumpMap && jP.setTexture("bumpSampler", this._bumpTexture)), this.YM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(JP) && this.YM().depthPeelingRenderer.bind(sP), this._eventInfo.subMesh = RP, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, IJ.g)(this._activeEffect, this, AP), this.bindEyePosition(sP)
          } else IP && (this._needToBindSceneUbo = !0);
          !wP && this.isFrozen && !IP || !AP.lightsEnabled || this._disableLighting || (0, EP.p)(AP, JP, this._activeEffect, fP, this._maxSimultaneousLights), !wP && this.isFrozen || ((AP.fogEnabled && JP.applyFog && AP.fogMode !== FP.f.FOGMODE_NONE || gP || this.subSurface.refractionTexture || JP.receiveShadows || fP.PREPASS || fP.CLUSTLIGHT_BATCH) && this.bindView(sP), (0, EP.e)(AP, JP, this._activeEffect, !0), fP.NUM_MORPH_INFLUENCERS && (0, EP.t)(JP, this._activeEffect), fP.BAKED_VERTEX_ANIMATION_TEXTURE && JP.bakedVertexAnimationManager?.bind(sP, fP.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, EP.s)(fP, this._activeEffect, AP)), this._afterBind(JP, this._activeEffect, RP), jP.update()
        }
        getAnimatables() {
          const PP = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && PP.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && PP.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && PP.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && PP.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && PP.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && PP.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && PP.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? PP.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && PP.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && PP.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && PP.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && PP.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && PP.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && PP.push(this._microSurfaceTexture), PP
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.YM().environmentTexture
        }
        getActiveTextures() {
          const PP = super.getActiveTextures();
          return this._albedoTexture && PP.push(this._albedoTexture), this._baseWeightTexture && PP.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && PP.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && PP.push(this._ambientTexture), this._opacityTexture && PP.push(this._opacityTexture), this._reflectionTexture && PP.push(this._reflectionTexture), this._emissiveTexture && PP.push(this._emissiveTexture), this._reflectivityTexture && PP.push(this._reflectivityTexture), this._metallicTexture && PP.push(this._metallicTexture), this._metallicReflectanceTexture && PP.push(this._metallicReflectanceTexture), this._reflectanceTexture && PP.push(this._reflectanceTexture), this._microSurfaceTexture && PP.push(this._microSurfaceTexture), this._bumpTexture && PP.push(this._bumpTexture), this._lightmapTexture && PP.push(this._lightmapTexture), PP
        }
        hasTexture(PP) {
          return !!super.hasTexture(PP) || (this._albedoTexture === PP || (this._baseWeightTexture === PP || (this._baseDiffuseRoughnessTexture === PP || (this._ambientTexture === PP || (this._opacityTexture === PP || (this._reflectionTexture === PP || (this._emissiveTexture === PP || (this._reflectivityTexture === PP || (this._metallicTexture === PP || (this._metallicReflectanceTexture === PP || (this._reflectanceTexture === PP || (this._microSurfaceTexture === PP || (this._bumpTexture === PP || this._lightmapTexture === PP)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const PP = this.YM().enableSubSurfaceForPrePass();
          return PP && (PP.enabled = !0), !0
        }
        dispose(PP, JP) {
          this._breakShaderLoadedCheck = !0, JP && (this._environmentBRDFTexture && this.YM().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(PP, JP)
        }
      }, JP = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(fP[Symbol.metadata] ?? null) : void 0;
        AP = [(0, YP.d)("_markAllSubMeshesAsMiscDirty")], (0, aP.j)(PP, null, AP, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: PP => "debugMode" in PP,
            get: PP => PP.debugMode,
            set: (PP, JP) => {
              PP.debugMode = JP
            }
          },
          metadata: JP
        }, SP, GP), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP.PBRMATERIAL_OPAQUE = sP.c.MATERIAL_OPAQUE, PP.PBRMATERIAL_ALPHATEST = sP.c.MATERIAL_ALPHATEST, PP.PBRMATERIAL_ALPHABLEND = sP.c.MATERIAL_ALPHABLEND, PP.PBRMATERIAL_ALPHATESTANDBLEND = sP.c.MATERIAL_ALPHATESTANDBLEND, PP.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, PP.LIGHTFALLOFF_PHYSICAL = 0, PP.LIGHTFALLOFF_GLTF = 1, PP.LIGHTFALLOFF_STANDARD = 2, PP.ForceGLSL = !1, PP._ShaderLoader = new jJ.b((() => [Promise.all([RP.e(679), RP.e(690)]).then((() => RP(68491))), Promise.all([RP.e(684), RP.e(680), RP.e(742), RP.e(693), RP.e(741)]).then((() => RP(68522)))]), (() => [Promise.all([RP.e(698), RP.e(700), RP.e(707)]).then((() => RP(68601))), Promise.all([RP.e(698), RP.e(701), RP.e(745), RP.e(711), RP.e(744)]).then((() => RP(68623)))])), PP
    })();
    Object.getOwnPropertyDescriptor(DJ.prototype, "decalMap") || Object.defineProperty(DJ.prototype, "decalMap", (0, xJ.h)("PBRBaseMaterial", "decalMap")), (0, RP(57891).d)();
    var TJ = RP(44574);
    var hJ = RP(44651),
      aJ = RP(57872),
      YJ = RP(44389),
      iJ = RP(44395),
      WJ = RP(44489);
    let mJ = !1;
    const OJ = new CP.g,
      rJ = new CP.g;
    class XJ extends aJ.d {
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
      set wrapU(PP) {
        if (this._textures)
          for (let JP = 0; JP < this._textures.length; JP++) this._textures[JP].wrapU = PP
      }
      set wrapV(PP) {
        if (this._textures)
          for (let JP = 0; JP < this._textures.length; JP++) this._textures[JP].wrapV = PP
      }
      constructor(PP, JP, RP, AP, fP, sP) {
        const SP = !(!fP || !fP.generateMipMaps) && fP.generateMipMaps,
          GP = !(!fP || !fP.generateDepthTexture) && fP.generateDepthTexture,
          lP = fP && fP.depthTextureFormat ? fP.depthTextureFormat : 15,
          wP = !fP || void 0 === fP.doNotChangeAspectRatio || fP.doNotChangeAspectRatio,
          IP = !(!fP || !fP.drawOnlyOnFirstAttachmentByDefault) && fP.drawOnlyOnFirstAttachmentByDefault;
        if (super(PP, JP, AP, SP, wP, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), mJ || (mJ = !0, iJ.ThinEngine.prototype.restoreSingleAttachment = function() {
            const PP = this._gl;
            this.bindAttachments([PP.BACK])
          }, iJ.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const PP = this._gl;
            this.bindAttachments([PP.COLOR_ATTACHMENT0])
          }, iJ.ThinEngine.prototype.buildTextureLayout = function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const RP = this._gl,
              AP = [];
            if (JP) AP.push(RP.BACK);
            else
              for (let fP = 0; fP < PP.length; fP++) PP[fP] ? AP.push(RP["COLOR_ATTACHMENT" + fP]) : AP.push(RP.NONE);
            return AP
          }, iJ.ThinEngine.prototype.bindAttachments = function(PP) {
            const JP = this._gl,
              RP = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, RP)
              for (let AP = 0; AP < PP.length; AP++) PP[AP] !== JP.NONE && RP[AP] && (0, WJ.g)(RP[AP].format) && (this._integerMRTAttachmentsMask |= 1 << AP);
            JP.drawBuffers(PP)
          }, iJ.ThinEngine.prototype.clearAttachments = function(PP, JP, RP, AP) {
            let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const SP = this._currentRenderTarget?.textures;
            let GP = !1;
            if (RP && PP && SP)
              for (let lP = 0; lP < JP.length; lP++) {
                const PP = SP[lP];
                if (JP[lP] !== this._gl.NONE && PP && (0, WJ.g)(PP.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  GP = !0;
                  break
                }
              }
            if (!GP || !PP || !SP) return this.bindAttachments(JP), void this.clear(PP, RP, AP, fP, sP);
            this.bindAttachments(JP), this._applyColorWriteState();
            for (let lP = 0; lP < JP.length; lP++) {
              const RP = SP[lP];
              if (JP[lP] !== this._gl.NONE && RP) {
                let JP = PP;
                if ((0, WJ.g)(RP.format)) {
                  const AP = (0, WJ.i)(RP.type);
                  JP = AP ? OJ : rJ;
                  const fP = AP ? 255 : 1;
                  JP.r = Math.round(PP.r * fP), JP.g = Math.round(PP.g * fP), JP.b = Math.round(PP.b * fP), JP.a = Math.round(PP.a * fP)
                }
                this._clearColorAttachment(lP, JP, RP.format, RP.type)
              }
            }
            if (AP || fP) {
              const PP = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, AP, fP, sP)
              } finally {
                this._integerMRTAttachmentsMask = PP
              }
            }
          }, iJ.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              RP = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, PP.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(PP), JP || this.generateMipMapsMultiFramebuffer(PP), RP && (PP._MSAAFramebuffer && this._bindUnboundFramebuffer(PP._framebuffer), RP()), this._bindUnboundFramebuffer(null)
          }, iJ.ThinEngine.prototype.createMultipleRenderTarget = function(PP, JP) {
            let RP, AP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              fP = !1,
              sP = !0,
              SP = !1,
              GP = !1,
              lP = 1,
              wP = 1,
              IP = [],
              gP = [],
              jP = [],
              vP = [],
              yP = [],
              zP = [],
              pP = [],
              xP = [],
              LP = [],
              HP = !1;
            const ZP = this._createHardwareRenderTargetWrapper(!0, !1, PP);
            void 0 !== JP && (fP = void 0 !== JP.generateMipMaps && JP.generateMipMaps, sP = void 0 === JP.generateDepthBuffer || JP.generateDepthBuffer, SP = void 0 !== JP.generateStencilBuffer && JP.generateStencilBuffer, GP = void 0 !== JP.generateDepthTexture && JP.generateDepthTexture, lP = JP.fgP ?? 1, wP = JP.samples ?? wP, IP = JP.types || IP, gP = JP.samplingModes || gP, jP = JP.useSRGBBuffers || jP, vP = JP.formats || vP, yP = JP.targetTypes || yP, zP = JP.faceIndex || zP, pP = JP.layerIndex || pP, xP = JP.layerCounts || xP, LP = JP.labels || LP, HP = JP.dontCreateTextures ?? !1, this.Zz > 1 && (13 === JP.depthTextureFormat || 17 === JP.depthTextureFormat || 16 === JP.depthTextureFormat || 14 === JP.depthTextureFormat || 18 === JP.depthTextureFormat) && (RP = JP.depthTextureFormat)), void 0 === RP && (RP = SP ? 13 : 14);
            const nP = this._gl,
              DP = this._currentFramebuffer,
              TP = nP.createFramebuffer();
            this._bindUnboundFramebuffer(TP);
            const hP = PP.width ?? PP,
              aP = PP.height ?? PP,
              YP = [],
              WP = [],
              mP = this.Zz > 1 && (13 === RP || 17 === RP || 18 === RP);
            ZP.label = JP?.label ?? "MultiRenderTargetWrapper", ZP._framebuffer = TP, ZP._generateDepthBuffer = GP || sP, ZP._generateStencilBuffer = GP ? mP : SP, ZP._depthStencilBuffer = this._setupFramebufferDepthAttachments(ZP._generateStencilBuffer, ZP._generateDepthBuffer, hP, aP, 1, RP), ZP._attachments = WP;
            for (let OP = 0; OP < lP; OP++) {
              let PP = gP[OP] || 3,
                JP = IP[OP] || 0,
                RP = jP[OP] || !1;
              const AP = vP[OP] || 5,
                sP = yP[OP] || 3553,
                SP = xP[OP] ?? 1;
              (1 !== JP || this._caps.textureFloatLinearFiltering) && (2 !== JP || this._caps.textureHalfFloatLinearFiltering) || (PP = 1);
              const GP = this._getSamplingParameters(PP, fP);
              1 !== JP || this._caps.textureFloat || (JP = 0, iP.e.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), RP = RP && this._caps.supportSRGBBuffers && (this.Zz > 1 || this.isWebGPU);
              const lP = this.Zz > 1,
                wP = nP[lP ? "COLOR_ATTACHMENT" + OP : "COLOR_ATTACHMENT" + OP + "_WEBGL"];
              if (WP.push(wP), -1 === sP || HP) continue;
              const zP = new YJ.d(this, 6);
              YP[OP] = zP, nP.activeTexture(nP["TEXTURE" + OP]), nP.bindTexture(sP, zP._hardwareTexture.underlyingResource), nP.texParameteri(sP, nP.TEXTURE_MAG_FILTER, GP.mag), nP.texParameteri(sP, nP.TEXTURE_MIN_FILTER, GP.min), nP.texParameteri(sP, nP.TEXTURE_WRAP_S, nP.CLAMP_TO_EDGE), nP.texParameteri(sP, nP.TEXTURE_WRAP_T, nP.CLAMP_TO_EDGE);
              const pP = this._getRGBABufferInternalSizedFormat(JP, AP, RP),
                DP = this._getInternalFormat(AP),
                TP = this._getWebGLTextureType(JP);
              if (!lP || 35866 !== sP && 32879 !== sP)
                if (34067 === sP) {
                  for (let PP = 0; PP < 6; PP++) nP.texImage2D(nP.TEXTURE_CUBE_MAP_POSITIVE_X + PP, 0, pP, hP, aP, 0, DP, TP, null);
                  zP.isCube = !0
                } else nP.texImage2D(nP.TEXTURE_2D, 0, pP, hP, aP, 0, DP, TP, null);
              else 35866 === sP ? zP.is2DArray = !0 : zP.is3D = !0, zP.baseDepth = zP.depth = SP, nP.texImage3D(sP, 0, pP, hP, aP, SP, 0, DP, TP, null);
              fP && nP.generateMipmap(sP), this._bindTextureDirectly(sP, null), zP.baseWidth = hP, zP.baseHeight = aP, zP.width = hP, zP.height = aP, zP.isReady = !0, zP.samples = 1, zP.generateMipMaps = fP, zP.samplingMode = PP, zP.type = JP, zP._useSRGBBuffer = RP, zP.format = AP, zP.label = LP[OP] ?? ZP.label + "-Texture" + OP, this._internalTexturesCache.push(zP)
            }
            if (GP && this._caps.depthTextureExtension && !HP) {
              const PP = new YJ.d(this, 14);
              let JP = 5,
                AP = nP.DEPTH_COMPONENT16,
                sP = nP.DEPTH_COMPONENT,
                SP = nP.UNSIGNED_SHORT,
                GP = nP.DEPTH_ATTACHMENT;
              this.Zz < 2 ? AP = nP.DEPTH_COMPONENT : 14 === RP ? (JP = 1, SP = nP.FLOAT, AP = nP.DEPTH_COMPONENT32F) : 18 === RP ? (JP = 0, SP = nP.FLOAT_32_UNSIGNED_INT_24_8_REV, AP = nP.DEPTH32F_STENCIL8, sP = nP.DEPTH_STENCIL, GP = nP.DEPTH_STENCIL_ATTACHMENT) : 16 === RP ? (JP = 0, SP = nP.UNSIGNED_INT, AP = nP.DEPTH_COMPONENT24, GP = nP.DEPTH_ATTACHMENT) : 13 !== RP && 17 !== RP || (JP = 12, SP = nP.UNSIGNED_INT_24_8, AP = nP.DEPTH24_STENCIL8, sP = nP.DEPTH_STENCIL, GP = nP.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(nP.TEXTURE_2D, PP, !0), nP.texParameteri(nP.TEXTURE_2D, nP.TEXTURE_MAG_FILTER, nP.NEAREST), nP.texParameteri(nP.TEXTURE_2D, nP.TEXTURE_MIN_FILTER, nP.NEAREST), nP.texParameteri(nP.TEXTURE_2D, nP.TEXTURE_WRAP_S, nP.CLAMP_TO_EDGE), nP.texParameteri(nP.TEXTURE_2D, nP.TEXTURE_WRAP_T, nP.CLAMP_TO_EDGE), nP.texImage2D(nP.TEXTURE_2D, 0, AP, hP, aP, 0, sP, SP, null), nP.framebufferTexture2D(nP.FRAMEBUFFER, GP, nP.TEXTURE_2D, PP._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(nP.TEXTURE_2D, null), ZP._depthStencilTexture = PP, ZP._depthStencilTextureWithStencil = mP, PP.baseWidth = hP, PP.baseHeight = aP, PP.width = hP, PP.height = aP, PP.isReady = !0, PP.samples = 1, PP.generateMipMaps = fP, PP.samplingMode = 1, PP.format = RP, PP.type = JP, PP.label = ZP.label + "-DepthStencil", YP[lP] = PP, this._internalTexturesCache.push(PP)
            }
            if (ZP.setTextures(YP), AP && nP.drawBuffers(WP), this._bindUnboundFramebuffer(DP), ZP.setLayerAndFaceIndices(pP, zP), this.resetTextureCache(), HP) {
              if (wP > 1) {
                const PP = nP.createFramebuffer();
                if (!PP) throw new Error("Unable to create multi sampled framebuffer");
                ZP._samples = wP, ZP._MSAAFramebuffer = PP, lP > 0 && AP && (this._bindUnboundFramebuffer(PP), nP.drawBuffers(WP), this._bindUnboundFramebuffer(DP))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(ZP, wP, AP);
            return ZP
          }, iJ.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(PP, JP) {
            let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.Zz < 2 || !PP) return 1;
            if (PP.samples === JP) return JP;
            const AP = this._gl;
            JP = Math.min(JP, this.getCaps().maxMSAASamples), PP._depthStencilBuffer && (AP.deleteRenderbuffer(PP._depthStencilBuffer), PP._depthStencilBuffer = null), PP._MSAAFramebuffer && (AP.deleteFramebuffer(PP._MSAAFramebuffer), PP._MSAAFramebuffer = null);
            const fP = PP._attachments.length;
            for (let SP = 0; SP < fP; SP++) {
              const JP = PP.textures[SP]._hardwareTexture;
              JP?.releaseMSAARenderBuffers()
            }
            if (JP > 1 && "function" === typeof AP.renderbufferStorageMultisample) {
              const sP = AP.createFramebuffer();
              if (!sP) throw new Error("Unable to create multi sampled framebuffer");
              PP._MSAAFramebuffer = sP, this._bindUnboundFramebuffer(sP);
              const SP = [];
              for (let RP = 0; RP < fP; RP++) {
                const fP = PP.textures[RP],
                  sP = fP._hardwareTexture,
                  GP = AP[this.Zz > 1 ? "COLOR_ATTACHMENT" + RP : "COLOR_ATTACHMENT" + RP + "_WEBGL"],
                  lP = this._createRenderBuffer(fP.width, fP.height, JP, -1, this._getRGBABufferInternalSizedFormat(fP.type, fP.format, fP._useSRGBBuffer), GP);
                if (!lP) throw new Error("Unable to create multi sampled framebuffer");
                sP.addMSAARenderBuffer(lP), fP.samples = JP, SP.push(GP)
              }
              RP && AP.drawBuffers(SP)
            } else this._bindUnboundFramebuffer(PP._framebuffer);
            const sP = PP._depthStencilTexture ? PP._depthStencilTexture.format : void 0;
            return PP._depthStencilBuffer = this._setupFramebufferDepthAttachments(PP._generateStencilBuffer, PP._generateDepthBuffer, PP.width, PP.height, JP, sP), this._bindUnboundFramebuffer(null), PP._samples = JP, JP
          }, iJ.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(PP) {
            const JP = PP,
              RP = this._gl;
            if (JP.isMulti)
              for (let AP = 0; AP < JP._attachments.length; AP++) {
                const PP = JP.textures[AP];
                !PP?.generateMipMaps || PP?.isCube || PP?.is3D || (this._bindTextureDirectly(RP.TEXTURE_2D, PP, !0), RP.generateMipmap(RP.TEXTURE_2D), this._bindTextureDirectly(RP.TEXTURE_2D, null))
              }
          }, iJ.ThinEngine.prototype.resolveMultiFramebuffer = function(PP) {
            const JP = PP,
              RP = this._gl;
            if (!JP._MSAAFramebuffer || !JP.isMulti) return;
            let AP = JP.resolveMSAAColors ? RP.COLOR_BUFFER_BIT : 0;
            AP |= JP._generateDepthBuffer && JP.resolveMSAADepth ? RP.DEPTH_BUFFER_BIT : 0, AP |= JP._generateStencilBuffer && JP.resolveMSAAStencil ? RP.STENCIL_BUFFER_BIT : 0;
            const fP = JP._attachments,
              sP = fP.length;
            RP.bindFramebuffer(RP.READ_FRAMEBUFFER, JP._MSAAFramebuffer), RP.bindFramebuffer(RP.DRAW_FRAMEBUFFER, JP._framebuffer);
            for (let SP = 0; SP < sP; SP++) {
              const PP = JP.textures[SP];
              for (let JP = 0; JP < sP; JP++) fP[JP] = RP.NONE;
              fP[SP] = RP[this.Zz > 1 ? "COLOR_ATTACHMENT" + SP : "COLOR_ATTACHMENT" + SP + "_WEBGL"], RP.readBuffer(fP[SP]), RP.drawBuffers(fP), RP.blitFramebuffer(0, 0, PP.width, PP.height, 0, 0, PP.width, PP.height, AP, RP.NEAREST)
            }
            for (let SP = 0; SP < sP; SP++) fP[SP] = RP[this.Zz > 1 ? "COLOR_ATTACHMENT" + SP : "COLOR_ATTACHMENT" + SP + "_WEBGL"];
            RP.drawBuffers(fP), RP.bindFramebuffer(this._gl.FRAMEBUFFER, JP._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = sP;
        const gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [],
          xP = [],
          LP = [];
        this._initTypes(RP, gP, jP, vP, yP, zP, pP, xP, LP, fP);
        const HP = !fP || void 0 === fP.generateDepthBuffer || fP.generateDepthBuffer,
          ZP = !(!fP || void 0 === fP.generateStencilBuffer) && fP.generateStencilBuffer,
          nP = fP && fP.samples ? fP.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: jP,
          generateMipMaps: SP,
          generateDepthBuffer: HP,
          generateStencilBuffer: ZP,
          generateDepthTexture: GP,
          depthTextureFormat: lP,
          types: gP,
          fgP: RP,
          useSRGBBuffers: vP,
          samples: nP,
          formats: yP,
          targetTypes: zP,
          faceIndex: pP,
          layerIndex: xP,
          layerCounts: LP,
          labels: sP,
          label: PP
        }, this._count = RP, this._drawOnlyOnFirstAttachmentByDefault = IP, RP > 0 && (this._createInternalTextures(), this._createTextures(sP))
      }
      _initTypes(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        for (let IP = 0; IP < PP; IP++) wP && wP.types && void 0 !== wP.types[IP] ? JP.push(wP.types[IP]) : JP.push(wP && wP.defaultType ? wP.defaultType : 0), wP && wP.samplingModes && void 0 !== wP.samplingModes[IP] ? RP.push(wP.samplingModes[IP]) : RP.push(mP.h.BILINEAR_SAMPLINGMODE), wP && wP.useSRGBBuffers && void 0 !== wP.useSRGBBuffers[IP] ? AP.push(wP.useSRGBBuffers[IP]) : AP.push(!1), wP && wP.formats && void 0 !== wP.formats[IP] ? fP.push(wP.formats[IP]) : fP.push(5), wP && wP.targetTypes && void 0 !== wP.targetTypes[IP] ? sP.push(wP.targetTypes[IP]) : sP.push(3553), wP && wP.faceIndex && void 0 !== wP.faceIndex[IP] ? SP.push(wP.faceIndex[IP]) : SP.push(0), wP && wP.layerIndex && void 0 !== wP.layerIndex[IP] ? GP.push(wP.layerIndex[IP]) : GP.push(0), wP && wP.layerCounts && void 0 !== wP.layerCounts[IP] ? lP.push(wP.layerCounts[IP]) : lP.push(1)
      }
      _createInternaTextureIndexMapping() {
        const PP = {},
          JP = [];
        if (!this._renderTarget) return JP;
        const RP = this._renderTarget.textures;
        for (let AP = 0; AP < RP.length; AP++) {
          const fP = RP[AP];
          if (!fP) continue;
          const sP = PP[fP.uniqueId];
          void 0 !== sP ? JP[AP] = sP : PP[fP.uniqueId] = AP
        }
        return JP
      }
      _rebuild() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || PP) return;
        const AP = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), JP && (this._releaseTextures(), this._createTextures(RP));
        const fP = this._renderTarget.textures;
        for (let sP = 0; sP < fP.length; sP++) {
          const PP = this._textures[sP];
          void 0 !== AP[sP] && this._renderTarget.setTexture(fP[AP[sP]], sP), PP._texture = fP[sP], PP._texture && (PP._noMipmap = !PP._texture.useMipMaps, PP._useSRGBBuffer = PP._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let PP = 0; PP < this._textures.length; PP++) this._textures[PP]._texture = null, this._textures[PP].dispose()
      }
      _createTextures(PP) {
        const JP = this._renderTarget.textures;
        this._textures = [];
        for (let RP = 0; RP < JP.length; RP++) {
          const AP = new mP.h(null, this.YM());
          PP?.[RP] && (AP.name = PP[RP]), AP._texture = JP[RP], AP._texture && (AP._noMipmap = !AP._texture.useMipMaps, AP._useSRGBBuffer = AP._texture._useSRGBBuffer), this._textures.push(AP)
        }
      }
      setInternalTexture(PP, JP) {
        let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === JP && (this._texture = PP), this.renderTarget.setTexture(PP, JP, RP), this.textures[JP] || (this.textures[JP] = new mP.h(null, this.YM()), this.textures[JP].name = this._textureNames?.[JP] ?? this.textures[JP].name), this.textures[JP]._texture = PP, this.textures[JP]._noMipmap = !PP.useMipMaps, this.textures[JP]._useSRGBBuffer = PP._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[JP] = PP.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[JP] = PP.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[JP] = PP._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[JP])) {
          let RP;
          RP = PP.is2DArray ? 35866 : PP.isCube ? 34067 : PP.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[JP] = RP
        }
      }
      setLayerAndFaceIndex(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[PP] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[PP] = JP), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[PP] = RP), this.renderTarget.setLayerAndFaceIndex(PP, JP, RP))
      }
      setLayerAndFaceIndices(PP, JP) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = PP, this._multiRenderTargetOptions.faceIndex = JP, this.renderTarget.setLayerAndFaceIndices(PP, JP))
      }
      get samples() {
        return this._samples
      }
      set samples(PP) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(PP) : this._samples = PP
      }
      resize(PP) {
        this._processSizeParameter(PP), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(PP, JP, RP) {
        this._multiRenderTargetOptions.fgP = PP, this._count = PP;
        const AP = [],
          fP = [],
          sP = [],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [];
        this._textureNames = RP, this._initTypes(PP, AP, fP, sP, SP, GP, lP, wP, IP, JP), this._multiRenderTargetOptions.types = AP, this._multiRenderTargetOptions.samplingModes = fP, this._multiRenderTargetOptions.useSRGBBuffers = sP, this._multiRenderTargetOptions.formats = SP, this._multiRenderTargetOptions.targetTypes = GP, this._multiRenderTargetOptions.faceIndex = lP, this._multiRenderTargetOptions.layerIndex = wP, this._multiRenderTargetOptions.layerCounts = IP, this._multiRenderTargetOptions.labels = RP, this._rebuild(!1, !0, RP)
      }
      _unbindFrameBuffer(PP, JP) {
        this._renderTarget && PP.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(JP)
        }))
      }
      dispose() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), PP ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const PP = this._renderTarget?.textures;
        if (PP) {
          for (let JP = PP.length - 1; JP >= 0; JP--) this._textures[JP]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var oJ = RP(44713);
    class NJ {
      constructor(PP) {
        this.name = oJ.d.NAME_GEOMETRYBUFFERRENDERER, this.Rp = PP
      }
      register() {
        this.Rp._gatherRenderTargetsStage.registerStep(oJ.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(PP) {
        this.Rp._geometryBufferRenderer && PP.push(this.Rp._geometryBufferRenderer.getGBuffer())
      }
    }
    let cJ = !1;
    var FJ;
    ! function(PP) {
      PP[PP.Small = 0] = "Small", PP[PP.Medium = 1] = "Medium", PP[PP.Large = 2] = "Large", PP[PP.ExtraLarge = 3] = "ExtraLarge"
    }(FJ || (FJ = {}));
    const kJ = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      qJ = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class eJ {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(PP) {
        if (PP && this._enableMeshBlendTag && !this._scene.Ky().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = PP
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(PP) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = PP, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(PP, JP) {
        PP === eJ.POSITION_TEXTURE_TYPE ? (this._positionIndex = JP, this._enablePosition = !0) : PP === eJ.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = JP, this._enableVelocity = !0) : PP === eJ.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = JP, this._enableVelocityLinear = !0) : PP === eJ.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = JP, this._enableReflectivity = !0) : PP === eJ.DEPTH_TEXTURE_TYPE ? (this._depthIndex = JP, this._enableDepth = !0) : PP === eJ.NORMAL_TEXTURE_TYPE ? (this._normalIndex = JP, this._enableNormal = !0) : PP === eJ.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = JP, this._enableScreenspaceDepth = !0) : PP === eJ.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = JP, this._enableIrradiance = !0) : PP === eJ.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = JP, this._enableObjectId = !0) : PP === eJ.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = JP, this._enableMeshBlendTag = !0)
      }
      _setAttachments(PP) {
        this._attachmentsFromPrePass = PP
      }
      _linkInternalTexture(PP) {
        this._multiRenderTarget.setInternalTexture(PP, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(PP) {
        this._multiRenderTarget.renderList = PP
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(PP) {
        switch (PP) {
          case eJ.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case eJ.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case eJ.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case eJ.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case eJ.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case eJ.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case eJ.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case eJ.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case eJ.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case eJ.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(PP) {
        this._enableDepth = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(PP) {
        this._enableNormal = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(PP) {
        this._enablePosition = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(PP) {
        this._enableVelocity = PP, PP || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = PP
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(PP) {
        this._enableVelocityLinear = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(PP) {
        this._enableReflectivity = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(PP) {
        this._enableScreenspaceDepth = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(PP) {
        this._enableIrradiance = PP, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(PP) {
        if (PP && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (PP && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (PP && !this._enableObjectId && !this._linkedWithPrePass) {
          const PP = this._scene.Ky(),
            JP = Math.min(PP.getCaps().maxDrawBuffers ?? 1, 8),
            RP = this._assignRenderTargetIndices()[0] + 1;
          if (PP.getCaps().drawBuffersExtension && RP > JP) throw new Error(`GeometryBufferRenderer: ${RP} color attachments were requested, but this engine supports at most ${JP}`)
        }
        this._enableObjectId = PP, PP || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(PP) {
        if (this._enableMeshBlendTag !== PP) {
          if (PP) {
            const PP = this._scene.Ky();
            if (! function(PP) {
                return "NATIVE" !== PP.shaderPlatformName && (PP.isWebGPU || 2 === PP.Zz)
              }(PP)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !PP.isWebGPU && !PP.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const JP = Math.min(PP.getCaps().maxDrawBuffers ?? 1, 8),
                RP = this._assignRenderTargetIndices()[0] + 1;
              if (PP.getCaps().drawBuffersExtension && RP > JP) throw new Error(`GeometryBufferRenderer: ${RP} color attachments were requested, but this engine supports at most ${JP}`)
            }
          }
          this._enableMeshBlendTag = PP, PP || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get Rp() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        var fP;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new CP.g(0, 0, 0, 0), this._clearDepthColor = new CP.g(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = PP, this._ratioOrDimensions = JP, this._useUbo = PP.Ky().supportsUniformBuffers, this._depthFormat = RP, this._textureTypesAndFormats = AP || {}, this._initShaderSourceAsync(), fP = eJ, cJ || (cJ = !0, Object.defineProperty(FP.f.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(PP) {
            PP && PP.isSupported && (this._geometryBufferRenderer = PP)
          },
          enumerable: !0,
          configurable: !0
        }), FP.f.prototype.enableGeometryBufferRenderer = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            RP = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new fP(this, PP, JP, RP), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, FP.f.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, fP._SceneComponentInitialization = PP => {
          let JP = PP._getComponent(oJ.d.NAME_GEOMETRYBUFFERRENDERER);
          JP || (JP = new NJ(PP), PP.mSP(JP))
        }), eJ._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.Ky().isWebGPU && !eJ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([RP.e(699).then((() => RP(68807))), Promise.all([RP.e(698), RP.e(710)]).then((() => RP(68811)))])) : await Promise.all([RP.e(682).then((() => RP(68816))), RP.e(681).then((() => RP(68819)))]), this._shadersLoaded = !0
      }
      isReady(PP, JP) {
        if (!this._shadersLoaded) return !1;
        const RP = PP.ty();
        if (RP && RP.disableDepthWrite) return !1;
        if (function(PP) {
            return PP._isGaussianSplatting || "GaussianSplattingMesh" === (JP = PP.getClassName()) || "GaussianSplattingStream" === JP;
            var JP
          }(PP.getMesh())) return !1;
        const AP = [],
          fP = [qP.k.PositionKind],
          sP = PP.getMesh();
        sP.isVerticesDataPresent(qP.k.NormalKind) && (AP.push("#define HAS_NORMAL_ATTRIBUTE"), fP.push(qP.k.NormalKind));
        let SP = !1,
          GP = !1;
        if (RP) {
          let PP = !1;
          if (RP.needAlphaTestingForMesh(sP) && RP.getAlphaTestTexture() && (AP.push("#define ALPHATEST"), AP.push(`#define ALPHATEST_UV${RP.getAlphaTestTexture().coordinatesIndex+1}`), PP = !0), (RP.bumpTexture || RP.normalTexture || RP.geometryNormalTexture) && bP.e.BumpTextureEnabled) {
            const JP = RP.bumpTexture || RP.normalTexture || RP.geometryNormalTexture;
            AP.push("#define BUMP"), AP.push(`#define BUMP_UV${JP.coordinatesIndex+1}`), PP = !0
          }
          if (this._enableReflectivity) {
            let JP = !1;
            if ("PBRMetallicRoughnessMaterial" === RP.getClassName()) RP.metallicRoughnessTexture && (AP.push("#define ORMTEXTURE"), AP.push(`#define REFLECTIVITY_UV${RP.metallicRoughnessTexture.coordinatesIndex+1}`), AP.push("#define METALLICWORKFLOW"), PP = !0, JP = !0), null != RP.metallic && (AP.push("#define METALLIC"), AP.push("#define METALLICWORKFLOW"), JP = !0), null != RP.roughness && (AP.push("#define ROUGHNESS"), AP.push("#define METALLICWORKFLOW"), JP = !0), JP && (RP.baseTexture && (AP.push("#define ALBEDOTEXTURE"), AP.push(`#define ALBEDO_UV${RP.baseTexture.coordinatesIndex+1}`), RP.baseTexture.gammaSpace && AP.push("#define GAMMAALBEDO"), PP = !0), RP.baseColor && AP.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === RP.getClassName()) RP.specularGlossinessTexture ? (AP.push("#define SPECULARGLOSSINESSTEXTURE"), AP.push(`#define REFLECTIVITY_UV${RP.specularGlossinessTexture.coordinatesIndex+1}`), PP = !0, RP.specularGlossinessTexture.gammaSpace && AP.push("#define GAMMAREFLECTIVITYTEXTURE")) : RP.specularColor && AP.push("#define REFLECTIVITYCOLOR"), null != RP.glossiness && AP.push("#define GLOSSINESS");
            else if ("PBRMaterial" === RP.getClassName()) RP.metallicTexture && (AP.push("#define ORMTEXTURE"), AP.push(`#define REFLECTIVITY_UV${RP.metallicTexture.coordinatesIndex+1}`), AP.push("#define METALLICWORKFLOW"), PP = !0, JP = !0), null != RP.metallic && (AP.push("#define METALLIC"), AP.push("#define METALLICWORKFLOW"), JP = !0), null != RP.roughness && (AP.push("#define ROUGHNESS"), AP.push("#define METALLICWORKFLOW"), JP = !0), JP ? (RP.albedoTexture && (AP.push("#define ALBEDOTEXTURE"), AP.push(`#define ALBEDO_UV${RP.albedoTexture.coordinatesIndex+1}`), RP.albedoTexture.gammaSpace && AP.push("#define GAMMAALBEDO"), PP = !0), RP.albedoColor && AP.push("#define ALBEDOCOLOR")) : (RP.reflectivityTexture ? (AP.push("#define SPECULARGLOSSINESSTEXTURE"), AP.push(`#define REFLECTIVITY_UV${RP.reflectivityTexture.coordinatesIndex+1}`), RP.reflectivityTexture.gammaSpace && AP.push("#define GAMMAREFLECTIVITYTEXTURE"), PP = !0) : RP.reflectivityColor && AP.push("#define REFLECTIVITYCOLOR"), null != RP.microSurface && AP.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === RP.getClassName()) RP.specularTexture && (AP.push("#define REFLECTIVITYTEXTURE"), AP.push(`#define REFLECTIVITY_UV${RP.specularTexture.coordinatesIndex+1}`), RP.specularTexture.gammaSpace && AP.push("#define GAMMAREFLECTIVITYTEXTURE"), PP = !0), RP.specularColor && AP.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === RP.getClassName()) {
              const JP = RP;
              AP.push("#define METALLIC"), AP.push("#define ROUGHNESS"), JP._useRoughnessFromMetallicTextureGreen && JP.baseMetalnessTexture ? (AP.push("#define ORMTEXTURE"), AP.push(`#define REFLECTIVITY_UV${JP.baseMetalnessTexture.coordinatesIndex+1}`), PP = !0) : JP.baseMetalnessTexture ? (AP.push("#define METALLIC_TEXTURE"), AP.push(`#define METALLIC_UV${JP.baseMetalnessTexture.coordinatesIndex+1}`), PP = !0) : JP.specularRoughnessTexture && (AP.push("#define ROUGHNESS_TEXTURE"), AP.push(`#define ROUGHNESS_UV${JP.specularRoughnessTexture.coordinatesIndex+1}`), PP = !0), JP.baseColorTexture && (AP.push("#define ALBEDOTEXTURE"), AP.push(`#define ALBEDO_UV${JP.baseColorTexture.coordinatesIndex+1}`), JP.baseColorTexture.gammaSpace && AP.push("#define GAMMAALBEDO"), PP = !0), JP.baseColor && AP.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (AP.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === RP.getClassName())) {
            const JP = RP;
            JP.subsurfaceWeight > 0 && JP.subsurfaceWeightTexture && (AP.push("#define SUBSURFACE_WEIGHT"), AP.push(`#define SUBSURFACEWEIGHT_UV${JP.subsurfaceWeightTexture.coordinatesIndex+1}`), PP = !0), JP.transmissionWeight > 0 && JP.transmissionWeightTexture && (AP.push("#define TRANSMISSION_WEIGHT"), AP.push(`#define TRANSMISSIONWEIGHT_UV${JP.transmissionWeightTexture.coordinatesIndex+1}`), PP = !0)
          }
          PP && (AP.push("#define NEED_UV"), sP.isVerticesDataPresent(qP.k.UVKind) && (fP.push(qP.k.UVKind), AP.push("#define UV1"), SP = !0), sP.isVerticesDataPresent(qP.k.UV2Kind) && (fP.push(qP.k.UV2Kind), AP.push("#define UV2"), GP = !0))
        }
        if (this._enableDepth && (AP.push("#define DEPTH"), AP.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (AP.push("#define NORMAL"), AP.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (AP.push("#define POSITION"), AP.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (AP.push("#define VELOCITY"), AP.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(sP) && AP.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (AP.push("#define VELOCITY_LINEAR"), AP.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(sP) && AP.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (AP.push("#define REFLECTIVITY"), AP.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (AP.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), AP.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          AP.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), AP.push("#define IRRADIANCE");
          const PP = this._scene;
          if (PP.environmentTexture) {
            const JP = {};
            let fP = !1,
              sP = 0;
            "OpenPBRMaterial" !== RP.getClassName() && "StandardMaterial" !== RP.getClassName() && "PBRMetallicRoughnessMaterial" !== RP.getClassName() && "PBRSpecularGlossinessMaterial" !== RP.getClassName() && "PBRMaterial" !== RP.getClassName() || (fP = !!RP.realtimeFiltering, sP = RP.realtimeFilteringQuality || 0), (0, EP.T)(PP, PP.environmentTexture, JP, fP, sP, !0);
            for (const PP in JP) JP[PP] && AP.push("#define " + PP);
            JP.USEIRRADIANCEMAP || AP.push("#define SPHERICAL_HARMONICS");
            const SP = PP.postProcessRenderPipelineManager.supportedPipelines.find((PP => "IBLShadowsRenderPipeline" === PP.getClassName()));
            if (SP) {
              const PP = SP;
              PP._getAccumulatedTexture() && (AP.push("#define IBL_SHADOW_TEXTURE"), PP.coloredShadows && AP.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (AP.push("#define OBJECT_ID"), AP.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (AP.push("#define MESH_BLEND_TAG"), AP.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && AP.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && AP.push("#define ENCODE_NORMAL"), sP.useBones && sP.computeBonesUsingShaders && sP.skeleton ? (fP.push(qP.k.MatricesIndicesKind), fP.push(qP.k.MatricesWeightsKind), sP.numBoneInfluencers > 4 && (fP.push(qP.k.MatricesIndicesExtraKind), fP.push(qP.k.MatricesWeightsExtraKind)), AP.push("#define NUM_BONE_INFLUENCERS " + sP.numBoneInfluencers), AP.push("#define BONETEXTURE " + sP.skeleton.isUsingTextureForMatrices), AP.push("#define BonesPerMesh " + (sP.skeleton.bones.length + 1))) : (AP.push("#define NUM_BONE_INFLUENCERS 0"), AP.push("#define BONETEXTURE false"), AP.push("#define BonesPerMesh 0"));
        const lP = sP.morphTargetManager ? (0, EP.L)(sP.morphTargetManager, AP, fP, sP, !0, !0, !1, SP, GP, !1) : 0;
        JP && (AP.push("#define INSTANCES"), (0, EP.ib)(fP, this._enableVelocity || this._enableVelocityLinear), PP.getRenderingMesh().hasThinInstances && AP.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? AP.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : AP.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, IJ.m)(RP, this._scene, AP);
        const wP = this._scene.Ky(),
          IP = PP._getDrawWrapper(void 0, !0),
          gP = IP.defines,
          jP = AP.join("\n");
        return gP !== jP && IP.setEffect(wP.createEffect("geometry", {
          attributes: fP,
          uniformsNames: qJ,
          samplers: kJ,
          defines: jP,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: lP
          },
          shaderLanguage: this.shaderLanguage
        }, wP), jP), IP.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(PP) {
        if (this._enableObjectId && 1 !== PP) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== PP) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = PP
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.Ky().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.Rp.Ky()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.Rp.Ky().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const PP = [],
          JP = [];
        let RP = 0;
        return this._enableDepth && (this._depthIndex = RP, RP++, PP.push("gBuffer_Depth"), JP.push(this._textureTypesAndFormats[eJ.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = RP, RP++, PP.push("gBuffer_Normal"), JP.push(this._textureTypesAndFormats[eJ.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = RP, RP++, PP.push("gBuffer_Position"), JP.push(this._textureTypesAndFormats[eJ.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = RP, RP++, PP.push("gBuffer_Velocity"), JP.push(this._textureTypesAndFormats[eJ.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = RP, RP++, PP.push("gBuffer_VelocityLinear"), JP.push(this._textureTypesAndFormats[eJ.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = RP, RP++, PP.push("gBuffer_Reflectivity"), JP.push(this._textureTypesAndFormats[eJ.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = RP, RP++, PP.push("gBuffer_ScreenspaceDepth"), JP.push(this._textureTypesAndFormats[eJ.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = RP, RP++, PP.push("gBuffer_Irradiance"), JP.push(this._textureTypesAndFormats[eJ.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = RP, RP++, PP.push("gBuffer_ObjectId"), JP.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = RP, RP++, PP.push("gBuffer_MeshBlendTag"), JP.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [RP, PP, JP]
      }
      _createRenderTargets() {
        const PP = this._scene.Ky(),
          [JP, RP, AP] = this._assignRenderTargetIndices(),
          fP = Math.min(PP.getCaps().maxDrawBuffers ?? 1, 8);
        if (PP.getCaps().drawBuffersExtension && JP > fP) throw new Error(`GeometryBufferRenderer: ${JP} color attachments were requested, but this engine supports at most ${fP}`);
        let SP = 0;
        PP._caps.textureFloat && PP._caps.textureFloatLinearFiltering ? SP = 1 : PP._caps.textureHalfFloat && PP._caps.textureHalfFloatLinearFiltering && (SP = 2);
        const GP = this._getRenderTargetDimensions(),
          lP = [],
          wP = [],
          IP = [];
        for (const sP of AP) sP ? (lP.push(sP.textureType), wP.push(sP.textureFormat), IP.push(sP.samplingMode ?? 2)) : (lP.push(SP), wP.push(5), IP.push(2));
        if (this._normalsAreUnsigned = 11 === lP[eJ.NORMAL_TEXTURE_TYPE] || 13 === lP[eJ.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new XJ("gBuffer", GP, JP, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: lP,
            formats: wP,
            samplingModes: IP,
            depthTextureFormat: this._depthFormat
          }, RP.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = mP.h.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = mP.h.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const gP = [!0],
          jP = [!1],
          vP = [!0];
        for (let sP = 1; sP < JP; ++sP) gP.push(!0), vP.push(!1), jP.push(!0);
        const yP = PP.buildTextureLayout(gP),
          zP = PP.buildTextureLayout(jP),
          pP = PP.buildTextureLayout(vP);
        this._multiRenderTarget.onClearObservable.add((PP => {
          const JP = this.useSpecificClearForDepthTexture ? zP : yP;
          PP.clearAttachments(this._clearColor, JP, !0, !0, !0), this.useSpecificClearForDepthTexture && PP.clearAttachments(this._clearDepthColor, pP, !0, !1, !1), PP.bindAttachments(yP)
        })), this._resizeObserver = PP.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const xP = PP => {
          const JP = PP.getRenderingMesh(),
            RP = PP.getEffectiveMesh(),
            AP = this._scene,
            fP = AP.Ky(),
            SP = PP.ty();
          if (!SP) return;
          if (RP._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[RP.uniqueId] && (this._previousTransformationMatrices[RP.uniqueId] = {
              dg: kP.d.Identity(),
              viewProjection: AP.getTransformMatrix()
            }, JP.skeleton)) {
            const PP = JP.skeleton.getTransformMatrices(JP);
            this._previousBonesTransformationMatrices[JP.uniqueId] = this._copyBonesTransformationMatrices(PP, new Float32Array(PP.length))
          }
          const GP = JP._getInstancesRenderList(PP._id, !!PP.getReplacementMesh());
          if (GP.mustReturn) return;
          const lP = fP.getCaps().instancedArrays && (null !== GP.visibleInstances[PP._id] || JP.hasThinInstances),
            wP = RP.getWorldMatrix();
          if (this.isReady(PP, lP)) {
            const IP = PP._getDrawWrapper();
            if (!IP) return;
            const gP = IP.effect;
            let jP;
            fP.enableEffect(IP), lP || JP._bind(PP, gP, SP.fillMode), this._useUbo ? ((0, EP.u)(gP, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (gP.setMatrix("viewProjection", AP.getTransformMatrix()), gP.setMatrix("view", AP.getViewMatrix()), this._scene.bindEyePosition(gP, "vEyePosition"));
            if (JP._instanceDataStorage.isFrozen || !SP.backFaceCulling && null === SP.sideOrientation) jP = JP._effectiveSideOrientation;
            else {
              const PP = RP._getWorldMatrixDeterminant();
              jP = SP._getEffectiveOrientation(JP), PP < 0 && (jP = jP === sP.c.ClockWiseSideOrientation ? sP.c.CounterClockWiseSideOrientation : sP.c.ClockWiseSideOrientation)
            }
            if (SP._preBind(IP, jP), SP.needAlphaTestingForMesh(RP)) {
              const PP = SP.getAlphaTestTexture();
              PP && (gP.setTexture("diffuseSampler", PP), gP.setMatrix("diffuseMatrix", PP.getTextureMatrix()), gP.setFloat("alphaCutOff", SP.alphaCutOff ?? .4))
            }
            if ((SP.bumpTexture || SP.normalTexture || SP.geometryNormalTexture) && AP.Ky().getCaps().standardDerivatives && bP.e.BumpTextureEnabled) {
              const PP = SP.bumpTexture || SP.normalTexture || SP.geometryNormalTexture;
              gP.setFloat3("vBumpInfos", PP.coordinatesIndex, 1 / PP.level, SP.parallaxScaleBias), gP.setMatrix("bumpMatrix", PP.getTextureMatrix()), gP.setTexture("bumpSampler", PP), gP.setFloat2("vTangentSpaceParams", SP.invertNormalMapX ? -1 : 1, SP.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === SP.getClassName()) null !== SP.metallicRoughnessTexture && (gP.setTexture("reflectivitySampler", SP.metallicRoughnessTexture), gP.setMatrix("reflectivityMatrix", SP.metallicRoughnessTexture.getTextureMatrix())), null !== SP.metallic && gP.setFloat("metallic", SP.metallic), null !== SP.roughness && gP.setFloat("glossiness", 1 - SP.roughness), null !== SP.baseTexture && (gP.setTexture("albedoSampler", SP.baseTexture), gP.setMatrix("albedoMatrix", SP.baseTexture.getTextureMatrix())), null !== SP.baseColor && gP.setColor3("albedoColor", SP.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === SP.getClassName()) null !== SP.specularGlossinessTexture ? (gP.setTexture("reflectivitySampler", SP.specularGlossinessTexture), gP.setMatrix("reflectivityMatrix", SP.specularGlossinessTexture.getTextureMatrix())) : null !== SP.specularColor && gP.setColor3("reflectivityColor", SP.specularColor), null !== SP.glossiness && gP.setFloat("glossiness", SP.glossiness);
            else if ("PBRMaterial" === SP.getClassName()) null !== SP.metallicTexture && (gP.setTexture("reflectivitySampler", SP.metallicTexture), gP.setMatrix("reflectivityMatrix", SP.metallicTexture.getTextureMatrix())), null !== SP.metallic && gP.setFloat("metallic", SP.metallic), null !== SP.roughness && gP.setFloat("glossiness", 1 - SP.roughness), null !== SP.roughness || null !== SP.metallic || null !== SP.metallicTexture ? (null !== SP.albedoTexture && (gP.setTexture("albedoSampler", SP.albedoTexture), gP.setMatrix("albedoMatrix", SP.albedoTexture.getTextureMatrix())), null !== SP.albedoColor && gP.setColor3("albedoColor", SP.albedoColor)) : (null !== SP.reflectivityTexture ? (gP.setTexture("reflectivitySampler", SP.reflectivityTexture), gP.setMatrix("reflectivityMatrix", SP.reflectivityTexture.getTextureMatrix())) : null !== SP.reflectivityColor && gP.setColor3("reflectivityColor", SP.reflectivityColor), null !== SP.microSurface && gP.setFloat("glossiness", SP.microSurface));
            else if ("StandardMaterial" === SP.getClassName()) null !== SP.specularTexture && (gP.setTexture("reflectivitySampler", SP.specularTexture), gP.setMatrix("reflectivityMatrix", SP.specularTexture.getTextureMatrix())), null !== SP.specularColor && gP.setColor3("reflectivityColor", SP.specularColor);
            else if ("OpenPBRMaterial" === SP.getClassName()) {
              const PP = SP;
              PP._useRoughnessFromMetallicTextureGreen && PP.baseMetalnessTexture ? (gP.setTexture("reflectivitySampler", PP.baseMetalnessTexture), gP.setMatrix("reflectivityMatrix", PP.baseMetalnessTexture.getTextureMatrix())) : PP.baseMetalnessTexture ? (gP.setTexture("metallicSampler", PP.baseMetalnessTexture), gP.setMatrix("metallicMatrix", PP.baseMetalnessTexture.getTextureMatrix())) : PP.specularRoughnessTexture && (gP.setTexture("roughnessSampler", PP.specularRoughnessTexture), gP.setMatrix("roughnessMatrix", PP.specularRoughnessTexture.getTextureMatrix())), gP.setFloat("metallic", PP.baseMetalness), gP.setFloat("glossiness", 1 - PP.specularRoughness), null !== PP.baseColorTexture && (gP.setTexture("albedoSampler", PP.baseColorTexture), gP.setMatrix("albedoMatrix", PP.baseColorTexture.getTextureMatrix())), null !== PP.baseColor && gP.setColor3("albedoColor", PP.baseColor)
            }
            if (this._enableIrradiance && AP.environmentTexture) {
              const PP = AP.environmentTexture,
                JP = AP.postProcessRenderPipelineManager.supportedPipelines.find((PP => "IBLShadowsRenderPipeline" === PP.getClassName()));
              if (JP) {
                const PP = JP._getAccumulatedTexture();
                PP && (gP.setTexture("iblShadowSampler", PP), gP.setFloat2("shadowTextureSize", PP.getSize().width, PP.getSize().height))
              }
              if (gP.setMatrix("reflectionMatrix", PP.getReflectionTextureMatrix()), gP.setFloat2("vReflectionInfos", PP.level * AP.iblIntensity, 0), gP.setTexture("reflectionSampler", PP), PP.irradianceTexture && (gP.setTexture("irradianceSampler", PP.irradianceTexture), PP.irradianceTexture._dominantDirection && gP.setVector3("vReflectionDominantDirection", PP.irradianceTexture._dominantDirection)), PP.sphericalPolynomial) {
                const JP = PP.sphericalPolynomial;
                if (JP.preScaledHarmonics) {
                  const PP = JP.preScaledHarmonics;
                  gP.setVector3("vSphericalL00", PP.l00), gP.setVector3("vSphericalL1_1", PP.l1_1), gP.setVector3("vSphericalL10", PP.l10), gP.setVector3("vSphericalL11", PP.l11), gP.setVector3("vSphericalL2_2", PP.l2_2), gP.setVector3("vSphericalL2_1", PP.l2_1), gP.setVector3("vSphericalL20", PP.l20), gP.setVector3("vSphericalL21", PP.l21), gP.setVector3("vSphericalL22", PP.l22)
                } else gP.setFloat3("vSphericalX", JP.x.x, JP.x.y, JP.x.z), gP.setFloat3("vSphericalY", JP.y.x, JP.y.y, JP.y.z), gP.setFloat3("vSphericalZ", JP.z.x, JP.z.y, JP.z.z), gP.setFloat3("vSphericalXX_ZZ", JP.xx.x - JP.zz.x, JP.xx.y - JP.zz.y, JP.xx.z - JP.zz.z), gP.setFloat3("vSphericalYY_ZZ", JP.yy.x - JP.zz.x, JP.yy.y - JP.zz.y, JP.yy.z - JP.zz.z), gP.setFloat3("vSphericalZZ", JP.zz.x, JP.zz.y, JP.zz.z), gP.setFloat3("vSphericalXY", JP.xy.x, JP.xy.y, JP.xy.z), gP.setFloat3("vSphericalYZ", JP.yz.x, JP.yz.y, JP.yz.z), gP.setFloat3("vSphericalZX", JP.zx.x, JP.zx.y, JP.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === SP.getClassName()) {
                const PP = SP;
                gP.setFloat("vSubsurfaceWeight", PP.subsurfaceWeight), PP.subsurfaceWeightTexture && (gP.setTexture("subsurfaceWeightSampler", PP.subsurfaceWeightTexture), gP.setMatrix("subsurfaceWeightMatrix", PP.subsurfaceWeightTexture.getTextureMatrix())), gP.setFloat("vTransmissionWeight", PP.transmissionWeight), PP.transmissionWeightTexture && (gP.setTexture("transmissionWeightSampler", PP.transmissionWeightTexture), gP.setMatrix("transmissionWeightMatrix", PP.transmissionWeightTexture.getTextureMatrix())), gP.setFloat("vTransmissionScatterAnisotropy", PP.transmissionScatterAnisotropy), gP.setFloat("vSubsurfaceScatterAnisotropy", PP.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, IJ.g)(gP, SP, this._scene), JP.useBones && JP.computeBonesUsingShaders && JP.skeleton) {
              const PP = JP.skeleton;
              if (PP.isUsingTextureForMatrices && gP.getUniformIndex("boneTextureInfo") > -1) {
                const RP = PP.getTransformMatrixTexture(JP);
                gP.setTexture("boneSampler", RP), gP.setFloat2("boneTextureInfo", PP._textureWidth, PP._textureHeight)
              } else gP.setMatrices("mBones", JP.skeleton.getTransformMatrices(JP));
              (this._enableVelocity || this._enableVelocityLinear) && gP.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[JP.uniqueId])
            }
            if ((0, EP.t)(JP, gP), JP.morphTargetManager && JP.morphTargetManager.isUsingTextureForTargets && JP.morphTargetManager._bind(gP), (this._enableVelocity || this._enableVelocityLinear) && (gP.setMatrix("previousWorld", this._previousTransformationMatrices[RP.uniqueId].dg), gP.setMatrix("previousViewProjection", this._previousTransformationMatrices[RP.uniqueId].viewProjection)), this._enableObjectId) {
              let PP = JP.uniqueId;
              if (this.objectIdProvider) PP = (0, vJ.i)(JP, this.objectIdProvider);
              else if (PP > 16777215) throw new Error(`Invalid geometry object ID ${PP} for mesh "${JP.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              gP.setFloat("objectId", PP)
            }
            if (this._enableMeshBlendTag) {
              const PP = this.meshBlendTagProvider ? (0, vJ.f)(JP, this.meshBlendTagProvider) : JP.meshBlendingTag;
              gP.setInt("meshBlendTag", PP)
            }
            lP && JP.hasThinInstances && gP.setMatrix("world", wP), JP._processRendering(RP, PP, gP, SP.fillMode, GP, lP, ((PP, JP) => {
              PP || gP.setMatrix("world", JP)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[RP.uniqueId].dg = wP.clone(), this._previousTransformationMatrices[RP.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), JP.skeleton && this._copyBonesTransformationMatrices(JP.skeleton.getTransformMatrices(JP), this._previousBonesTransformationMatrices[RP.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (JP, RP, AP) => {
          if ((AP || 0 === RP) && JP.wW)
            for (let fP = 0; fP < JP.wW.length; ++fP) {
              const RP = JP.wW[fP],
                AP = RP.ty(),
                sP = RP.getRenderingMesh();
              if (!AP) continue;
              const SP = sP._getInstancesRenderList(RP._id, !!RP.getReplacementMesh()),
                GP = PP.getCaps().instancedArrays && (null !== SP.visibleInstances[RP._id] || sP.hasThinInstances);
              if (!this.isReady(RP, GP)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (JP, RP, AP, fP) => {
          let sP;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.Ky().bindAttachments(this._attachmentsFromPrePass)
          }
          if (fP.length) {
            for (PP.setColorWrite(!1), sP = 0; sP < fP.length; sP++) xP(fP.data[sP]);
            PP.setColorWrite(!0)
          }
          for (sP = 0; sP < JP.length; sP++) xP(JP.data[sP]);
          for (PP.setDepthWrite(!1), sP = 0; sP < RP.length; sP++) xP(RP.data[sP]);
          if (this.renderTransparentMeshes)
            for (sP = 0; sP < AP.length; sP++) xP(AP.data[sP]);
          PP.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const PP = this._scene.Ky();
        return {
          width: Math.max(1, Math.floor(PP.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(PP.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(PP, JP) {
        for (let RP = 0; RP < PP.length; RP++) JP[RP] = PP[RP];
        return JP
      }
    }
    eJ.ForceGLSL = !1, eJ.DEPTH_TEXTURE_TYPE = 0, eJ.NORMAL_TEXTURE_TYPE = 1, eJ.POSITION_TEXTURE_TYPE = 2, eJ.VELOCITY_TEXTURE_TYPE = 3, eJ.REFLECTIVITY_TEXTURE_TYPE = 4, eJ.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, eJ.VELOCITY_LINEAR_TEXTURE_TYPE = 6, eJ.IRRADIANCE_TEXTURE_TYPE = 7, eJ.OBJECT_ID_TEXTURE_TYPE = 8, eJ.MESH_BLEND_TAG_TEXTURE_TYPE = 9, eJ._SceneComponentInitialization = PP => {
      throw (0, xJ.m)("GeometryBufferRendererSceneComponent")
    };
    var dJ = RP(41014);
    const KJ = {
      effect: null,
      subMesh: null
    };

    function BJ(PP) {
      if ("number" === typeof PP) return 1;
      if (PP instanceof kP.o) return 2;
      if (PP instanceof kP.s || PP instanceof CP.c) return 3;
      if (PP instanceof kP.v || PP instanceof CP.g) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class QJ {
      populateVectorFromLinkedProperties(PP) {
        const JP = BJ(PP);
        for (const RP in this.linkedProperties) {
          const PP = this.linkedProperties[RP],
            AP = PP.numComponents;
          if (JP < AP || PP.targetUniformComponentOffset > JP - AP) return void(1 == AP ? iP.e.Error(`Float property ${PP.name} has an offset that is too large.`) : iP.e.Error(`Vector${AP} property ${PP.name} won't fit in Vector${JP} or has an offset that is too large.`));
          "number" === typeof PP.value ? QJ._tmpArray[PP.targetUniformComponentOffset] = PP.value : PP.value.toArray(QJ._tmpArray, PP.targetUniformComponentOffset)
        }
        PP.gg(QJ._tmpArray)
      }
      constructor(PP, JP) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = PP, this.numComponents = JP
      }
    }
    QJ._tmpArray = [0, 0, 0, 0];
    class CJ {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          sP = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = PP, this.targetUniformName = RP, this.defaultValue = JP, this.value = JP, this.targetUniformComponentNum = AP, this.targetUniformComponentOffset = fP, this.requiredDefine = sP
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : BJ(this.defaultValue)
      }
    }
    class MJ {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(PP, JP, RP) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = PP, this.samplerPrefix = JP, this.textureDefine = RP
      }
    }
    class UJ extends((0, zJ.d)((0, yJ.e)(eP.c))) {}
    class tJ extends(function(PP) {
      return class extends PP {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(UJ)) {}
    class bJ extends((0, MP.d)(tJ)) {
      constructor(PP) {
        super(PP), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class VJ extends((0, pJ.b)(tP.c)) {}
    let EJ = (() => {
        var PP, JP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, OP, rP, XP, oP, FP, eP, dP, KP, BP, MP, tP, uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, yJ, zJ, pJ, xJ, LJ, HJ, ZJ, nJ, DJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, dJ, BJ, UJ, tJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR, TR, hR, aR, YR, iR, WR;
        let mR, OR, rR, XR, oR, NR, cR, FR, kR, qR, eR, dR, KR, BR, QR, CR, MR, UR, tR, bR, VR, ER, uR, PA, JA, RA, AA, fA, sA, SA, GA, lA, wA, IA, gA, jA, vA, yA, zA, pA, xA, LA, HA, ZA, nA, DA, TA, hA, aA, YA, iA, WA, mA, OA, rA, XA, oA, NA, cA, FA, kA, qA, eA, dA, KA, BA, QA, CA, MA, UA, tA, bA, VA, EA, uA, Pf, Jf, Rf, Af, ff, sf, Sf, Gf, lf, wf, If, gf, jf, vf, yf, zf, pf, xf, Lf, Hf, Zf, nf, Df, Tf, hf, af, Yf, Wf, mf, Of, rf = VJ,
          Xf = [],
          of = [],
          Nf = [],
          Ff = [],
          kf = [],
          qf = [],
          ef = [],
          df = [],
          Kf = [],
          Bf = [],
          Qf = [],
          Cf = [],
          Mf = [],
          Uf = [],
          tf = [],
          bf = [],
          Vf = [],
          Ef = [],
          uf = [],
          Ps = [],
          Rs = [],
          As = [],
          fs = [],
          ss = [],
          Ss = [],
          Gs = [],
          ls = [],
          ws = [],
          Is = [],
          gs = [],
          vs = [],
          ys = [],
          zs = [],
          ps = [],
          xs = [],
          Ls = [],
          Hs = [],
          Zs = [],
          ns = [],
          Ds = [],
          Ts = [],
          hs = [],
          as = [],
          Ys = [],
          is = [],
          Ws = [],
          ms = [],
          Os = [],
          rs = [],
          Xs = [],
          os = [],
          Ns = [],
          cs = [],
          Fs = [],
          ks = [],
          qs = [],
          es = [],
          ds = [],
          Ks = [],
          Bs = [],
          Qs = [],
          Cs = [],
          Ms = [],
          Us = [],
          ts = [],
          bs = [],
          Vs = [],
          Es = [],
          us = [],
          PS = [],
          JS = [],
          RS = [],
          AS = [],
          fS = [],
          sS = [],
          SS = [],
          GS = [],
          lS = [],
          wS = [],
          IS = [],
          gS = [],
          jS = [],
          vS = [],
          yS = [],
          zS = [],
          pS = [],
          xS = [],
          LS = [],
          HS = [],
          ZS = [],
          nS = [],
          DS = [],
          TS = [],
          hS = [],
          aS = [],
          YS = [],
          iS = [],
          WS = [],
          mS = [],
          OS = [],
          rS = [],
          XS = [],
          oS = [],
          NS = [],
          cS = [],
          FS = [],
          kS = [],
          qS = [],
          eS = [],
          dS = [],
          KS = [],
          BS = [],
          QS = [],
          CS = [],
          MS = [],
          US = [],
          tS = [],
          bS = [],
          VS = [],
          ES = [],
          uS = [],
          PG = [],
          JG = [],
          RG = [],
          AG = [],
          fG = [],
          sG = [],
          SG = [],
          GG = [],
          lG = [],
          wG = [],
          IG = [],
          gG = [],
          jG = [],
          vG = [],
          yG = [],
          zG = [],
          pG = [],
          xG = [],
          LG = [],
          HG = [],
          ZG = [],
          nG = [],
          DG = [],
          TG = [],
          hG = [],
          aG = [],
          YG = [],
          iG = [],
          WG = [],
          mG = [],
          OG = [],
          rG = [],
          XG = [],
          oG = [],
          NG = [],
          cG = [],
          FG = [],
          kG = [],
          qG = [],
          eG = [],
          dG = [],
          KG = [],
          BG = [],
          QG = [],
          CG = [],
          MG = [],
          UG = [],
          tG = [],
          bG = [],
          VG = [],
          EG = [],
          uG = [],
          Pl = [],
          Jl = [],
          Rl = [],
          Al = [],
          fl = [],
          sl = [],
          Sl = [],
          Gl = [],
          ll = [],
          wl = [],
          Il = [],
          gl = [],
          jl = [],
          vl = [],
          yl = [],
          zl = [],
          pl = [],
          xl = [],
          Ll = [],
          Hl = [],
          Zl = [],
          nl = [],
          Dl = [],
          Tl = [],
          hl = [],
          al = [],
          Yl = [],
          il = [],
          Wl = [],
          ml = [],
          Ol = [],
          rl = [];
        return PP = class extends rf {
          get baseWeight() {
            return (0, aP.d)(this, JP, "f")
          }
          set baseWeight(PP) {
            (0, aP.g)(this, JP, PP, "f")
          }
          get baseWeightTexture() {
            return (0, aP.d)(this, AP, "f")
          }
          set baseWeightTexture(PP) {
            (0, aP.g)(this, AP, PP, "f")
          }
          get baseColor() {
            return (0, aP.d)(this, fP, "f")
          }
          set baseColor(PP) {
            (0, aP.g)(this, fP, PP, "f")
          }
          get baseColorTexture() {
            return (0, aP.d)(this, SP, "f")
          }
          set baseColorTexture(PP) {
            (0, aP.g)(this, SP, PP, "f")
          }
          get baseDiffuseRoughness() {
            return (0, aP.d)(this, GP, "f")
          }
          set baseDiffuseRoughness(PP) {
            (0, aP.g)(this, GP, PP, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, aP.d)(this, lP, "f")
          }
          set baseDiffuseRoughnessTexture(PP) {
            (0, aP.g)(this, lP, PP, "f")
          }
          get baseMetalness() {
            return (0, aP.d)(this, wP, "f")
          }
          set baseMetalness(PP) {
            (0, aP.g)(this, wP, PP, "f")
          }
          get baseMetalnessTexture() {
            return (0, aP.d)(this, IP, "f")
          }
          set baseMetalnessTexture(PP) {
            (0, aP.g)(this, IP, PP, "f")
          }
          get specularWeight() {
            return (0, aP.d)(this, gP, "f")
          }
          set specularWeight(PP) {
            (0, aP.g)(this, gP, PP, "f")
          }
          get specularWeightTexture() {
            return (0, aP.d)(this, jP, "f")
          }
          set specularWeightTexture(PP) {
            (0, aP.g)(this, jP, PP, "f")
          }
          get specularColor() {
            return (0, aP.d)(this, vP, "f")
          }
          set specularColor(PP) {
            (0, aP.g)(this, vP, PP, "f")
          }
          get specularColorTexture() {
            return (0, aP.d)(this, yP, "f")
          }
          set specularColorTexture(PP) {
            (0, aP.g)(this, yP, PP, "f")
          }
          get specularRoughness() {
            return (0, aP.d)(this, zP, "f")
          }
          set specularRoughness(PP) {
            (0, aP.g)(this, zP, PP, "f")
          }
          get specularRoughnessTexture() {
            return (0, aP.d)(this, pP, "f")
          }
          set specularRoughnessTexture(PP) {
            (0, aP.g)(this, pP, PP, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, aP.d)(this, xP, "f")
          }
          set specularRoughnessAnisotropy(PP) {
            (0, aP.g)(this, xP, PP, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, aP.d)(this, LP, "f")
          }
          set specularRoughnessAnisotropyTexture(PP) {
            (0, aP.g)(this, LP, PP, "f")
          }
          get specularIor() {
            return (0, aP.d)(this, HP, "f")
          }
          set specularIor(PP) {
            (0, aP.g)(this, HP, PP, "f")
          }
          get transmissionWeight() {
            return (0, aP.d)(this, ZP, "f")
          }
          set transmissionWeight(PP) {
            (0, aP.g)(this, ZP, PP, "f")
          }
          get transmissionWeightTexture() {
            return (0, aP.d)(this, nP, "f")
          }
          set transmissionWeightTexture(PP) {
            (0, aP.g)(this, nP, PP, "f")
          }
          get transmissionColor() {
            return (0, aP.d)(this, DP, "f")
          }
          set transmissionColor(PP) {
            (0, aP.g)(this, DP, PP, "f")
          }
          get transmissionColorTexture() {
            return (0, aP.d)(this, TP, "f")
          }
          set transmissionColorTexture(PP) {
            (0, aP.g)(this, TP, PP, "f")
          }
          get transmissionDepth() {
            return (0, aP.d)(this, hP, "f")
          }
          set transmissionDepth(PP) {
            (0, aP.g)(this, hP, PP, "f")
          }
          get transmissionDepthTexture() {
            return (0, aP.d)(this, OP, "f")
          }
          set transmissionDepthTexture(PP) {
            (0, aP.g)(this, OP, PP, "f")
          }
          get transmissionScatter() {
            return (0, aP.d)(this, rP, "f")
          }
          set transmissionScatter(PP) {
            (0, aP.g)(this, rP, PP, "f")
          }
          get transmissionScatterTexture() {
            return (0, aP.d)(this, XP, "f")
          }
          set transmissionScatterTexture(PP) {
            (0, aP.g)(this, XP, PP, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, aP.d)(this, oP, "f")
          }
          set transmissionScatterAnisotropy(PP) {
            (0, aP.g)(this, oP, PP, "f")
          }
          get transmissionDispersionScale() {
            return (0, aP.d)(this, FP, "f")
          }
          set transmissionDispersionScale(PP) {
            (0, aP.g)(this, FP, PP, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, aP.d)(this, eP, "f")
          }
          set transmissionDispersionScaleTexture(PP) {
            (0, aP.g)(this, eP, PP, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, aP.d)(this, dP, "f")
          }
          set transmissionDispersionAbbeNumber(PP) {
            (0, aP.g)(this, dP, PP, "f")
          }
          get subsurfaceWeight() {
            return (0, aP.d)(this, KP, "f")
          }
          set subsurfaceWeight(PP) {
            (0, aP.g)(this, KP, PP, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, aP.d)(this, BP, "f")
          }
          set subsurfaceWeightTexture(PP) {
            (0, aP.g)(this, BP, PP, "f")
          }
          get subsurfaceColor() {
            return (0, aP.d)(this, MP, "f")
          }
          set subsurfaceColor(PP) {
            (0, aP.g)(this, MP, PP, "f")
          }
          get subsurfaceColorTexture() {
            return (0, aP.d)(this, tP, "f")
          }
          set subsurfaceColorTexture(PP) {
            (0, aP.g)(this, tP, PP, "f")
          }
          get subsurfaceRadius() {
            return (0, aP.d)(this, uP, "f")
          }
          set subsurfaceRadius(PP) {
            (0, aP.g)(this, uP, PP, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, aP.d)(this, PJ, "f")
          }
          set subsurfaceRadiusScale(PP) {
            (0, aP.g)(this, PJ, PP, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, aP.d)(this, JJ, "f")
          }
          set subsurfaceRadiusScaleTexture(PP) {
            (0, aP.g)(this, JJ, PP, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, aP.d)(this, RJ, "f")
          }
          set subsurfaceScatterAnisotropy(PP) {
            (0, aP.g)(this, RJ, PP, "f")
          }
          get coatWeight() {
            return (0, aP.d)(this, AJ, "f")
          }
          set coatWeight(PP) {
            (0, aP.g)(this, AJ, PP, "f")
          }
          get coatWeightTexture() {
            return (0, aP.d)(this, fJ, "f")
          }
          set coatWeightTexture(PP) {
            (0, aP.g)(this, fJ, PP, "f")
          }
          get coatColor() {
            return (0, aP.d)(this, sJ, "f")
          }
          set coatColor(PP) {
            (0, aP.g)(this, sJ, PP, "f")
          }
          get coatColorTexture() {
            return (0, aP.d)(this, SJ, "f")
          }
          set coatColorTexture(PP) {
            (0, aP.g)(this, SJ, PP, "f")
          }
          get coatRoughness() {
            return (0, aP.d)(this, GJ, "f")
          }
          set coatRoughness(PP) {
            (0, aP.g)(this, GJ, PP, "f")
          }
          get coatRoughnessTexture() {
            return (0, aP.d)(this, lJ, "f")
          }
          set coatRoughnessTexture(PP) {
            (0, aP.g)(this, lJ, PP, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, aP.d)(this, wJ, "f")
          }
          set coatRoughnessAnisotropy(PP) {
            (0, aP.g)(this, wJ, PP, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, aP.d)(this, yJ, "f")
          }
          set coatRoughnessAnisotropyTexture(PP) {
            (0, aP.g)(this, yJ, PP, "f")
          }
          get coatIor() {
            return (0, aP.d)(this, zJ, "f")
          }
          set coatIor(PP) {
            (0, aP.g)(this, zJ, PP, "f")
          }
          get coatDarkening() {
            return (0, aP.d)(this, pJ, "f")
          }
          set coatDarkening(PP) {
            (0, aP.g)(this, pJ, PP, "f")
          }
          get coatDarkeningTexture() {
            return (0, aP.d)(this, xJ, "f")
          }
          set coatDarkeningTexture(PP) {
            (0, aP.g)(this, xJ, PP, "f")
          }
          get fuzzWeight() {
            return (0, aP.d)(this, LJ, "f")
          }
          set fuzzWeight(PP) {
            (0, aP.g)(this, LJ, PP, "f")
          }
          get fuzzWeightTexture() {
            return (0, aP.d)(this, HJ, "f")
          }
          set fuzzWeightTexture(PP) {
            (0, aP.g)(this, HJ, PP, "f")
          }
          get fuzzColor() {
            return (0, aP.d)(this, ZJ, "f")
          }
          set fuzzColor(PP) {
            (0, aP.g)(this, ZJ, PP, "f")
          }
          get fuzzColorTexture() {
            return (0, aP.d)(this, nJ, "f")
          }
          set fuzzColorTexture(PP) {
            (0, aP.g)(this, nJ, PP, "f")
          }
          get fuzzRoughness() {
            return (0, aP.d)(this, DJ, "f")
          }
          set fuzzRoughness(PP) {
            (0, aP.g)(this, DJ, PP, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, aP.d)(this, aJ, "f")
          }
          set fuzzRoughnessTexture(PP) {
            (0, aP.g)(this, aJ, PP, "f")
          }
          get geometryThinWalled() {
            return (0, aP.d)(this, YJ, "f")
          }
          set geometryThinWalled(PP) {
            (0, aP.g)(this, YJ, PP, "f")
          }
          get geometryNormalTexture() {
            return (0, aP.d)(this, iJ, "f")
          }
          set geometryNormalTexture(PP) {
            (0, aP.g)(this, iJ, PP, "f")
          }
          get geometryTangent() {
            return (0, aP.d)(this, WJ, "f")
          }
          set geometryTangent(PP) {
            (0, aP.g)(this, WJ, PP, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(PP) {
            this.geometryTangent = new kP.o(Math.cos(PP), Math.sin(PP))
          }
          get geometryTangentTexture() {
            return (0, aP.d)(this, mJ, "f")
          }
          set geometryTangentTexture(PP) {
            (0, aP.g)(this, mJ, PP, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, aP.d)(this, OJ, "f")
          }
          set geometryCoatNormalTexture(PP) {
            (0, aP.g)(this, OJ, PP, "f")
          }
          get geometryCoatTangent() {
            return (0, aP.d)(this, rJ, "f")
          }
          set geometryCoatTangent(PP) {
            (0, aP.g)(this, rJ, PP, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(PP) {
            this.geometryCoatTangent = new kP.o(Math.cos(PP), Math.sin(PP))
          }
          get geometryCoatTangentTexture() {
            return (0, aP.d)(this, XJ, "f")
          }
          set geometryCoatTangentTexture(PP) {
            (0, aP.g)(this, XJ, PP, "f")
          }
          get geometryOpacity() {
            return (0, aP.d)(this, oJ, "f")
          }
          set geometryOpacity(PP) {
            (0, aP.g)(this, oJ, PP, "f")
          }
          get geometryOpacityTexture() {
            return (0, aP.d)(this, NJ, "f")
          }
          set geometryOpacityTexture(PP) {
            (0, aP.g)(this, NJ, PP, "f")
          }
          get geometryThickness() {
            return (0, aP.d)(this, cJ, "f")
          }
          set geometryThickness(PP) {
            (0, aP.g)(this, cJ, PP, "f")
          }
          get geometryThicknessTexture() {
            return (0, aP.d)(this, FJ, "f")
          }
          set geometryThicknessTexture(PP) {
            (0, aP.g)(this, FJ, PP, "f")
          }
          get emissionLuminance() {
            return (0, aP.d)(this, kJ, "f")
          }
          set emissionLuminance(PP) {
            (0, aP.g)(this, kJ, PP, "f")
          }
          get emissionColor() {
            return (0, aP.d)(this, qJ, "f")
          }
          set emissionColor(PP) {
            (0, aP.g)(this, qJ, PP, "f")
          }
          get emissionColorTexture() {
            return (0, aP.d)(this, dJ, "f")
          }
          set emissionColorTexture(PP) {
            (0, aP.g)(this, dJ, PP, "f")
          }
          get thinFilmWeight() {
            return (0, aP.d)(this, BJ, "f")
          }
          set thinFilmWeight(PP) {
            (0, aP.g)(this, BJ, PP, "f")
          }
          get thinFilmWeightTexture() {
            return (0, aP.d)(this, UJ, "f")
          }
          set thinFilmWeightTexture(PP) {
            (0, aP.g)(this, UJ, PP, "f")
          }
          get thinFilmThickness() {
            return (0, aP.d)(this, tJ, "f")
          }
          set thinFilmThickness(PP) {
            (0, aP.g)(this, tJ, PP, "f")
          }
          get thinFilmThicknessMin() {
            return (0, aP.d)(this, EJ, "f")
          }
          set thinFilmThicknessMin(PP) {
            (0, aP.g)(this, EJ, PP, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, aP.d)(this, uJ, "f")
          }
          set thinFilmThicknessTexture(PP) {
            (0, aP.g)(this, uJ, PP, "f")
          }
          get thinFilmIor() {
            return (0, aP.d)(this, PR, "f")
          }
          set thinFilmIor(PP) {
            (0, aP.g)(this, PR, PP, "f")
          }
          get ambientOcclusionTexture() {
            return (0, aP.d)(this, JR, "f")
          }
          set ambientOcclusionTexture(PP) {
            (0, aP.g)(this, JR, PP, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(PP) {
            this._sssQuality !== PP && (this._sssQuality = PP, this.LsP(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(PP) {
            this._sssIrradianceTexture !== PP && (this._sssIrradianceTexture = PP, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(PP) {
            this._sssDepthTexture !== PP && (this._sssDepthTexture = PP, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, aP.d)(this, RR, "f")
          }
          set directIntensity(PP) {
            (0, aP.g)(this, RR, PP, "f")
          }
          get environmentIntensity() {
            return (0, aP.d)(this, AR, "f")
          }
          set environmentIntensity(PP) {
            (0, aP.g)(this, AR, PP, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, aP.d)(this, fR, "f")
          }
          set useSpecularWeightFromTextureAlpha(PP) {
            (0, aP.g)(this, fR, PP, "f")
          }
          get forceAlphaTest() {
            return (0, aP.d)(this, sR, "f")
          }
          set forceAlphaTest(PP) {
            (0, aP.g)(this, sR, PP, "f")
          }
          get alphaCutOff() {
            return (0, aP.d)(this, SR, "f")
          }
          set alphaCutOff(PP) {
            (0, aP.g)(this, SR, PP, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, aP.d)(this, GR, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(PP) {
            (0, aP.g)(this, GR, PP, "f")
          }
          get useAmbientInGrayScale() {
            return (0, aP.d)(this, lR, "f")
          }
          set useAmbientInGrayScale(PP) {
            (0, aP.g)(this, lR, PP, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(CP.c.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === sP.c.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(PP) {
            PP !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = PP ? sP.c.LIGHTFALLOFF_PHYSICAL : sP.c.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === sP.c.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(PP) {
            PP !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = PP ? sP.c.LIGHTFALLOFF_GLTF : sP.c.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, aP.d)(this, wR, "f")
          }
          set useObjectSpaceNormalMap(PP) {
            (0, aP.g)(this, wR, PP, "f")
          }
          get useParallax() {
            return (0, aP.d)(this, IR, "f")
          }
          set useParallax(PP) {
            (0, aP.g)(this, IR, PP, "f")
          }
          get useParallaxOcclusion() {
            return (0, aP.d)(this, gR, "f")
          }
          set useParallaxOcclusion(PP) {
            (0, aP.g)(this, gR, PP, "f")
          }
          get parallaxScaleBias() {
            return (0, aP.d)(this, jR, "f")
          }
          set parallaxScaleBias(PP) {
            (0, aP.g)(this, jR, PP, "f")
          }
          get disableLighting() {
            return (0, aP.d)(this, vR, "f")
          }
          set disableLighting(PP) {
            (0, aP.g)(this, vR, PP, "f")
          }
          get forceIrradianceInFragment() {
            return (0, aP.d)(this, yR, "f")
          }
          set forceIrradianceInFragment(PP) {
            (0, aP.g)(this, yR, PP, "f")
          }
          get maxSimultaneousLights() {
            return (0, aP.d)(this, zR, "f")
          }
          set maxSimultaneousLights(PP) {
            (0, aP.g)(this, zR, PP, "f")
          }
          get invertNormalMapX() {
            return (0, aP.d)(this, pR, "f")
          }
          set invertNormalMapX(PP) {
            (0, aP.g)(this, pR, PP, "f")
          }
          get invertNormalMapY() {
            return (0, aP.d)(this, xR, "f")
          }
          set invertNormalMapY(PP) {
            (0, aP.g)(this, xR, PP, "f")
          }
          get twoSidedLighting() {
            return (0, aP.d)(this, LR, "f")
          }
          set twoSidedLighting(PP) {
            (0, aP.g)(this, LR, PP, "f")
          }
          get useAlphaFresnel() {
            return (0, aP.d)(this, HR, "f")
          }
          set useAlphaFresnel(PP) {
            (0, aP.g)(this, HR, PP, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, aP.d)(this, ZR, "f")
          }
          set useLinearAlphaFresnel(PP) {
            (0, aP.g)(this, ZR, PP, "f")
          }
          get environmentBRDFTexture() {
            return (0, aP.d)(this, nR, "f")
          }
          set environmentBRDFTexture(PP) {
            (0, aP.g)(this, nR, PP, "f")
          }
          get forceNormalForward() {
            return (0, aP.d)(this, DR, "f")
          }
          set forceNormalForward(PP) {
            (0, aP.g)(this, DR, PP, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, aP.d)(this, TR, "f")
          }
          set enableSpecularAntiAliasing(PP) {
            (0, aP.g)(this, TR, PP, "f")
          }
          get useHorizonOcclusion() {
            return (0, aP.d)(this, hR, "f")
          }
          set useHorizonOcclusion(PP) {
            (0, aP.g)(this, hR, PP, "f")
          }
          get useRadianceOcclusion() {
            return (0, aP.d)(this, aR, "f")
          }
          set useRadianceOcclusion(PP) {
            (0, aP.g)(this, aR, PP, "f")
          }
          get unlit() {
            return (0, aP.d)(this, YR, "f")
          }
          set unlit(PP) {
            (0, aP.g)(this, YR, PP, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, aP.d)(this, iR, "f")
          }
          set applyDecalMapAfterDetailMap(PP) {
            (0, aP.g)(this, iR, PP, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(PP) {
            this._backgroundRefractionTexture = PP, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(PP) {
            this._refractionHighQualityBlur !== PP && (this._refractionHighQualityBlur = PP, this.LsP(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(PP) {
            this._realTimeFiltering = PP, this.LsP(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(PP) {
            this._realTimeFilteringQuality = PP, this.LsP(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(PP) {
            this._fuzzSampleNumber = PP, this.LsP(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, aP.d)(this, WR, "f")
          }
          set debugMode(PP) {
            (0, aP.g)(this, WR, PP, "f")
          }
          constructor(RP, YP) {
            super(RP, YP, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || PP.ForceGLSL), JP.set(this, ((0, aP.l)(this, Xf), (0, aP.l)(this, of, void 0))), this._baseWeight = ((0, aP.l)(this, Nf), new CJ("base_weight", 1, "vBaseWeight", 1)), AP.set(this, (0, aP.l)(this, Ff, void 0)), this._baseWeightTexture = ((0, aP.l)(this, kf), new MJ("base_weight", "baseWeight", "BASE_WEIGHT")), fP.set(this, (0, aP.l)(this, qf, void 0)), this._baseColor = ((0, aP.l)(this, ef), new CJ("base_color", CP.c.White(), "vBaseColor", 4)), SP.set(this, (0, aP.l)(this, df, void 0)), this._baseColorTexture = ((0, aP.l)(this, Kf), new MJ("base_color", "baseColor", "BASE_COLOR")), GP.set(this, (0, aP.l)(this, Bf, void 0)), this._baseDiffuseRoughness = ((0, aP.l)(this, Qf), new CJ("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), lP.set(this, (0, aP.l)(this, Cf, void 0)), this._baseDiffuseRoughnessTexture = ((0, aP.l)(this, Mf), new MJ("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), wP.set(this, (0, aP.l)(this, Uf, void 0)), this._baseMetalness = ((0, aP.l)(this, tf), new CJ("base_metalness", 0, "vReflectanceInfo", 4, 0)), IP.set(this, (0, aP.l)(this, bf, void 0)), this._baseMetalnessTexture = ((0, aP.l)(this, Vf), new MJ("base_metalness", "baseMetalness", "BASE_METALNESS")), gP.set(this, (0, aP.l)(this, Ef, void 0)), this._specularWeight = ((0, aP.l)(this, uf), new CJ("specular_weight", 1, "vReflectanceInfo", 4, 3)), jP.set(this, (0, aP.l)(this, Ps, void 0)), this._specularWeightTexture = ((0, aP.l)(this, Rs), new MJ("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), vP.set(this, (0, aP.l)(this, As, void 0)), this._specularColor = ((0, aP.l)(this, fs), new CJ("specular_color", CP.c.White(), "vSpecularColor", 4)), yP.set(this, (0, aP.l)(this, ss, void 0)), this._specularColorTexture = ((0, aP.l)(this, Ss), new MJ("specular_color", "specularColor", "SPECULAR_COLOR")), zP.set(this, (0, aP.l)(this, Gs, void 0)), this._specularRoughness = ((0, aP.l)(this, ls), new CJ("specular_roughness", .3, "vReflectanceInfo", 4, 1)), pP.set(this, (0, aP.l)(this, ws, void 0)), this._specularRoughnessTexture = ((0, aP.l)(this, Is), new MJ("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), xP.set(this, (0, aP.l)(this, gs, void 0)), this._specularRoughnessAnisotropy = ((0, aP.l)(this, vs), new CJ("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), LP.set(this, (0, aP.l)(this, ys, void 0)), this._specularRoughnessAnisotropyTexture = ((0, aP.l)(this, zs), new MJ("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), HP.set(this, (0, aP.l)(this, ps, void 0)), this._specularIor = ((0, aP.l)(this, xs), new CJ("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), ZP.set(this, (0, aP.l)(this, Ls, void 0)), this._transmissionWeight = ((0, aP.l)(this, Hs), new CJ("transmission_weight", 0, "vTransmissionWeight", 1)), nP.set(this, (0, aP.l)(this, Zs, void 0)), this._transmissionWeightTexture = ((0, aP.l)(this, ns), new MJ("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), DP.set(this, (0, aP.l)(this, Ds, void 0)), this._transmissionColor = ((0, aP.l)(this, Ts), new CJ("transmission_color", CP.c.White(), "vTransmissionColor", 3, 0)), TP.set(this, (0, aP.l)(this, hs, void 0)), this._transmissionColorTexture = ((0, aP.l)(this, as), new MJ("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), hP.set(this, (0, aP.l)(this, Ys, void 0)), this._transmissionDepth = ((0, aP.l)(this, is), new CJ("transmission_depth", 0, "vTransmissionDepth", 1, 0)), OP.set(this, (0, aP.l)(this, Ws, void 0)), this._transmissionDepthTexture = ((0, aP.l)(this, ms), new MJ("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), rP.set(this, (0, aP.l)(this, Os, void 0)), this._transmissionScatter = ((0, aP.l)(this, rs), new CJ("transmission_scatter", CP.c.Black(), "vTransmissionScatter", 3, 0)), XP.set(this, (0, aP.l)(this, Xs, void 0)), this._transmissionScatterTexture = ((0, aP.l)(this, os), new MJ("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), oP.set(this, (0, aP.l)(this, Ns, void 0)), this._transmissionScatterAnisotropy = ((0, aP.l)(this, cs), new CJ("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), FP.set(this, (0, aP.l)(this, Fs, void 0)), this._transmissionDispersionScale = ((0, aP.l)(this, ks), new CJ("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), eP.set(this, (0, aP.l)(this, qs, void 0)), this._transmissionDispersionScaleTexture = ((0, aP.l)(this, es), new MJ("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), dP.set(this, (0, aP.l)(this, ds, void 0)), this._transmissionDispersionAbbeNumber = ((0, aP.l)(this, Ks), new CJ("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), KP.set(this, (0, aP.l)(this, Bs, void 0)), this._subsurfaceWeight = ((0, aP.l)(this, Qs), new CJ("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), BP.set(this, (0, aP.l)(this, Cs, void 0)), this._subsurfaceWeightTexture = ((0, aP.l)(this, Ms), new MJ("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), MP.set(this, (0, aP.l)(this, Us, void 0)), this._subsurfaceColor = ((0, aP.l)(this, ts), new CJ("subsurface_color", new CP.c(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), tP.set(this, (0, aP.l)(this, bs, void 0)), this._subsurfaceColorTexture = ((0, aP.l)(this, Vs), new MJ("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), uP.set(this, (0, aP.l)(this, Es, void 0)), this._subsurfaceRadius = ((0, aP.l)(this, us), new CJ("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), PJ.set(this, (0, aP.l)(this, PS, void 0)), this._subsurfaceRadiusScale = ((0, aP.l)(this, JS), new CJ("subsurface_radius_scale", new CP.c(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), JJ.set(this, (0, aP.l)(this, RS, void 0)), this._subsurfaceRadiusScaleTexture = ((0, aP.l)(this, AS), new MJ("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), RJ.set(this, (0, aP.l)(this, fS, void 0)), this._subsurfaceScatterAnisotropy = ((0, aP.l)(this, sS), new CJ("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), AJ.set(this, (0, aP.l)(this, SS, void 0)), this._coatWeight = ((0, aP.l)(this, GS), new CJ("coat_weight", 0, "vCoatWeight", 1, 0)), fJ.set(this, (0, aP.l)(this, lS, void 0)), this._coatWeightTexture = ((0, aP.l)(this, wS), new MJ("coat_weight", "coatWeight", "COAT_WEIGHT")), sJ.set(this, (0, aP.l)(this, IS, void 0)), this._coatColor = ((0, aP.l)(this, gS), new CJ("coat_color", CP.c.White(), "vCoatColor", 3, 0)), SJ.set(this, (0, aP.l)(this, jS, void 0)), this._coatColorTexture = ((0, aP.l)(this, vS), new MJ("coat_color", "coatColor", "COAT_COLOR")), GJ.set(this, (0, aP.l)(this, yS, void 0)), this._coatRoughness = ((0, aP.l)(this, zS), new CJ("coat_roughness", 0, "vCoatRoughness", 1, 0)), lJ.set(this, (0, aP.l)(this, pS, void 0)), this._coatRoughnessTexture = ((0, aP.l)(this, xS), new MJ("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), wJ.set(this, (0, aP.l)(this, LS, void 0)), this._coatRoughnessAnisotropy = ((0, aP.l)(this, HS), new CJ("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), yJ.set(this, (0, aP.l)(this, ZS, void 0)), this._coatRoughnessAnisotropyTexture = ((0, aP.l)(this, nS), new MJ("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), zJ.set(this, (0, aP.l)(this, DS, void 0)), this._coatIor = ((0, aP.l)(this, TS), new CJ("coat_ior", 1.5, "vCoatIor", 1, 0)), pJ.set(this, (0, aP.l)(this, hS, void 0)), this._coatDarkening = ((0, aP.l)(this, aS), new CJ("coat_darkening", 1, "vCoatDarkening", 1, 0)), xJ.set(this, (0, aP.l)(this, YS, void 0)), this._coatDarkeningTexture = ((0, aP.l)(this, iS), new MJ("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, LJ.set(this, (0, aP.l)(this, WS, void 0)), this._fuzzWeight = ((0, aP.l)(this, mS), new CJ("fuzz_weight", 0, "vFuzzWeight", 1, 0)), HJ.set(this, (0, aP.l)(this, OS, void 0)), this._fuzzWeightTexture = ((0, aP.l)(this, rS), new MJ("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), ZJ.set(this, (0, aP.l)(this, XS, void 0)), this._fuzzColor = ((0, aP.l)(this, oS), new CJ("fuzz_color", CP.c.White(), "vFuzzColor", 3, 0)), nJ.set(this, (0, aP.l)(this, NS, void 0)), this._fuzzColorTexture = ((0, aP.l)(this, cS), new MJ("fuzz_color", "fuzzColor", "FUZZ_COLOR")), DJ.set(this, (0, aP.l)(this, FS, void 0)), this._fuzzRoughness = ((0, aP.l)(this, kS), new CJ("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), aJ.set(this, (0, aP.l)(this, qS, void 0)), this._fuzzRoughnessTexture = ((0, aP.l)(this, eS), new MJ("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), YJ.set(this, (0, aP.l)(this, dS, void 0)), this._geometryThinWalled = ((0, aP.l)(this, KS), new CJ("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), iJ.set(this, (0, aP.l)(this, BS, void 0)), this._geometryNormalTexture = ((0, aP.l)(this, QS), new MJ("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), WJ.set(this, (0, aP.l)(this, CS, void 0)), this._geometryTangent = ((0, aP.l)(this, MS), new CJ("geometry_tangent", new kP.o(1, 0), "vSpecularAnisotropy", 3, 0)), mJ.set(this, (0, aP.l)(this, US, void 0)), this._geometryTangentTexture = ((0, aP.l)(this, tS), new MJ("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), OJ.set(this, (0, aP.l)(this, bS, void 0)), this._geometryCoatNormalTexture = ((0, aP.l)(this, VS), new MJ("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), rJ.set(this, (0, aP.l)(this, ES, void 0)), this._geometryCoatTangent = ((0, aP.l)(this, uS), new CJ("geometry_coat_tangent", new kP.o(1, 0), "vGeometryCoatTangent", 2, 0)), XJ.set(this, (0, aP.l)(this, PG, void 0)), this._geometryCoatTangentTexture = ((0, aP.l)(this, JG), new MJ("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), oJ.set(this, (0, aP.l)(this, RG, void 0)), this._geometryOpacity = ((0, aP.l)(this, AG), new CJ("geometry_opacity", 1, "vBaseColor", 4, 3)), NJ.set(this, (0, aP.l)(this, fG, void 0)), this._geometryOpacityTexture = ((0, aP.l)(this, sG), new MJ("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), cJ.set(this, (0, aP.l)(this, SG, void 0)), this._geometryThickness = ((0, aP.l)(this, GG), new CJ("geometry_thickness", 0, "vGeometryThickness", 1, 0)), FJ.set(this, (0, aP.l)(this, lG, void 0)), this._geometryThicknessTexture = ((0, aP.l)(this, wG), new MJ("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), kJ.set(this, (0, aP.l)(this, IG, void 0)), this._emissionLuminance = ((0, aP.l)(this, gG), new CJ("emission_luminance", 1, "vLightingIntensity", 4, 1)), qJ.set(this, (0, aP.l)(this, jG, void 0)), this._emissionColor = ((0, aP.l)(this, vG), new CJ("emission_color", CP.c.Black(), "vEmissionColor", 3)), dJ.set(this, (0, aP.l)(this, yG, void 0)), this._emissionColorTexture = ((0, aP.l)(this, zG), new MJ("emission_color", "emissionColor", "EMISSION_COLOR")), BJ.set(this, (0, aP.l)(this, pG, void 0)), this._thinFilmWeight = ((0, aP.l)(this, xG), new CJ("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), UJ.set(this, (0, aP.l)(this, LG, void 0)), this._thinFilmWeightTexture = ((0, aP.l)(this, HG), new MJ("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), tJ.set(this, (0, aP.l)(this, ZG, void 0)), this._thinFilmThickness = ((0, aP.l)(this, nG), new CJ("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), EJ.set(this, (0, aP.l)(this, DG, void 0)), this._thinFilmThicknessMin = ((0, aP.l)(this, TG), new CJ("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), uJ.set(this, (0, aP.l)(this, hG, void 0)), this._thinFilmThicknessTexture = ((0, aP.l)(this, aG), new MJ("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), PR.set(this, (0, aP.l)(this, YG, void 0)), this._thinFilmIor = ((0, aP.l)(this, iG), new CJ("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), JR.set(this, (0, aP.l)(this, WG, void 0)), this._ambientOcclusionTexture = ((0, aP.l)(this, mG), new MJ("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = PP.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, RR.set(this, (0, aP.l)(this, OG, 1)), AR.set(this, ((0, aP.l)(this, rG), (0, aP.l)(this, XG, 1))), fR.set(this, ((0, aP.l)(this, oG), (0, aP.l)(this, NG, !1))), sR.set(this, ((0, aP.l)(this, cG), (0, aP.l)(this, FG, !1))), SR.set(this, ((0, aP.l)(this, kG), (0, aP.l)(this, qG, .4))), GR.set(this, ((0, aP.l)(this, eG), (0, aP.l)(this, dG, !1))), lR.set(this, ((0, aP.l)(this, KG), (0, aP.l)(this, BG, !1))), wR.set(this, ((0, aP.l)(this, QG), (0, aP.l)(this, CG, !1))), IR.set(this, ((0, aP.l)(this, MG), (0, aP.l)(this, UG, !1))), gR.set(this, ((0, aP.l)(this, tG), (0, aP.l)(this, bG, !1))), jR.set(this, ((0, aP.l)(this, VG), (0, aP.l)(this, EG, .05))), vR.set(this, ((0, aP.l)(this, uG), (0, aP.l)(this, Pl, !1))), yR.set(this, ((0, aP.l)(this, Jl), (0, aP.l)(this, Rl, !1))), zR.set(this, ((0, aP.l)(this, Al), (0, aP.l)(this, fl, 4))), pR.set(this, ((0, aP.l)(this, sl), (0, aP.l)(this, Sl, !1))), xR.set(this, ((0, aP.l)(this, Gl), (0, aP.l)(this, ll, !1))), LR.set(this, ((0, aP.l)(this, wl), (0, aP.l)(this, Il, !1))), HR.set(this, ((0, aP.l)(this, gl), (0, aP.l)(this, jl, !1))), ZR.set(this, ((0, aP.l)(this, vl), (0, aP.l)(this, yl, !1))), nR.set(this, ((0, aP.l)(this, zl), (0, aP.l)(this, pl, null))), DR.set(this, ((0, aP.l)(this, xl), (0, aP.l)(this, Ll, !1))), TR.set(this, ((0, aP.l)(this, Hl), (0, aP.l)(this, Zl, !1))), hR.set(this, ((0, aP.l)(this, nl), (0, aP.l)(this, Dl, !0))), aR.set(this, ((0, aP.l)(this, Tl), (0, aP.l)(this, hl, !0))), YR.set(this, ((0, aP.l)(this, al), (0, aP.l)(this, Yl, !1))), iR.set(this, ((0, aP.l)(this, il), (0, aP.l)(this, Wl, !1))), this._lightingInfos = ((0, aP.l)(this, ml), new kP.v(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = sP.c.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new WP.i(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, WR.set(this, (0, aP.l)(this, Ol, 0)), this.debugLimit = ((0, aP.l)(this, rl), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = sP.c.MATERIAL_OPAQUE, this.YM() && !this.YM()?.Ky().isWebGPU && this.YM().Ky().Zz < 2 && iP.e.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), PP._noiseTextures[this.YM().uniqueId] || (PP._noiseTextures[this.YM().uniqueId] = new mP.h(hJ.e.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.YM(), !1, !0, 1), this.YM().PU.addOnce((() => {
              PP._noiseTextures[this.YM().uniqueId]?.dispose(), delete PP._noiseTextures[this.YM().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), bP.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), bP.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = cP(this.YM()), this._environmentFuzzBRDFTexture = NP(this.YM()), this.prePassConfiguration = new QP.b, this._propertyList = {};
            for (const PP of Object.getOwnPropertyNames(this)) {
              const JP = this[PP];
              JP instanceof CJ && (this._propertyList[PP] = JP)
            }
            Object.keys(this._propertyList).forEach((PP => {
              const JP = this._propertyList[PP];
              let RP = this._uniformsList[JP.targetUniformName];
              RP ? RP.numComponents !== JP.targetUniformComponentNum ? iP.e.Error(`Uniform ${JP.targetUniformName} already exists of size ${RP.numComponents}, but trying to set it to ${JP.targetUniformComponentNum}.`) : RP.requiredDefine !== JP.requiredDefine && (RP.requiredDefine = void 0) : (RP = new QJ(JP.targetUniformName, JP.targetUniformComponentNum), RP.requiredDefine = JP.requiredDefine, this._uniformsList[JP.targetUniformName] = RP), "" === RP.firstLinkedKey && (RP.firstLinkedKey = JP.name), RP.linkedProperties[JP.name] = JP
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const PP of Object.getOwnPropertyNames(this)) {
              const JP = this[PP];
              JP instanceof MJ && (this._samplersList[PP] = JP)
            }
            for (const PP in this._samplersList) {
              const JP = this._samplersList[PP].textureDefine;
              this._samplerDefines[JP] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[JP + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[JP + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(bP.e.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(bP.e.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(PP) {
            this._transparencyMode !== PP && (this._transparencyMode = PP, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== sP.c.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(PP) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(PP)
          }
          clone(JP) {
            let RP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const fP = TJ.d.Clone((() => new PP(JP, this.YM())), this, {
              cloneTexturesOnlyOnce: RP
            });
            return fP.id = JP, fP.name = JP, this.stencil.copyTo(fP.stencil), this._clonePlugins(fP, AP), fP
          }
          serialize() {
            const PP = super.serialize();
            return PP.customType = "BABYLON.OpenPBRMaterial", PP
          }
          static Parse(JP, RP, AP) {
            const fP = TJ.d.Parse((() => new PP(JP.name, RP)), JP, RP, AP);
            return JP.stencil && fP.stencil.parse(JP.stencil, RP, AP), sP.c._ParsePlugins(JP, fP, RP, AP), fP
          }
          forceCompilation(PP, JP, RP) {
            const AP = {
              clipPlane: !1,
              useInstances: !1,
              ...RP
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const RP = new bJ({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                fP = this._prepareEffect(PP, PP, RP, void 0, void 0, AP.useInstances, AP.clipPlane);
              this._onEffectCreatedObservable && (KJ.effect = fP, KJ.subMesh = null, this._onEffectCreatedObservable.notifyObservers(KJ)), fP.isReady() ? JP && JP(this) : fP.onCompileObservable.add((() => {
                JP && JP(this)
              }))
            })()
          }
          isReadyForSubMesh(JP, RP, AP) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const fP = RP._drawWrapper;
            if (fP.effect && this.isFrozen && fP._wasPreviouslyReady && fP._wasPreviouslyUsingInstances === AP) return !0;
            RP.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), RP.materialDefines = new bJ({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const sP = RP.materialDefines;
            if (this._isReadyForSubMesh(RP)) return !0;
            const SP = this.YM(),
              GP = SP.Ky();
            if (sP._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, SP.texturesEnabled)) {
              for (const PP in this._samplersList) {
                const JP = this._samplersList[PP];
                if (JP.value && !JP.value.isReadyOrNotBlocking()) return !1
              }
              const JP = this._getRadianceTexture();
              if (JP && bP.e.ReflectionTextureEnabled) {
                if (!JP.isReadyOrNotBlocking()) return !1;
                if (JP.irradianceTexture) {
                  if (!JP.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!JP.sphericalPolynomial && JP.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && bP.e.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && bP.e.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && bP.e.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (PP._noiseTextures[SP.uniqueId] && !PP._noiseTextures[SP.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = sP, this._eventInfo.subMesh = RP, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (sP._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (sP.AREALIGHTUSED)
              for (let PP = 0; PP < JP.lightSources.length; PP++)
                if (!JP.lightSources[PP]._isReady()) return !1;
            if (GP.getCaps().standardDerivatives || JP.isVerticesDataPresent(qP.k.NormalKind) || (JP.createNormals(!0), iP.e.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + JP.name)), !(0, EP.b)(SP, JP, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const lP = RP.effect,
              wP = sP._areLightsDisposed,
              IP = this._prepareEffect(JP, RP.getRenderingMesh(), sP, this.onCompiled, this.onError, AP, null);
            let gP = !1;
            if (IP)
              if (this._onEffectCreatedObservable && (KJ.effect = IP, KJ.subMesh = RP, this._onEffectCreatedObservable.notifyObservers(KJ)), this.allowShaderHotSwapping && lP && !IP.isReady()) {
                if (sP.markAsUnprocessed(), gP = this.isFrozen, wP) return sP._areLightsDisposed = !0, !1
              } else SP.resetCachedMaterial(), RP.setEffect(IP, sP, this._materialContext);
            return !(!RP.effect || !RP.effect.isReady()) && (sP._renderId = SP.getRenderId(), fP._wasPreviouslyReady = !gP, fP._wasPreviouslyUsingInstances = !!AP, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const PP = this._uniformBuffer;
            PP.addUniform("vTangentSpaceParams", 2), PP.addUniform("vLightingIntensity", 4), PP.addUniform("pointSize", 1), PP.addUniform("vDebugMode", 2), PP.addUniform("renderTargetSize", 2), PP.addUniform("cameraInfo", 4), PP.addUniform("vTextureRepetitionHexTilingParams", 4), PP.addUniform("backgroundRefractionMatrix", 16), PP.addUniform("vBackgroundRefractionInfos", 3), (0, EP.cb)(PP, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((JP => {
              PP.addUniform(JP.name, JP.numComponents)
            })), Object.values(this._samplersList).forEach((JP => {
              PP.addUniform(JP.samplerInfoName, 2), PP.addUniform(JP.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(PP, JP, RP, AP) {
            if (0 === this.geometryThickness) PP.updateFloat("vGeometryThickness", 0);
            else {
              AP.getRenderingMesh().getWorldMatrix().decompose(kP.m.Cy[0]);
              const JP = Math.max(Math.abs(kP.m.Cy[0].x), Math.abs(kP.m.Cy[0].y), Math.abs(kP.m.Cy[0].z));
              PP.updateFloat("vGeometryThickness", this.geometryThickness * JP)
            }
          }
          bindForSubMesh(JP, RP, AP) {
            const fP = this.YM(),
              sP = AP.materialDefines;
            if (!sP) return;
            const SP = AP.effect;
            if (!SP) return;
            this._activeEffect = SP, RP.getMeshUniformBuffer().bindToEffect(SP, "Mesh"), RP.transferToEffect(JP);
            const GP = fP.Ky();
            this._uniformBuffer.bindToEffect(SP, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, fP, RP, JP, this.isFrozen), vJ.d.Bind(GP.currentRenderPassId, this._activeEffect, RP, JP, this);
            const lP = fP.activeCamera;
            lP ? this._uniformBuffer.updateFloat4("cameraInfo", lP.minZ, lP.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const wP = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", wP[0], wP[1], wP[2], wP[3]), this._eventInfo.subMesh = AP, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), sP.OBJECTSPACE_NORMALMAP && (JP.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const IP = this._mustRebind(fP, SP, AP, RP.visibility),
              gP = GP._features.needToAlwaysBindUniformBuffers;
            (0, EP.d)(RP, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, gJ.c)(this._activeEffect, this._vertexPullingMetadata);
            const jP = this._uniformBuffer;
            if (IP) {
              this.bindViewProjection(SP);
              const JP = this._getRadianceTexture();
              if (!jP.useUbo || !this.isFrozen || !jP.isSync || AP._drawWrapper._forceRebindOnNextCall) {
                if (fP.texturesEnabled) {
                  for (const PP in this._samplersList) {
                    const JP = this._samplersList[PP];
                    JP.value && (jP.updateFloat2(JP.samplerInfoName, JP.value.coordinatesIndex, JP.value.level), (0, EP.y)(JP.value, jP, JP.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (fP._mirroredCameraPosition ? jP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : jP.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, EP.h)(fP, sP, jP, CP.c.White(), JP, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && jP.updateFloat("pointSize", this.pointSize);
                const PP = this._uniformsArray;
                for (let JP = 0, RP = PP.length; JP < RP; JP++) {
                  const RP = PP[JP];
                  (void 0 === RP.requiredDefine || sP[RP.requiredDefine]) && (4 === RP.numComponents ? (RP.populateVectorFromLinkedProperties(kP.m.Vector4[0]), jP.updateVector4(RP.name, kP.m.Vector4[0])) : 3 === RP.numComponents ? (RP.populateVectorFromLinkedProperties(kP.m.Cy[0]), jP.updateVector3(RP.name, kP.m.Cy[0])) : 2 === RP.numComponents ? (RP.populateVectorFromLinkedProperties(kP.m.Vector2[0]), jP.updateFloat2(RP.name, kP.m.Vector2[0].x, kP.m.Vector2[0].y)) : 1 === RP.numComponents && jP.updateFloat(RP.name, RP.linkedProperties[RP.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * fP.environmentIntensity, this._lightingInfos.w = 1, jP.updateVector4("vLightingIntensity", this._lightingInfos), jP.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (fP.texturesEnabled) {
                for (const PP in this._samplersList) {
                  const JP = this._samplersList[PP];
                  JP.value && jP.setTexture(JP.samplerName, JP.value)
                }
                if ((0, EP.l)(fP, sP, jP, JP, this.realTimeFiltering), sP.ENVIRONMENTBRDF && jP.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), sP.FUZZENVIRONMENTBRDF && jP.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), sP.REFRACTED_BACKGROUND && (jP.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), jP.fAP("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), kP.m.Cy[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), jP.updateVector3("vBackgroundRefractionInfos", kP.m.Cy[1])), (sP.ANISOTROPIC || sP.FUZZ || sP.REFRACTED_BACKGROUND || sP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && jP.setTexture("blueNoiseSampler", PP._noiseTextures[this.YM().uniqueId]), sP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const PP = this.sssIrradianceTexture.getSize().width,
                    JP = this.sssIrradianceTexture.getSize().height;
                  jP.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), jP.setTexture("sceneDepthSampler", this.sssDepthTexture), jP.updateFloat2("renderTargetSize", PP, JP)
                }
              }
              this.YM().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(RP) && this.YM().depthPeelingRenderer.bind(SP), this._eventInfo.subMesh = AP, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, IJ.g)(this._activeEffect, this, fP), this.bindEyePosition(SP)
            } else gP && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, fP, fP.Ky(), AP), !IP && this.isFrozen && !gP || !fP.lightsEnabled || this._disableLighting || (0, EP.p)(fP, RP, this._activeEffect, sP, this._maxSimultaneousLights), !IP && this.isFrozen || (this.bindView(SP), (0, EP.e)(fP, RP, this._activeEffect, !0), sP.NUM_MORPH_INFLUENCERS && (0, EP.t)(RP, this._activeEffect), sP.BAKED_VERTEX_ANIMATION_TEXTURE && RP.bakedVertexAnimationManager?.bind(SP, sP.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, EP.s)(sP, this._activeEffect, fP)), this._afterBind(RP, this._activeEffect, AP), jP.update()
          }
          getAnimatables() {
            const PP = super.getAnimatables();
            for (const JP in this._samplersList) {
              const RP = this._samplersList[JP];
              RP.value && RP.value.animations && RP.value.animations.length > 0 && PP.push(RP.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && PP.push(this._radianceTexture), PP
          }
          getActiveTextures() {
            const PP = super.getActiveTextures();
            for (const JP in this._samplersList) {
              const RP = this._samplersList[JP];
              RP.value && PP.push(RP.value)
            }
            return this._radianceTexture && PP.push(this._radianceTexture), PP
          }
          hasTexture(PP) {
            if (super.hasTexture(PP)) return !0;
            for (const JP in this._samplersList) {
              if (this._samplersList[JP].value === PP) return !0
            }
            return this._radianceTexture === PP
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(PP, JP) {
            if (this._breakShaderLoadedCheck = !0, JP) {
              this._environmentBRDFTexture && this.YM().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.YM().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const PP in this._samplersList) {
                const JP = this._samplersList[PP];
                JP.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(PP, JP)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.YM().environmentTexture
          }
          _prepareEffect(JP, RP, AP) {
            let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(JP, RP, AP, SP, GP), !AP.isDirty) return null;
            AP.markAsProcessed();
            const lP = this.YM().Ky(),
              wP = new VP.c;
            let IP = 0;
            AP.USESPHERICALINVERTEX && wP.addFallback(IP++, "USESPHERICALINVERTEX"), AP.FOG && wP.addFallback(IP, "FOG"), AP.SPECULARAA && wP.addFallback(IP, "SPECULARAA"), AP.POINTSIZE && wP.addFallback(IP, "POINTSIZE"), AP.LOGARITHMICDEPTH && wP.addFallback(IP, "LOGARITHMICDEPTH"), AP.PARALLAX && wP.addFallback(IP, "PARALLAX"), AP.PARALLAX_RHS && wP.addFallback(IP, "PARALLAX_RHS"), AP.PARALLAXOCCLUSION && wP.addFallback(IP++, "PARALLAXOCCLUSION"), AP.ENVIRONMENTBRDF && wP.addFallback(IP++, "ENVIRONMENTBRDF"), AP.TANGENT && wP.addFallback(IP++, "TANGENT"), IP = (0, EP.z)(AP, wP, this._maxSimultaneousLights, IP), AP.SPECULARTERM && wP.addFallback(IP++, "SPECULARTERM"), AP.USESPHERICALFROMREFLECTIONMAP && wP.addFallback(IP++, "USESPHERICALFROMREFLECTIONMAP"), AP.USEIRRADIANCEMAP && wP.addFallback(IP++, "USEIRRADIANCEMAP"), AP.NORMAL && wP.addFallback(IP++, "NORMAL"), AP.VERTEXCOLOR && wP.addFallback(IP++, "VERTEXCOLOR"), AP.MORPHTARGETS && wP.addFallback(IP++, "MORPHTARGETS"), AP.MULTIVIEW && wP.addFallback(0, "MULTIVIEW");
            const gP = [qP.k.PositionKind];
            AP.NORMAL && gP.push(qP.k.NormalKind), AP.TANGENT && gP.push(qP.k.TangentKind);
            for (let PP = 1; PP <= 6; ++PP) AP["UV" + PP] && gP.push(`uv${1===PP?"":PP}`);
            AP.VERTEXCOLOR && gP.push(qP.k.ColorKind), (0, EP.E)(gP, JP, AP, wP), (0, EP.I)(gP, AP), (0, EP.K)(gP, JP, AP), (0, EP.B)(gP, JP, AP);
            let jP = "openpbr";
            const vP = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const PP in this._uniformsList) vP.push(PP);
            const yP = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            AP.FUZZENVIRONMENTBRDF && yP.push("environmentFuzzBrdfSampler"), AP.REFRACTED_BACKGROUND && yP.push("backgroundRefractionSampler"), (AP.ANISOTROPIC || AP.FUZZ || AP.REFRACTED_BACKGROUND || AP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && yP.push("blueNoiseSampler"), AP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (yP.push("sceneIrradianceSampler"), yP.push("sceneDepthSampler"));
            for (const PP in this._samplersList) {
              const JP = this._samplersList[PP];
              yP.push(JP.samplerName), vP.push(JP.samplerInfoName), vP.push(JP.samplerMatrixName)
            }(0, EP.fb)(vP, yP, !0);
            const zP = ["Material", "Scene", "Mesh"],
              pP = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: AP.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = wP, this._eventInfo.fallbackRank = IP, this._eventInfo.defines = AP, this._eventInfo.uniforms = vP, this._eventInfo.attributes = gP, this._eventInfo.samplers = yP, this._eventInfo.uniformBuffersNames = zP, this._eventInfo.customCode = void 0, this._eventInfo.mesh = JP, this._eventInfo.indexParameters = pP, this._callbackPluginEventGeneric(128, this._eventInfo), vJ.d.AddUniformsAndSamplers(vP, yP), QP.b.AddUniforms(vP), QP.b.AddSamplers(yP), (0, IJ.e)(vP), this._useVertexPulling) {
              const PP = RP?.geometry;
              PP && (this._vertexPullingMetadata = (0, gJ.e)(PP), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((PP, JP) => {
                vP.push(`vp_${JP}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            UP.d && (UP.d.PrepareUniforms(vP, AP), UP.d.PrepareSamplers(yP, AP)), (0, EP.hb)({
              uniformsNames: vP,
              uniformBuffersNames: zP,
              samplers: yP,
              defines: AP,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const xP = {};
            this.customShaderNameResolve && (jP = this.customShaderNameResolve(jP, vP, zP, yP, AP, gP, xP));
            const LP = AP.toString(),
              HP = lP.createEffect(jP, {
                attributes: gP,
                uniformsNames: vP,
                uniformBuffersNames: zP,
                samplers: yP,
                defines: LP,
                fallbacks: wP,
                onCompiled: fP,
                onError: sP,
                indexParameters: pP,
                processFinalCode: xP.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: AP.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: PP._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, lP);
            return this._eventInfo.customCode = void 0, HP
          }
          _prepareDefines(JP, RP, AP) {
            let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              SP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const GP = RP.hasThinInstances,
              lP = this.YM(),
              wP = lP.Ky();
            (0, EP.U)(lP, JP, AP, !0, this._maxSimultaneousLights, this._disableLighting), AP._needNormals = !0, (0, EP.Z)(lP, AP);
            const IP = this.needAlphaBlendingForMesh(JP) && this.YM().useOrderIndependentTransparency;
            if ((0, EP.bb)(lP, AP, this.canRenderToMRT && !IP), (0, EP.$)(lP, AP, IP), vJ.d.PrepareDefines(wP.currentRenderPassId, JP, AP), AP._areTexturesDirty) {
              AP._needUVs = !1;
              for (let PP = 1; PP <= 6; ++PP) AP["MAINUV" + PP] = !1;
              if (lP.texturesEnabled) {
                for (const RP in this._samplersList) {
                  const PP = this._samplersList[RP];
                  PP.value ? ((0, EP.W)(PP.value, AP, PP.textureDefine), AP[PP.textureDefine + "_GAMMA"] = PP.value.gammaSpace) : AP[PP.textureDefine] = !1
                }
                const PP = this._getRadianceTexture(),
                  JP = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || wP.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, EP.T)(lP, PP, AP, this.realTimeFiltering, this.realTimeFilteringQuality, !JP), this._baseMetalnessTexture && (AP.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), AP.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, AP.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, AP.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, AP.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, AP.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, AP.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, AP.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, AP.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, AP.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, AP.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, AP.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && bP.e.DiffuseTextureEnabled ? (AP.PARALLAX = !0, AP.PARALLAX_RHS = lP.useRightHandedSystem, AP.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : AP.PARALLAX = !1, AP.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (AP.PARALLAX = !1, AP.PARALLAX_RHS = !1, AP.PARALLAXOCCLUSION = !1, AP.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && bP.e.ReflectionTextureEnabled ? (AP.ENVIRONMENTBRDF = !0, AP.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (AP.ENVIRONMENTBRDF = !1, AP.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? AP.FUZZENVIRONMENTBRDF = !0 : AP.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  AP.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && bP.e.RefractionTextureEnabled, AP.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, AP.REFRACTED_LIGHTS = !0;
                  const PP = this._getRadianceTexture();
                  PP ? (AP.REFRACTED_ENVIRONMENT = bP.e.RefractionTextureEnabled, AP.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.YM().useRightHandedSystem ? !PP.invertZ : PP.invertZ, AP.REFRACTED_ENVIRONMENT_LOCAL_CUBE = PP.isCube && PP.boundingBoxSize) : AP.REFRACTED_ENVIRONMENT = !1
                } else AP.REFRACTED_BACKGROUND = !1, AP.REFRACTED_LIGHTS = !1, AP.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? AP.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : AP.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === sP.c.LIGHTFALLOFF_STANDARD ? (AP.USEPHYSICALLIGHTFALLOFF = !1, AP.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === sP.c.LIGHTFALLOFF_GLTF ? (AP.USEPHYSICALLIGHTFALLOFF = !1, AP.USEGLTFLIGHTFALLOFF = !0) : (AP.USEPHYSICALLIGHTFALLOFF = !0, AP.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? AP.TWOSIDEDLIGHTING = !0 : AP.TWOSIDEDLIGHTING = !1, AP.MIRRORED = !!lP._mirroredCameraPosition, AP.SPECULARAA = wP.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(AP._areTexturesDirty || AP._areMiscDirty) && (AP.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, AP.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, AP.ALPHABLEND = this.needAlphaBlendingForMesh(JP)), AP._areTexturesDirty && (AP.TEXTURE_REPETITION_MODE = wP.version > 1 || wP.isWebGPU ? this.textureRepetitionMode : 0), AP._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(AP), AP.FORCENORMALFORWARD = this._forceNormalForward, AP.RADIANCEOCCLUSION = this._useRadianceOcclusion, AP.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && PP._noiseTextures[lP.uniqueId] && bP.e.ReflectionTextureEnabled ? (AP.ANISOTROPIC = !0, JP.isVerticesDataPresent(qP.k.TangentKind) || (AP._needUVs = !0, AP.MAINUV1 = !0), this._useGltfStyleAnisotropy && (AP.USE_GLTF_STYLE_ANISOTROPY = !0), AP.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, AP.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (AP.ANISOTROPIC = !1, AP.USE_GLTF_STYLE_ANISOTROPY = !1, AP.ANISOTROPIC_BASE = !1, AP.ANISOTROPIC_COAT = !1), AP.THIN_FILM = this.thinFilmWeight > 0, AP.IRIDESCENCE = this.thinFilmWeight > 0, AP.DISPERSION = this.transmissionDispersionScale > 0, AP.SCATTERING = this.hasScattering;
            if (AP.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, AP.TRANSMISSION_SLAB = this.transmissionWeight > 0, AP.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, AP.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !AP.PREPASS && (AP.SUBSURFACE_SLAB || AP.TRANSMISSION_SLAB_VOLUME)) {
              let PP = !1;
              if (!this.sssIrradianceTexture && lP.geometryBufferRenderer) {
                const JP = lP.geometryBufferRenderer.getTextureIndex(eJ.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = lP.geometryBufferRenderer.getGBuffer().textures[JP], PP = !0
              }
              if (!this.sssDepthTexture && lP.geometryBufferRenderer) {
                const JP = lP.geometryBufferRenderer.getTextureIndex(eJ.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = lP.geometryBufferRenderer.getGBuffer().textures[JP], PP = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (AP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, PP && (AP.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            AP.FUZZ = this.fuzzWeight > 0 && bP.e.ReflectionTextureEnabled, AP.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, AP.FUZZ ? (JP.isVerticesDataPresent(qP.k.TangentKind) || (AP._needUVs = !0, AP.MAINUV1 = !0), this._environmentFuzzBRDFTexture = NP(this.YM()), AP.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, AP.FUZZENVIRONMENTBRDF = !1, AP.FUZZ_IBL_SAMPLES = 0), AP._areMiscDirty && ((0, EP.Y)(JP, lP, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(JP), AP, this._applyDecalMapAfterDetailMap, this._useVertexPulling, RP, this._isVertexOutputInvariant), AP.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !JP.isVerticesDataPresent(qP.k.NormalKind), AP.DEBUGMODE = this._debugMode), (0, EP.R)(lP, wP, this, AP, !!fP, SP, GP), this._eventInfo.defines = AP, this._eventInfo.mesh = JP, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, EP.P)(JP, AP, !0, !0, !0, this._transparencyMode !== sP.c.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, JP = new WeakMap, AP = new WeakMap, fP = new WeakMap, SP = new WeakMap, GP = new WeakMap, lP = new WeakMap, wP = new WeakMap, IP = new WeakMap, gP = new WeakMap, jP = new WeakMap, vP = new WeakMap, yP = new WeakMap, zP = new WeakMap, pP = new WeakMap, xP = new WeakMap, LP = new WeakMap, HP = new WeakMap, ZP = new WeakMap, nP = new WeakMap, DP = new WeakMap, TP = new WeakMap, hP = new WeakMap, OP = new WeakMap, rP = new WeakMap, XP = new WeakMap, oP = new WeakMap, FP = new WeakMap, eP = new WeakMap, dP = new WeakMap, KP = new WeakMap, BP = new WeakMap, MP = new WeakMap, tP = new WeakMap, uP = new WeakMap, PJ = new WeakMap, JJ = new WeakMap, RJ = new WeakMap, AJ = new WeakMap, fJ = new WeakMap, sJ = new WeakMap, SJ = new WeakMap, GJ = new WeakMap, lJ = new WeakMap, wJ = new WeakMap, yJ = new WeakMap, zJ = new WeakMap, pJ = new WeakMap, xJ = new WeakMap, LJ = new WeakMap, HJ = new WeakMap, ZJ = new WeakMap, nJ = new WeakMap, DJ = new WeakMap, aJ = new WeakMap, YJ = new WeakMap, iJ = new WeakMap, WJ = new WeakMap, mJ = new WeakMap, OJ = new WeakMap, rJ = new WeakMap, XJ = new WeakMap, oJ = new WeakMap, NJ = new WeakMap, cJ = new WeakMap, FJ = new WeakMap, kJ = new WeakMap, qJ = new WeakMap, dJ = new WeakMap, BJ = new WeakMap, UJ = new WeakMap, tJ = new WeakMap, EJ = new WeakMap, uJ = new WeakMap, PR = new WeakMap, JR = new WeakMap, RR = new WeakMap, AR = new WeakMap, fR = new WeakMap, sR = new WeakMap, SR = new WeakMap, GR = new WeakMap, lR = new WeakMap, wR = new WeakMap, IR = new WeakMap, gR = new WeakMap, jR = new WeakMap, vR = new WeakMap, yR = new WeakMap, zR = new WeakMap, pR = new WeakMap, xR = new WeakMap, LR = new WeakMap, HR = new WeakMap, ZR = new WeakMap, nR = new WeakMap, DR = new WeakMap, TR = new WeakMap, hR = new WeakMap, aR = new WeakMap, YR = new WeakMap, iR = new WeakMap, WR = new WeakMap, (() => {
          const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(rf[Symbol.metadata] ?? null) : void 0;
          mR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], OR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], rR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], XR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], oR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], NR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], cR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], FR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], kR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], qR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], eR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], dR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], KR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], BR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], QR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], CR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], MR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], UR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], tR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], bR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], VR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], ER = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], uR = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], PA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], JA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], RA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], AA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], fA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], sA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], SA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], GA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], lA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], wA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], IA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], gA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], jA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], vA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], yA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], zA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], pA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], xA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], LA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], HA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], ZA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], nA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], DA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], TA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], hA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], aA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], YA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], iA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], WA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], mA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], OA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], rA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], XA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], oA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], NA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], cA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], FA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], kA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], qA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], eA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], dA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], KA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], BA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], QA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], CA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], MA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], UA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], tA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], bA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], VA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], EA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], uA = [(0, YP.c)("_markAllSubMeshesAsTexturesDirty")], Pf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Jf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Rf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Af = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], ff = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], sf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Sf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Gf = [(0, YP.F)()], lf = [(0, YP.F)()], wf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], If = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], gf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], jf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], vf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsLightsDirty")], yf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], zf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsLightsDirty")], pf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], xf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Lf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Hf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Zf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], nf = [(0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Df = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Tf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], hf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], af = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], Yf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], Wf = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], mf = [(0, YP.d)("_markAllSubMeshesAsMiscDirty")], Of = [(0, YP.F)()], (0, aP.j)(PP, null, mR, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseWeight" in PP,
              get: PP => PP.baseWeight,
              set: (PP, JP) => {
                PP.baseWeight = JP
              }
            },
            metadata: JP
          }, of, Nf), (0, aP.j)(PP, null, OR, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseWeightTexture" in PP,
              get: PP => PP.baseWeightTexture,
              set: (PP, JP) => {
                PP.baseWeightTexture = JP
              }
            },
            metadata: JP
          }, Ff, kf), (0, aP.j)(PP, null, rR, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseColor" in PP,
              get: PP => PP.baseColor,
              set: (PP, JP) => {
                PP.baseColor = JP
              }
            },
            metadata: JP
          }, qf, ef), (0, aP.j)(PP, null, XR, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseColorTexture" in PP,
              get: PP => PP.baseColorTexture,
              set: (PP, JP) => {
                PP.baseColorTexture = JP
              }
            },
            metadata: JP
          }, df, Kf), (0, aP.j)(PP, null, oR, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseDiffuseRoughness" in PP,
              get: PP => PP.baseDiffuseRoughness,
              set: (PP, JP) => {
                PP.baseDiffuseRoughness = JP
              }
            },
            metadata: JP
          }, Bf, Qf), (0, aP.j)(PP, null, NR, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseDiffuseRoughnessTexture" in PP,
              get: PP => PP.baseDiffuseRoughnessTexture,
              set: (PP, JP) => {
                PP.baseDiffuseRoughnessTexture = JP
              }
            },
            metadata: JP
          }, Cf, Mf), (0, aP.j)(PP, null, cR, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseMetalness" in PP,
              get: PP => PP.baseMetalness,
              set: (PP, JP) => {
                PP.baseMetalness = JP
              }
            },
            metadata: JP
          }, Uf, tf), (0, aP.j)(PP, null, FR, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "baseMetalnessTexture" in PP,
              get: PP => PP.baseMetalnessTexture,
              set: (PP, JP) => {
                PP.baseMetalnessTexture = JP
              }
            },
            metadata: JP
          }, bf, Vf), (0, aP.j)(PP, null, kR, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularWeight" in PP,
              get: PP => PP.specularWeight,
              set: (PP, JP) => {
                PP.specularWeight = JP
              }
            },
            metadata: JP
          }, Ef, uf), (0, aP.j)(PP, null, qR, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularWeightTexture" in PP,
              get: PP => PP.specularWeightTexture,
              set: (PP, JP) => {
                PP.specularWeightTexture = JP
              }
            },
            metadata: JP
          }, Ps, Rs), (0, aP.j)(PP, null, eR, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularColor" in PP,
              get: PP => PP.specularColor,
              set: (PP, JP) => {
                PP.specularColor = JP
              }
            },
            metadata: JP
          }, As, fs), (0, aP.j)(PP, null, dR, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularColorTexture" in PP,
              get: PP => PP.specularColorTexture,
              set: (PP, JP) => {
                PP.specularColorTexture = JP
              }
            },
            metadata: JP
          }, ss, Ss), (0, aP.j)(PP, null, KR, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularRoughness" in PP,
              get: PP => PP.specularRoughness,
              set: (PP, JP) => {
                PP.specularRoughness = JP
              }
            },
            metadata: JP
          }, Gs, ls), (0, aP.j)(PP, null, BR, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularRoughnessTexture" in PP,
              get: PP => PP.specularRoughnessTexture,
              set: (PP, JP) => {
                PP.specularRoughnessTexture = JP
              }
            },
            metadata: JP
          }, ws, Is), (0, aP.j)(PP, null, QR, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularRoughnessAnisotropy" in PP,
              get: PP => PP.specularRoughnessAnisotropy,
              set: (PP, JP) => {
                PP.specularRoughnessAnisotropy = JP
              }
            },
            metadata: JP
          }, gs, vs), (0, aP.j)(PP, null, CR, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularRoughnessAnisotropyTexture" in PP,
              get: PP => PP.specularRoughnessAnisotropyTexture,
              set: (PP, JP) => {
                PP.specularRoughnessAnisotropyTexture = JP
              }
            },
            metadata: JP
          }, ys, zs), (0, aP.j)(PP, null, MR, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: PP => "specularIor" in PP,
              get: PP => PP.specularIor,
              set: (PP, JP) => {
                PP.specularIor = JP
              }
            },
            metadata: JP
          }, ps, xs), (0, aP.j)(PP, null, UR, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionWeight" in PP,
              get: PP => PP.transmissionWeight,
              set: (PP, JP) => {
                PP.transmissionWeight = JP
              }
            },
            metadata: JP
          }, Ls, Hs), (0, aP.j)(PP, null, tR, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionWeightTexture" in PP,
              get: PP => PP.transmissionWeightTexture,
              set: (PP, JP) => {
                PP.transmissionWeightTexture = JP
              }
            },
            metadata: JP
          }, Zs, ns), (0, aP.j)(PP, null, bR, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionColor" in PP,
              get: PP => PP.transmissionColor,
              set: (PP, JP) => {
                PP.transmissionColor = JP
              }
            },
            metadata: JP
          }, Ds, Ts), (0, aP.j)(PP, null, VR, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionColorTexture" in PP,
              get: PP => PP.transmissionColorTexture,
              set: (PP, JP) => {
                PP.transmissionColorTexture = JP
              }
            },
            metadata: JP
          }, hs, as), (0, aP.j)(PP, null, ER, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionDepth" in PP,
              get: PP => PP.transmissionDepth,
              set: (PP, JP) => {
                PP.transmissionDepth = JP
              }
            },
            metadata: JP
          }, Ys, is), (0, aP.j)(PP, null, uR, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionDepthTexture" in PP,
              get: PP => PP.transmissionDepthTexture,
              set: (PP, JP) => {
                PP.transmissionDepthTexture = JP
              }
            },
            metadata: JP
          }, Ws, ms), (0, aP.j)(PP, null, PA, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionScatter" in PP,
              get: PP => PP.transmissionScatter,
              set: (PP, JP) => {
                PP.transmissionScatter = JP
              }
            },
            metadata: JP
          }, Os, rs), (0, aP.j)(PP, null, JA, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionScatterTexture" in PP,
              get: PP => PP.transmissionScatterTexture,
              set: (PP, JP) => {
                PP.transmissionScatterTexture = JP
              }
            },
            metadata: JP
          }, Xs, os), (0, aP.j)(PP, null, RA, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionScatterAnisotropy" in PP,
              get: PP => PP.transmissionScatterAnisotropy,
              set: (PP, JP) => {
                PP.transmissionScatterAnisotropy = JP
              }
            },
            metadata: JP
          }, Ns, cs), (0, aP.j)(PP, null, AA, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionDispersionScale" in PP,
              get: PP => PP.transmissionDispersionScale,
              set: (PP, JP) => {
                PP.transmissionDispersionScale = JP
              }
            },
            metadata: JP
          }, Fs, ks), (0, aP.j)(PP, null, fA, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionDispersionScaleTexture" in PP,
              get: PP => PP.transmissionDispersionScaleTexture,
              set: (PP, JP) => {
                PP.transmissionDispersionScaleTexture = JP
              }
            },
            metadata: JP
          }, qs, es), (0, aP.j)(PP, null, sA, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: PP => "transmissionDispersionAbbeNumber" in PP,
              get: PP => PP.transmissionDispersionAbbeNumber,
              set: (PP, JP) => {
                PP.transmissionDispersionAbbeNumber = JP
              }
            },
            metadata: JP
          }, ds, Ks), (0, aP.j)(PP, null, SA, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceWeight" in PP,
              get: PP => PP.subsurfaceWeight,
              set: (PP, JP) => {
                PP.subsurfaceWeight = JP
              }
            },
            metadata: JP
          }, Bs, Qs), (0, aP.j)(PP, null, GA, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceWeightTexture" in PP,
              get: PP => PP.subsurfaceWeightTexture,
              set: (PP, JP) => {
                PP.subsurfaceWeightTexture = JP
              }
            },
            metadata: JP
          }, Cs, Ms), (0, aP.j)(PP, null, lA, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceColor" in PP,
              get: PP => PP.subsurfaceColor,
              set: (PP, JP) => {
                PP.subsurfaceColor = JP
              }
            },
            metadata: JP
          }, Us, ts), (0, aP.j)(PP, null, wA, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceColorTexture" in PP,
              get: PP => PP.subsurfaceColorTexture,
              set: (PP, JP) => {
                PP.subsurfaceColorTexture = JP
              }
            },
            metadata: JP
          }, bs, Vs), (0, aP.j)(PP, null, IA, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceRadius" in PP,
              get: PP => PP.subsurfaceRadius,
              set: (PP, JP) => {
                PP.subsurfaceRadius = JP
              }
            },
            metadata: JP
          }, Es, us), (0, aP.j)(PP, null, gA, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceRadiusScale" in PP,
              get: PP => PP.subsurfaceRadiusScale,
              set: (PP, JP) => {
                PP.subsurfaceRadiusScale = JP
              }
            },
            metadata: JP
          }, PS, JS), (0, aP.j)(PP, null, jA, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceRadiusScaleTexture" in PP,
              get: PP => PP.subsurfaceRadiusScaleTexture,
              set: (PP, JP) => {
                PP.subsurfaceRadiusScaleTexture = JP
              }
            },
            metadata: JP
          }, RS, AS), (0, aP.j)(PP, null, vA, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: PP => "subsurfaceScatterAnisotropy" in PP,
              get: PP => PP.subsurfaceScatterAnisotropy,
              set: (PP, JP) => {
                PP.subsurfaceScatterAnisotropy = JP
              }
            },
            metadata: JP
          }, fS, sS), (0, aP.j)(PP, null, yA, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatWeight" in PP,
              get: PP => PP.coatWeight,
              set: (PP, JP) => {
                PP.coatWeight = JP
              }
            },
            metadata: JP
          }, SS, GS), (0, aP.j)(PP, null, zA, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatWeightTexture" in PP,
              get: PP => PP.coatWeightTexture,
              set: (PP, JP) => {
                PP.coatWeightTexture = JP
              }
            },
            metadata: JP
          }, lS, wS), (0, aP.j)(PP, null, pA, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatColor" in PP,
              get: PP => PP.coatColor,
              set: (PP, JP) => {
                PP.coatColor = JP
              }
            },
            metadata: JP
          }, IS, gS), (0, aP.j)(PP, null, xA, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatColorTexture" in PP,
              get: PP => PP.coatColorTexture,
              set: (PP, JP) => {
                PP.coatColorTexture = JP
              }
            },
            metadata: JP
          }, jS, vS), (0, aP.j)(PP, null, LA, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatRoughness" in PP,
              get: PP => PP.coatRoughness,
              set: (PP, JP) => {
                PP.coatRoughness = JP
              }
            },
            metadata: JP
          }, yS, zS), (0, aP.j)(PP, null, HA, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatRoughnessTexture" in PP,
              get: PP => PP.coatRoughnessTexture,
              set: (PP, JP) => {
                PP.coatRoughnessTexture = JP
              }
            },
            metadata: JP
          }, pS, xS), (0, aP.j)(PP, null, ZA, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatRoughnessAnisotropy" in PP,
              get: PP => PP.coatRoughnessAnisotropy,
              set: (PP, JP) => {
                PP.coatRoughnessAnisotropy = JP
              }
            },
            metadata: JP
          }, LS, HS), (0, aP.j)(PP, null, nA, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatRoughnessAnisotropyTexture" in PP,
              get: PP => PP.coatRoughnessAnisotropyTexture,
              set: (PP, JP) => {
                PP.coatRoughnessAnisotropyTexture = JP
              }
            },
            metadata: JP
          }, ZS, nS), (0, aP.j)(PP, null, DA, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatIor" in PP,
              get: PP => PP.coatIor,
              set: (PP, JP) => {
                PP.coatIor = JP
              }
            },
            metadata: JP
          }, DS, TS), (0, aP.j)(PP, null, TA, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatDarkening" in PP,
              get: PP => PP.coatDarkening,
              set: (PP, JP) => {
                PP.coatDarkening = JP
              }
            },
            metadata: JP
          }, hS, aS), (0, aP.j)(PP, null, hA, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "coatDarkeningTexture" in PP,
              get: PP => PP.coatDarkeningTexture,
              set: (PP, JP) => {
                PP.coatDarkeningTexture = JP
              }
            },
            metadata: JP
          }, YS, iS), (0, aP.j)(PP, null, aA, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzWeight" in PP,
              get: PP => PP.fuzzWeight,
              set: (PP, JP) => {
                PP.fuzzWeight = JP
              }
            },
            metadata: JP
          }, WS, mS), (0, aP.j)(PP, null, YA, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzWeightTexture" in PP,
              get: PP => PP.fuzzWeightTexture,
              set: (PP, JP) => {
                PP.fuzzWeightTexture = JP
              }
            },
            metadata: JP
          }, OS, rS), (0, aP.j)(PP, null, iA, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzColor" in PP,
              get: PP => PP.fuzzColor,
              set: (PP, JP) => {
                PP.fuzzColor = JP
              }
            },
            metadata: JP
          }, XS, oS), (0, aP.j)(PP, null, WA, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzColorTexture" in PP,
              get: PP => PP.fuzzColorTexture,
              set: (PP, JP) => {
                PP.fuzzColorTexture = JP
              }
            },
            metadata: JP
          }, NS, cS), (0, aP.j)(PP, null, mA, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzRoughness" in PP,
              get: PP => PP.fuzzRoughness,
              set: (PP, JP) => {
                PP.fuzzRoughness = JP
              }
            },
            metadata: JP
          }, FS, kS), (0, aP.j)(PP, null, OA, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "fuzzRoughnessTexture" in PP,
              get: PP => PP.fuzzRoughnessTexture,
              set: (PP, JP) => {
                PP.fuzzRoughnessTexture = JP
              }
            },
            metadata: JP
          }, qS, eS), (0, aP.j)(PP, null, rA, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryThinWalled" in PP,
              get: PP => PP.geometryThinWalled,
              set: (PP, JP) => {
                PP.geometryThinWalled = JP
              }
            },
            metadata: JP
          }, dS, KS), (0, aP.j)(PP, null, XA, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryNormalTexture" in PP,
              get: PP => PP.geometryNormalTexture,
              set: (PP, JP) => {
                PP.geometryNormalTexture = JP
              }
            },
            metadata: JP
          }, BS, QS), (0, aP.j)(PP, null, oA, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryTangent" in PP,
              get: PP => PP.geometryTangent,
              set: (PP, JP) => {
                PP.geometryTangent = JP
              }
            },
            metadata: JP
          }, CS, MS), (0, aP.j)(PP, null, NA, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryTangentTexture" in PP,
              get: PP => PP.geometryTangentTexture,
              set: (PP, JP) => {
                PP.geometryTangentTexture = JP
              }
            },
            metadata: JP
          }, US, tS), (0, aP.j)(PP, null, cA, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryCoatNormalTexture" in PP,
              get: PP => PP.geometryCoatNormalTexture,
              set: (PP, JP) => {
                PP.geometryCoatNormalTexture = JP
              }
            },
            metadata: JP
          }, bS, VS), (0, aP.j)(PP, null, FA, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryCoatTangent" in PP,
              get: PP => PP.geometryCoatTangent,
              set: (PP, JP) => {
                PP.geometryCoatTangent = JP
              }
            },
            metadata: JP
          }, ES, uS), (0, aP.j)(PP, null, kA, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryCoatTangentTexture" in PP,
              get: PP => PP.geometryCoatTangentTexture,
              set: (PP, JP) => {
                PP.geometryCoatTangentTexture = JP
              }
            },
            metadata: JP
          }, PG, JG), (0, aP.j)(PP, null, qA, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryOpacity" in PP,
              get: PP => PP.geometryOpacity,
              set: (PP, JP) => {
                PP.geometryOpacity = JP
              }
            },
            metadata: JP
          }, RG, AG), (0, aP.j)(PP, null, eA, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryOpacityTexture" in PP,
              get: PP => PP.geometryOpacityTexture,
              set: (PP, JP) => {
                PP.geometryOpacityTexture = JP
              }
            },
            metadata: JP
          }, fG, sG), (0, aP.j)(PP, null, dA, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryThickness" in PP,
              get: PP => PP.geometryThickness,
              set: (PP, JP) => {
                PP.geometryThickness = JP
              }
            },
            metadata: JP
          }, SG, GG), (0, aP.j)(PP, null, KA, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "geometryThicknessTexture" in PP,
              get: PP => PP.geometryThicknessTexture,
              set: (PP, JP) => {
                PP.geometryThicknessTexture = JP
              }
            },
            metadata: JP
          }, lG, wG), (0, aP.j)(PP, null, BA, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissionLuminance" in PP,
              get: PP => PP.emissionLuminance,
              set: (PP, JP) => {
                PP.emissionLuminance = JP
              }
            },
            metadata: JP
          }, IG, gG), (0, aP.j)(PP, null, QA, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissionColor" in PP,
              get: PP => PP.emissionColor,
              set: (PP, JP) => {
                PP.emissionColor = JP
              }
            },
            metadata: JP
          }, jG, vG), (0, aP.j)(PP, null, CA, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "emissionColorTexture" in PP,
              get: PP => PP.emissionColorTexture,
              set: (PP, JP) => {
                PP.emissionColorTexture = JP
              }
            },
            metadata: JP
          }, yG, zG), (0, aP.j)(PP, null, MA, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmWeight" in PP,
              get: PP => PP.thinFilmWeight,
              set: (PP, JP) => {
                PP.thinFilmWeight = JP
              }
            },
            metadata: JP
          }, pG, xG), (0, aP.j)(PP, null, UA, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmWeightTexture" in PP,
              get: PP => PP.thinFilmWeightTexture,
              set: (PP, JP) => {
                PP.thinFilmWeightTexture = JP
              }
            },
            metadata: JP
          }, LG, HG), (0, aP.j)(PP, null, tA, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmThickness" in PP,
              get: PP => PP.thinFilmThickness,
              set: (PP, JP) => {
                PP.thinFilmThickness = JP
              }
            },
            metadata: JP
          }, ZG, nG), (0, aP.j)(PP, null, bA, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmThicknessMin" in PP,
              get: PP => PP.thinFilmThicknessMin,
              set: (PP, JP) => {
                PP.thinFilmThicknessMin = JP
              }
            },
            metadata: JP
          }, DG, TG), (0, aP.j)(PP, null, VA, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmThicknessTexture" in PP,
              get: PP => PP.thinFilmThicknessTexture,
              set: (PP, JP) => {
                PP.thinFilmThicknessTexture = JP
              }
            },
            metadata: JP
          }, hG, aG), (0, aP.j)(PP, null, EA, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: PP => "thinFilmIor" in PP,
              get: PP => PP.thinFilmIor,
              set: (PP, JP) => {
                PP.thinFilmIor = JP
              }
            },
            metadata: JP
          }, YG, iG), (0, aP.j)(PP, null, uA, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "ambientOcclusionTexture" in PP,
              get: PP => PP.ambientOcclusionTexture,
              set: (PP, JP) => {
                PP.ambientOcclusionTexture = JP
              }
            },
            metadata: JP
          }, WG, mG), (0, aP.j)(PP, null, Pf, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: PP => "directIntensity" in PP,
              get: PP => PP.directIntensity,
              set: (PP, JP) => {
                PP.directIntensity = JP
              }
            },
            metadata: JP
          }, OG, rG), (0, aP.j)(PP, null, Jf, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: PP => "environmentIntensity" in PP,
              get: PP => PP.environmentIntensity,
              set: (PP, JP) => {
                PP.environmentIntensity = JP
              }
            },
            metadata: JP
          }, XG, oG), (0, aP.j)(PP, null, Rf, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: PP => "useSpecularWeightFromTextureAlpha" in PP,
              get: PP => PP.useSpecularWeightFromTextureAlpha,
              set: (PP, JP) => {
                PP.useSpecularWeightFromTextureAlpha = JP
              }
            },
            metadata: JP
          }, NG, cG), (0, aP.j)(PP, null, Af, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: PP => "forceAlphaTest" in PP,
              get: PP => PP.forceAlphaTest,
              set: (PP, JP) => {
                PP.forceAlphaTest = JP
              }
            },
            metadata: JP
          }, FG, kG), (0, aP.j)(PP, null, ff, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: PP => "alphaCutOff" in PP,
              get: PP => PP.alphaCutOff,
              set: (PP, JP) => {
                PP.alphaCutOff = JP
              }
            },
            metadata: JP
          }, qG, eG), (0, aP.j)(PP, null, sf, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: PP => "useAmbientOcclusionFromMetallicTextureRed" in PP,
              get: PP => PP.useAmbientOcclusionFromMetallicTextureRed,
              set: (PP, JP) => {
                PP.useAmbientOcclusionFromMetallicTextureRed = JP
              }
            },
            metadata: JP
          }, dG, KG), (0, aP.j)(PP, null, Sf, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: PP => "useAmbientInGrayScale" in PP,
              get: PP => PP.useAmbientInGrayScale,
              set: (PP, JP) => {
                PP.useAmbientInGrayScale = JP
              }
            },
            metadata: JP
          }, BG, QG), (0, aP.j)(PP, null, Gf, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: PP => "usePhysicalLightFalloff" in PP,
              get: PP => PP.usePhysicalLightFalloff
            },
            metadata: JP
          }, null, Xf), (0, aP.j)(PP, null, lf, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: PP => "useGLTFLightFalloff" in PP,
              get: PP => PP.useGLTFLightFalloff
            },
            metadata: JP
          }, null, Xf), (0, aP.j)(PP, null, wf, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "useObjectSpaceNormalMap" in PP,
              get: PP => PP.useObjectSpaceNormalMap,
              set: (PP, JP) => {
                PP.useObjectSpaceNormalMap = JP
              }
            },
            metadata: JP
          }, CG, MG), (0, aP.j)(PP, null, If, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: PP => "useParallax" in PP,
              get: PP => PP.useParallax,
              set: (PP, JP) => {
                PP.useParallax = JP
              }
            },
            metadata: JP
          }, UG, tG), (0, aP.j)(PP, null, gf, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: PP => "useParallaxOcclusion" in PP,
              get: PP => PP.useParallaxOcclusion,
              set: (PP, JP) => {
                PP.useParallaxOcclusion = JP
              }
            },
            metadata: JP
          }, bG, VG), (0, aP.j)(PP, null, jf, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: PP => "parallaxScaleBias" in PP,
              get: PP => PP.parallaxScaleBias,
              set: (PP, JP) => {
                PP.parallaxScaleBias = JP
              }
            },
            metadata: JP
          }, EG, uG), (0, aP.j)(PP, null, vf, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "disableLighting" in PP,
              get: PP => PP.disableLighting,
              set: (PP, JP) => {
                PP.disableLighting = JP
              }
            },
            metadata: JP
          }, Pl, Jl), (0, aP.j)(PP, null, yf, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: PP => "forceIrradianceInFragment" in PP,
              get: PP => PP.forceIrradianceInFragment,
              set: (PP, JP) => {
                PP.forceIrradianceInFragment = JP
              }
            },
            metadata: JP
          }, Rl, Al), (0, aP.j)(PP, null, zf, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: PP => "maxSimultaneousLights" in PP,
              get: PP => PP.maxSimultaneousLights,
              set: (PP, JP) => {
                PP.maxSimultaneousLights = JP
              }
            },
            metadata: JP
          }, fl, sl), (0, aP.j)(PP, null, pf, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: PP => "invertNormalMapX" in PP,
              get: PP => PP.invertNormalMapX,
              set: (PP, JP) => {
                PP.invertNormalMapX = JP
              }
            },
            metadata: JP
          }, Sl, Gl), (0, aP.j)(PP, null, xf, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: PP => "invertNormalMapY" in PP,
              get: PP => PP.invertNormalMapY,
              set: (PP, JP) => {
                PP.invertNormalMapY = JP
              }
            },
            metadata: JP
          }, ll, wl), (0, aP.j)(PP, null, Lf, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: PP => "twoSidedLighting" in PP,
              get: PP => PP.twoSidedLighting,
              set: (PP, JP) => {
                PP.twoSidedLighting = JP
              }
            },
            metadata: JP
          }, Il, gl), (0, aP.j)(PP, null, Hf, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: PP => "useAlphaFresnel" in PP,
              get: PP => PP.useAlphaFresnel,
              set: (PP, JP) => {
                PP.useAlphaFresnel = JP
              }
            },
            metadata: JP
          }, jl, vl), (0, aP.j)(PP, null, Zf, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: PP => "useLinearAlphaFresnel" in PP,
              get: PP => PP.useLinearAlphaFresnel,
              set: (PP, JP) => {
                PP.useLinearAlphaFresnel = JP
              }
            },
            metadata: JP
          }, yl, zl), (0, aP.j)(PP, null, nf, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: PP => "environmentBRDFTexture" in PP,
              get: PP => PP.environmentBRDFTexture,
              set: (PP, JP) => {
                PP.environmentBRDFTexture = JP
              }
            },
            metadata: JP
          }, pl, xl), (0, aP.j)(PP, null, Df, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: PP => "forceNormalForward" in PP,
              get: PP => PP.forceNormalForward,
              set: (PP, JP) => {
                PP.forceNormalForward = JP
              }
            },
            metadata: JP
          }, Ll, Hl), (0, aP.j)(PP, null, Tf, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: PP => "enableSpecularAntiAliasing" in PP,
              get: PP => PP.enableSpecularAntiAliasing,
              set: (PP, JP) => {
                PP.enableSpecularAntiAliasing = JP
              }
            },
            metadata: JP
          }, Zl, nl), (0, aP.j)(PP, null, hf, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: PP => "useHorizonOcclusion" in PP,
              get: PP => PP.useHorizonOcclusion,
              set: (PP, JP) => {
                PP.useHorizonOcclusion = JP
              }
            },
            metadata: JP
          }, Dl, Tl), (0, aP.j)(PP, null, af, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: PP => "useRadianceOcclusion" in PP,
              get: PP => PP.useRadianceOcclusion,
              set: (PP, JP) => {
                PP.useRadianceOcclusion = JP
              }
            },
            metadata: JP
          }, hl, al), (0, aP.j)(PP, null, Yf, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: PP => "unlit" in PP,
              get: PP => PP.unlit,
              set: (PP, JP) => {
                PP.unlit = JP
              }
            },
            metadata: JP
          }, Yl, il), (0, aP.j)(PP, null, Wf, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: PP => "applyDecalMapAfterDetailMap" in PP,
              get: PP => PP.applyDecalMapAfterDetailMap,
              set: (PP, JP) => {
                PP.applyDecalMapAfterDetailMap = JP
              }
            },
            metadata: JP
          }, Wl, ml), (0, aP.j)(PP, null, mf, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "debugMode" in PP,
              get: PP => PP.debugMode,
              set: (PP, JP) => {
                PP.debugMode = JP
              }
            },
            metadata: JP
          }, Ol, rl), (0, aP.j)(PP, null, Of, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: PP => "transparencyMode" in PP,
              get: PP => PP.transparencyMode
            },
            metadata: JP
          }, null, Xf), JP && Object.defineProperty(PP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: JP
          })
        })(), PP.SSS_QUALITY_LOW = 0, PP.SSS_QUALITY_MEDIUM = 1, PP.SSS_QUALITY_HIGH = 2, PP._noiseTextures = {}, PP.ForceGLSL = !1, PP._ShaderLoader = new jJ.b((() => [Promise.all([RP.e(679), RP.e(743)]).then((() => RP(68714))), Promise.all([RP.e(684), RP.e(680), RP.e(742), RP.e(747)]).then((() => RP(68725)))]), (() => [Promise.all([RP.e(698), RP.e(700), RP.e(746)]).then((() => RP(68762))), Promise.all([RP.e(698), RP.e(701), RP.e(745), RP.e(748)]).then((() => RP(68772)))])), PP
      })(),
      uJ = !1;
    uJ || (uJ = !0, (0, UP.h)(), (0, dJ.f)("BABYLON.OpenPBRMaterial", EJ));
    var PR = RP(40997);
    class JR {
      constructor(PP) {
        this.name = oJ.d.NAME_PROCEDURALTEXTURE, this.Rp = PP
      }
      register() {
        this.Rp._beforeClearStage.registerStep(oJ.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.Rp.proceduralTexturesEnabled) {
          hJ.e.StartPerformanceCounter("Procedural textures", this.Rp.proceduralTextures.length > 0);
          for (let PP = 0; PP < this.Rp.proceduralTextures.length; PP++) {
            const JP = this.Rp.proceduralTextures[PP];
            JP._shouldRender() && JP.render()
          }
          hJ.e.EndPerformanceCounter("Procedural textures", this.Rp.proceduralTextures.length > 0)
        }
      }
    }
    var RR = RP(44869);
    let AR = (() => {
      var PP;
      let JP, AP, fP, SP, GP, lP = mP.h,
        wP = [],
        IP = [],
        gP = [],
        jP = [],
        vP = [],
        yP = [],
        pP = [],
        xP = [],
        LP = [];
      return PP = class extends lP {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(PP, JP, RP, AP) {
          let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, AP, !sP), this.isEnabled = ((0, aP.l)(this, wP), (0, aP.l)(this, IP, !0)), this.autoClear = ((0, aP.l)(this, gP), (0, aP.l)(this, jP, !0)), this.onGenerated = (0, aP.l)(this, vP), this.onGeneratedObservable = new PR.b, this.onBeforeGenerationObservable = new PR.b, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, aP.l)(this, yP, void 0), this._drawWrapper = (0, aP.l)(this, pP), this._textures = {}, this._size = (0, aP.l)(this, xP, void 0), this._textureType = (0, aP.l)(this, LP), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === fP || fP instanceof mP.h ? (this._options = {}, this._fallbackTexture = fP) : (this._options = fP, this._fallbackTexture = fP.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let lP = (AP = this.YM() || zP.b.LastCreatedScene)._getComponent(oJ.d.NAME_PROCEDURALTEXTURE);
          lP || (lP = new JR(AP), AP.mSP(lP)), this._options.skipSceneRegistration || AP.proceduralTextures.push(this), this._fullEngine = AP.Ky(), this.name = PP, this.isRenderTarget = !0, this._size = JP, this._textureType = GP, this._generateMipMaps = sP, this._drawWrapper = new RR.d(this._fullEngine), this.setFragment(RP);
          const HP = this._createRtWrapper(SP, JP, sP, GP);
          this._texture = HP.texture;
          const ZP = [];
          ZP.push(1, 1), ZP.push(-1, 1), ZP.push(-1, -1), ZP.push(1, -1), this._vertexBuffers[qP.k.PositionKind] = new qP.k(this._fullEngine, ZP, qP.k.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(PP, JP, RP, AP) {
          return PP ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(JP, {
            generateMipMaps: RP,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: AP,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(JP, {
            generateMipMaps: RP,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: AP,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(PP) {
          this._drawWrapper.effect = PP
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((PP => {
            this._contentData = this.readPixels(0, 0, PP), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const PP = this._fullEngine,
            JP = [];
          JP.push(0), JP.push(1), JP.push(2), JP.push(0), JP.push(2), JP.push(3), this._indexBuffer = PP.createIndexBuffer(JP)
        }
        _rebuild() {
          const PP = this._vertexBuffers[qP.k.PositionKind];
          PP && PP._rebuild(), this._createIndexBuffer(), this.refreshRate === aJ.d.REFRESHRATE_RENDER_ONCE && (this.refreshRate = aJ.d.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(PP) {
          if (this.isReady()) return void PP(this);
          const JP = this.getEffect();
          JP && JP.executeWhenCompiled((() => {
            PP(this)
          }))
        }
        isReady() {
          const PP = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const JP = this._getDefines();
          if (this._drawWrapper.effect && JP === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const AP = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== JP && (this._cachedDefines = JP, this._drawWrapper.effect = PP.createEffect(AP, [qP.k.PositionKind], this._uniforms, this._samplers, JP, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([RP.e(751).then((() => RP(68835))), this._options.extraInitializationsAsync()]) : await Promise.all([RP.e(752).then((() => RP(68838))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await RP.e(751).then((() => RP(68835))) : await RP.e(752).then((() => RP(68838)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(PP) {
          this._fragment = PP
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(PP) {
          this._refreshRate = PP, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(PP, JP) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const RP = this._texture.isCube;
          this._rtWrapper.dispose();
          const AP = this._createRtWrapper(RP, PP, JP, this._textureType);
          this._texture = AP.texture, this._size = PP, this._generateMipMaps = JP
        }
        _checkUniform(PP) {
          -1 === this._uniforms.indexOf(PP) && this._uniforms.push(PP)
        }
        setTexture(PP, JP) {
          return -1 === this._samplers.indexOf(PP) && this._samplers.push(PP), this._textures[PP] = JP, this
        }
        setFloat(PP, JP) {
          return this._checkUniform(PP), this._floats[PP] = JP, this
        }
        setInt(PP, JP) {
          return this._checkUniform(PP), this._ints[PP] = JP, this
        }
        setFloats(PP, JP) {
          return this._checkUniform(PP), this._floatsArrays[PP] = JP, this
        }
        setColor3(PP, JP) {
          return this._checkUniform(PP), this._colors3[PP] = JP, this
        }
        setColor4(PP, JP) {
          return this._checkUniform(PP), this._colors4[PP] = JP, this
        }
        setVector2(PP, JP) {
          return this._checkUniform(PP), this._vectors2[PP] = JP, this
        }
        setVector3(PP, JP) {
          return this._checkUniform(PP), this._vectors3[PP] = JP, this
        }
        setVector4(PP, JP) {
          return this._checkUniform(PP), this._vectors4[PP] = JP, this
        }
        setMatrix(PP, JP) {
          return this._checkUniform(PP), this._matrices[PP] = JP, this
        }
        render(PP) {
          const JP = this.YM();
          if (!JP) return;
          const RP = this._fullEngine;
          if (RP.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), RP.setState(!1), !this.nodeMaterialSource) {
            for (const PP in this._textures) this._drawWrapper.effect.setTexture(PP, this._textures[PP]);
            for (const PP in this._ints) this._drawWrapper.effect.setInt(PP, this._ints[PP]);
            for (const PP in this._floats) this._drawWrapper.effect.setFloat(PP, this._floats[PP]);
            for (const PP in this._floatsArrays) this._drawWrapper.effect.setArray(PP, this._floatsArrays[PP]);
            for (const PP in this._colors3) this._drawWrapper.effect.setColor3(PP, this._colors3[PP]);
            for (const PP in this._colors4) {
              const JP = this._colors4[PP];
              this._drawWrapper.effect.setFloat4(PP, JP.r, JP.g, JP.b, JP.a)
            }
            for (const PP in this._vectors2) this._drawWrapper.effect.setVector2(PP, this._vectors2[PP]);
            for (const PP in this._vectors3) this._drawWrapper.effect.setVector3(PP, this._vectors3[PP]);
            for (const PP in this._vectors4) this._drawWrapper.effect.setVector4(PP, this._vectors4[PP]);
            for (const PP in this._matrices) this._drawWrapper.effect.setMatrix(PP, this._matrices[PP])
          }
          if (!this._texture || !this._rtWrapper) return;
          RP._enableGPUDebugMarkers && RP._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const AP = RP.currentViewport;
          if (this.isCube)
            for (let fP = 0; fP < 6; fP++) RP.bindFramebuffer(this._rtWrapper, fP, void 0, void 0, !0), RP.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", fP), this.autoClear && RP.clear(JP.clearColor, !0, !1, !1), RP.drawElementsType(sP.c.TriangleFillMode, 0, 6), RP.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let PP = 1;
            this._rtWrapper.is3D ? PP = this._rtWrapper.depth : this._rtWrapper.is2DArray && (PP = this._rtWrapper.layers);
            for (let AP = 0; AP < PP; AP++) {
              if (RP.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, AP), RP.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== PP ? AP / (PP - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", AP);
                for (const PP in this._textures) this._drawWrapper.effect.setTexture(PP, this._textures[PP])
              }
              this.autoClear && RP.clear(JP.clearColor, !0, !1, !1), RP.drawElementsType(sP.c.TriangleFillMode, 0, 6), RP.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          AP && RP.setViewport(AP), this.isCube && RP.generateMipMapsForCubemap(this._texture, !0), RP._enableGPUDebugMarkers && RP._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const JP = this.getSize(),
            RP = new PP(this.name, JP.width, this._fragment, this.YM(), this._fallbackTexture, this._generateMipMaps);
          return RP.hasAlpha = this.hasAlpha, RP.level = this.level, RP.coordinatesMode = this.coordinatesMode, RP
        }
        dispose() {
          const PP = this.YM();
          if (!PP) return;
          const JP = PP.proceduralTextures.indexOf(this);
          JP >= 0 && PP.proceduralTextures.splice(JP, 1);
          const RP = this._vertexBuffers[qP.k.PositionKind];
          RP && (RP.dispose(), this._vertexBuffers[qP.k.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const RP = "function" === typeof Symbol && Symbol.metadata ? Object.create(lP[Symbol.metadata] ?? null) : void 0;
        JP = [(0, YP.F)()], AP = [(0, YP.F)()], fP = [(0, YP.F)()], SP = [(0, YP.F)()], GP = [(0, YP.F)()], (0, aP.j)(PP, null, GP, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: PP => "refreshRate" in PP,
            get: PP => PP.refreshRate
          },
          metadata: RP
        }, null, wP), (0, aP.j)(null, null, JP, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: PP => "isEnabled" in PP,
            get: PP => PP.isEnabled,
            set: (PP, JP) => {
              PP.isEnabled = JP
            }
          },
          metadata: RP
        }, IP, gP), (0, aP.j)(null, null, AP, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: PP => "autoClear" in PP,
            get: PP => PP.autoClear,
            set: (PP, JP) => {
              PP.autoClear = JP
            }
          },
          metadata: RP
        }, jP, vP), (0, aP.j)(null, null, fP, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: PP => "_generateMipMaps" in PP,
            get: PP => PP._generateMipMaps,
            set: (PP, JP) => {
              PP._generateMipMaps = JP
            }
          },
          metadata: RP
        }, yP, pP), (0, aP.j)(null, null, SP, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: PP => "_size" in PP,
            get: PP => PP._size,
            set: (PP, JP) => {
              PP._size = JP
            }
          },
          metadata: RP
        }, xP, LP), RP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: RP
        })
      })(), PP
    })();

    function fR(PP) {
      return "texture" in PP
    }

    function sR(PP) {
      return "value" in PP
    }
    async function SR(PP, JP, AP) {
      const fP = [JP.red, JP.green, JP.blue, JP.alpha],
        sP = [],
        SP = [];
      for (let RP = 0; RP < 4; RP++) {
        const PP = fP[RP];
        if (PP)
          if (fR(PP)) {
            if (PP.sourceChannel < 0 || PP.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let JP = sP.indexOf(PP.texture); - 1 === JP && (JP = sP.length, sP.push(PP.texture)), SP[RP] = JP
          } else {
            if (!sR(PP)) throw new Error("Invalid channel input configuration");
            if (PP.value < 0 || PP.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            SP[RP] = -1
          }
        else SP[RP] = -1
      }
      let GP = JP.outputSize;
      if (!GP && sP.length > 0) {
        let PP = 0;
        for (const JP of sP) {
          const RP = JP.getSize(),
            AP = Math.max(RP.width, RP.height);
          AP > PP && (PP = AP, GP = RP.width === RP.height ? PP : RP)
        }
      }
      GP = GP || 512;
      const lP = [],
        wP = new Set;
      for (let RP = 0; RP < 4; RP++) {
        const PP = fP[RP],
          JP = ["RED", "GREEN", "BLUE", "ALPHA"][RP];
        if (PP && fR(PP)) {
          lP.push(`${JP}_FROM_TEXTURE`);
          const PP = SP[RP];
          wP.add(PP)
        }
      }
      wP.forEach((PP => {
        lP.push(`USE_TEXTURE${PP}`)
      }));
      const IP = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: AP.Ky().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            AP.Ky().isWebGPU ? await Promise.all([RP.e(749).then((() => RP(68821)))]) : await Promise.all([RP.e(750).then((() => RP(68827)))])
          },
          skipSceneRegistration: !0
        },
        gP = new AR(PP, GP, "textureMerger", AP, IP);
      gP.refreshRate = -1, gP.defines = lP.length > 0 ? "#define " + lP.join("\n#define ") + "\n" : "";
      for (let RP = 0; RP < sP.length; RP++) jP = sP[RP], (vP = gP).uOffset = jP.uOffset, vP.vOffset = jP.vOffset, vP.uScale = jP.uScale, vP.vScale = jP.vScale, vP.uAng = jP.uAng, vP.vAng = jP.vAng, vP.wAng = jP.wAng, vP.uRotationCenter = jP.uRotationCenter, vP.vRotationCenter = jP.vRotationCenter, gP.setTexture(`inputTexture${RP}`, sP[RP]);
      var jP, vP;
      for (let RP = 0; RP < 4; RP++) {
        const PP = fP[RP],
          JP = ["red", "green", "blue", "alpha"][RP];
        if (PP && fR(PP)) {
          const AP = SP[RP];
          gP.setInt(`${JP}TextureIndex`, AP), gP.setInt(`${JP}SourceChannel`, PP.sourceChannel)
        } else {
          let AP;
          AP = PP && sR(PP) ? PP.value : 3 === RP ? 1 : 0, gP.setFloat(`${JP}ConstantValue`, AP)
        }
      }
      return await new Promise(((PP, JP) => {
        gP.executeWhenReady((() => {
          try {
            gP.render(), PP(gP)
          } catch (RP) {
            JP(RP instanceof Error ? RP : new Error(String(RP)))
          }
        }))
      }))
    }

    function GR(PP, JP) {
      return {
        texture: PP,
        sourceChannel: JP
      }
    }

    function lR(PP) {
      return {
        value: PP
      }
    }

    function wR(PP, JP, RP, AP) {
      return {
        red: PP,
        green: JP,
        blue: RP,
        alpha: AP
      }
    }
    var IR = RP(44381),
      gR = RP(44479),
      jR = RP(40984),
      vR = RP(44533),
      yR = RP(44471);
    class zR {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class pR extends IR.c {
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
        return !!this._options?.enableMultiview || this.Zz > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new zR;
        super(null), void 0 === PP.deterministicLockstep && (PP.deterministicLockstep = !1), void 0 !== PP.timeStep && (this._timeStep = PP.timeStep), void 0 === PP.lockstepMaxSteps && (PP.lockstepMaxSteps = 4), this._options = PP, jR.e.SetMatrixPrecision(!!PP.useHighPrecisionMatrix), this._caps = {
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
        }, PP.enableMultiview && (this._caps.multiview = {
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
        }, PP.renderingCanvas && (this._renderingCanvas = PP.renderingCanvas), iP.e.Log(`Babylon.js v${IR.c.Version} - Null engine`);
        const JP = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (JP.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (JP.Blob = function() {})
      }
      createVertexBuffer(PP) {
        const JP = new gR.d;
        return JP.references = 1, JP
      }
      createIndexBuffer(PP) {
        const JP = new gR.d;
        return JP.references = 1, JP
      }
      clear(PP, JP, RP) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(PP, JP, RP) {
        this._cachedViewport = PP
      }
      createUniformBuffer(PP) {
        const JP = new gR.d;
        return JP.references = 1, JP.capacity = PP instanceof Array ? PP.length * Float32Array.BYTES_PER_ELEMENT : PP.byteLength, JP
      }
      createDynamicUniformBuffer(PP) {
        return this.createUniformBuffer(PP)
      }
      updateUniformBuffer(PP, JP, RP, AP) {}
      bindUniformBufferBase(PP, JP, RP) {}
      bindUniformBlock(PP, JP, RP) {}
      createShaderProgram(PP, JP, RP, AP, fP) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(PP, JP) {
        return []
      }
      getAttributes(PP, JP) {
        return []
      }
      bindSamplers(PP) {
        this._currentEffect = null
      }
      enableEffect(PP) {
        PP = null !== PP && (0, yR.d)(PP) ? PP.effect : PP, this._currentEffect = PP, PP && (PP.onBind && PP.onBind(PP), PP._onBindObservable && PP._onBindObservable.notifyObservers(PP))
      }
      setStateCullFaceType(PP, JP) {}
      setState(PP) {}
      setIntArray(PP, JP) {
        return !0
      }
      setIntArray2(PP, JP) {
        return !0
      }
      setIntArray3(PP, JP) {
        return !0
      }
      setIntArray4(PP, JP) {
        return !0
      }
      setFloatArray(PP, JP) {
        return !0
      }
      setFloatArray2(PP, JP) {
        return !0
      }
      setFloatArray3(PP, JP) {
        return !0
      }
      setFloatArray4(PP, JP) {
        return !0
      }
      setArray(PP, JP) {
        return !0
      }
      setArray2(PP, JP) {
        return !0
      }
      setArray3(PP, JP) {
        return !0
      }
      setArray4(PP, JP) {
        return !0
      }
      setMatrices(PP, JP) {
        return !0
      }
      setMatrix3x3(PP, JP) {
        return !0
      }
      setMatrix2x2(PP, JP) {
        return !0
      }
      setFloat(PP, JP) {
        return !0
      }
      setFloat2(PP, JP, RP) {
        return !0
      }
      setFloat3(PP, JP, RP, AP) {
        return !0
      }
      setBool(PP, JP) {
        return !0
      }
      setFloat4(PP, JP, RP, AP, fP) {
        return !0
      }
      setAlphaMode(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[RP] !== PP && (this.alphaState.setAlphaBlend(0 !== PP, 0), JP || this.setDepthWrite(0 === PP), this._alphaMode[RP] = PP)
      }
      bindBuffers(PP, JP, RP) {}
      wipeCaches(PP) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, PP && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(PP, JP, RP, AP) {}
      drawElementsType(PP, JP, RP, AP) {}
      drawArraysType(PP, JP, RP, AP) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(PP) {}
      createTexture(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          SP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          GP = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const lP = new YJ.d(this, 1),
          wP = String(PP);
        return lP.url = wP, lP.generateMipMaps = !JP, lP.samplingMode = fP, lP.invertY = RP, lP.baseWidth = this._options.textureSize, lP.baseHeight = this._options.textureSize, lP.width = this._options.textureSize, lP.height = this._options.textureSize, GP && (lP.format = GP), SP && (lP._buffer = SP), lP.isReady = !0, sP && setTimeout((() => {
          sP(lP)
        })), this._internalTexturesCache.push(lP), lP
      }
      _createHardwareRenderTargetWrapper(PP, JP, RP) {
        const AP = new vR.b(PP, JP, RP, this);
        return this._renderTargetWrapperCache.push(AP), AP
      }
      createRenderTargetTexture(PP, JP) {
        const RP = this._createHardwareRenderTargetWrapper(!1, !1, PP),
          AP = {};
        void 0 !== JP && "object" === typeof JP ? (AP.generateMipMaps = JP.generateMipMaps, AP.generateDepthBuffer = void 0 === JP.generateDepthBuffer || JP.generateDepthBuffer, AP.generateStencilBuffer = AP.generateDepthBuffer && JP.generateStencilBuffer, AP.type = void 0 === JP.type ? 0 : JP.type, AP.samplingMode = void 0 === JP.samplingMode ? 3 : JP.samplingMode) : (AP.generateMipMaps = JP, AP.generateDepthBuffer = !0, AP.generateStencilBuffer = !1, AP.type = 0, AP.samplingMode = 3);
        const fP = new YJ.d(this, 5);
        RP.setTexture(fP);
        const sP = PP.width || PP,
          SP = PP.height || PP;
        return RP._generateDepthBuffer = AP.generateDepthBuffer, RP._generateStencilBuffer = !!AP.generateStencilBuffer, fP.baseWidth = sP, fP.baseHeight = SP, fP.width = sP, fP.height = SP, fP.isReady = !0, fP.samples = 1, fP.generateMipMaps = !!AP.generateMipMaps, fP.samplingMode = AP.samplingMode, fP.type = AP.type, this._internalTexturesCache.push(fP), RP
      }
      createMultiviewRenderTargetTexture(PP, JP) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const RP = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: PP,
            height: JP
          }),
          AP = new YJ.d(this, 5, !0);
        return AP.baseWidth = PP, AP.baseHeight = JP, AP.width = PP, AP.height = JP, AP.isMultiview = !0, AP.isReady = !0, AP.format = 5, AP.samples = 1, RP.setTextures(AP), RP
      }
      bindMultiviewFramebuffer(PP) {
        this.bindFramebuffer(PP, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(PP, JP) {
        const RP = this._createHardwareRenderTargetWrapper(!1, !0, PP),
          AP = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...JP
          };
        AP.generateStencilBuffer = AP.generateDepthBuffer && AP.generateStencilBuffer, (1 !== AP.type || this._caps.textureFloatLinearFiltering) && (2 !== AP.type || this._caps.textureHalfFloatLinearFiltering) || (AP.samplingMode = 1), RP._generateDepthBuffer = AP.generateDepthBuffer, RP._generateStencilBuffer = !!AP.generateStencilBuffer;
        const fP = new YJ.d(this, 5);
        return fP.baseWidth = PP, fP.baseHeight = PP, fP.width = PP, fP.height = PP, fP.isReady = !0, fP.isCube = !0, fP.samples = 1, fP.generateMipMaps = !!AP.generateMipMaps, fP.samplingMode = AP.samplingMode, fP.type = AP.type, this._internalTexturesCache.push(fP), RP
      }
      updateTextureSamplingMode(PP, JP) {
        JP.samplingMode = PP
      }
      createRawTexture(PP, JP, RP, AP, fP, sP, SP) {
        let GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          wP = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const IP = new YJ.d(this, 3);
        return IP.baseWidth = JP, IP.baseHeight = RP, IP.width = JP, IP.height = RP, IP.format = AP, IP.generateMipMaps = fP, IP.samplingMode = SP, IP.invertY = sP, IP._compression = GP, IP.type = lP, IP._useSRGBBuffer = wP, this._doNotHandleContextLost || (IP._bufferView = PP), IP
      }
      updateRawTexture(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        PP && (PP._bufferView = JP, PP.format = RP, PP.invertY = AP, PP._compression = fP, PP.type = sP, PP._useSRGBBuffer = SP)
      }
      bindFramebuffer(PP, JP, RP, AP, fP) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = PP, this._currentFramebuffer = null, this._cachedViewport && !fP && this.setViewport(this._cachedViewport, RP, AP)
      }
      unBindFramebuffer(PP) {
        let JP = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, JP && JP(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(PP) {
        const JP = new gR.d;
        return JP.references = 1, JP.capacity = 1, JP
      }
      updateDynamicTexture(PP, JP, RP) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(PP) {}
      updateDynamicIndexBuffer(PP, JP) {}
      updateDynamicVertexBuffer(PP, JP, RP, AP) {}
      _bindTextureDirectly(PP, JP) {
        return this._boundTexturesCache[this._activeChannel] !== JP && (this._boundTexturesCache[this._activeChannel] = JP, !0)
      }
      _bindTexture(PP, JP) {
        PP < 0 || this._bindTextureDirectly(0, JP)
      }
      _deleteBuffer(PP) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(PP) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(PP, JP, RP, AP, fP) {}
      _uploadDataToTextureDirectly(PP, JP) {}
      _uploadArrayBufferViewToTexture(PP, JP) {}
      _uploadImageToTexture(PP, JP) {}
    }
    RP(44588), RP(44627), RP(44585);
    async function xR(PP) {
      const JP = PP.getInternalTexture();
      if (!JP || 1 !== JP.source) return null;
      if (JP.invertY) {
        const JP = PP.YM()?.Ky();
        if (!(JP instanceof pR)) return null
      }
      const RP = JP._buffer;
      let AP, sP = PP.mimeType;
      try {
        RP ? ArrayBuffer.isView(RP) ? AP = RP.buffer.slice(RP.byteOffset, RP.byteOffset + RP.byteLength) : RP instanceof ArrayBuffer ? AP = RP : RP instanceof Blob ? (AP = await RP.arrayBuffer(), sP = RP.type || sP) : "string" === typeof RP ? (AP = await fP.Tools.LoadFileAsync(RP), sP = (0, lP.b)(RP) || sP) : "undefined" !== typeof HTMLImageElement && RP instanceof HTMLImageElement && (AP = await fP.Tools.LoadFileAsync(RP.src), sP = (0, lP.b)(RP.src) || sP) : (AP = await fP.Tools.LoadFileAsync(JP.url), sP = (0, lP.b)(JP.url) || sP)
      } catch {
        return null
      }
      if (AP && !sP && JP.url) {
        const PP = JP.url.match(/^data:([^;,]+)/);
        sP = PP ? PP[1] : (0, lP.b)(JP.url)
      }
      return AP && sP ? {
        data: AP,
        mimeType: sP
      } : null
    }
    const LR = 1e-6,
      HR = new pP.Color3(.04, .04, .04),
      ZR = 1024,
      nR = pP.Color3.White(),
      DR = pP.Color3.BlackReadOnly;

    function TR(PP) {
      switch (PP) {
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

    function hR(PP, JP, RP) {
      if (JP < HR.r) return 0;
      const AP = HR.r,
        fP = PP * RP / (1 - HR.r) + JP - 2 * HR.r,
        sP = fP * fP - 4 * AP * (HR.r - JP);
      return HP.Clamp((-fP + Math.sqrt(sP)) / (2 * AP), 0, 1)
    }

    function aR(PP) {
      const JP = PP.diffuseColor.toLinearSpace(PP.YM().Ky().useExactSrgbConversions).scale(.5),
        RP = PP.alpha,
        AP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kP.o(0, 1),
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new kP.o(0, .1),
            AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new kP.o(0, .1),
            fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kP.o(1300, .1);
          return function(PP, JP, RP, AP, fP) {
            return (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * (1 - PP) * (1 - PP) * PP * RP + 3 * (1 - PP) * PP * PP * AP + PP * PP * PP * fP
          }(Math.pow(PP / fP.x, .333333), JP.y, RP.y, AP.y, fP.y)
        }(HP.Clamp(PP.specularPower, 0, ZR));
      return {
        baseColorFactor: [JP.r, JP.g, JP.b, RP],
        metallicFactor: 0,
        roughnessFactor: AP
      }
    }

    function YR(PP, JP) {
      JP.needAlphaBlending() ? PP.alphaMode = "BLEND" : JP.needAlphaTesting() && (PP.alphaMode = "MASK", PP.alphaCutoff = JP.alphaCutOff)
    }

    function iR(PP, JP, RP) {
      const AP = new Uint8Array(PP * JP * 4);
      for (let fP = 0; fP < AP.length; fP += 4) AP[fP] = AP[fP + 1] = AP[fP + 2] = AP[fP + 3] = 255;
      return DP.b.CreateRGBATexture(AP, PP, JP, RP)
    }

    function WR(PP) {
      if (PP instanceof Uint8Array) {
        const JP = PP.length,
          RP = new Float32Array(PP.length);
        for (let AP = 0; AP < JP; ++AP) RP[AP] = PP[AP] / 255;
        return RP
      }
      if (PP instanceof Float32Array) return PP;
      throw new Error("Unsupported pixel format!")
    }
    class mR {
      constructor(PP) {
        this._exporter = PP, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(PP) {
        return PP ? this._textureMap.get(PP.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(PP, JP) {
        const RP = aR(PP),
          AP = {
            name: PP.name
          };
        if (null == PP.backFaceCulling || PP.backFaceCulling || (PP.twoSidedLighting || fP.Tools.Warn(PP.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), AP.doubleSided = !0), JP) {
          const JP = [],
            fP = PP.diffuseTexture;
          fP && JP.push(this.exportTextureAsync(fP).then((PP => {
            PP && (RP.baseColorTexture = PP)
          })));
          const sP = PP.bumpTexture;
          sP && JP.push(this.exportTextureAsync(sP).then((PP => {
            PP && (AP.normalTexture = PP, 1 !== sP.level && (AP.normalTexture.scale = sP.level))
          })));
          const SP = PP.emissiveTexture;
          SP && (AP.emissiveFactor = [1, 1, 1], JP.push(this.exportTextureAsync(SP).then((PP => {
            PP && (AP.emissiveTexture = PP)
          }))));
          const GP = PP.ambientTexture;
          GP && JP.push(this.exportTextureAsync(GP).then((PP => {
            if (PP) {
              const JP = {
                index: PP.index
              };
              AP.occlusionTexture = JP
            }
          }))), JP.length > 0 && (this._exporter._materialNeedsUVsSet.add(PP), await Promise.all(JP))
        }(PP.alpha < 1 || PP.opacityTexture) && (PP.alphaMode === TP.c.ALPHA_COMBINE ? AP.alphaMode = "BLEND" : fP.Tools.Warn(PP.name + ": glTF 2.0 does not support alpha mode: " + PP.alphaMode.toString())), PP.emissiveColor && !PP.emissiveColor.equalsWithEpsilon(DR, LR) && (AP.emissiveFactor = PP.emissiveColor.sGP()), AP.pbrMetallicRoughness = RP, YR(AP, PP), await this._finishMaterialAsync(AP, PP);
        const sP = this._exporter._materials;
        return sP.push(AP), sP.length - 1
      }
      async _finishMaterialAsync(PP, JP) {
        const RP = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", PP, JP),
          AP = [];
        for (const fP of RP) AP.push(this.exportTextureAsync(fP));
        await Promise.all(AP), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", PP, JP)
      }
      _resizeTexturesToSameDimensions(PP, JP, RP) {
        const AP = PP ? PP.getSize() : {
            width: 0,
            height: 0
          },
          fP = JP ? JP.getSize() : {
            width: 0,
            height: 0
          };
        let sP, SP;
        return AP.width < fP.width ? (sP = PP && PP instanceof nP.d ? ZP.j.CreateResizedCopy(PP, fP.width, fP.height, !0) : iR(fP.width, fP.height, RP), SP = JP) : AP.width > fP.width ? (SP = JP && JP instanceof nP.d ? ZP.j.CreateResizedCopy(JP, AP.width, AP.height, !0) : iR(AP.width, AP.height, RP), sP = PP) : (sP = PP, SP = JP), {
          texture1: sP,
          texture2: SP
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(PP, JP, RP) {
        const AP = new Array;
        if (!PP && !JP) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const fP = PP ? PP.YM() : JP ? JP.YM() : null;
        if (fP) {
          const sP = this._resizeTexturesToSameDimensions(PP, JP, fP),
            SP = sP.texture1?.getSize();
          let GP, lP;
          const wP = SP.width,
            IP = SP.height,
            gP = await sP.texture1.readPixels(),
            jP = await sP.texture2.readPixels();
          if (!gP) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (GP = WR(gP), !jP) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          lP = WR(jP);
          const vP = lP.byteLength,
            yP = new Uint8Array(vP),
            zP = new Uint8Array(vP),
            xP = 4,
            LP = new pP.Color3(0, 0, 0);
          let HP = 0,
            ZP = 0;
          for (let PP = 0; PP < IP; ++PP)
            for (let JP = 0; JP < wP; ++JP) {
              const AP = (wP * PP + JP) * xP,
                SP = {
                  diffuseColor: new pP.Color3(GP[AP], GP[AP + 1], GP[AP + 2]).toLinearSpace(fP.Ky().useExactSrgbConversions).multiply(RP.diffuseColor),
                  specularColor: new pP.Color3(lP[AP], lP[AP + 1], lP[AP + 2]).toLinearSpace(fP.Ky().useExactSrgbConversions).multiply(RP.specularColor),
                  glossiness: lP[AP + 3] * RP.glossiness
                },
                IP = this._convertSpecularGlossinessToMetallicRoughness(SP);
              LP.r = Math.max(LP.r, IP.baseColor.r), LP.g = Math.max(LP.g, IP.baseColor.g), LP.b = Math.max(LP.b, IP.baseColor.b), HP = Math.max(HP, IP.metallic), ZP = Math.max(ZP, IP.roughness), zP[AP] = 255 * IP.baseColor.r, zP[AP + 1] = 255 * IP.baseColor.g, zP[AP + 2] = 255 * IP.baseColor.b, zP[AP + 3] = sP.texture1.hasAlpha ? 255 * GP[AP + 3] : 255, yP[AP] = 0, yP[AP + 1] = 255 * IP.roughness, yP[AP + 2] = 255 * IP.metallic, yP[AP + 3] = 255
            }
          const nP = {
            baseColor: LP,
            metallic: HP,
            roughness: ZP
          };
          let DP = !1,
            TP = !1;
          for (let PP = 0; PP < IP; ++PP)
            for (let JP = 0; JP < wP; ++JP) {
              const RP = (wP * PP + JP) * xP;
              zP[RP] /= nP.baseColor.r > LR ? nP.baseColor.r : 1, zP[RP + 1] /= nP.baseColor.g > LR ? nP.baseColor.g : 1, zP[RP + 2] /= nP.baseColor.b > LR ? nP.baseColor.b : 1;
              const AP = pP.Color3.FromInts(zP[RP], zP[RP + 1], zP[RP + 2]).toGammaSpace(fP.Ky().useExactSrgbConversions);
              zP[RP] = 255 * AP.r, zP[RP + 1] = 255 * AP.g, zP[RP + 2] = 255 * AP.b, AP.equalsWithEpsilon(nR, LR) || (TP = !0), yP[RP + 1] /= nP.roughness > LR ? nP.roughness : 1, yP[RP + 2] /= nP.metallic > LR ? nP.metallic : 1;
              pP.Color3.FromInts(255, yP[RP + 1], yP[RP + 2]).equalsWithEpsilon(nR, LR) || (DP = !0)
            }
          return DP && AP.push((0, hP.EncodeImageAsync)(yP, wP, IP).then((PP => {
            nP.metallicRoughnessTextureData = PP
          }))), TP && AP.push((0, hP.EncodeImageAsync)(zP, wP, IP).then((PP => {
            nP.baseColorTextureData = PP
          }))), await Promise.all(AP).then((() => nP))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(PP) {
        const JP = this._getPerceivedBrightness(PP.diffuseColor),
          RP = this._getPerceivedBrightness(PP.specularColor),
          AP = 1 - this._getMaxComponent(PP.specularColor),
          fP = hR(JP, RP, AP),
          sP = PP.diffuseColor.scale(AP / (1 - HR.r) / Math.max(1 - fP, LR)),
          SP = PP.specularColor.subtract(HR.scale(1 - fP)).scale(1 / Math.max(fP, LR));
        let GP = pP.Color3.Lerp(sP, SP, fP * fP);
        GP = GP.clampToRef(0, 1, GP);
        return {
          baseColor: GP,
          metallic: fP,
          roughness: 1 - PP.glossiness
        }
      }
      _getPerceivedBrightness(PP) {
        return Math.sqrt(.299 * PP.r * PP.r + .587 * PP.g * PP.g + .114 * PP.b * PP.b)
      }
      _getMaxComponent(PP) {
        return Math.max(PP.r, Math.max(PP.g, PP.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(PP, JP, RP, AP, fP, sP, SP, GP, lP) {
        const wP = [],
          IP = {
            baseColor: PP,
            metallic: JP,
            roughness: RP
          };
        if (lP)
          if (SP instanceof EJ) {
            if (SP.geometryOpacityTexture) {
              const PP = AP && AP.getInternalTexture() ? AP.getInternalTexture().uniqueId : 0,
                JP = SP.geometryOpacityTexture && SP.geometryOpacityTexture.getInternalTexture() ? SP.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                RP = Number(`${PP}${JP}`),
                fP = this._textureMap.get(RP);
              fP ? GP.baseColorTexture = fP : wP.push(SR("baseColorOpacityTexture", wR(AP ? GR(AP, 0) : lR(1), AP ? GR(AP, 1) : lR(1), AP ? GR(AP, 2) : lR(1), GR(SP.geometryOpacityTexture, 0)), SP.YM()).then((async PP => {
                const JP = await this.exportTextureAsync(PP, RP);
                JP && (GP.baseColorTexture = JP)
              })))
            } else AP && wP.push(this.exportTextureAsync(AP).then((PP => {
              PP && (GP.baseColorTexture = PP)
            })));
            if (SP._useMetallicFromMetallicTextureBlue && fP) wP.push(this.exportTextureAsync(fP).then((PP => {
              PP && (GP.metallicRoughnessTexture = PP)
            })));
            else if (sP || fP) {
              const PP = fP && fP.getInternalTexture() ? fP.getInternalTexture().uniqueId : 0,
                JP = sP && sP.getInternalTexture() ? sP.getInternalTexture().uniqueId : 0,
                RP = Number(`${PP}${JP}`),
                AP = this._textureMap.get(RP);
              AP ? GP.metallicRoughnessTexture = AP : wP.push(SR("MetalRoughTexture", wR(SP.ambientOcclusionTexture ? GR(SP.ambientOcclusionTexture, 0) : lR(1), sP ? GR(sP, 0) : lR(1), fP ? GR(fP, 0) : lR(1)), SP.YM()).then((async PP => {
                const JP = await this.exportTextureAsync(PP, RP);
                JP && (GP.metallicRoughnessTexture = JP)
              })))
            }
          } else AP && wP.push(this.exportTextureAsync(AP).then((PP => {
            PP && (GP.baseColorTexture = PP)
          }))), fP && wP.push(this.exportTextureAsync(fP).then((PP => {
            PP && (GP.metallicRoughnessTexture = PP)
          })));
        return wP.length > 0 && (this._exporter._materialNeedsUVsSet.add(SP), await Promise.all(wP)), IP
      }
      _getTextureSampler(PP) {
        const JP = {};
        if (!PP || !(PP instanceof nP.d)) return JP;
        const RP = this._getGLTFTextureWrapMode(PP.wrapU);
        10497 !== RP && (JP.wrapS = RP);
        const AP = this._getGLTFTextureWrapMode(PP.wrapV);
        switch (10497 !== AP && (JP.wrapT = AP), PP.samplingMode) {
          case nP.d.LINEAR_LINEAR:
            JP.magFilter = 9729, JP.minFilter = 9729;
            break;
          case nP.d.LINEAR_NEAREST:
            JP.magFilter = 9729, JP.minFilter = 9728;
            break;
          case nP.d.NEAREST_LINEAR:
            JP.magFilter = 9728, JP.minFilter = 9729;
            break;
          case nP.d.NEAREST_LINEAR_MIPLINEAR:
            JP.magFilter = 9728, JP.minFilter = 9987;
            break;
          case nP.d.NEAREST_NEAREST:
            JP.magFilter = 9728, JP.minFilter = 9728;
            break;
          case nP.d.NEAREST_LINEAR_MIPNEAREST:
            JP.magFilter = 9728, JP.minFilter = 9985;
            break;
          case nP.d.LINEAR_NEAREST_MIPNEAREST:
            JP.magFilter = 9729, JP.minFilter = 9984;
            break;
          case nP.d.LINEAR_NEAREST_MIPLINEAR:
            JP.magFilter = 9729, JP.minFilter = 9986;
            break;
          case nP.d.NEAREST_NEAREST_MIPLINEAR:
            JP.magFilter = 9728, JP.minFilter = 9986;
            break;
          case nP.d.LINEAR_LINEAR_MIPLINEAR:
            JP.magFilter = 9729, JP.minFilter = 9987;
            break;
          case nP.d.LINEAR_LINEAR_MIPNEAREST:
            JP.magFilter = 9729, JP.minFilter = 9985;
            break;
          case nP.d.NEAREST_NEAREST_MIPNEAREST:
            JP.magFilter = 9728, JP.minFilter = 9984
        }
        return JP
      }
      _getGLTFTextureWrapMode(PP) {
        switch (PP) {
          case nP.d.WRAP_ADDRESSMODE:
            return 10497;
          case nP.d.CLAMP_ADDRESSMODE:
            return 33071;
          case nP.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return fP.Tools.Error(`Unsupported Texture Wrap Mode ${PP}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(PP, JP, RP) {
        const AP = {
            diffuseColor: PP._albedoColor,
            specularColor: PP._reflectivityColor,
            glossiness: PP._microSurface
          },
          fP = PP._albedoTexture,
          sP = PP._reflectivityTexture,
          SP = PP._useMicroSurfaceFromReflectivityMapAlpha;
        if (sP && !SP) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((fP || sP) && RP) {
          this._exporter._materialNeedsUVsSet.add(PP);
          const RP = this._exportTextureSampler(fP || sP),
            SP = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(fP, sP, AP),
            GP = this._exporter._textures;
          if (SP.baseColorTextureData) {
            const PP = await this._exportImageAsync(`baseColor${GP.length}`, SP.baseColorTextureData);
            JP.baseColorTexture = this._exportTextureInfo(PP, RP, fP?.coordinatesIndex)
          }
          if (SP.metallicRoughnessTextureData) {
            const PP = await this._exportImageAsync(`metallicRoughness${GP.length}`, SP.metallicRoughnessTextureData);
            JP.metallicRoughnessTexture = this._exportTextureInfo(PP, RP, sP?.coordinatesIndex)
          }
          return SP
        }
        return this._convertSpecularGlossinessToMetallicRoughness(AP)
      }
      async exportPBRMaterialAsync(PP, JP) {
        const RP = {},
          AP = {
            name: PP.name
          },
          fP = PP.isMetallicWorkflow();
        if (fP) {
          const JP = PP._albedoColor,
            AP = PP.alpha;
          JP && (RP.baseColorFactor = [JP.r, JP.g, JP.b, AP])
        }
        const sP = fP ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(PP._albedoColor, PP._metallic, PP._roughness, PP._albedoTexture, PP._metallicTexture, PP._metallicTexture, PP, RP, JP) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(PP, RP, JP);
        await this._setMetallicRoughnessPbrMaterialAsync(sP, PP, AP, RP, JP), await this._finishMaterialAsync(AP, PP);
        const SP = this._exporter._materials;
        return SP.push(AP), SP.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(PP, JP, RP, AP, sP) {
        if (YR(RP, JP), PP.baseColor.equalsWithEpsilon(nR, LR) && HP.WithinEpsilon(JP.alpha, 1, LR) || (AP.baseColorFactor = [PP.baseColor.r, PP.baseColor.g, PP.baseColor.b, JP.alpha]), null != PP.metallic && 1 !== PP.metallic && (AP.metallicFactor = PP.metallic), null != PP.roughness && 1 !== PP.roughness && (AP.roughnessFactor = PP.roughness), null == JP.backFaceCulling || JP.backFaceCulling || (JP._twoSidedLighting || fP.Tools.Warn(JP.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), RP.doubleSided = !0), sP) {
          const PP = [],
            fP = JP instanceof DJ ? JP._bumpTexture : JP.geometryNormalTexture;
          fP && PP.push(this.exportTextureAsync(fP).then((PP => {
            PP && (RP.normalTexture = PP, 1 !== fP.level && (RP.normalTexture.scale = fP.level))
          })));
          const sP = JP instanceof DJ ? JP._ambientTexture : JP.ambientOcclusionTexture;
          sP && PP.push(new Promise((async PP => {
            if (JP instanceof EJ && AP.metallicRoughnessTexture) {
              const JP = this._exportTextureSampler(sP),
                RP = this._exporter._textures[AP.metallicRoughnessTexture.index].source,
                fP = this._exportTextureInfo(RP, JP, sP.coordinatesIndex);
              return this._textureMap.set(sP.uniqueId, fP), this._exporter._extensionsPostExportTextures("exporter", fP, sP), PP(fP)
            }
            return PP(await this.exportTextureAsync(sP))
          })).then((async PP => {
            if (PP) {
              const AP = {
                index: PP.index,
                texCoord: PP.texCoord,
                extensions: PP.extensions
              };
              RP.occlusionTexture = AP, AP.strength = JP instanceof DJ ? JP._ambientTextureStrength : JP.ambientOcclusionTexture.level
            }
          })));
          const SP = JP instanceof DJ ? JP._emissiveTexture : JP.emissionColorTexture;
          SP && PP.push(this.exportTextureAsync(SP).then((PP => {
            PP && (RP.emissiveTexture = PP)
          }))), PP.length > 0 && (this._exporter._materialNeedsUVsSet.add(JP), await Promise.all(PP))
        }
        const SP = JP instanceof DJ ? JP._emissiveColor : JP.emissionColor;
        SP.equalsWithEpsilon(DR, LR) || (RP.emissiveFactor = SP.sGP()), RP.pbrMetallicRoughness = AP
      }
      async exportOpenPBRMaterialAsync(PP, JP) {
        const RP = {},
          AP = {
            name: PP.name
          },
          fP = PP.baseColor,
          sP = PP.geometryOpacity;
        fP && (RP.baseColorFactor = [fP.r, fP.g, fP.b, sP]);
        const SP = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(PP.baseColor, PP.baseMetalness, PP.specularRoughness, PP.baseColorTexture, PP.baseMetalnessTexture, PP.specularRoughnessTexture, PP, RP, JP);
        await this._setMetallicRoughnessPbrMaterialAsync(SP, PP, AP, RP, JP), await this._finishMaterialAsync(AP, PP);
        const GP = this._exporter._materials;
        return GP.push(AP), GP.length - 1
      }
      async exportTextureAsync(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = this._textureMap.get(JP ?? PP.uniqueId);
        if (RP) return RP;
        const AP = this._exportTextureSampler(PP),
          fP = await this._exportTextureImageAsync(PP);
        return RP = this._exportTextureInfo(fP, AP, PP.coordinatesIndex), this._textureMap.set(JP ?? PP.uniqueId, RP), this._exporter._extensionsPostExportTextures("exporter", RP, PP), RP
      }
      async _exportTextureImageAsync(PP) {
        const JP = PP.mimeType ?? "none",
          RP = this._internalTextureToImage,
          AP = PP.getInternalTexture().uniqueId;
        RP[AP] = RP[AP] || {};
        let sP = RP[AP][JP];
        return void 0 === sP && (sP = (async () => {
          const RP = await xR(PP);
          if (RP && TR(RP.mimeType) && ("none" === JP || RP.mimeType === JP)) return await this._exportImageAsync(PP.name, new Blob([RP.data], {
            type: RP.mimeType
          }));
          let AP = "image/png";
          "none" !== JP && (TR(JP) ? AP = JP : (AP = "image/png", fP.Tools.Warn(`Unsupported media type: ${JP}. Exporting texture as PNG.`)));
          const sP = PP.getSize(),
            SP = await (0, ZP.g)(PP),
            GP = await (0, hP.EncodeImageAsync)(SP, sP.width, sP.height, AP);
          return await this._exportImageAsync(PP.name, GP)
        })(), RP[AP][JP] = sP), await sP
      }
      async _exportImageAsync(PP, JP) {
        const RP = this._exporter._images;
        let AP;
        if (this._exporter._shouldUseGlb) {
          AP = {
            name: PP,
            mimeType: JP.type,
            bufferView: void 0
          };
          const RP = await JP.arrayBuffer(),
            fP = this._exporter._bufferManager.createBufferView(new Uint8Array(RP));
          this._exporter._bufferManager.setBufferView(AP, fP)
        } else {
          const sP = PP.replace(/\.\/|\/|\.\\|\\/g, "_"),
            SP = function(PP) {
              switch (PP) {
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
            }(JP.type);
          let GP = sP + SP;
          RP.some((PP => PP.uri === GP)) && (GP = `${sP}_${fP.Tools.RandomId()}${SP}`), AP = {
            name: PP,
            uri: GP
          }, this._exporter._imageData[GP] = JP
        }
        return RP.push(AP), RP.length - 1
      }
      _exportTextureInfo(PP, JP, RP) {
        const AP = this._exporter._textures;
        let fP = AP.findIndex((RP => RP.sampler == JP && RP.source === PP)); - 1 === fP && (fP = AP.length, AP.push({
          source: PP,
          sampler: JP
        }));
        const sP = {
          index: fP
        };
        return RP && (sP.texCoord = RP), sP
      }
      _exportTextureSampler(PP) {
        const JP = this._getTextureSampler(PP),
          RP = this._exporter._samplers,
          AP = RP.findIndex((PP => PP.minFilter === JP.minFilter && PP.magFilter === JP.magFilter && PP.wrapS === JP.wrapS && PP.wrapT === JP.wrapT));
        return -1 !== AP ? AP : (RP.push(JP), RP.length - 1)
      }
    }
    var OR = RP(44616),
      rR = RP(44758);
    (0, rR.e)();
    var XR = RP(40976);
    const oR = AP.Matrix.Compose(new AP.Cy(-1, 1, 1), AP.Quaternion.Identity(), AP.Cy.Zero());

    function NR(PP, JP) {
      if (!(PP instanceof gP.c)) return !1;
      if (JP) {
        if (!PP.getWorldMatrix().equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
      } else {
        if (!PP.getWorldMatrix().multiplyToRef(oR, AP.TmpVectors.Matrix[0]).equalsWithEpsilon(AP.Matrix.IdentityReadOnly, XR.e)) return !1
      }
      return !(PP instanceof jP.e && PP.geometry)
    }
    const cR = AP.Cy.ZeroReadOnly,
      FR = AP.Quaternion.Identity(),
      kR = AP.Cy.OneReadOnly,
      qR = new AP.Cy(-1, 1, 1);

    function eR(PP, JP) {
      const {
        byteOffset: RP,
        byteStride: AP,
        type: fP,
        normalized: sP
      } = PP, SP = PP.getSize(), GP = JP.reduce(((PP, JP) => JP.getTotalVertices() > PP ? JP.getTotalVertices() : PP), -Number.MAX_VALUE);
      return {
        byteOffset: RP,
        byteStride: AP,
        componentCount: SP,
        type: fP,
        count: GP * SP,
        normalized: sP,
        totalVertices: GP,
        kind: PP.getKind()
      }
    }

    function dR(PP) {
      switch (PP) {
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

    function KR(PP) {
      switch (PP) {
        case IP.f.PositionKind:
        case IP.f.NormalKind:
        case IP.f.TangentKind:
        case IP.f.ColorKind:
        case IP.f.MatricesIndicesKind:
        case IP.f.MatricesIndicesExtraKind:
        case IP.f.MatricesWeightsKind:
        case IP.f.MatricesWeightsExtraKind:
        case IP.f.UVKind:
        case IP.f.UV2Kind:
        case IP.f.UV3Kind:
        case IP.f.UV4Kind:
        case IP.f.UV5Kind:
        case IP.f.UV6Kind:
          return !0
      }
      return !1
    }

    function BR(PP) {
      const JP = Math.sqrt(PP.x * PP.x + PP.y * PP.y + PP.z * PP.z);
      JP > 0 && (PP.x /= JP, PP.y /= JP, PP.z /= JP)
    }

    function QR(PP) {
      return PP.x *= -1, PP
    }

    function CR(PP) {
      if (PP.x * PP.x + PP.y * PP.y > .5) {
        const JP = Math.abs(PP.x),
          RP = Math.abs(PP.y);
        if (JP > RP) {
          const RP = Math.sign(PP.x);
          PP.x = JP, PP.y *= -RP, PP.z *= -RP, PP.w *= RP
        } else {
          const JP = Math.sign(PP.y);
          PP.x *= -JP, PP.y = RP, PP.z *= JP, PP.w *= -JP
        }
      } else {
        const JP = Math.abs(PP.z),
          RP = Math.abs(PP.w);
        if (JP > RP) {
          const RP = Math.sign(PP.z);
          PP.x *= -RP, PP.y *= RP, PP.z = JP, PP.w *= -RP
        } else {
          const JP = Math.sign(PP.w);
          PP.x *= JP, PP.y *= -JP, PP.z *= -JP, PP.w = RP
        }
      }
      return PP
    }

    function MR(PP) {
      PP.nAP(-PP.z, PP.w, PP.x, -PP.y)
    }

    function UR(PP, JP) {
      const RP = AP.Cy.FromArrayToRef(JP.translation || [0, 0, 0], 0, AP.TmpVectors.Cy[0]),
        fP = AP.Quaternion.FromArrayToRef(JP.rotation || [0, 0, 0, 1], 0, AP.TmpVectors.Quaternion[0]),
        sP = AP.Matrix.ComposeToRef(kR, fP, RP, AP.TmpVectors.Matrix[0]),
        SP = AP.Cy.FromArrayToRef(PP.translation || [0, 0, 0], 0, AP.TmpVectors.Cy[2]),
        GP = AP.Quaternion.FromArrayToRef(PP.rotation || [0, 0, 0, 1], 0, AP.TmpVectors.Quaternion[1]),
        lP = AP.Matrix.ComposeToRef(kR, GP, SP, AP.TmpVectors.Matrix[1]);
      sP.multiplyToRef(lP, lP), lP.decompose(void 0, fP, RP), RP.equalsWithEpsilon(cR, XR.e) ? delete JP.translation : JP.translation = RP.sGP(), fP.equalsWithEpsilon(FR, XR.e) ? delete JP.rotation : JP.rotation = fP.sGP(), JP.scale && delete JP.scale
    }

    function tR(PP, JP) {
      if (!(JP instanceof gP.c)) return !1;
      if (!(1 === JP.getChildren().length && 0 === PP.getChildren().length && PP.parent === JP)) return !1;
      const RP = PP.YM(),
        AP = PP instanceof rR.g && !RP.useRightHandedSystem ? qR : kR;
      return !!JP.rg.equalsWithEpsilon(AP, XR.e) || (iP.e.Warn(`Cannot collapse node ${PP.name} into parent node ${JP.name} with modified scaling.`), !1)
    }

    function bR(PP) {
      if (PP instanceof Array) {
        const JP = new Float32Array(PP);
        return new Uint8Array(JP.buffer, JP.byteOffset, JP.byteLength)
      }
      return ArrayBuffer.isView(PP) ? new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength) : new Uint8Array(PP)
    }

    function VR(PP, JP) {
      for (const [RP, AP] of Object.entries(PP)) {
        const fP = JP[RP];
        (Array.isArray(AP) && Array.isArray(fP) && ER(AP, fP) || AP === fP) && delete PP[RP]
      }
      return PP
    }

    function ER(PP, JP) {
      return PP.length === JP.length && PP.every(((PP, RP) => PP === JP[RP]))
    }
    const uR = new Map([
      [Int8Array, (PP, JP, RP) => PP.setInt8(JP, RP)],
      [Uint8Array, (PP, JP, RP) => PP.setUint8(JP, RP)],
      [Uint8ClampedArray, (PP, JP, RP) => PP.setUint8(JP, RP)],
      [Int16Array, (PP, JP, RP) => PP.setInt16(JP, RP, !0)],
      [Uint16Array, (PP, JP, RP) => PP.setUint16(JP, RP, !0)],
      [Int32Array, (PP, JP, RP) => PP.setInt32(JP, RP, !0)],
      [Uint32Array, (PP, JP, RP) => PP.setUint32(JP, RP, !0)],
      [Float32Array, (PP, JP, RP) => PP.setFloat32(JP, RP, !0)],
      [Float64Array, (PP, JP, RP) => PP.setFloat64(JP, RP, !0)]
    ]);
    class PA {
      writeTypedArray(PP) {
        this._checkGrowBuffer(PP.byteLength);
        const JP = uR.get(PP.constructor);
        for (let RP = 0; RP < PP.length; RP++) JP(this._dataView, this._byteOffset, PP[RP]), this._byteOffset += PP.BYTES_PER_ELEMENT
      }
      constructor(PP) {
        this._data = new Uint8Array(PP), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(PP) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, PP), this._byteOffset++
      }
      writeInt8(PP) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, PP), this._byteOffset++
      }
      writeInt16(PP) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, PP, !0), this._byteOffset += 2
      }
      writeUInt16(PP) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, PP, !0), this._byteOffset += 2
      }
      writeInt32(PP) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, PP, !0), this._byteOffset += 4
      }
      writeUInt32(PP) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, PP, !0), this._byteOffset += 4
      }
      writeFloat32(PP) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, PP, !0), this._byteOffset += 4
      }
      writeFloat64(PP) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, PP, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(PP) {
        const JP = this.byteOffset + PP;
        if (JP > this._data.byteLength) {
          const PP = new Uint8Array(2 * JP);
          PP.set(this._data), this._data = PP, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function JA(PP) {
      return PP % 4 === 0 ? 4 : PP % 2 === 0 ? 2 : 1
    }
    class RA {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(PP) {
        let JP = 0;
        this._bufferViewToData.forEach((PP => {
          JP += PP.byteLength
        }));
        const RP = new PA(JP),
          AP = Array.from(this._bufferViewToData.keys()).sort(((PP, JP) => JA(JP.byteLength) - JA(PP.byteLength)));
        for (const fP of AP) {
          fP.byteOffset = RP.byteOffset, PP.push(fP);
          const JP = PP.length - 1,
            AP = this.getPropertiesWithBufferView(fP);
          for (const PP of AP) PP.bufferView = JP;
          RP.writeTypedArray(this._bufferViewToData.get(fP)), this._bufferViewToData.delete(fP)
        }
        return RP.getOutputData()
      }
      createBufferView(PP, JP) {
        const RP = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: PP.byteLength,
          byteStride: JP
        };
        return this._bufferViewToData.set(RP, PP), RP
      }
      createAccessor(PP, JP, RP, AP, fP, sP, SP) {
        this._verifyBufferView(PP);
        const GP = {
          bufferView: void 0,
          componentType: RP,
          count: AP,
          type: JP,
          min: sP?.min,
          max: sP?.max,
          normalized: SP,
          byteOffset: fP
        };
        return this.setBufferView(GP, PP), this._accessorToBufferView.set(GP, PP), GP
      }
      setBufferView(PP, JP) {
        this._verifyBufferView(JP);
        this.getPropertiesWithBufferView(JP).push(PP)
      }
      removeBufferView(PP) {
        const JP = this.getPropertiesWithBufferView(PP);
        for (const RP of JP) void 0 !== RP.bufferView && delete RP.bufferView;
        this._bufferViewToData.delete(PP), this._bufferViewToProperties.delete(PP), this._accessorToBufferView.forEach(((JP, RP) => {
          JP === PP && (void 0 !== RP.byteOffset && delete RP.byteOffset, this._accessorToBufferView.delete(RP))
        }))
      }
      getBufferView(PP) {
        const JP = this._accessorToBufferView.get(PP);
        return this._verifyBufferView(JP), JP
      }
      getPropertiesWithBufferView(PP) {
        return this._verifyBufferView(PP), this._bufferViewToProperties.set(PP, this._bufferViewToProperties.get(PP) ?? []), this._bufferViewToProperties.get(PP)
      }
      getData(PP) {
        return this._verifyBufferView(PP), this._bufferViewToData.get(PP)
      }
      _verifyBufferView(PP) {
        if (void 0 === PP || !this._bufferViewToData.has(PP)) throw new Error(`BufferView ${PP} not found in BufferManager.`)
      }
    }
    var AA = RP(44764);
    (0, AA.g)();
    var fA = RP(45002);
    (0, fA.h)();
    var sA = RP(44819),
      SA = RP(45608);
    (0, SA.g)();
    let GA = (() => {
      var PP;
      let JP, RP, AP = [],
        fP = [],
        sP = [],
        SP = [];
      return PP = class {
        get influence() {
          return this._influence
        }
        set influence(PP) {
          if (this._influence === PP) return;
          const JP = this._influence;
          this._influence = PP, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === JP || 0 === PP)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(PP) {
          this._animationPropertiesOverride = PP
        }
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = PP, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new PR.b, this._onDataLayoutChanged = new PR.b, this.id = (0, aP.l)(this, AP, void 0), this.morphTargetManager = ((0, aP.l)(this, fP), (0, aP.l)(this, sP, null)), this._animationPropertiesOverride = ((0, aP.l)(this, SP), null), this.id = PP, this.morphTargetManager = GP, this._scene = RP || zP.b.LastCreatedScene, this.influence = JP, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        SgP(PP) {
          const JP = this.hasPositions;
          this._positions = PP, JP !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(PP) {
          const JP = this.hasNormals;
          this._normals = PP, JP !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(PP) {
          const JP = this.hasTangents;
          this._tangents = PP, JP !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(PP) {
          const JP = this.hasUVs;
          this._uvs = PP, JP !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(PP) {
          const JP = this.hasUV2s;
          this._uv2s = PP, JP !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(PP) {
          const JP = this.hasColors;
          this._colors = PP, JP !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const JP = TJ.d.Clone((() => new PP(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return JP._positions = this._positions, JP._normals = this._normals, JP._tangents = this._tangents, JP._uvs = this._uvs, JP._uv2s = this._uv2s, JP._colors = this._colors, JP
        }
        serialize() {
          const PP = {};
          return PP.name = this.name, PP.influence = this.influence, null != this.id && (PP.id = this.id), PP.uniqueId = this.uniqueId, PP.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (PP.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (PP.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (PP.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (PP.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (PP.colors = Array.prototype.slice.call(this.getColors())), TJ.d.AppendSerializedAnimations(this, PP), PP
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(JP, RP) {
          let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const fP = new PP(JP.name, JP.influence, RP, AP);
          if (fP.SgP(JP.positions), null != JP.id && (fP.id = JP.id), JP.normals && fP.setNormals(JP.normals), JP.tangents && fP.setTangents(JP.tangents), JP.uvs && fP.setUVs(JP.uvs), JP.uv2s && fP.setUV2s(JP.uv2s), JP.colors && fP.setColors(JP.colors), JP.animations) {
            for (let PP = 0; PP < JP.animations.length; PP++) {
              const RP = JP.animations[PP],
                AP = (0, dJ.c)("BABYLON.Animation");
              AP && fP.animations.push(AP.Parse(RP))
            }
            JP.autoAnimate && RP && RP.beginAnimation(fP, JP.autoAnimateFrom, JP.autoAnimateTo, JP.autoAnimateLoop, JP.autoAnimateSpeed || 1)
          }
          return fP
        }
        static FromMesh(JP, RP, AP) {
          RP || (RP = JP.name);
          const fP = new PP(RP, AP, JP.YM(), JP.morphTargetManager);
          return fP.SgP(JP.getVerticesData(qP.k.PositionKind)), JP.isVerticesDataPresent(qP.k.NormalKind) && fP.setNormals(JP.getVerticesData(qP.k.NormalKind)), JP.isVerticesDataPresent(qP.k.TangentKind) && fP.setTangents(JP.getVerticesData(qP.k.TangentKind)), JP.isVerticesDataPresent(qP.k.UVKind) && fP.setUVs(JP.getVerticesData(qP.k.UVKind)), JP.isVerticesDataPresent(qP.k.UV2Kind) && fP.setUV2s(JP.getVerticesData(qP.k.UV2Kind)), JP.isVerticesDataPresent(qP.k.ColorKind) && fP.setColors(JP.getVerticesData(qP.k.ColorKind)), fP
        }
      }, (() => {
        const GP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        JP = [(0, YP.F)()], RP = [(0, YP.F)()], (0, aP.j)(null, null, JP, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: PP => "id" in PP,
            get: PP => PP.id,
            set: (PP, JP) => {
              PP.id = JP
            }
          },
          metadata: GP
        }, AP, fP), (0, aP.j)(null, null, RP, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: PP => "morphTargetManager" in PP,
            get: PP => PP.morphTargetManager,
            set: (PP, JP) => {
              PP.morphTargetManager = JP
            }
          },
          metadata: GP
        }, sP, SP), GP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: GP
        })
      })(), PP
    })();
    var lA, wA = RP(45680),
      IA = RP(44813);
    ! function(PP) {
      PP[PP.INTANGENT = 0] = "INTANGENT", PP[PP.OUTTANGENT = 1] = "OUTTANGENT"
    }(lA || (lA = {}));
    class gA {
      static _IsTransformable(PP) {
        return PP && (PP instanceof gP.c || PP instanceof AA.e || PP instanceof IA.d)
      }
      static _CreateNodeAnimation(PP, JP, RP, AP, sP) {
        if (this._IsTransformable(PP)) {
          const SP = [],
            GP = [],
            lP = JP.getKeys(),
            wP = gA._CalculateMinMaxKeyFrames(lP),
            IP = gA._DeduceInterpolation(lP, RP, AP),
            gP = IP.interpolationType,
            jP = IP.shouldBakeAnimation;
          if (jP ? gA._CreateBakedAnimation(PP, JP, RP, wP.min, wP.max, JP.framePerSecond, sP, SP, GP, wP, AP) : "LINEAR" === gP || "STEP" === gP ? gA._CreateLinearOrStepAnimation(PP, JP, RP, SP, GP, AP) : "CUBICSPLINE" === gP ? gA._CreateCubicSplineAnimation(PP, JP, RP, SP, GP, AP) : gA._CreateBakedAnimation(PP, JP, RP, wP.min, wP.max, JP.framePerSecond, sP, SP, GP, wP, AP), SP.length && GP.length) {
            return {
              inputs: SP,
              outputs: GP,
              samplerInterpolation: gP,
              inputsMin: jP ? wP.min : fP.Tools.FloatRound(wP.min / JP.framePerSecond),
              inputsMax: jP ? wP.max : fP.Tools.FloatRound(wP.max / JP.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(PP) {
        let JP = null,
          RP = "VEC3",
          AP = !1;
        const sP = PP.targetProperty.split(".");
        switch (sP[0]) {
          case "rg":
            JP = "scale";
            break;
          case "position":
            JP = "translation";
            break;
          case "rotation":
            RP = "VEC4", JP = "rotation";
            break;
          case "rotationQuaternion":
            RP = "VEC4", AP = !0, JP = "rotation";
            break;
          case "influence":
            RP = "SCALAR", JP = "weights";
            break;
          default:
            fP.Tools.Error(`Unsupported animatable property ${sP[0]}`)
        }
        return JP ? {
          animationChannelTargetPath: JP,
          dataAccessorType: RP,
          useQuaternion: AP
        } : (fP.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        let gP;
        if (gA._IsTransformable(PP) && PP.animations)
          for (const jP of PP.animations) {
            if (IP && !IP(jP)) continue;
            const fP = gA._DeduceAnimationInfo(jP);
            fP && (gP = {
              name: jP.name,
              samplers: [],
              channels: []
            }, gA._AddAnimation(`${jP.name}`, jP.hasRunningRuntimeAnimations ? JP : gP, PP, jP, fP.dataAccessorType, fP.animationChannelTargetPath, AP, sP, SP, GP, fP.useQuaternion, lP, wP), gP.samplers.length && gP.channels.length && RP.push(gP))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP, IP) {
        let gP;
        if (PP instanceof wA.d) {
          const fP = PP.morphTargetManager;
          if (fP)
            for (let jP = 0; jP < fP.numTargets; ++jP) {
              const vP = fP.getTarget(jP);
              for (const yP of vP.animations) {
                if (IP && !IP(yP)) continue;
                const vP = new SA.c(`${yP.name}`, "influence", yP.framePerSecond, yP.dataType, yP.nP, yP.enableBlending),
                  zP = [],
                  pP = yP.getKeys();
                for (let PP = 0; PP < pP.length; ++PP) {
                  const JP = pP[PP];
                  for (let PP = 0; PP < fP.numTargets; ++PP) PP == jP ? zP.push(JP) : zP.push({
                    frame: JP.frame,
                    value: 0
                  })
                }
                vP.setKeys(zP, !0);
                const xP = gA._DeduceAnimationInfo(vP);
                xP && (gP = {
                  name: vP.name,
                  samplers: [],
                  channels: []
                }, gA._AddAnimation(yP.name, yP.hasRunningRuntimeAnimations ? JP : gP, PP, vP, xP.dataAccessorType, xP.animationChannelTargetPath, AP, sP, SP, GP, xP.useQuaternion, lP, wP, fP.numTargets), gP.samplers.length && gP.channels.length && RP.push(gP))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
        let IP;
        if (PP.animationGroups) {
          const gP = PP.animationGroups;
          for (const jP of gP) {
            const gP = new Map,
              vP = new Map,
              yP = new Set,
              zP = jP.to - jP.from;
            IP = {
              name: jP.name,
              channels: [],
              samplers: []
            };
            for (let JP = 0; JP < jP.targetedAnimations.length; ++JP) {
              const wP = jP.targetedAnimations[JP],
                zP = wP.target,
                pP = wP.animation;
              if (lP && !lP(pP)) continue;
              const xP = GP.has(zP);
              if (this._IsTransformable(zP) || 1 === zP.length && this._IsTransformable(zP[0])) {
                const PP = gA._DeduceAnimationInfo(wP.animation);
                if (PP) {
                  const JP = this._IsTransformable(zP) ? zP : this._IsTransformable(zP[0]) ? zP[0] : null;
                  JP && gA._AddAnimation(`${pP.name}`, IP, JP, pP, PP.dataAccessorType, PP.animationChannelTargetPath, RP, AP, fP, sP, PP.useQuaternion, SP, xP)
                }
              } else if (zP instanceof GA || 1 === zP.length && zP[0] instanceof GA) {
                if (gA._DeduceAnimationInfo(wP.animation)) {
                  const JP = zP instanceof GA ? zP : zP[0];
                  if (JP) {
                    const RP = PP.morphTargetManagers.find((PP => {
                      for (let RP = 0; RP < PP.numTargets; ++RP)
                        if (PP.getTarget(RP) === JP) return !0;
                      return !1
                    }));
                    if (RP) {
                      const AP = PP.meshes.find((PP => PP.morphTargetManager === RP));
                      AP && (gP.has(AP) || gP.set(AP, new Map), gP.get(AP)?.set(JP, pP), yP.add(AP), vP.set(AP, pP))
                    }
                  }
                }
              }
            }
            yP.forEach((PP => {
              const JP = PP.morphTargetManager;
              let GP = null;
              const lP = [],
                wP = vP.get(PP).getKeys(),
                yP = wP.length;
              for (let RP = 0; RP < yP; ++RP)
                for (let AP = 0; AP < JP.numTargets; ++AP) {
                  const fP = JP.getTarget(AP),
                    sP = gP.get(PP);
                  if (sP) {
                    const JP = sP.get(fP);
                    JP ? (GP || (GP = new SA.c(`${jP.name}_${PP.name}_MorphWeightAnimation`, "influence", JP.framePerSecond, SA.c.ANIMATIONTYPE_FLOAT, JP.nP, JP.enableBlending)), lP.push(JP.getKeys()[RP])) : lP.push({
                      frame: jP.from + zP / yP * RP,
                      value: fP.influence,
                      inTangent: wP[0].inTangent ? 0 : void 0,
                      outTangent: wP[0].outTangent ? 0 : void 0
                    })
                  }
                }
              GP.setKeys(lP, !0);
              const pP = gA._DeduceAnimationInfo(GP);
              pP && gA._AddAnimation(`${jP.name}_${PP.name}_MorphWeightAnimation`, IP, PP, GP, pP.dataAccessorType, pP.animationChannelTargetPath, RP, AP, fP, sP, pP.useQuaternion, SP, !1, JP?.numTargets)
            })), IP.channels.length && IP.samplers.length && (wP?.set(jP, JP.length), JP.push(IP))
          }
        }
      }
      static _AddAnimation(PP, JP, RP, fP, sP, SP, GP, lP, wP, IP, gP, jP, vP, yP) {
        const zP = gA._CreateNodeAnimation(RP, fP, SP, gP, jP);
        let pP, xP, LP, HP, ZP, nP;
        if (zP) {
          if (yP) {
            let PP, JP = 0;
            const RP = [];
            for (; zP.inputs.length > 0;) PP = zP.inputs.shift(), JP % yP == 0 && RP.push(PP), JP++;
            zP.inputs = RP
          }
          const PP = GP.get(RP),
            fP = new Float32Array(zP.inputs);
          pP = lP.createBufferView(fP), xP = lP.createAccessor(pP, "SCALAR", 5126, zP.inputs.length, void 0, {
            min: [zP.inputsMin],
            max: [zP.inputsMax]
          }), IP.push(xP), LP = IP.length - 1;
          const wP = new AP.Quaternion,
            gP = new AP.Cy,
            jP = new AP.Cy,
            DP = RP instanceof AA.e,
            TP = dR(sP),
            hP = new Float32Array(zP.outputs.length * TP);
          zP.outputs.forEach((function(PP, JP) {
            let RP = PP;
            switch (SP) {
              case "translation":
                vP && (AP.Cy.FromArrayToRef(PP, 0, jP), QR(jP), jP.toArray(RP));
                break;
              case "rotation":
                4 === PP.length ? AP.Quaternion.FromArrayToRef(PP, 0, wP) : (RP = new Array(4), AP.Cy.FromArrayToRef(PP, 0, gP), AP.Quaternion.FromEulerVectorToRef(gP, wP)), vP && (CR(wP), DP && MR(wP)), wP.toArray(RP)
            }
            hP.set(RP, JP * TP)
          })), pP = lP.createBufferView(hP), xP = lP.createAccessor(pP, sP, 5126, zP.outputs.length), IP.push(xP), HP = IP.length - 1, ZP = {
            interpolation: zP.samplerInterpolation,
            input: LP,
            output: HP
          }, JP.samplers.push(ZP), nP = {
            sampler: JP.samplers.length - 1,
            target: {
              node: PP,
              path: SP
            }
          }, JP.channels.push(nP)
        }
      }
      static _CreateBakedAnimation(PP, JP, RP, sP, SP, GP, lP, wP, IP, gP, jP) {
        let vP;
        const yP = AP.Quaternion.Identity();
        let zP, pP, xP, LP, HP, ZP = null,
          nP = null;
        gP.min = fP.Tools.FloatRound(sP / GP);
        const DP = JP.getKeys();
        for (let AP = 0, TP = DP.length; AP < TP; ++AP) {
          if (pP = DP[AP], AP + 1 < TP)
            if (xP = DP[AP + 1], pP.value.equals && pP.value.equals(xP.value) || pP.value === xP.value) {
              if (0 !== AP) continue;
              HP = pP.frame
            } else HP = xP.frame;
          else {
            if (LP = DP[AP - 1], pP.value.equals && pP.value.equals(LP.value) || pP.value === LP.value) continue;
            HP = SP
          }
          if (HP)
            for (let AP = pP.frame; AP <= HP; AP += lP) {
              if (zP = fP.Tools.FloatRound(AP / GP), zP === ZP) continue;
              ZP = zP, nP = zP;
              const sP = {
                key: 0,
                repeatCount: 0,
                nP: JP.nP
              };
              vP = JP._interpolate(AP, sP), gA._SetInterpolatedValue(PP, vP, zP, JP, RP, yP, wP, IP, jP)
            }
        }
        nP && (gP.max = nP)
      }
      static _ConvertFactorToVector3OrQuaternion(PP, JP, RP, sP, SP) {
        const GP = gA._GetBasePositionRotationOrScale(JP, sP, SP),
          lP = RP.targetProperty.split("."),
          wP = lP ? lP[1] : "",
          IP = SP ? AP.Quaternion.FromArray(GP).normalize() : AP.Cy.FromArray(GP);
        switch (wP) {
          case "x":
          case "y":
          case "z":
            IP[wP] = PP;
            break;
          case "w":
            IP.w = PP;
            break;
          default:
            fP.Tools.Error(`glTFAnimation: Unsupported component name "${wP}"!`)
        }
        return IP
      }
      static _SetInterpolatedValue(PP, JP, RP, fP, sP, SP, GP, lP, wP) {
        let IP;
        GP.push(RP), "weights" !== sP ? (fP.dataType === SA.c.ANIMATIONTYPE_FLOAT && (JP = this._ConvertFactorToVector3OrQuaternion(JP, PP, fP, sP, wP)), "rotation" === sP ? (wP ? SP = JP : (IP = JP, AP.Quaternion.RotationYawPitchRollToRef(IP.y, IP.x, IP.z, SP)), lP.push(SP.sGP())) : (IP = JP, lP.push(IP.sGP()))) : lP.push([JP])
      }
      static _CreateLinearOrStepAnimation(PP, JP, RP, AP, fP, sP) {
        for (const SP of JP.getKeys()) AP.push(SP.frame / JP.framePerSecond), gA._AddKeyframeValue(SP, JP, fP, RP, PP, sP)
      }
      static _CreateCubicSplineAnimation(PP, JP, RP, AP, fP, sP) {
        JP.getKeys().forEach((function(SP) {
          AP.push(SP.frame / JP.framePerSecond), gA._AddSplineTangent(lA.INTANGENT, fP, RP, "CUBICSPLINE", SP, sP), gA._AddKeyframeValue(SP, JP, fP, RP, PP, sP), gA._AddSplineTangent(lA.OUTTANGENT, fP, RP, "CUBICSPLINE", SP, sP)
        }))
      }
      static _GetBasePositionRotationOrScale(PP, JP, RP) {
        let fP;
        if ("rotation" === JP)
          if (RP) {
            fP = (PP.rotationQuaternion ?? AP.Quaternion.Identity()).sGP()
          } else {
            fP = (PP.rotation ?? AP.Cy.Zero()).sGP()
          }
        else if ("translation" === JP) {
          fP = (PP.position ?? AP.Cy.Zero()).sGP()
        } else {
          fP = (PP.rg ?? AP.Cy.One()).sGP()
        }
        return fP
      }
      static _AddKeyframeValue(PP, JP, RP, sP, SP, GP) {
        let lP;
        const wP = JP.dataType;
        if (wP === SA.c.ANIMATIONTYPE_VECTOR3) {
          let JP = PP.value.sGP();
          if ("rotation" === sP) {
            const PP = AP.Cy.FromArray(JP);
            JP = AP.Quaternion.RotationYawPitchRoll(PP.y, PP.x, PP.z).sGP()
          }
          RP.push(JP)
        } else if (wP === SA.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === sP) RP.push([PP.value]);
          else if (lP = this._ConvertFactorToVector3OrQuaternion(PP.value, SP, JP, sP, GP), lP) {
            if ("rotation" === sP) {
              const PP = GP ? lP : AP.Quaternion.RotationYawPitchRoll(lP.y, lP.x, lP.z).normalize();
              RP.push(PP.sGP())
            }
            RP.push(lP.sGP())
          }
        } else wP === SA.c.ANIMATIONTYPE_QUATERNION ? RP.push(PP.value.normalize().sGP()) : fP.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(PP, JP, RP) {
        let AP, fP, sP = !1;
        if ("rotation" === JP && !RP) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let SP = 0, GP = PP.length; SP < GP; ++SP)
          if (fP = PP[SP], fP.inTangent || fP.outTangent)
            if (AP) {
              if ("CUBICSPLINE" !== AP) {
                AP = "LINEAR", sP = !0;
                break
              }
            } else AP = "CUBICSPLINE";
        else if (AP) {
          if ("CUBICSPLINE" === AP || fP.interpolation && 1 === fP.interpolation && "STEP" !== AP) {
            AP = "LINEAR", sP = !0;
            break
          }
        } else AP = fP.interpolation && 1 === fP.interpolation ? "STEP" : "LINEAR";
        return AP || (AP = "LINEAR"), {
          interpolationType: AP,
          shouldBakeAnimation: sP
        }
      }
      static _AddSplineTangent(PP, JP, RP, fP, sP, SP) {
        let GP;
        const lP = PP === lA.INTANGENT ? sP.inTangent : sP.outTangent;
        if ("CUBICSPLINE" === fP) {
          if ("rotation" === RP)
            if (lP)
              if (SP) GP = lP.sGP();
              else {
                const PP = lP;
                GP = AP.Quaternion.RotationYawPitchRoll(PP.y, PP.x, PP.z).sGP()
              }
          else GP = [0, 0, 0, 0];
          else GP = "weights" === RP ? lP ? [lP] : [0] : lP ? lP.sGP() : [0, 0, 0];
          JP.push(GP)
        }
      }
      static _CalculateMinMaxKeyFrames(PP) {
        let JP = 1 / 0,
          RP = -1 / 0;
        return PP.forEach((function(PP) {
          JP = Math.min(JP, PP.frame), RP = Math.max(RP, PP.frame)
        })), {
          min: JP,
          max: RP
        }
      }
    }

    function jA(PP, JP, RP, sP, SP, GP) {
      const lP = {
          attributes: {},
          influence: PP.influence,
          name: PP.name
        },
        wP = JP.geometry;
      if (!wP) return fP.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), lP;
      const gP = GP ? -1 : 1,
        jP = AP.Cy.Zero();
      let vP, yP;
      if (PP.hasPositions) {
        const sP = PP.getPositions(),
          GP = wP.getVerticesData(IP.f.PositionKind);
        if (GP) {
          const PP = new Float32Array(GP.length),
            JP = [1 / 0, 1 / 0, 1 / 0],
            fP = [-1 / 0, -1 / 0, -1 / 0];
          yP = GP.length / 3, vP = 0;
          for (let RP = vP; RP < yP; ++RP) {
            const SP = AP.Cy.FromArray(GP, 3 * RP);
            AP.Cy.FromArray(sP, 3 * RP).subtractToRef(SP, jP), jP.x *= gP, JP[0] = Math.min(JP[0], jP.x), fP[0] = Math.max(fP[0], jP.x), JP[1] = Math.min(JP[1], jP.y), fP[1] = Math.max(fP[1], jP.y), JP[2] = Math.min(JP[2], jP.z), fP[2] = Math.max(fP[2], jP.z), PP[3 * RP] = jP.x, PP[3 * RP + 1] = jP.y, PP[3 * RP + 2] = jP.z
          }
          const wP = RP.createBufferView(PP, 12),
            IP = RP.createAccessor(wP, "VEC3", 5126, sP.length / 3, 0, {
              min: JP,
              max: fP
            });
          SP.push(IP), lP.attributes.POSITION = SP.length - 1
        } else fP.Tools.Warn(`Morph target positions for mesh ${JP.name} were not exported. Mesh does not have position vertex data`)
      }
      if (PP.hasNormals) {
        const sP = PP.getNormals(),
          GP = wP.getVerticesData(IP.f.NormalKind);
        if (GP) {
          const PP = new Float32Array(GP.length);
          yP = GP.length / 3, vP = 0;
          for (let RP = vP; RP < yP; ++RP) {
            const JP = AP.Cy.FromArray(GP, 3 * RP).normalize();
            AP.Cy.FromArray(sP, 3 * RP).normalize().subtractToRef(JP, jP), PP[3 * RP] = jP.x * gP, PP[3 * RP + 1] = jP.y, PP[3 * RP + 2] = jP.z
          }
          const JP = RP.createBufferView(PP, 12),
            fP = RP.createAccessor(JP, "VEC3", 5126, sP.length / 3, 0);
          SP.push(fP), lP.attributes.NORMAL = SP.length - 1
        } else fP.Tools.Warn(`Morph target normals for mesh ${JP.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (PP.hasTangents) {
        const sP = PP.getTangents(),
          GP = wP.getVerticesData(IP.f.TangentKind);
        if (GP) {
          yP = GP.length / 4;
          const PP = new Float32Array(3 * yP);
          vP = 0;
          for (let RP = vP; RP < yP; ++RP) {
            const JP = AP.Cy.FromArray(GP, 4 * RP);
            BR(JP);
            const fP = AP.Cy.FromArray(sP, 3 * RP);
            BR(fP), fP.subtractToRef(JP, jP), PP[3 * RP] = jP.x * gP, PP[3 * RP + 1] = jP.y, PP[3 * RP + 2] = jP.z
          }
          const JP = RP.createBufferView(PP, 12),
            fP = RP.createAccessor(JP, "VEC3", 5126, yP, 0);
          SP.push(fP), lP.attributes.TANGENT = SP.length - 1
        } else fP.Tools.Warn(`Morph target tangents for mesh ${JP.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (PP.hasColors) {
        const sP = PP.getColors(),
          GP = wP.getVerticesData(IP.f.ColorKind),
          gP = wP.getVertexBuffer(IP.f.ColorKind);
        if (GP && gP) {
          const PP = gP.getSize();
          yP = GP.length / PP;
          const JP = new Float32Array(yP * PP);
          vP = 0;
          for (let RP = vP; RP < yP; ++RP)
            if (3 === PP) {
              const fP = AP.Cy.FromArray(GP, RP * PP);
              AP.Cy.FromArray(sP, RP * PP).subtractToRef(fP, jP), JP[3 * RP] = jP.x, JP[3 * RP + 1] = jP.y, JP[3 * RP + 2] = jP.z
            } else if (4 === PP) {
            const fP = new AP.Vector4,
              SP = AP.Vector4.FromArray(GP, RP * PP);
            AP.Vector4.FromArray(sP, RP * PP).subtractToRef(SP, fP), JP[4 * RP] = fP.x, JP[4 * RP + 1] = fP.y, JP[4 * RP + 2] = fP.z, JP[4 * RP + 3] = fP.w
          } else fP.Tools.Warn(`Unsupported number of components for color attribute: ${PP}`);
          const wP = RP.createBufferView(JP, 4 * PP),
            IP = RP.createAccessor(wP, 3 === PP ? "VEC3" : "VEC4", 5126, yP, 0);
          SP.push(IP), lP.attributes.COLOR_0 = SP.length - 1
        } else fP.Tools.Warn(`Morph target colors for mesh ${JP.name} were not exported. Mesh does not have colors vertex data`)
      }
      return lP
    }
    var vA = RP(57628);
    class yA {}
    yA.DEFAULT_COLOR = CP.c.White(), yA.DEFAULT_WIDTH_ATTENUATED = 1, yA.DEFAULT_WIDTH = .1;
    var zA = RP(45603);
    class pA {
      constructor(PP) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = PP
      }
      moveTo(PP, JP) {
        this._currentPath = new zA.g(PP, JP), this._tempPaths.push(this._currentPath)
      }
      lineTo(PP, JP) {
        this._currentPath.addLineTo(PP, JP)
      }
      quadraticCurveTo(PP, JP, RP, AP) {
        this._currentPath.addQuadraticCurveTo(PP, JP, RP, AP, this._resolution)
      }
      bezierCurveTo(PP, JP, RP, AP, fP, sP) {
        this._currentPath.addBezierCurveTo(PP, JP, RP, AP, fP, sP, this._resolution)
      }
      extractHoles() {
        for (const PP of this._tempPaths) PP.area() > 0 ? this._holes.push(PP) : this._paths.push(PP);
        if (!this._paths.length && this._holes.length) {
          const PP = this._holes;
          this._holes = this._paths, this._paths = PP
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

    function xA(PP, JP, RP, AP, fP, sP) {
      const SP = sP.glyphs[PP] || sP.glyphs["?"];
      if (!SP) return null;
      const GP = new pA(fP);
      if (SP.o) {
        const PP = SP.o.split(" ");
        for (let fP = 0, sP = PP.length; fP < sP;) {
          switch (PP[fP++]) {
            case "m": {
              const sP = parseInt(PP[fP++]) * JP + RP,
                SP = parseInt(PP[fP++]) * JP + AP;
              GP.moveTo(sP, SP);
              break
            }
            case "l": {
              const sP = parseInt(PP[fP++]) * JP + RP,
                SP = parseInt(PP[fP++]) * JP + AP;
              GP.lineTo(sP, SP);
              break
            }
            case "q": {
              const sP = parseInt(PP[fP++]) * JP + RP,
                SP = parseInt(PP[fP++]) * JP + AP,
                lP = parseInt(PP[fP++]) * JP + RP,
                wP = parseInt(PP[fP++]) * JP + AP;
              GP.quadraticCurveTo(lP, wP, sP, SP);
              break
            }
            case "b": {
              const sP = parseInt(PP[fP++]) * JP + RP,
                SP = parseInt(PP[fP++]) * JP + AP,
                lP = parseInt(PP[fP++]) * JP + RP,
                wP = parseInt(PP[fP++]) * JP + AP,
                IP = parseInt(PP[fP++]) * JP + RP,
                gP = parseInt(PP[fP++]) * JP + AP;
              GP.bezierCurveTo(lP, wP, IP, gP, sP, SP);
              break
            }
          }
        }
      }
      return GP.extractHoles(), {
        offsetX: SP.ha * JP,
        shapePath: GP
      }
    }

    function LA(PP, JP, RP, AP) {
      const fP = Array.from(PP),
        sP = JP / AP.resolution,
        SP = (AP.boundingBox.yMax - AP.boundingBox.yMin + AP.underlineThickness) * sP,
        GP = [];
      let lP = 0,
        wP = 0;
      for (let IP = 0; IP < fP.length; IP++) {
        const PP = fP[IP];
        if ("\n" === PP) lP = 0, wP -= SP;
        else {
          const JP = xA(PP, sP, lP, wP, RP, AP);
          JP && (lP += JP.offsetX, GP.push(JP.shapePath))
        }
      }
      return GP
    }
    class HA {
      static ConvertPoints(PP, JP) {
        if (PP.length && Array.isArray(PP) && "number" === typeof PP[0]) return [PP];
        if (PP.length && Array.isArray(PP[0]) && "number" === typeof PP[0][0]) return PP;
        if (PP.length && !Array.isArray(PP[0]) && PP[0] instanceof kP.s) {
          const JP = [];
          for (let RP = 0; RP < PP.length; RP++) {
            const AP = PP[RP];
            JP.push(AP.x, AP.y, AP.z)
          }
          return [JP]
        }
        if (PP.length > 0 && Array.isArray(PP[0]) && PP[0].length > 0 && PP[0][0] instanceof kP.s) {
          const JP = [],
            RP = PP;
          for (const PP of RP) JP.push(PP.flatMap((PP => [PP.x, PP.y, PP.z])));
          return JP
        }
        if (PP instanceof Float32Array) {
          if (JP?.floatArrayStride) {
            const RP = [],
              AP = 3 * JP.floatArrayStride;
            for (let JP = 0; JP < PP.length; JP += AP) {
              const fP = new Array(AP);
              for (let RP = 0; RP < AP; RP++) fP[RP] = PP[JP + RP];
              RP.push(fP)
            }
            return RP
          }
          return [Array.from(PP)]
        }
        if (PP.length && PP[0] instanceof Float32Array) {
          const JP = [];
          for (const RP of PP) JP.push(Array.from(RP));
          return JP
        }
        return []
      }
      static OmitZeroLengthPredicate(PP, JP, RP) {
        const AP = [];
        return JP.subtract(PP).lengthSquared() > 0 && AP.push([PP, JP]), RP.subtract(JP).lengthSquared() > 0 && AP.push([JP, RP]), PP.subtract(RP).lengthSquared() > 0 && AP.push([RP, PP]), 0 === AP.length ? null : AP
      }
      static OmitDuplicatesPredicate(PP, JP, RP, AP) {
        const fP = [];
        return HA._SearchInPoints(PP, JP, AP) || fP.push([PP, JP]), HA._SearchInPoints(JP, RP, AP) || fP.push([JP, RP]), HA._SearchInPoints(RP, PP, AP) || fP.push([RP, PP]), 0 === fP.length ? null : fP
      }
      static _SearchInPoints(PP, JP, RP) {
        for (const AP of RP)
          for (let RP = 0; RP < AP.length; RP++)
            if (AP[RP]?.equals(PP) && (AP[RP + 1]?.equals(JP) || AP[RP - 1]?.equals(JP))) return !0;
        return !1
      }
      static MeshesToLines(PP, JP) {
        const RP = [];
        for (let AP = 0; AP < PP.length; AP++) {
          const fP = PP[AP],
            sP = fP.getVerticesData(qP.k.PositionKind),
            SP = fP.SGP();
          if (sP && SP)
            for (let PP = 0, GP = 0; PP < SP.length; PP++) {
              const lP = 3 * SP[GP++],
                wP = 3 * SP[GP++],
                IP = 3 * SP[GP++],
                gP = new kP.s(sP[lP], sP[lP + 1], sP[lP + 2]),
                jP = new kP.s(sP[wP], sP[wP + 1], sP[wP + 2]),
                vP = new kP.s(sP[IP], sP[IP + 1], sP[IP + 2]);
              if (JP) {
                const GP = JP(gP, jP, vP, RP, PP, lP, fP, AP, sP, SP);
                if (GP)
                  for (const PP of GP) RP.push(PP)
              } else RP.push([gP, jP], [jP, vP], [vP, gP])
            }
        }
        return RP
      }
      static ToVector3Array(PP) {
        if (Array.isArray(PP[0])) {
          const JP = [],
            RP = PP;
          for (const PP of RP) {
            const RP = [];
            for (let JP = 0; JP < PP.length; JP += 3) RP.push(new kP.s(PP[JP], PP[JP + 1], PP[JP + 2]));
            JP.push(RP)
          }
          return JP
        }
        const JP = PP,
          RP = [];
        for (let AP = 0; AP < JP.length; AP += 3) RP.push(new kP.s(JP[AP], JP[AP + 1], JP[AP + 2]));
        return RP
      }
      static ToNumberArray(PP) {
        return PP.flatMap((PP => [PP.x, PP.y, PP.z]))
      }
      static GetPointsCountInfo(PP) {
        const JP = new Array(PP.length);
        let RP = 0;
        for (let AP = PP.length; AP--;) JP[AP] = PP[AP].length / 3, RP += JP[AP];
        return {
          total: RP,
          counts: JP
        }
      }
      static GetLineLength(PP) {
        if (0 === PP.length) return 0;
        let JP;
        JP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP;
        const RP = kP.m.Cy[0];
        let AP = 0;
        for (let fP = 0; fP < JP.length - 1; fP++) {
          const PP = JP[fP];
          AP += JP[fP + 1].subtractToRef(PP, RP).length()
        }
        return AP
      }
      static GetLineLengthArray(PP, JP) {
        const RP = JP ? new Float32Array(JP, 0, PP.length / 3) : new Float32Array(PP.length / 3);
        let AP = 0;
        for (let fP = 0, sP = PP.length / 3 - 1; fP < sP; fP++) {
          let JP = PP[3 * fP + 0],
            sP = PP[3 * fP + 1],
            SP = PP[3 * fP + 2];
          JP -= PP[3 * fP + 3], sP -= PP[3 * fP + 4], SP -= PP[3 * fP + 5];
          AP += Math.sqrt(JP * JP + sP * sP + SP * SP), RP[fP + 1] = AP
        }
        return RP
      }
      static SegmentizeSegmentByCount(PP, JP, RP) {
        const AP = [],
          fP = JP.subtract(PP),
          sP = kP.m.Cy[0];
        sP.BRP(RP);
        const SP = kP.m.Cy[1];
        fP.divideToRef(sP, SP);
        let GP = PP.clone();
        AP.push(GP);
        for (let lP = 0; lP < RP; lP++) GP = GP.clone(), AP.push(GP.addInPlace(SP));
        return AP
      }
      static SegmentizeLineBySegmentLength(PP, JP) {
        const RP = PP[0] instanceof kP.s ? HA.GetLineSegments(PP) : "number" === typeof PP[0] ? HA.GetLineSegments(HA.ToVector3Array(PP)) : PP,
          AP = [];
        for (const fP of RP)
          if (fP.length > JP) {
            const PP = HA.SegmentizeSegmentByCount(fP.point1, fP.point2, Math.ceil(fP.length / JP));
            for (const JP of PP) AP.push(JP)
          } else AP.push(fP.point1), AP.push(fP.point2);
        return AP
      }
      static SegmentizeLineBySegmentCount(PP, JP) {
        const RP = "number" === typeof PP[0] ? HA.ToVector3Array(PP) : PP,
          AP = HA.GetLineLength(RP) / JP;
        return HA.SegmentizeLineBySegmentLength(RP, AP)
      }
      static GetLineSegments(PP) {
        const JP = [];
        for (let RP = 0; RP < PP.length - 1; RP++) {
          const AP = PP[RP],
            fP = PP[RP + 1],
            sP = fP.subtract(AP).length();
          JP.push({
            point1: AP,
            point2: fP,
            length: sP
          })
        }
        return JP
      }
      static GetMinMaxSegmentLength(PP) {
        const JP = HA.GetLineSegments(PP).sort((PP => PP.length));
        return {
          min: JP[0].length,
          max: JP[JP.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const fP = JP * RP;
        let sP = 0,
          SP = 0;
        const GP = PP.length;
        for (let wP = 0; wP < GP; wP++) {
          if (fP <= sP + PP[wP].length) {
            SP = wP;
            break
          }
          sP += PP[wP].length
        }
        const lP = (fP - sP) / PP[SP].length;
        return PP[SP].point2.subtractToRef(PP[SP].point1, kP.m.Cy[0]), kP.m.Cy[0].scaleToRef(lP, kP.m.Cy[1]), AP || kP.m.Cy[1].addInPlace(PP[SP].point1), kP.m.Cy[1].clone()
      }
      static GetCircleLinePoints(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP,
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / JP;
        const sP = [];
        for (let SP = 0; SP <= JP; SP++) sP.push(new kP.s(Math.cos(SP * fP) * PP, Math.sin(SP * fP) * AP, RP));
        return sP
      }
      static GetBezierLinePoints(PP, JP, RP, AP) {
        return zA.f.CreateQuadraticBezier(PP, JP, RP, AP).getPoints().flatMap((PP => [PP.x, PP.y, PP.z]))
      }
      static GetArrowCap(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [PP.clone(), PP.add(JP.multiplyByFloats(RP, RP, RP))],
          widths: [AP, fP, sP, SP]
        }
      }
      static GetPointsFromText(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const SP = [],
          GP = LA(PP, JP, RP, AP);
        for (const lP of GP) {
          for (const PP of lP.paths) {
            const JP = [],
              RP = PP.getPoints();
            for (const PP of RP) JP.push(PP.x, PP.y, fP);
            SP.push(JP)
          }
          if (sP)
            for (const PP of lP.holes) {
              const JP = [],
                RP = PP.getPoints();
              for (const PP of RP) JP.push(PP.x, PP.y, fP);
              SP.push(JP)
            }
        }
        return SP
      }
      static Color3toRGBAUint8(PP) {
        const JP = new Uint8Array(4 * PP.length);
        for (let RP = 0, AP = 0; RP < PP.length; RP++) JP[AP++] = 255 * PP[RP].r, JP[AP++] = 255 * PP[RP].g, JP[AP++] = 255 * PP[RP].b, JP[AP++] = 255;
        return JP
      }
      static CreateColorsTexture(PP, JP, RP, AP) {
        const fP = AP.Ky().getCaps().maxTextureSize ?? 1,
          sP = JP.length > fP ? fP : JP.length,
          SP = Math.ceil(JP.length / fP);
        SP > 1 && (JP = [...JP, ...Array(sP * SP - JP.length).fill(JP[0])]);
        const GP = HA.Color3toRGBAUint8(JP),
          lP = new DP.b(GP, sP, SP, IR.c.TEXTUREFORMAT_RGBA, AP, !1, !0, RP);
        return lP.name = PP, lP
      }
      static PrepareEmptyColorsTexture(PP) {
        if (!yA.EmptyColorsTexture) {
          const JP = new Uint8Array(4);
          yA.EmptyColorsTexture = new DP.b(JP, 1, 1, IR.c.TEXTUREFORMAT_RGBA, PP, !1, !1, DP.b.NEAREST_NEAREST), yA.EmptyColorsTexture.name = "grlEmptyColorsTexture", yA.EmptyColorsTexture.PU.addOnce((() => {
            yA.EmptyColorsTexture = null
          }))
        }
        return yA.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        yA.EmptyColorsTexture?.dispose(), yA.EmptyColorsTexture = null
      }
      static BooleanToNumber(PP) {
        return PP ? 1 : 0
      }
    }
    class ZA extends eP.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class nA extends dP.b {
      isCompatible(PP) {
        return !0
      }
      constructor(PP, JP, RP) {
        RP = RP || {
          color: yA.DEFAULT_COLOR
        };
        const AP = new ZA;
        AP.GREASED_LINE_HAS_COLOR = !!RP.color && !RP.useColors, AP.GREASED_LINE_SIZE_ATTENUATION = RP.sizeAttenuation ?? !1, AP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === RP.colorDistributionType, AP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (JP ?? PP.YM()).useRightHandedSystem, AP.GREASED_LINE_CAMERA_FACING = RP.cameraFacing ?? !0, super(PP, nA.GREASED_LINE_MATERIAL_NAME, 200, AP, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = RP?.forceGLSL || nA.ForceGLSL, this._scene = JP ?? PP.YM(), this._engine = this._scene.Ky(), this._cameraFacing = RP.cameraFacing ?? !0, this.visibility = RP.visibility ?? 1, this.useDash = RP.useDash ?? !1, this.dashRatio = RP.dashRatio ?? .5, this.dashOffset = RP.dashOffset ?? 0, this.width = RP.width ? RP.width : RP.sizeAttenuation ? yA.DEFAULT_WIDTH_ATTENUATED : yA.DEFAULT_WIDTH, this._sizeAttenuation = RP.sizeAttenuation ?? !1, this.colorMode = RP.colorMode ?? 0, this._color = RP.color ?? null, this.useColors = RP.useColors ?? !1, this._colorsDistributionType = RP.colorDistributionType ?? 0, this.colorsSampling = RP.colorsSampling ?? DP.b.NEAREST_NEAREST, this._colors = RP.colors ?? null, this.dashCount = RP.dashCount ?? 1, this.resolution = RP.resolution ?? new kP.o(this._engine.getRenderWidth(), this._engine.getRenderHeight()), RP.colorsTexture ? this.colorsTexture = RP.colorsTexture : this._colors ? this.colorsTexture = HA.CreateColorsTexture(`${PP.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? yA.DEFAULT_COLOR, HA.PrepareEmptyColorsTexture(this._scene)), this._engine.PU.add((() => {
          HA.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(PP) {
        PP.push("grl_offsets"), PP.push("grl_widths"), PP.push("grl_colorPointers"), PP.push("grl_counters"), this._cameraFacing ? (PP.push("grl_previousAndSide"), PP.push("grl_nextAndCounters")) : PP.push("grl_slopes")
      }
      getSamplers(PP) {
        PP.push("grl_colors")
      }
      getActiveTextures(PP) {
        this.colorsTexture && PP.push(this.colorsTexture)
      }
      getUniforms() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const JP = [{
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
        return this._cameraFacing && JP.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === PP && JP.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: JP,
          vertex: this._cameraFacing && this._isGLSL(PP) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(PP) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(PP) {
        if (this._cameraFacing) {
          PP.fAP("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || PP.fAP("viewProjection", this._scene.getTransformMatrix());
          const JP = kP.m.Vector4[0];
          JP.x = this._aspect, JP.y = this._resolution.x, JP.z = this._resolution.y, JP.w = this.width, PP.updateVector4("grl_aspect_resolution_lineWidth", JP)
        }
        const JP = kP.m.Vector4[0];
        JP.x = HA.BooleanToNumber(this.useDash), JP.y = this._dashArray, JP.z = this.dashOffset, JP.w = this.dashRatio, PP.updateVector4("grl_dashOptions", JP);
        const RP = kP.m.Vector4[1];
        RP.x = this.colorMode, RP.y = this.visibility, RP.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, RP.w = HA.BooleanToNumber(this.useColors), PP.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", RP), this._color && PP.updateColor3("grl_singleColor", this._color);
        const AP = this.colorsTexture ?? yA.EmptyColorsTexture;
        PP.setTexture("grl_colors", AP), PP.updateFloat2("grl_textureSize", AP?.getSize().width ?? 1, AP?.getSize().height ?? 1)
      }
      prepareDefines(PP, JP, RP) {
        PP.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, PP.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, PP.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, PP.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = JP.useRightHandedSystem, PP.GREASED_LINE_CAMERA_FACING = this._cameraFacing, PP.GREASED_LINE_USE_OFFSETS = !!RP.offsets
      }
      getClassName() {
        return nA.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(JP) ? function(PP, JP) {
          if ("vertex" === PP) {
            const PP = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return JP && (PP["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), PP
          }
          return "fragment" === PP ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(PP, this._cameraFacing) : function(PP, JP) {
          if ("vertex" === PP) {
            const PP = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return JP && (PP["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), PP
          }
          return "fragment" === PP ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(PP, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(PP) {
        this.setColors(PP)
      }
      setColors(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this._colors?.length ?? 0;
        if (this._colors = PP, null !== PP && 0 !== PP.length) {
          if (!JP || RP)
            if (this.colorsTexture && AP === PP.length && !RP) {
              const JP = HA.Color3toRGBAUint8(PP);
              this.colorsTexture.update(JP)
            } else this.colorsTexture?.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this._material.name}-colors-texture`, PP, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(PP) {
        this._dashCount = PP, this._dashArray = 1 / PP
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(PP) {
        this._sizeAttenuation = PP, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(PP) {
        this.setColor(PP)
      }
      setColor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== PP || null !== this._color && null === PP ? (this._color = PP, JP || this.markAllDefinesAsDirty()) : this._color = PP
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(PP) {
        this._colorsDistributionType = PP, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(PP) {
        this._aspect = PP.x / PP.y, this._resolution = PP
      }
      serialize() {
        const PP = super.serialize(),
          JP = {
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
        return this._colors && (JP.colors = this._colors), this._color && (JP.color = this._color), PP.greasedLineMaterialOptions = JP, PP
      }
      parse(PP, JP, RP) {
        super.parse(PP, JP, RP);
        const AP = PP.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), AP.color && this.setColor(AP.color, !0), AP.colorDistributionType && (this.colorsDistributionType = AP.colorDistributionType), AP.colors && (this.colors = AP.colors), AP.colorsSampling && (this.colorsSampling = AP.colorsSampling), AP.colorMode && (this.colorMode = AP.colorMode), AP.useColors && (this.useColors = AP.useColors), AP.visibility && (this.visibility = AP.visibility), AP.useDash && (this.useDash = AP.useDash), AP.dashCount && (this.dashCount = AP.dashCount), AP.dashRatio && (this.dashRatio = AP.dashRatio), AP.dashOffset && (this.dashOffset = AP.dashOffset), AP.width && (this.width = AP.width), AP.sizeAttenuation && (this.sizeAttenuation = AP.sizeAttenuation), AP.resolution && (this.resolution = AP.resolution), this.colors ? this.colorsTexture = HA.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, JP) : HA.PrepareEmptyColorsTexture(JP), this.markAllDefinesAsDirty()
      }
      copyTo(PP) {
        const JP = PP;
        JP.colorsTexture?.dispose(), this._colors && (JP.colorsTexture = HA.CreateColorsTexture(`${JP._material.name}-colors-texture`, this._colors, JP.colorsSampling, this._scene)), JP.setColor(this.color, !0), JP.colorsDistributionType = this.colorsDistributionType, JP.colorsSampling = this.colorsSampling, JP.colorMode = this.colorMode, JP.useColors = this.useColors, JP.visibility = this.visibility, JP.useDash = this.useDash, JP.dashCount = this.dashCount, JP.dashRatio = this.dashRatio, JP.dashOffset = this.dashOffset, JP.width = this.width, JP.sizeAttenuation = this.sizeAttenuation, JP.resolution = this.resolution, JP.markAllDefinesAsDirty()
      }
      _isGLSL(PP) {
        return 0 === PP || this._forceGLSL
      }
    }
    nA.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", nA.ForceGLSL = !1;
    var DA = RP(44955),
      TA = RP(44969),
      hA = RP(42694),
      aA = RP(45017),
      YA = RP(44393);
    class iA extends aA.s {
      constructor(PP, JP, AP) {
        const fP = JP.Ky(),
          sP = fP.isWebGPU && !(AP.forceGLSL || iA.ForceGLSL),
          SP = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        JP.useRightHandedSystem && SP.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const GP = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        AP.cameraFacing ? (SP.push("GREASED_LINE_CAMERA_FACING"), GP.push("grl_previousAndSide", "grl_nextAndCounters")) : (GP.push("grl_slopes"), GP.push("grl_counters"));
        const lP = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (sP || lP.push("world", "viewProjection", "view", "projection"), super(PP, JP, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: sP ? ["Scene", "Mesh"] : void 0,
            attributes: GP,
            uniforms: lP,
            samplers: sP ? [] : ["grlColors"],
            defines: SP,
            extraInitializationsAsync: async () => {
              sP ? await Promise.all([RP.e(696).then((() => RP(68845))), RP.e(753).then((() => RP(68849)))]) : await Promise.all([RP.e(689).then((() => RP(68854))), RP.e(754).then((() => RP(68857)))])
            },
            shaderLanguage: sP ? 1 : 0
          }), this._color = CP.c.White(), this._colorsDistributionType = 0, this._colorsTexture = null, AP = AP || {
            color: yA.DEFAULT_COLOR
          }, this.visibility = AP.visibility ?? 1, this.useDash = AP.useDash ?? !1, this.dashRatio = AP.dashRatio ?? .5, this.dashOffset = AP.dashOffset ?? 0, this.dashCount = AP.dashCount ?? 1, this.width = AP.width ? AP.width : AP.sizeAttenuation && AP.cameraFacing ? yA.DEFAULT_WIDTH_ATTENUATED : yA.DEFAULT_WIDTH, this.sizeAttenuation = AP.sizeAttenuation ?? !1, this.color = AP.color ?? CP.c.White(), this.useColors = AP.useColors ?? !1, this.colorsDistributionType = AP.colorDistributionType ?? 0, this.colorsSampling = AP.colorsSampling ?? DP.b.NEAREST_NEAREST, this.colorMode = AP.colorMode ?? 0, this._colors = AP.colors ?? null, this._cameraFacing = AP.cameraFacing ?? !0, this.resolution = AP.resolution ?? new kP.o(fP.getRenderWidth(), fP.getRenderHeight()), AP.colorsTexture ? this.colorsTexture = AP.colorsTexture : this._colors ? this.colorsTexture = HA.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, JP) : (this._color = this._color ?? yA.DEFAULT_COLOR, this.colorsTexture = HA.PrepareEmptyColorsTexture(JP)), sP) {
          const PP = new YA.e;
          PP.setParameters(), PP.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", PP)
        }
        fP.PU.add((() => {
          HA.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new kP.o(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(PP) {
        this.setColors(PP)
      }
      setColors(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = this._colors?.length ?? 0;
        if (this._colors = PP, null !== PP && 0 !== PP.length) {
          if (!JP || RP)
            if (this._colorsTexture && AP === PP.length && !RP) {
              const JP = HA.Color3toRGBAUint8(PP);
              this._colorsTexture.update(JP)
            } else this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = HA.CreateColorsTexture(`${this.name}-colors-texture`, PP, this.colorsSampling, this.YM())
        } else {
          this._colorsTexture && this._colorsTexture !== yA.EmptyColorsTexture && this._colorsTexture.dispose();
          const PP = this.YM();
          PP && (this.colorsTexture = HA.PrepareEmptyColorsTexture(PP))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(PP) {
        this._colorsTexture = PP, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(PP) {
        this._width = PP, this.setFloat("grlWidth", PP)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(PP) {
        this._useColors = PP, this.setFloat("grlUseColors", HA.BooleanToNumber(PP))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(PP) {
        this._colorsSampling = PP
      }
      get visibility() {
        return this._visibility
      }
      set visibility(PP) {
        this._visibility = PP, this.setFloat("grlVisibility", PP)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(PP) {
        this._useDash = PP, this.setFloat("grlUseDash", HA.BooleanToNumber(PP))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(PP) {
        this._dashOffset = PP, this.setFloat("grlDashOffset", PP)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(PP) {
        this._dashRatio = PP, this.setFloat("grlDashRatio", PP)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(PP) {
        this._dashCount = PP, this._dashArray = 1 / PP, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(PP) {
        this._sizeAttenuation = PP, this.setFloat("grlSizeAttenuation", HA.BooleanToNumber(PP))
      }
      get color() {
        return this._color
      }
      set color(PP) {
        this.setColor(PP)
      }
      setColor(PP) {
        PP = PP ?? yA.DEFAULT_COLOR, this._color = PP, this.setColor3("grlColor", PP)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(PP) {
        this._colorsDistributionType = PP, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(PP) {
        this._colorMode = PP, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(PP) {
        this._resolution = PP, this.setVector2("grlResolution", PP), this.setFloat("grlAspect", PP.x / PP.y)
      }
      serialize() {
        const PP = super.serialize(),
          JP = {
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
        return this._colors && (JP.colors = this._colors), PP.greasedLineMaterialOptions = JP, PP
      }
      parse(PP, JP, RP) {
        const AP = PP.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), AP.color && (this.color = AP.color), AP.colorDistributionType && (this.colorsDistributionType = AP.colorDistributionType), AP.colorsSampling && (this.colorsSampling = AP.colorsSampling), AP.colorMode && (this.colorMode = AP.colorMode), AP.useColors && (this.useColors = AP.useColors), AP.visibility && (this.visibility = AP.visibility), AP.useDash && (this.useDash = AP.useDash), AP.dashCount && (this.dashCount = AP.dashCount), AP.dashRatio && (this.dashRatio = AP.dashRatio), AP.dashOffset && (this.dashOffset = AP.dashOffset), AP.width && (this.width = AP.width), AP.sizeAttenuation && (this.sizeAttenuation = AP.sizeAttenuation), AP.resolution && (this.resolution = AP.resolution), AP.colors ? this.colorsTexture = HA.CreateColorsTexture(`${this.name}-colors-texture`, AP.colors, this.colorsSampling, this.YM()) : this.colorsTexture = HA.PrepareEmptyColorsTexture(JP), this._cameraFacing = AP.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var WA, mA, OA;
    iA.ForceGLSL = !1,
      function(PP) {
        PP[PP.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", PP[PP.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(WA || (WA = {})),
      function(PP) {
        PP[PP.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", PP[PP.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", PP[PP.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(mA || (mA = {})),
      function(PP) {
        PP[PP.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", PP[PP.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", PP[PP.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", PP[PP.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", PP[PP.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(OA || (OA = {}));
    class rA extends DA.c {
      constructor(PP, JP, RP) {
        super(PP, JP, null, null, !1, !1), this.name = PP, this._options = RP, this._lazy = !1, this._updatable = !1, this._engine = JP.Ky(), this._lazy = RP.lazy ?? !1, this._updatable = RP.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = RP.colorPointers ?? [], this._widths = RP.widths ?? new Array(RP.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(PP) {
        let JP = 0;
        for (const AP of this._points) JP += AP.length;
        const RP = JP / 3 * 2 - this._widths.length;
        for (let AP = 0; AP < RP; AP++) this._widths.push(PP)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.Uy && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(PP, JP) {
        for (const RP of PP) this._points.push(RP);
        this._lazy || this.setPoints(this._points, JP)
      }
      dispose(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(PP, JP)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(PP) {
        this._uvs = PP instanceof Float32Array ? PP : new Float32Array(PP), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(PP) {
        this.material instanceof iA && this.material.setDefine("GREASED_LINE_USE_OFFSETS", PP?.length > 0), this._offsets = PP, this._offsetsBuffer ? this._offsetsBuffer.update(PP) : this._createOffsetsBuffer(PP)
      }
      get widths() {
        return this._widths
      }
      set widths(PP) {
        this._widths = PP, this._lazy || this._widthsBuffer && this._widthsBuffer.update(PP)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(PP) {
        this._colorPointers = PP, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(PP)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof iA) return this.material;
        const PP = this.material?.pluginManager?.getPlugin(nA.GREASED_LINE_MATERIAL_NAME);
        return PP || void 0
      }
      get points() {
        const PP = [];
        return hA.b.DeepCopy(this._points, PP), PP
      }
      setPoints(PP, JP) {
        this._points = HA.ConvertPoints(PP, JP?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), JP?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, JP)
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
      serialize(PP) {
        super.serialize(PP), PP.type = this.getClassName(), PP.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new TA.b;
        return JP.positions = this._vertexPositions, JP.indices = this._indices, JP.uvs = this._uvs, PP && (JP.normals = [], TA.b.ComputeNormals(this._vertexPositions, this._indices, JP.normals)), JP.applyToMesh(this, this._options.updatable), JP
      }
      _createOffsetsBuffer(PP) {
        const JP = this._scene.Ky(),
          RP = new qP.c(JP, PP, this._updatable, 3);
        this.setVerticesBuffer(RP.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = RP
      }
    }
    class XA {
      constructor(PP, JP) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = PP, this.wasAddedByNoopNode = JP
      }
      getIndicesAccessor(PP, JP, RP, AP, fP) {
        return this._indicesAccessorMap.get(PP)?.get(JP)?.get(RP)?.get(AP)?.get(fP)
      }
      setIndicesAccessor(PP, JP, RP, AP, fP, sP) {
        let SP = this._indicesAccessorMap.get(PP);
        SP || (SP = new Map, this._indicesAccessorMap.set(PP, SP));
        let GP = SP.get(JP);
        GP || (GP = new Map, SP.set(JP, GP));
        let lP = GP.get(RP);
        lP || (lP = new Map, GP.set(RP, lP));
        let wP = lP.get(AP);
        wP || (wP = new Map, lP.set(AP, wP)), wP.set(fP, sP)
      }
      pushExportedNode(PP) {
        this._exportedNodes.has(PP) || this._exportedNodes.add(PP)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(PP) {
        return this._vertexBufferViewMap.get(PP)
      }
      setVertexBufferView(PP, JP) {
        this._vertexBufferViewMap.set(PP, JP)
      }
      setRemappedBufferView(PP, JP, RP) {
        this._remappedBufferView.set(PP, new Map), this._remappedBufferView.get(PP).set(JP, RP)
      }
      getRemappedBufferView(PP, JP) {
        return this._remappedBufferView.get(PP)?.get(JP)
      }
      getVertexAccessor(PP, JP, RP) {
        return this._vertexAccessorMap.get(PP)?.get(JP)?.get(RP)
      }
      setVertexAccessor(PP, JP, RP, AP) {
        let fP = this._vertexAccessorMap.get(PP);
        fP || (fP = new Map, this._vertexAccessorMap.set(PP, fP));
        let sP = fP.get(JP);
        sP || (sP = new Map, fP.set(JP, sP)), sP.set(RP, AP)
      }
      hasVertexColorAlpha(PP) {
        return this._vertexMapColorAlpha.get(PP) || !1
      }
      setHasVertexColorAlpha(PP, JP) {
        return this._vertexMapColorAlpha.set(PP, JP)
      }
      getMesh(PP) {
        return this._meshMap.get(PP)
      }
      setMesh(PP, JP) {
        this._meshMap.set(PP, JP)
      }
      bindMorphDataToMesh(PP, JP) {
        const RP = this._meshMorphTargetMap.get(PP) || [];
        this._meshMorphTargetMap.set(PP, RP), -1 === RP.indexOf(JP) && RP.push(JP)
      }
      getMorphTargetsFromMesh(PP) {
        return this._meshMorphTargetMap.get(PP)
      }
    }
    class oA {
      _ApplyExtension(PP, JP, RP, AP) {
        if (RP >= JP.length) return Promise.resolve(PP);
        const fP = AP(JP[RP], PP);
        return fP ? fP.then((async PP => PP ? await this._ApplyExtension(PP, JP, RP + 1, AP) : null)) : this._ApplyExtension(PP, JP, RP + 1, AP)
      }
      _ApplyExtensions(PP, JP) {
        const RP = [];
        for (const AP of oA._ExtensionNames) RP.push(this._extensions[AP]);
        return this._ApplyExtension(PP, RP, 0, JP)
      }
      _extensionsPostExportNodeAsync(PP, JP, RP, AP, fP) {
        return this._ApplyExtensions(JP, ((JP, sP) => JP.postExportNodeAsync && JP.postExportNodeAsync(PP, sP, RP, AP, fP, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(PP, JP, RP) {
        return this._ApplyExtensions(JP, ((JP, AP) => JP.postExportMaterialAsync && JP.postExportMaterialAsync(PP, AP, RP)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        return await Promise.all(oA._ExtensionNames.map((async fP => {
          const sP = this._extensions[fP];
          if (sP.postExportMaterialAdditionalTexturesAsync) {
            const fP = await sP.postExportMaterialAdditionalTexturesAsync(PP, JP, RP);
            AP.push(...fP)
          }
        }))), AP
      }
      _extensionsPostExportTextures(PP, JP, RP) {
        for (const AP of oA._ExtensionNames) {
          const fP = this._extensions[AP];
          fP.postExportTexture && fP.postExportTexture(PP, JP, RP)
        }
      }
      _extensionsPostExportMeshPrimitive(PP) {
        for (const JP of oA._ExtensionNames) {
          const RP = this._extensions[JP];
          RP.postExportMeshPrimitive && RP.postExportMeshPrimitive(PP, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const PP of oA._ExtensionNames) {
          const JP = this._extensions[PP];
          JP.preGenerateBinaryAsync && await JP.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(PP) {
        for (const JP of oA._ExtensionNames) {
          const RP = this._extensions[JP];
          RP.enabled && PP(RP)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((PP => {
          var JP, RP, AP;
          PP.wasUsed && ((JP = this._glTF).extensionsUsed || (JP.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(PP.name) && this._glTF.extensionsUsed.push(PP.name), PP.required && ((RP = this._glTF).extensionsRequired || (RP.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(PP.name) && this._glTF.extensionsRequired.push(PP.name)), (AP = this._glTF).extensions || (AP.extensions = {}), PP.onExporting && PP.onExporting())
        }))
      }
      _loadExtensions() {
        for (const PP of oA._ExtensionNames) {
          const JP = oA._ExtensionFactories[PP](this);
          this._extensions[PP] = JP
        }
      }
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zP.b.LastCreatedScene,
          JP = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${yP.c.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new mR(this), this._extensions = {}, this._bufferManager = new RA, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !PP) throw new Error("No scene available to export");
        this._babylonScene = PP, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: PP => PP?.JC?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...JP
        }, this._loadExtensions()
      }
      dispose() {
        for (const PP in this._extensions) {
          this._extensions[PP].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        oA.UnregisterExtension(PP) && fP.Tools.Warn(`Extension with the name ${PP} already exists`), oA._ExtensionFactories[PP] = JP;
        const AP = RP ?? 0;
        oA._ExtensionOrders[PP] = AP;
        let sP = oA._ExtensionNames.length;
        for (let fP = 0; fP < oA._ExtensionNames.length; fP++) {
          const PP = oA._ExtensionNames[fP];
          if (AP < oA._ExtensionOrders[PP]) {
            sP = fP;
            break
          }
        }
        oA._ExtensionNames.splice(sP, 0, PP)
      }
      static UnregisterExtension(PP) {
        if (!oA._ExtensionFactories[PP]) return !1;
        delete oA._ExtensionFactories[PP], delete oA._ExtensionOrders[PP];
        const JP = oA._ExtensionNames.indexOf(PP);
        return -1 !== JP && oA._ExtensionNames.splice(JP, 1), !0
      }
      _generateJSON(PP, JP, RP) {
        const AP = {
          byteLength: PP
        };
        return AP.byteLength && (this._glTF.buffers = [AP]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.Rp = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (AP.uri = JP + ".bin"), RP ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(PP) {
        const JP = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const RP = this._generateJSON(JP.byteLength, PP, !0),
          AP = new Blob([JP], {
            type: "application/octet-stream"
          }),
          fP = PP + ".gltf",
          sP = PP + ".bin",
          SP = new wP;
        if (SP.files[fP] = RP, SP.files[sP] = AP, this._imageData)
          for (const GP in this._imageData) SP.files[GP] = this._imageData[GP];
        return SP
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(PP) {
        const JP = PP % 4;
        return 0 === JP ? JP : 4 - JP
      }
      async generateGLBAsync(PP) {
        this._shouldUseGlb = !0;
        const JP = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const RP = this._generateJSON(JP.byteLength),
          AP = PP + ".glb";
        let fP, sP = RP.length;
        if ("undefined" !== typeof TextEncoder) {
          fP = (new TextEncoder).encode(RP), sP = fP.length
        }
        const SP = this._getPadding(sP),
          GP = this._getPadding(JP.byteLength),
          lP = 28 + sP + SP + JP.byteLength + GP,
          IP = new PA(lP);
        if (IP.writeUInt32(1179937895), IP.writeUInt32(2), IP.writeUInt32(lP), IP.writeUInt32(sP + SP), IP.writeUInt32(1313821514), fP) IP.writeTypedArray(fP);
        else {
          const PP = "_".charCodeAt(0);
          for (let JP = 0; JP < sP; ++JP) {
            const AP = RP.charCodeAt(JP);
            AP != RP.codePointAt(JP) ? IP.writeUInt8(PP) : IP.writeUInt8(AP)
          }
        }
        for (let wP = 0; wP < SP; ++wP) IP.writeUInt8(32);
        IP.writeUInt32(JP.byteLength + GP), IP.writeUInt32(5130562), IP.writeTypedArray(JP);
        for (let wP = 0; wP < GP; ++wP) IP.writeUInt8(0);
        const gP = new wP;
        return gP.files[AP] = new Blob([IP.getOutputData()], {
          type: "application/octet-stream"
        }), gP
      }
      _setNodeTransformation(PP, JP, RP) {
        if (JP.getPivotPoint().equalsWithEpsilon(cR, XR.e) || fP.Tools.Warn("Pivot points are not supported in the glTF serializer"), !JP.position.equalsWithEpsilon(cR, XR.e)) {
          const fP = AP.TmpVectors.Cy[0].Wk(JP.position);
          RP && QR(fP), PP.translation = fP.sGP()
        }
        JP.rg.equalsWithEpsilon(kR, XR.e) || (PP.scale = JP.rg.sGP());
        const sP = JP.rotationQuaternion?.clone() || AP.Quaternion.FromEulerAngles(JP.rotation.x, JP.rotation.y, JP.rotation.z);
        sP.equalsWithEpsilon(FR, XR.e) || (RP && CR(sP), PP.rotation = sP.normalize().sGP())
      }
      _setCameraTransformation(PP, JP, RP) {
        const fP = AP.TmpVectors.Cy[0],
          sP = AP.TmpVectors.Quaternion[0],
          SP = JP.getWorldMatrix();
        if (JP.parent) {
          const PP = JP.parent.getWorldMatrix().invertToRef(AP.TmpVectors.Matrix[0]);
          SP.multiplyToRef(PP, AP.TmpVectors.Matrix[1]).decompose(void 0, sP, fP)
        } else SP.decompose(void 0, sP, fP);
        fP.equalsWithEpsilon(cR, XR.e) || (RP && QR(fP), PP.translation = fP.sGP()), RP && CR(sP), this._babylonScene.useRightHandedSystem || MR(sP), sP.equalsWithEpsilon(FR, XR.e) || (PP.rotation = sP.sGP())
      }
      _listAvailableCameras() {
        for (const PP of this._babylonScene.cameras) {
          const JP = {
            type: PP.mode === AA.e.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (PP.name && (JP.name = PP.name), "perspective" === JP.type) JP.perspective = {
            aspectRatio: PP.Ky().getAspectRatio(PP),
            yfov: PP.fovMode === AA.e.FOVMODE_VERTICAL_FIXED ? PP.fov : PP.fov * PP.Ky().getAspectRatio(PP),
            znear: PP.minZ,
            zfar: PP.maxZ
          };
          else if ("orthographic" === JP.type) {
            const RP = PP.orthoLeft && PP.orthoRight ? .5 * (PP.orthoRight - PP.orthoLeft) : .5 * PP.Ky().getRenderWidth(),
              AP = PP.orthoBottom && PP.orthoTop ? .5 * (PP.orthoTop - PP.orthoBottom) : .5 * PP.Ky().getRenderHeight();
            JP.orthographic = {
              xmag: RP,
              ymag: AP,
              znear: PP.minZ,
              zfar: PP.maxZ
            }
          }
          this._camerasMap.set(PP, JP)
        }
      }
      _exportAndAssignCameras() {
        const PP = Array.from(this._camerasMap.values());
        for (const JP of PP) {
          const PP = this._nodesCameraMap.get(JP);
          if (void 0 !== PP) {
            this._cameras.push(JP);
            for (const JP of PP) JP.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const PP of this._babylonScene.skeletons) {
          if (PP.bones.length <= 0) continue;
          const JP = {
            joints: []
          };
          this._skinMap.set(PP, JP)
        }
      }
      _exportAndAssignSkeletons(PP) {
        for (const RP of this._babylonScene.skeletons) {
          if (RP.bones.length <= 0) continue;
          const sP = this._skinMap.get(RP);
          if (void 0 == sP) continue;
          const SP = {};
          let GP = -1;
          for (let PP = 0; PP < RP.bones.length; ++PP) {
            const JP = RP.bones[PP],
              AP = JP.getIndex() ?? PP; - 1 !== AP && (SP[AP] = JP, AP > GP && (GP = AP))
          }
          const lP = [];
          for (let RP = 0; RP <= GP; ++RP) {
            const GP = SP[RP],
              wP = GP.getTransformNode(),
              IP = wP ? this._nodeMap.get(wP) : void 0;
            if (void 0 === IP) {
              fP.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            sP.joints.push(IP);
            const gP = GP.getAbsoluteInverseBindMatrix().clone();
            PP.has(wP) && (JP = gP, oR.invertToRef(AP.TmpVectors.Matrix[0]).multiplyToRef(JP, JP).multiplyToRef(oR, JP)), lP.push(gP)
          }
          const wP = this._nodesSkinMap.get(sP);
          if (sP.joints.length > 0 && void 0 !== wP) {
            const PP = new Float32Array(16 * lP.length);
            lP.forEach(((JP, RP) => {
              PP.set(JP.m, 16 * RP)
            }));
            const JP = this._bufferManager.createBufferView(PP);
            this._accessors.push(this._bufferManager.createAccessor(JP, "MAT4", 5126, lP.length)), sP.inverseBindMatrices = this._accessors.length - 1, this._skins.push(sP);
            const RP = this._skins.length - 1;
            for (const AP of wP) AP.skin = RP
          }
        }
        var JP
      }
      async _exportSceneAsync() {
        const PP = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const JP = this._options.metadataSelector(this._babylonScene.metadata);
          JP && (PP.extras = JP)
        }
        const JP = new Array,
          RP = new Array,
          AP = new Array,
          fP = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let sP;
        if (fP && !this._options.includeCoordinateSystemConversionNodes)
          for (const wP of this._babylonScene.animationGroups)
            for (const PP of wP.targetedAnimations) {
              const JP = PP.target;
              JP instanceof gP.c && !JP.parent && (sP ?? (sP = new Set)).add(JP)
            }
        for (const wP of this._babylonScene.rootNodes) {
          const PP = wP.animations,
            SP = !!PP && PP.length > 0 || sP?.has(wP);
          fP && !this._options.includeCoordinateSystemConversionNodes && NR(wP, this._babylonScene.useRightHandedSystem) && !SP ? AP.push(...wP.getChildren()) : this._babylonScene.useRightHandedSystem ? JP.push(wP) : RP.push(wP)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const SP = new XA(!0, !1);
        PP.nodes.push(...await this._exportNodesAsync(RP, SP));
        const GP = new XA(!1, !1);
        PP.nodes.push(...await this._exportNodesAsync(JP, GP));
        const lP = new XA(!1, !0);
        PP.nodes.push(...await this._exportNodesAsync(AP, lP)), PP.nodes.length && this._scenes.push(PP), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(SP.getNodesSet()), this._babylonScene.animationGroups.length && gA._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, SP.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(PP) {
        return this._nodeMap.get(PP)
      }
      _getAnimationIndex(PP) {
        return this._animationGroupMap.get(PP)
      }
      _getCameraIndex(PP) {
        const JP = this._camerasMap.get(PP);
        if (!JP) return;
        const RP = this._cameras.indexOf(JP);
        return RP >= 0 ? RP : void 0
      }
      _getMaterialIndex(PP) {
        return this._materialMap.get(PP)
      }
      _getRootIndex(PP, JP) {
        switch (PP) {
          case "nodes":
            return this._getNodeIndex(JP);
          case "animations":
            return this._getAnimationIndex(JP);
          case "cameras":
            return this._getCameraIndex(JP);
          case "materials":
            return this._getMaterialIndex(JP);
          case "meshes": {
            const PP = this._getNodeIndex(JP);
            return void 0 === PP ? void 0 : this._nodes[PP]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(JP)?.index;
          case "images": {
            const PP = this._materialExporter.getTextureInfo(JP)?.index;
            if (void 0 === PP) return;
            const RP = this._textures[PP];
            for (const JP of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const PP = RP?.extensions?.[JP]?.source;
              if ("number" === typeof PP) return PP
            }
            return RP?.source
          }
          case "samplers": {
            const PP = this._materialExporter.getTextureInfo(JP)?.index;
            return void 0 === PP ? void 0 : this._textures[PP]?.sampler
          }
          case "skins": {
            const PP = this._skinMap.get(JP),
              RP = PP ? this._skins.indexOf(PP) : -1;
            return RP >= 0 ? RP : void 0
          }
          case "scenes":
            return JP === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(PP, JP, RP) {
        const AP = this._nodes[PP];
        if (!AP) throw new Error(`Cannot write ${JP}: glTF node ${PP} does not exist.`);
        AP.extensions || (AP.extensions = {}), AP.extensions[JP] = RP
      }
      _shouldExportNode(PP) {
        let JP = this._shouldExportNodeMap.get(PP);
        return void 0 === JP && (JP = this._options.shouldExportNode(PP), this._shouldExportNodeMap.set(PP, JP)), JP
      }
      async _exportNodesAsync(PP, JP) {
        const RP = new Array;
        this._exportBuffers(PP, JP);
        for (const AP of PP) await this._exportNodeAsync(AP, RP, JP);
        return RP
      }
      _collectBuffers(PP, JP, RP, AP, fP) {
        if (this._shouldExportNode(PP) && PP instanceof jP.e && PP.geometry) {
          const sP = PP.geometry.getVertexBuffers();
          if (sP)
            for (const AP in sP) {
              if (!KR(AP)) continue;
              const SP = sP[AP];
              fP.setHasVertexColorAlpha(SP, PP.hasVertexAlpha);
              const GP = SP._buffer,
                lP = JP.get(GP) || [];
              JP.set(GP, lP), -1 === lP.indexOf(SP) && lP.push(SP);
              const wP = RP.get(SP) || [];
              RP.set(SP, wP), -1 === wP.indexOf(PP) && wP.push(PP)
            }
          const SP = PP.morphTargetManager;
          if (SP)
            for (let JP = 0; JP < SP.numTargets; JP++) {
              const RP = SP.getTarget(JP),
                fP = AP.get(RP) || [];
              AP.set(RP, fP), -1 === fP.indexOf(PP) && fP.push(PP)
            }
        }
        for (const sP of PP.getChildren()) this._collectBuffers(sP, JP, RP, AP, fP)
      }
      _exportBuffers(PP, JP) {
        const RP = new Map,
          AP = new Map,
          fP = new Map;
        for (const GP of PP) this._collectBuffers(GP, RP, AP, fP, JP);
        const sP = Array.from(RP.keys());
        for (const GP of sP) {
          const PP = GP.getData();
          if (!PP) throw new Error("Buffer data is not available");
          const fP = RP.get(GP);
          if (!fP) continue;
          const sP = fP[0].byteStride;
          if (fP.some((PP => PP.byteStride !== sP))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const SP = bR(PP).slice();
          for (const JP of fP) {
            const PP = AP.get(JP),
              {
                byteOffset: RP,
                byteStride: fP,
                componentCount: sP,
                type: GP,
                count: lP,
                normalized: wP,
                kind: gP
              } = eR(JP, PP);
            switch (gP) {
              case IP.f.NormalKind:
              case IP.f.TangentKind:
                (0, OR.m)(SP, RP, fP, sP, GP, lP, wP, (PP => {
                  const JP = Math.sqrt(PP[0] * PP[0] + PP[1] * PP[1] + PP[2] * PP[2]);
                  if (JP > 0) {
                    const RP = 1 / JP;
                    PP[0] *= RP, PP[1] *= RP, PP[2] *= RP
                  }
                }));
                break;
              case IP.f.ColorKind: {
                const JP = PP.filter((PP => PP.material instanceof sA.StandardMaterial || null == PP.material)).length;
                if (0 == JP) break;
                if (JP != PP.length) {
                  iP.e.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                GP == IP.f.UNSIGNED_BYTE && iP.e.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const AP = new pP.Color3,
                  gP = new pP.c,
                  jP = this._babylonScene.Ky().useExactSrgbConversions;
                (0, OR.m)(SP, RP, fP, sP, GP, lP, wP, (PP => {
                  3 === PP.length ? (AP.gg(PP, 0), AP.toLinearSpaceToRef(AP, jP), AP.toArray(PP, 0)) : (gP.gg(PP, 0), gP.toLinearSpaceToRef(gP, jP), gP.toArray(PP, 0))
                }))
              }
            }
          }
          if (JP.convertToRightHanded) {
            for (const PP of fP) {
              const JP = AP.get(PP),
                {
                  byteOffset: RP,
                  byteStride: fP,
                  componentCount: sP,
                  type: GP,
                  count: lP,
                  normalized: wP,
                  kind: gP
                } = eR(PP, JP);
              switch (gP) {
                case IP.f.PositionKind:
                case IP.f.NormalKind:
                case IP.f.TangentKind:
                  (0, OR.m)(SP, RP, fP, sP, GP, lP, wP, (PP => {
                    PP[0] = -PP[0]
                  }))
              }
            }
            JP.convertedToRightHandedBuffers.set(GP, SP)
          }
          const lP = this._bufferManager.createBufferView(SP, sP);
          JP.setVertexBufferView(GP, lP);
          const wP = new Map;
          for (const JP of fP) {
            const PP = AP.get(JP),
              {
                kind: RP,
                totalVertices: fP
              } = eR(JP, PP);
            switch (RP) {
              case IP.f.MatricesIndicesKind:
              case IP.f.MatricesIndicesExtraKind:
                if (JP.type == IP.f.FLOAT) {
                  const PP = JP.getFloatData(fP);
                  null !== PP && wP.set(JP, PP)
                }
            }
          }
          0 !== wP.size && iP.e.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const gP = Array.from(wP.keys());
          for (const RP of gP) {
            const PP = wP.get(RP);
            if (!PP) continue;
            const AP = PP.some((PP => PP >= 256)),
              fP = new(AP ? Uint16Array : Uint8Array)(PP.length);
            for (let JP = 0; JP < PP.length; JP++) fP[JP] = PP[JP];
            const sP = this._bufferManager.createBufferView(fP, 4 * (AP ? 2 : 1));
            JP.setRemappedBufferView(GP, RP, sP)
          }
        }
        const SP = Array.from(fP.keys());
        for (const GP of SP) {
          const PP = fP.get(GP);
          if (!PP) continue;
          const RP = jA(GP, PP[0], this._bufferManager, this._bufferViews, this._accessors, JP.convertToRightHanded);
          for (const AP of PP) JP.bindMorphDataToMesh(AP, RP)
        }
      }
      async _exportNodeAsync(PP, JP, RP) {
        let AP = this._nodeMap.get(PP);
        if (void 0 !== AP) return void(JP.includes(AP) || JP.push(AP));
        const fP = await this._createNodeAsync(PP, RP);
        if (fP) {
          AP = this._nodes.length, this._nodes.push(fP), this._nodeMap.set(PP, AP), RP.pushExportedNode(PP), JP.push(AP);
          const sP = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            SP = [];
          this._babylonScene.animationGroups.length || (gA._CreateMorphTargetAnimationFromMorphTargetAnimations(PP, sP, SP, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, RP.convertToRightHanded, this._options.shouldExportAnimation), PP.animations.length && gA._CreateNodeAnimationFromNodeAnimations(PP, sP, SP, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, RP.convertToRightHanded, this._options.shouldExportAnimation)), sP.channels.length && sP.samplers.length && this._animations.push(sP), SP.forEach((PP => {
            PP.channels.length && PP.samplers.length && this._animations.push(PP)
          }))
        }
        const sP = fP ? [] : JP;
        for (const SP of PP.getChildren()) await this._exportNodeAsync(SP, sP, RP);
        fP && sP.length && (fP.children = sP)
      }
      async _createNodeAsync(PP, JP) {
        if (!this._shouldExportNode(PP)) return null;
        const RP = {};
        if (PP.name && (RP.name = PP.name), PP.metadata) {
          const JP = this._options.metadataSelector(PP.metadata);
          JP && (RP.extras = JP)
        }
        if (PP instanceof gP.c && (this._setNodeTransformation(RP, PP, JP.convertToRightHanded), PP instanceof jP.e)) {
          const AP = PP instanceof vP.d ? PP.uIP : PP;
          if (AP.wW && AP.wW.length > 0 && (RP.mesh = await this._exportMeshAsync(AP, JP)), PP.skeleton) {
            const JP = this._skinMap.get(PP.skeleton);
            void 0 !== JP && (void 0 === this._nodesSkinMap.get(JP) && this._nodesSkinMap.set(JP, []), this._nodesSkinMap.get(JP)?.push(RP))
          }
        }
        if (PP instanceof rR.g) {
          const AP = this._camerasMap.get(PP);
          if (AP) {
            void 0 === this._nodesCameraMap.get(AP) && this._nodesCameraMap.set(AP, []), this._setCameraTransformation(RP, PP, JP.convertToRightHanded);
            const fP = PP.parent;
            if (null !== fP && tR(PP, fP)) {
              const PP = this._nodeMap.get(fP);
              if (void 0 !== PP) {
                const JP = this._nodes[PP];
                return UR(RP, JP), this._nodesCameraMap.get(AP)?.push(JP), null
              }
            }
            this._nodesCameraMap.get(AP)?.push(RP)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", RP, PP, this._nodeMap, JP.convertToRightHanded) ? RP : (iP.e.Warn(`Not exporting node ${PP.name}`), null)
      }
      _exportIndices(PP, JP, RP, AP, fP, SP, GP, lP, wP) {
        let IP = null;
        wP.mode = function(PP) {
          switch (PP) {
            case sP.c.TriangleFillMode:
              return 4;
            case sP.c.TriangleStripDrawMode:
              return 5;
            case sP.c.TriangleFanDrawMode:
              return 6;
            case sP.c.PointListDrawMode:
            case sP.c.PointFillMode:
              return 0;
            case sP.c.LineLoopDrawMode:
              return 2;
            case sP.c.LineListDrawMode:
              return 1;
            case sP.c.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${PP}`)
        }(SP);
        const gP = GP !== sP.c.CounterClockWiseSideOrientation && function(PP) {
          switch (PP) {
            case sP.c.TriangleFillMode:
            case sP.c.TriangleStripDrawMode:
            case sP.c.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(SP);
        if (gP) {
          if (SP === sP.c.TriangleStripDrawMode || SP === sP.c.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const GP = JP ? new Uint32Array(AP) : new Uint16Array(AP);
          if (PP)
            for (let JP = 0; JP + 2 < AP; JP += 3) GP[JP] = PP[RP + JP] + fP, GP[JP + 1] = PP[RP + JP + 2] + fP, GP[JP + 2] = PP[RP + JP + 1] + fP;
          else
            for (let PP = 0; PP + 2 < AP; PP += 3) GP[PP] = PP, GP[PP + 1] = PP + 2, GP[PP + 2] = PP + 1;
          IP = GP
        } else if (PP && 0 !== fP) {
          const sP = JP ? new Uint32Array(AP) : new Uint16Array(AP);
          for (let JP = 0; JP < AP; JP++) sP[JP] = PP[RP + JP] + fP;
          IP = sP
        } else PP && (IP = function(PP, JP, RP, AP) {
          let fP = PP;
          return 0 === JP && RP === PP.length || (fP = Array.isArray(PP) ? PP.slice(JP, JP + RP) : PP.subarray(JP, JP + RP)), fP instanceof Int32Array ? new Uint32Array(fP.buffer, fP.byteOffset, fP.length) : Array.isArray(fP) ? AP ? new Uint32Array(fP) : new Uint16Array(fP) : fP
        }(PP, RP, AP, JP));
        if (IP) {
          let sP = lP.getIndicesAccessor(PP, RP, AP, fP, gP);
          if (void 0 === sP) {
            const SP = this._bufferManager.createBufferView(IP),
              GP = JP ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(SP, "SCALAR", GP, AP, 0)), sP = this._accessors.length - 1, lP.setIndicesAccessor(PP, RP, AP, fP, gP, sP)
          }
          wP.indices = sP
        }
      }
      _exportVertexBuffer(PP, JP, RP, AP, fP, sP) {
        const SP = PP.getKind();
        if (!KR(SP)) return;
        if (SP.startsWith("uv") && !this._options.exportUnusedUVs && (!JP || !this._materialNeedsUVsSet.has(JP))) return;
        let GP = fP.getVertexAccessor(PP, RP, AP);
        if (void 0 === GP) {
          const JP = fP.convertedToRightHandedBuffers.get(PP._buffer) || PP._buffer.getData(),
            sP = SP === IP.f.PositionKind ? function(PP, JP, RP, AP) {
              const {
                byteOffset: fP,
                byteStride: sP,
                type: SP,
                normalized: GP
              } = JP, lP = JP.getSize(), wP = new Array(lP).fill(1 / 0), IP = new Array(lP).fill(-1 / 0);
              return (0, OR.m)(PP, fP + RP * sP, sP, lP, SP, AP * lP, GP, (PP => {
                for (let JP = 0; JP < lP; JP++) wP[JP] = Math.min(wP[JP], PP[JP]), IP[JP] = Math.max(IP[JP], PP[JP])
              })), {
                min: wP,
                max: IP
              }
            }(JP, PP, RP, AP) : void 0,
            lP = (SP === IP.f.MatricesIndicesKind || SP === IP.f.MatricesIndicesExtraKind) && PP.type === IP.f.FLOAT,
            wP = lP ? IP.f.UNSIGNED_BYTE : PP.type,
            gP = lP ? void 0 : PP.normalized,
            jP = lP ? fP.getRemappedBufferView(PP._buffer, PP) : fP.getVertexBufferView(PP._buffer),
            vP = PP.byteOffset + RP * PP.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(jP, function(PP, JP) {
            if (PP == IP.f.ColorKind) return JP ? "VEC4" : "VEC3";
            switch (PP) {
              case IP.f.PositionKind:
              case IP.f.NormalKind:
                return "VEC3";
              case IP.f.TangentKind:
              case IP.f.MatricesIndicesKind:
              case IP.f.MatricesIndicesExtraKind:
              case IP.f.MatricesWeightsKind:
              case IP.f.MatricesWeightsExtraKind:
                return "VEC4";
              case IP.f.UVKind:
              case IP.f.UV2Kind:
              case IP.f.UV3Kind:
              case IP.f.UV4Kind:
              case IP.f.UV5Kind:
              case IP.f.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${PP}`)
          }(SP, fP.hasVertexColorAlpha(PP)), wP, AP, vP, sP, gP)), GP = this._accessors.length - 1, fP.setVertexAccessor(PP, RP, AP, GP)
        }
        sP.attributes[function(PP) {
          switch (PP) {
            case IP.f.PositionKind:
              return "POSITION";
            case IP.f.NormalKind:
              return "NORMAL";
            case IP.f.TangentKind:
              return "TANGENT";
            case IP.f.ColorKind:
              return "COLOR_0";
            case IP.f.UVKind:
              return "TEXCOORD_0";
            case IP.f.UV2Kind:
              return "TEXCOORD_1";
            case IP.f.UV3Kind:
              return "TEXCOORD_2";
            case IP.f.UV4Kind:
              return "TEXCOORD_3";
            case IP.f.UV5Kind:
              return "TEXCOORD_4";
            case IP.f.UV6Kind:
              return "TEXCOORD_5";
            case IP.f.MatricesIndicesKind:
              return "JOINTS_0";
            case IP.f.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case IP.f.MatricesWeightsKind:
              return "WEIGHTS_0";
            case IP.f.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${PP}`)
        }(SP)] = GP
      }
      async _exportMaterialAsync(PP, JP, RP, AP) {
        let fP = this._materialMap.get(PP);
        if (void 0 === fP) {
          const AP = JP && Object.keys(JP).some((PP => PP.startsWith("uv")));
          if ((PP = PP instanceof fA.d ? PP.xAP[RP.materialIndex] : PP) instanceof DJ) fP = await this._materialExporter.exportPBRMaterialAsync(PP, AP);
          else if (PP instanceof sA.StandardMaterial) fP = await this._materialExporter.exportStandardMaterialAsync(PP, AP);
          else {
            if (!(PP instanceof EJ)) return void iP.e.Warn(`Unsupported material '${PP.name}' with type ${PP.getClassName()}`);
            fP = await this._materialExporter.exportOpenPBRMaterialAsync(PP, AP)
          }
          this._materialMap.set(PP, fP)
        }
        AP.material = fP
      }
      async _exportMeshAsync(PP, JP) {
        let RP = JP.getMesh(PP);
        if (void 0 !== RP) return RP;
        const AP = {
          primitives: []
        };
        RP = this._meshes.length, this._meshes.push(AP), JP.setMesh(PP, RP);
        const fP = PP.isUnIndexed ? null : PP.SGP(),
          SP = PP.geometry?.getVertexBuffers(),
          GP = JP.getMorphTargetsFromMesh(PP),
          lP = PP instanceof vA.c,
          wP = PP instanceof rA,
          IP = PP.wW;
        if (SP && IP && IP.length > 0)
          for (const gP of IP) {
            const RP = {
                attributes: {}
              },
              IP = gP.ty() || this._babylonScene.defaultMaterial;
            if (wP) {
              const JP = {
                  name: IP.name
                },
                AP = PP,
                fP = pP.Color3.White(),
                sP = AP.material?.alpha ?? 1,
                SP = AP.greasedLineMaterial?.color ?? fP;
              (!SP.equalsWithEpsilon(fP, XR.e) || sP < 1) && (JP.pbrMetallicRoughness = {
                baseColorFactor: [...SP.sGP(), sP]
              }), this._materials.push(JP), RP.material = this._materials.length - 1
            } else if (lP) {
              const JP = {
                  name: IP.name
                },
                AP = PP;
              (!AP.color.equalsWithEpsilon(pP.Color3.White(), XR.e) || AP.alpha < 1) && (JP.pbrMetallicRoughness = {
                baseColorFactor: [...AP.color.sGP(), AP.alpha]
              }), this._materials.push(JP), RP.material = this._materials.length - 1
            } else await this._exportMaterialAsync(IP, SP, gP, RP);
            const jP = lP || wP ? sP.c.LineListDrawMode : PP.overrideRenderingFillMode ?? IP.fillMode;
            let vP = IP._getEffectiveOrientation(PP);
            JP.wasAddedByNoopNode && !PP.YM().useRightHandedSystem && (vP = vP === sP.c.ClockWiseSideOrientation ? sP.c.CounterClockWiseSideOrientation : sP.c.ClockWiseSideOrientation), this._exportIndices(fP, fP ? (0, OR.e)(fP, gP.indexCount, gP.indexStart, gP.verticesStart) : gP.verticesCount > 65535, fP ? gP.indexStart : gP.verticesStart, fP ? gP.indexCount : gP.verticesCount, -gP.verticesStart, jP, vP, JP, RP);
            for (const PP of Object.values(SP)) this._exportVertexBuffer(PP, IP, gP.verticesStart, gP.verticesCount, JP, RP);
            if (GP) {
              RP.targets = [];
              for (const PP of GP) RP.targets.push(PP.attributes)
            }
            AP.primitives.push(RP), this._extensionsPostExportMeshPrimitive(RP)
          }
        if (GP) {
          AP.weights = [], AP.extras || (AP.extras = {}), AP.extras.targetNames = [];
          for (const PP of GP) AP.weights.push(PP.influence), AP.extras.targetNames.push(PP.name)
        }
        return RP
      }
    }
    oA._ExtensionNames = new Array, oA._ExtensionFactories = {}, oA._ExtensionOrders = {};
    class NA {
      static async GLTFAsync(PP, JP, RP) {
        RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
        const AP = new oA(PP, RP),
          fP = await AP.generateGLTFAsync(JP.replace(/\.[^/.]+$/, ""));
        return AP.dispose(), fP
      }
      static async GLBAsync(PP, JP, RP) {
        RP && RP.exportWithoutWaitingForScene || await PP.whenReadyAsync();
        const AP = new oA(PP, RP),
          fP = await AP.generateGLBAsync(JP.replace(/\.[^/.]+$/, ""));
        return AP.dispose(), fP
      }
    }
    const cA = "EXT_mesh_gpu_instancing";

    function FA(PP, JP) {
      const RP = new Float32Array(3 * JP);
      for (let AP = 0; AP < JP; AP++) RP[3 * AP + 0] = PP[4 * AP + 0], RP[3 * AP + 1] = PP[4 * AP + 1], RP[3 * AP + 2] = PP[4 * AP + 2];
      return RP
    }
    class kA {
      constructor(PP) {
        this.name = cA, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(PP, JP, RP, AP, fP, sP) {
        return await new Promise((PP => {
          if (JP && RP instanceof DA.c && RP.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const PP = kP.s.Zero(),
              AP = kP.g.Identity(),
              SP = kP.s.One(),
              GP = RP.thinInstanceGetWorldMatrices(),
              lP = kP.m.Cy[2],
              wP = kP.m.Quaternion[1],
              IP = kP.m.Cy[3];
            let gP = !1,
              jP = !1,
              vP = !1;
            const yP = new Float32Array(3 * RP.bRP),
              zP = new Float32Array(4 * RP.bRP),
              pP = new Float32Array(3 * RP.bRP);
            let xP = 0;
            for (const JP of GP) JP.decompose(IP, wP, lP), fP && (QR(lP), CR(wP)), yP.set(lP.sGP(), 3 * xP), zP.set(wP.normalize().sGP(), 4 * xP), pP.set(IP.sGP(), 3 * xP), gP = gP || !lP.equalsWithEpsilon(PP), jP = jP || !wP.equalsWithEpsilon(AP), vP = vP || !IP.equalsWithEpsilon(SP), xP++;
            const LP = {
              attributes: {}
            };
            gP && (LP.attributes.TRANSLATION = this._buildAccessor(yP, "VEC3", RP.bRP, sP)), jP && (LP.attributes.ROTATION = this._buildAccessor(zP, "VEC4", RP.bRP, sP)), vP && (LP.attributes.SCALE = this._buildAccessor(pP, "VEC3", RP.bRP, sP));
            let HP = RP._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (HP) {
              const PP = RP.bRP,
                JP = "VEC3";
              RP.hasVertexAlpha && HP.length === 4 * PP ? (this._instanceColorWarned || (iP.e.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), HP = FA(HP, PP)) : HP.length === 4 * PP && (HP = FA(HP, PP)), HP.length === 3 * PP && (LP.attributes._COLOR_0 = this._buildAccessor(HP, JP, PP, sP))
            }
            JP.extensions = JP.extensions || {}, JP.extensions[cA] = LP
          }
          PP(JP)
        }))
      }
      _buildAccessor(PP, JP, RP, AP) {
        const fP = AP.createBufferView(PP),
          sP = AP.createAccessor(fP, JP, 5126, RP);
        return this._exporter._accessors.push(sP), this._exporter._accessors.length - 1
      }
    }
    let qA = !1;

    function eA() {
      qA || (qA = !0, oA.RegisterExtension(cA, (PP => new kA(PP))))
    }
    RP(45029);
    eA();
    var dA = RP(57909);

    function KA(PP, JP, RP, AP) {
      const fP = PP;
      let sP = null,
        SP = null,
        GP = null,
        lP = null;
      const wP = {},
        IP = JP.find((PP => "POSITION" === PP.dracoName));
      if (!IP) throw new Error("Draco: Missing position attribute for encoding.");
      if (!RP) {
        const PP = IP.data.length / IP.size;
        RP = new(PP > 65535 ? Uint32Array : Uint16Array)(PP);
        for (let JP = 0; JP < PP; JP++) RP[JP] = JP
      }
      try {
        sP = new fP.Encoder, SP = new fP.MeshBuilder, GP = new fP.Mesh, SP.AddFacesToMesh(GP, RP.length / 3, RP);
        const PP = new Map([
          [Float32Array, (PP, JP, RP, AP, fP, sP) => PP.AddFloatAttribute(JP, RP, AP, fP, sP)],
          [Uint32Array, (PP, JP, RP, AP, fP, sP) => PP.AddUInt32Attribute(JP, RP, AP, fP, sP)],
          [Uint16Array, (PP, JP, RP, AP, fP, sP) => PP.AddUInt16Attribute(JP, RP, AP, fP, sP)],
          [Uint8Array, (PP, JP, RP, AP, fP, sP) => PP.AddUInt8Attribute(JP, RP, AP, fP, sP)],
          [Int32Array, (PP, JP, RP, AP, fP, sP) => PP.AddInt32Attribute(JP, RP, AP, fP, sP)],
          [Int16Array, (PP, JP, RP, AP, fP, sP) => PP.AddInt16Attribute(JP, RP, AP, fP, sP)],
          [Int8Array, (PP, JP, RP, AP, fP, sP) => PP.AddInt8Attribute(JP, RP, AP, fP, sP)]
        ]);
        for (const RP of JP) {
          RP.data instanceof Uint8ClampedArray && (RP.data = new Uint8Array(RP.data));
          const JP = PP.get(RP.data.constructor),
            lP = RP.data.length / RP.size;
          wP[RP.kind] = JP(SP, GP, fP[RP.dracoName], lP, RP.size, RP.data), AP.quantizationBits && AP.quantizationBits[RP.dracoName] && sP.SetAttributeQuantization(fP[RP.dracoName], AP.quantizationBits[RP.dracoName])
        }
        AP.method && sP.SetEncodingMethod(fP[AP.method]), void 0 !== AP.encodeSpeed && void 0 !== AP.decodeSpeed && sP.SetSpeedOptions(AP.encodeSpeed, AP.decodeSpeed), lP = new fP.DracoInt8Array;
        const IP = sP.EncodeMeshToDracoBuffer(GP, lP);
        if (IP <= 0) throw new Error("Draco: Failed to encode.");
        const gP = new Int8Array(IP);
        for (let JP = 0; JP < IP; JP++) gP[JP] = lP.GetValue(JP);
        return {
          data: gP,
          attributeIds: wP
        }
      } finally {
        GP && fP.destroy(GP), SP && fP.destroy(SP), sP && fP.destroy(sP), lP && fP.destroy(lP)
      }
    }

    function BA() {
      let PP;
      onmessage = JP => {
        const RP = JP.data;
        switch (RP.id) {
          case "init": {
            RP.url && importScripts(RP.url);
            const JP = RP.wasmBinary ? {
              wasmBinary: RP.wasmBinary
            } : {};
            PP = DracoEncoderModule(JP), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!PP) throw new Error("Draco: Encoder module is not available.");
            PP.then((PP => {
              const JP = KA(PP, RP.attributes, RP.indices, RP.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: JP
              }, JP ? [JP.data.buffer] : void 0)
            })).catch((PP => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: PP.message
              })
            }))
        }
      }
    }
    class QA {
      constructor(PP) {
        if (PP.workerPool) return void(this._workerPoolPromise = Promise.resolve(PP.workerPool));
        const JP = PP.wasmBinary,
          RP = PP.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          AP = RP && "function" === typeof Worker && "function" === typeof URL,
          fP = AP || !PP.jsModule,
          sP = PP.wasmUrl && PP.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: fP ? hJ.e.GetBabylonScriptURL(PP.wasmUrl, !0) : "",
            wasmBinaryPromise: JP ? Promise.resolve(JP) : hJ.e.LoadFileAsync(hJ.e.GetBabylonScriptURL(PP.wasmBinaryUrl, !0))
          } : {
            url: fP ? hJ.e.GetBabylonScriptURL(PP.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        AP ? this._workerPoolPromise = sP.wasmBinaryPromise.then((PP => {
          const JP = this._getWorkerContent(),
            AP = URL.createObjectURL(new Blob([JP], {
              type: "application/javascript"
            }));
          return new dA.d(RP, (() => async function(PP, JP, RP) {
            return await new Promise(((AP, fP) => {
              const sP = JP => {
                  PP.removeEventListener("error", sP), PP.removeEventListener("message", SP), fP(JP)
                },
                SP = JP => {
                  "initDone" === JP.data.id && (PP.removeEventListener("error", sP), PP.removeEventListener("message", SP), AP(PP))
                };
              if (PP.addEventListener("error", sP), PP.addEventListener("message", SP), JP) {
                const AP = JP.slice(0);
                PP.postMessage({
                  id: "init",
                  url: RP,
                  wasmBinary: AP
                }, [AP])
              } else PP.postMessage({
                id: "init",
                url: RP
              })
            }))
          }(new Worker(AP), PP, sP.url)))
        })) : this._modulePromise = sP.wasmBinaryPromise.then((async JP => {
          if (!this._isModuleAvailable() && !PP.jsModule) {
            if (!sP.url) throw new Error("Draco codec module is not available");
            await hJ.e.LoadBabylonScriptAsync(sP.url)
          }
          return await this._createModuleAsync(JP, PP.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((PP => {
          PP.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function CA() {
      const PP = PP => !!PP && "object" === typeof PP;
      for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
      return RP.reduce(((JP, RP) => {
        const AP = Object.keys(RP);
        for (const fP of AP) {
          const AP = JP[fP],
            sP = RP[fP];
          Array.isArray(AP) && Array.isArray(sP) ? JP[fP] = AP.concat(sP) : PP(AP) && PP(sP) ? JP[fP] = CA(AP, sP) : JP[fP] = sP
        }
        return JP
      }), {})
    }

    function MA(PP) {
      return PP === qP.k.PositionKind ? "POSITION" : PP === qP.k.NormalKind ? "NORMAL" : PP === qP.k.ColorKind ? "COLOR" : PP.startsWith(qP.k.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const UA = {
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
    class tA extends QA {
      static get DefaultAvailable() {
        return !!((PP = tA.DefaultConfiguration).wasmUrl && (PP.wasmBinary || PP.wasmBinaryUrl) && "object" === typeof WebAssembly || PP.fallbackUrl);
        var PP
      }
      static get Default() {
        return tA._Default ?? (tA._Default = new tA), tA._Default
      }
      static ResetDefault(PP) {
        tA._Default && (PP || tA._Default.dispose(), tA._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(PP, JP) {
        return {
          module: await (JP || DracoEncoderModule)({
            wasmBinary: PP
          })
        }
      }
      _getWorkerContent() {
        return `${KA}(${BA})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tA.DefaultConfiguration)
      }
      async _encodeAsync(PP, JP, RP) {
        const AP = RP ? CA(UA, RP) : UA;
        if (this._workerPoolPromise) {
          const RP = await this._workerPoolPromise;
          return await new Promise(((fP, sP) => {
            RP.push(((RP, SP) => {
              const GP = PP => {
                  RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), sP(PP), SP()
                },
                lP = PP => {
                  "encodeMeshSuccess" === PP.data.id ? (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), fP(PP.data.encodedMeshData), SP()) : "encodeMeshError" === PP.data.id && (RP.removeEventListener("error", GP), RP.removeEventListener("message", lP), sP(new Error(PP.data.errorMessage)), SP())
                };
              RP.addEventListener("error", GP), RP.addEventListener("message", lP);
              const wP = [];
              for (const JP of PP) wP.push(JP.data.buffer);
              JP && wP.push(JP.buffer), RP.postMessage({
                id: "encodeMesh",
                attributes: PP,
                indices: JP,
                options: AP
              }, wP)
            }))
          }))
        }
        if (this._modulePromise) {
          return KA((await this._modulePromise).module, PP, JP, AP)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(PP, JP) {
        if (0 == PP.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        PP instanceof DA.c && PP.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === JP?.method && (iP.e.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), JP.method = "MESH_SEQUENTIAL_ENCODING");
        const RP = function(PP) {
            let JP = PP.SGP(void 0, !0);
            return !JP || JP instanceof Uint32Array || JP instanceof Uint16Array || (JP = ((0, OR.e)(JP, JP.length) ? Uint32Array : Uint16Array).from(JP)), JP
          }(PP),
          AP = function(PP, JP) {
            const RP = [];
            for (const AP of PP.getVerticesDataKinds()) {
              if (JP?.includes(AP)) {
                if (AP === qP.k.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const fP = PP.getVertexBuffer(AP),
                sP = fP.getSize(),
                SP = (0, OR.u)(fP.getData(), sP, fP.type, fP.byteOffset, fP.byteStride, PP.getTotalVertices(), !0);
              RP.push({
                kind: AP,
                dracoName: MA(AP),
                size: sP,
                data: SP
              })
            }
            return RP
          }(PP, JP?.excludedAttributes);
        return await this._encodeAsync(AP, RP, JP)
      }
    }
    tA.DefaultConfiguration = {
      wasmUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${hJ.e._DefaultCdnUrl}/draco_encoder.js`
    }, tA._Default = null;
    const bA = "KHR_draco_mesh_compression";
    class VA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(PP) {
        this.name = bA, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === PP.options.meshCompressionMethod && tA.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(PP, JP, RP) {
        if (!this.enabled) return;
        if (4 !== PP.mode && 5 !== PP.mode) return void iP.e.Warn("Cannot compress primitive with mode " + PP.mode + ".");
        const AP = [],
          fP = [];
        let sP = null;
        if (void 0 !== PP.indices) {
          const SP = RP[PP.indices],
            GP = JP.getBufferView(SP);
          sP = JP.getData(GP).slice(), AP.push(GP), fP.push(SP)
        }
        const SP = [];
        for (const [IP, gP] of Object.entries(PP.attributes)) {
          const PP = RP[gP],
            sP = JP.getBufferView(PP),
            lP = dR(PP.type),
            wP = (0, OR.u)(JP.getData(sP), lP, PP.componentType, PP.byteOffset || 0, sP.byteStride || (0, OR.t)(PP.componentType) * lP, PP.count, !0);
          SP.push({
            kind: IP,
            dracoName: (GP = IP, "POSITION" === GP ? "POSITION" : "NORMAL" === GP ? "NORMAL" : GP.startsWith("COLOR") ? "COLOR" : GP.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: dR(PP.type),
            data: wP
          }), AP.push(sP), fP.push(PP)
        }
        var GP;
        const lP = {
            method: PP.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          wP = tA.Default._encodeAsync(SP, sP, lP).then((RP => {
            const sP = {
                bufferView: -1,
                attributes: RP.attributeIds
              },
              SP = JP.createBufferView(RP.data);
            JP.setBufferView(sP, SP);
            for (const PP of AP) this._bufferViewsUsed.add(PP);
            for (const PP of fP) this._accessorsUsed.add(PP);
            PP.extensions || (PP.extensions = {}), PP.extensions[bA] = sP
          })).catch((PP => {
            iP.e.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + PP.message)
          }));
        this._encodePromises.push(wP), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(PP) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((JP => {
          PP.getPropertiesWithBufferView(JP).every((PP => this._accessorsUsed.has(PP))) && PP.removeBufferView(JP)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let EA = !1;

    function uA() {
      EA || (EA = !0, oA.RegisterExtension(bA, (PP => new VA(PP))))
    }
    uA();
    var Pf = RP(57625);
    const Jf = "KHR_lights_punctual",
      Rf = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Af = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      ff = kP.s.Backward();
    class sf {
      constructor(PP) {
        this.name = Jf, this.enabled = !0, this.required = !1, this._exporter = PP
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Jf] = this._lights
      }
      async postExportNodeAsync(PP, JP, RP, AP, fP) {
        return await new Promise((sP => {
          if (!(RP instanceof IA.d)) return void sP(JP);
          const SP = RP.getTypeID() == IA.d.LIGHTTYPEID_POINTLIGHT ? "point" : RP.getTypeID() == IA.d.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : RP.getTypeID() == IA.d.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!SP || !(RP instanceof Pf.d)) return iP.e.Warn(`${PP}: Light ${RP.name} is not supported in ${Jf}`), void sP(JP);
          if (RP.falloffType !== IA.d.FALLOFF_GLTF && iP.e.Warn(`${PP}: Light falloff for ${RP.name} does not match the ${Jf} specification!`), !RP.position.GgP(0, 0, 0)) {
            const PP = kP.m.Cy[0].Wk(RP.position);
            fP && QR(PP), JP.translation = PP.sGP()
          }
          if ("point" !== SP) {
            const PP = RP.direction.normalizeToRef(kP.m.Cy[0]);
            fP && QR(PP);
            const AP = kP.g.FromUnitVectorsToRef(ff, PP, kP.m.Quaternion[0]);
            kP.g.IsIdentity(AP) || (JP.rotation = AP.sGP())
          }
          const GP = {
            type: SP,
            name: RP.name,
            color: RP.diffuse.sGP(),
            intensity: RP.intensity,
            range: RP.range
          };
          if (VR(GP, Rf), "spot" === SP) {
            const PP = RP;
            GP.spot = {
              innerConeAngle: PP.innerAngle / 2,
              outerConeAngle: PP.angle / 2
            }, VR(GP.spot, Af)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(GP);
          const lP = {
              light: this._lights.lights.length - 1
            },
            wP = RP.parent;
          if (wP && tR(RP, wP)) {
            const PP = AP.get(wP);
            if (PP) {
              const RP = this._exporter._nodes[PP];
              return UR(JP, RP), RP.extensions || (RP.extensions = {}), RP.extensions[Jf] = lP, void sP(null)
            }
          }
          JP.extensions || (JP.extensions = {}), JP.extensions[Jf] = lP, sP(JP)
        }))
      }
    }
    let Sf = !1;

    function Gf() {
      Sf || (Sf = !0, oA.RegisterExtension(Jf, (PP => new sf(PP))))
    }
    Gf();
    const lf = "KHR_interactivity";
    class wf {
      constructor(PP) {
        this._exporter = PP, this.name = lf, this.enabled = !!PP.options.khrInteractivity, this.required = PP.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var PP, JP, RP;
        const AP = this._exporter.options.khrInteractivity;
        if (!AP) return;
        const fP = AP.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: PP => this._exporter._getNodeIndex(PP),
          getAnimationIndex: PP => this._exporter._getAnimationIndex(PP),
          getCameraIndex: PP => this._exporter._getCameraIndex(PP),
          getMaterialIndex: PP => this._exporter._getMaterialIndex(PP),
          getRootIndex: (PP, JP) => this._exporter._getRootIndex(PP, JP),
          setNodeExtension: (PP, JP, RP) => this._exporter._setNodeExtension(PP, JP, RP)
        });
        this._exporter._glTF.extensions[lf] = fP;
        for (const sP of AP.additionalExtensionsUsed)(PP = this._exporter._glTF).extensionsUsed || (PP.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(sP) && this._exporter._glTF.extensionsUsed.push(sP);
        for (const sP of AP.additionalExtensionsRequired)(JP = this._exporter._glTF).extensionsUsed || (JP.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(sP) && this._exporter._glTF.extensionsUsed.push(sP), (RP = this._exporter._glTF).extensionsRequired || (RP.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(sP) && this._exporter._glTF.extensionsRequired.push(sP)
      }
    }
    let If = !1;

    function gf() {
      If || (If = !0, oA.RegisterExtension(lf, (PP => new wf(PP)), 200))
    }
    gf();
    const jf = "EXT_lights_area",
      vf = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      yf = {
        aspect: 1
      },
      zf = kP.s.Backward();
    class pf {
      constructor(PP) {
        this.name = jf, this.enabled = !0, this.required = !1, this._exporter = PP
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[jf] = this._lights
      }
      async postExportNodeAsync(PP, JP, RP, AP, fP) {
        return await new Promise((sP => {
          if (!(RP instanceof IA.d)) return void sP(JP);
          const SP = RP.getTypeID() == IA.d.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!SP) return iP.e.Warn(`${PP}: Light ${RP.name} is not supported in ${jf}`), void sP(JP);
          const GP = RP;
          if (GP.falloffType !== IA.d.FALLOFF_GLTF && iP.e.Warn(`${PP}: Light falloff for ${RP.name} does not match the ${jf} specification!`), !GP.position.GgP(0, 0, 0)) {
            const PP = kP.m.Cy[0].Wk(GP.position);
            fP && QR(PP), JP.translation = PP.sGP()
          }
          const lP = kP.s.Forward();
          fP && QR(lP);
          const wP = kP.g.FromUnitVectorsToRef(zf, lP, kP.m.Quaternion[0]);
          kP.g.IsIdentity(wP) || (JP.rotation = wP.sGP());
          const IP = {
            type: SP,
            name: GP.name,
            color: GP.diffuse.sGP(),
            intensity: GP.intensity,
            size: GP.height,
            rect: {
              aspect: GP.width / GP.height
            }
          };
          VR(IP, vf), IP.rect && VR(IP.rect, yf), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(IP);
          const gP = {
              light: this._lights.lights.length - 1
            },
            jP = RP.parent;
          if (jP && tR(GP, jP)) {
            const PP = AP.get(jP);
            if (PP) {
              const RP = this._exporter._nodes[PP];
              return UR(JP, RP), RP.extensions || (RP.extensions = {}), RP.extensions[jf] = gP, void sP(null)
            }
          }
          JP.extensions || (JP.extensions = {}), JP.extensions[jf] = gP, sP(JP)
        }))
      }
    }
    let xf = !1;

    function Lf() {
      xf || (xf = !0, oA.RegisterExtension(jf, (PP => new pf(PP))))
    }
    Lf();
    const Hf = "KHR_materials_anisotropy";
    class Zf {
      constructor(PP) {
        this.name = Hf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof DJ) {
          if (RP.anisotropy.isEnabled && !RP.anisotropy.legacy) return RP.anisotropy.texture && AP.push(RP.anisotropy.texture), AP
        } else if (RP instanceof EJ && RP.specularRoughnessAnisotropy > 0) {
          const PP = function(PP) {
            const JP = PP.specularRoughnessAnisotropyTexture,
              RP = PP.geometryTangentTexture;
            return `${JP&&JP.getInternalTexture()?JP.getInternalTexture().uniqueId:"NoStrength"}_${RP&&RP.getInternalTexture()?RP.getInternalTexture().uniqueId:"NoTangent"}`
          }(RP);
          if (this._anisoTexturesMap[PP]) AP.push(this._anisoTexturesMap[PP]);
          else {
            const JP = await async function(PP) {
              const JP = PP.YM(),
                RP = PP.specularRoughnessAnisotropyTexture,
                AP = PP.geometryTangentTexture;
              return RP || AP ? await SR("AnisotropyTexture", wR(AP ? GR(AP, 0) : lR(1), AP ? GR(AP, 1) : lR(0), RP ? GR(RP, 0) : lR(1)), JP) : null
            }(RP);
            JP && (AP.push(JP), this._anisoTexturesMap[PP] = JP)
          }
          return AP
        }
        return []
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          var AP;
          if (RP instanceof DJ) {
            if (!RP.anisotropy.isEnabled || RP.anisotropy.legacy) return void PP(JP);
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const AP = this._exporter._materialExporter.getTextureInfo(RP.anisotropy.texture),
              fP = {
                anisotropyStrength: RP.anisotropy.intensity,
                anisotropyRotation: RP.anisotropy.angle,
                anisotropyTexture: AP ?? void 0
              };
            null !== fP.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[Hf] = fP
          } else if (RP instanceof EJ && RP.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            let fP = RP.specularRoughnessTexture;
            RP._useRoughnessFromMetallicTextureGreen && (fP = RP.baseMetalnessTexture);
            const sP = this._anisoTexturesMap[RP.id];
            if (!fP && !sP) {
              let AP = RP.specularRoughness,
                fP = RP.specularRoughnessAnisotropy;
              if (!RP._useGltfStyleAnisotropy) {
                const PP = function(PP, JP) {
                  const RP = PP * PP,
                    AP = RP * Math.sqrt(2 / (1 + (1 - JP) * (1 - JP))),
                    fP = (1 - JP) * AP;
                  return {
                    newBaseRoughness: Math.sqrt(fP),
                    newAnisotropyStrength: Math.min(Math.sqrt((AP - RP) / Math.max(1 - RP, 1e-4)), 1)
                  }
                }(RP.specularRoughness, RP.specularRoughnessAnisotropy);
                AP = PP.newBaseRoughness, fP = PP.newAnisotropyStrength
              }
              JP.pbrMetallicRoughness && (JP.pbrMetallicRoughness.roughnessFactor = AP);
              const sP = {
                anisotropyStrength: fP,
                anisotropyRotation: RP.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return JP.extensions[Hf] = sP, PP(JP)
            }
            const SP = sP ? this._exporter._materialExporter.getTextureInfo(sP) : null,
              GP = {
                anisotropyStrength: RP.specularRoughnessAnisotropy,
                anisotropyRotation: RP.geometryTangentAngle,
                anisotropyTexture: SP || void 0,
                extensions: {}
              };
            RP._useGltfStyleAnisotropy || (JP.extensions.KHR_materials_openpbr = {}, (AP = this._exporter._glTF).extensionsUsed || (AP.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[Hf] = GP
          }
          PP(JP)
        }))
      }
    }
    let nf = !1;

    function Df() {
      nf || (nf = !0, oA.RegisterExtension(Hf, (PP => new Zf(PP))))
    }
    Df();
    const Tf = "KHR_materials_clearcoat";

    function hf(PP, JP) {
      const RP = new mP.h(JP.name, JP.YM());
      return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
    }
    class af {
      constructor(PP) {
        this.name = Tf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
      }
      dispose() {
        for (const PP of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[PP].dispose()
        }
        this._mergedTexturesMap = {};
        for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[PP].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof DJ) {
          if (RP.clearCoat.isEnabled) return RP.clearCoat.texture && AP.push(RP.clearCoat.texture), !RP.clearCoat.useRoughnessFromMainTexture && RP.clearCoat.textureRoughness && AP.push(RP.clearCoat.textureRoughness), RP.clearCoat.bumpTexture && AP.push(RP.clearCoat.bumpTexture), AP
        } else if (RP instanceof EJ && RP.coatWeight > 0) {
          let PP = !1;
          if (RP.coatWeightTexture ? RP.coatRoughnessTexture ? RP._useCoatRoughnessFromGreenChannel && RP.coatWeightTexture.getInternalTexture() === RP.coatRoughnessTexture.getInternalTexture() ? (AP.push(RP.coatWeightTexture), AP.push(RP.coatRoughnessTexture)) : PP = !0 : AP.push(RP.coatWeightTexture) : RP.coatRoughnessTexture && (RP._useCoatRoughnessFromGreenChannel ? AP.push(RP.coatRoughnessTexture) : PP = !0), PP) {
            const PP = function(PP) {
              const JP = PP.coatWeightTexture,
                RP = JP && JP.getInternalTexture() ? JP.getInternalTexture().uniqueId : "NoCoat",
                AP = PP.coatRoughnessTexture;
              return `${RP}_${AP&&AP.getInternalTexture()?AP.getInternalTexture().uniqueId:"NoRoughness"}`
            }(RP);
            if (!this._cachedInternalTexturesMap[PP]) {
              const JP = await async function(PP) {
                const JP = PP.YM(),
                  RP = PP.coatWeightTexture,
                  AP = PP.coatRoughnessTexture;
                return RP || AP ? (await SR("CoatTexture", wR(RP ? GR(RP, 0) : lR(1), AP ? GR(AP, PP._useCoatRoughnessFromGreenChannel ? 1 : 0) : lR(1)), JP)).getInternalTexture() : null
              }(RP);
              JP && (this._cachedInternalTexturesMap[PP] = JP)
            }
            this._cachedInternalTexturesMap[PP] && (RP.coatWeightTexture && (this._mergedTexturesMap[RP.coatWeightTexture.uniqueId] = hf(this._cachedInternalTexturesMap[PP], RP.coatWeightTexture), AP.push(this._mergedTexturesMap[RP.coatWeightTexture.uniqueId])), RP.coatRoughnessTexture && (this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId] = hf(this._cachedInternalTexturesMap[PP], RP.coatRoughnessTexture), AP.push(this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId])))
          }
          return RP.geometryCoatNormalTexture && AP.push(RP.geometryCoatNormalTexture), AP
        }
        return []
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof DJ) {
            if (!RP.clearCoat.isEnabled) return void PP(JP);
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const AP = this._exporter._materialExporter.getTextureInfo(RP.clearCoat.texture);
            let fP;
            fP = RP.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(RP.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(RP.clearCoat.textureRoughness), RP.clearCoat.isTintEnabled && hJ.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${RP.name}`), RP.clearCoat.remapF0OnInterfaceChange && hJ.e.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${RP.name}`);
            const sP = this._exporter._materialExporter.getTextureInfo(RP.clearCoat.bumpTexture),
              SP = {
                clearcoatFactor: RP.clearCoat.intensity,
                clearcoatTexture: AP ?? void 0,
                clearcoatRoughnessFactor: RP.clearCoat.roughness,
                clearcoatRoughnessTexture: fP ?? void 0,
                clearcoatNormalTexture: sP ?? void 0
              };
            null === SP.clearcoatTexture && null === SP.clearcoatRoughnessTexture && null === SP.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[Tf] = SP
          } else if (RP instanceof EJ) {
            if (0 == RP.coatWeight) return void PP(JP);
            let AP, fP, sP, SP;
            this._wasUsed = !0, JP.extensions = JP.extensions || {}, RP.coatWeightTexture && (AP = this._mergedTexturesMap[RP.coatWeightTexture.uniqueId], fP = this._exporter._materialExporter.getTextureInfo(AP)), RP.coatRoughnessTexture && (sP = this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId], SP = this._exporter._materialExporter.getTextureInfo(sP)), RP.coatColorTexture && hJ.e.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${RP.name}`);
            const GP = this._exporter._materialExporter.getTextureInfo(RP.geometryCoatNormalTexture),
              lP = {
                clearcoatFactor: RP.coatWeight,
                clearcoatTexture: fP ?? void 0,
                clearcoatRoughnessFactor: RP.coatRoughness,
                clearcoatRoughnessTexture: SP ?? void 0,
                clearcoatNormalTexture: GP ?? void 0
              };
            null === lP.clearcoatTexture && null === lP.clearcoatRoughnessTexture && null === lP.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[Tf] = lP
          }
          PP(JP)
        }))
      }
    }
    let Yf = !1;

    function Wf() {
      Yf || (Yf = !0, oA.RegisterExtension(Tf, (PP => new af(PP))))
    }
    Wf();
    const mf = "KHR_materials_coat";

    function Of(PP) {
      const JP = PP.coatRoughnessAnisotropyTexture,
        RP = PP.geometryCoatTangentTexture;
      return `${JP&&JP.getInternalTexture()?JP.getInternalTexture().uniqueId:"NoStrength"}_${RP&&RP.getInternalTexture()?RP.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function rf(PP, JP) {
      const RP = new mP.h(JP.name, JP.YM());
      return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
    }
    class Xf {
      constructor(PP) {
        this.name = mf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
      }
      dispose() {
        for (const PP of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[PP].dispose()
        }
        this._mergedTexturesMap = {};
        for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[PP].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof DJ) {
          if (RP.clearCoat.isEnabled) return RP.clearCoat.texture && AP.push(RP.clearCoat.texture), !RP.clearCoat.useRoughnessFromMainTexture && RP.clearCoat.textureRoughness && AP.push(RP.clearCoat.textureRoughness), RP.clearCoat.bumpTexture && AP.push(RP.clearCoat.bumpTexture), RP.clearCoat.tintTexture && AP.push(RP.clearCoat.tintTexture), AP
        } else if (RP instanceof EJ && RP.coatWeight > 0) {
          let PP = !1;
          if (RP.coatWeightTexture ? RP.coatRoughnessTexture ? RP._useCoatRoughnessFromGreenChannel && RP.coatWeightTexture.getInternalTexture() === RP.coatRoughnessTexture.getInternalTexture() ? (AP.push(RP.coatWeightTexture), AP.push(RP.coatRoughnessTexture)) : PP = !0 : AP.push(RP.coatWeightTexture) : RP.coatRoughnessTexture && (RP._useCoatRoughnessFromGreenChannel ? AP.push(RP.coatRoughnessTexture) : PP = !0), PP) {
            const PP = function(PP) {
              const JP = PP.coatWeightTexture,
                RP = JP && JP.getInternalTexture() ? JP.getInternalTexture().uniqueId : "NoCoat",
                AP = PP.coatRoughnessTexture;
              return `${RP}_${AP&&AP.getInternalTexture()?AP.getInternalTexture().uniqueId:"NoRoughness"}`
            }(RP);
            if (!this._cachedInternalTexturesMap[PP]) {
              const JP = await async function(PP) {
                const JP = PP.YM(),
                  RP = PP.coatWeightTexture,
                  AP = PP.coatRoughnessTexture;
                return RP || AP ? (await SR("CoatTexture", wR(RP ? GR(RP, 0) : lR(1), AP ? GR(AP, PP._useCoatRoughnessFromGreenChannel ? 1 : 0) : lR(1)), JP)).getInternalTexture() : null
              }(RP);
              JP && (this._cachedInternalTexturesMap[PP] = JP)
            }
            this._cachedInternalTexturesMap[PP] && (RP.coatWeightTexture && (this._mergedTexturesMap[RP.coatWeightTexture.uniqueId] = rf(this._cachedInternalTexturesMap[PP], RP.coatWeightTexture), AP.push(this._mergedTexturesMap[RP.coatWeightTexture.uniqueId])), RP.coatRoughnessTexture && (this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId] = rf(this._cachedInternalTexturesMap[PP], RP.coatRoughnessTexture), AP.push(this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId])))
          }
          if (RP.geometryCoatNormalTexture && AP.push(RP.geometryCoatNormalTexture), RP.coatColorTexture && AP.push(RP.coatColorTexture), RP.coatRoughnessAnisotropy > 0) {
            const PP = Of(RP);
            if (this._mergedTexturesMap[PP]) AP.push(this._mergedTexturesMap[PP]);
            else {
              const JP = await async function(PP) {
                const JP = PP.YM(),
                  RP = PP.coatRoughnessAnisotropyTexture,
                  AP = PP.geometryCoatTangentTexture;
                return RP || AP ? await SR("AnisotropyTexture", wR(AP ? GR(AP, 0) : lR(1), AP ? GR(AP, 1) : lR(0), RP ? GR(RP, 0) : lR(1)), JP) : null
              }(RP);
              JP && (AP.push(JP), this._mergedTexturesMap[PP] = JP)
            }
            return AP
          }
          return AP
        }
        return []
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          var AP;
          if (RP instanceof DJ) {
            if (!RP.clearCoat.isEnabled) return void PP(JP);
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const AP = this._exporter._materialExporter.getTextureInfo(RP.clearCoat.texture);
            let fP, sP;
            fP = RP.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(RP.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(RP.clearCoat.textureRoughness), RP.clearCoat.isTintEnabled && (sP = this._exporter._materialExporter.getTextureInfo(RP.clearCoat.tintTexture));
            const SP = this._exporter._materialExporter.getTextureInfo(RP.clearCoat.bumpTexture),
              GP = RP.clearCoat.indexOfRefraction,
              lP = {
                coatFactor: RP.clearCoat.intensity,
                coatTexture: AP ?? void 0,
                coatRoughnessFactor: RP.clearCoat.roughness,
                coatRoughnessTexture: fP ?? void 0,
                coatNormalTexture: SP ?? void 0,
                coatColorFactor: RP.clearCoat.tintColor.sGP(),
                coatColorTexture: sP ?? void 0,
                coatIor: 1.5 !== GP ? GP : void 0
              };
            null === lP.coatTexture && null === lP.coatRoughnessTexture && null === lP.coatRoughnessTexture && null === lP.coatColorTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[mf] = lP
          } else if (RP instanceof EJ) {
            if (0 == RP.coatWeight) return void PP(JP);
            let fP, sP, SP, GP;
            this._wasUsed = !0, JP.extensions = JP.extensions || {}, RP.coatWeightTexture && (fP = this._mergedTexturesMap[RP.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[RP.coatWeightTexture.uniqueId] : RP.coatWeightTexture, sP = this._exporter._materialExporter.getTextureInfo(fP)), RP.coatRoughnessTexture && (SP = this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[RP.coatRoughnessTexture.uniqueId] : RP.coatRoughnessTexture, GP = this._exporter._materialExporter.getTextureInfo(SP));
            const lP = this._exporter._materialExporter.getTextureInfo(RP.geometryCoatNormalTexture),
              wP = this._exporter._materialExporter.getTextureInfo(RP.coatColorTexture),
              IP = RP.coatIor,
              gP = RP.coatDarkening,
              jP = RP.coatRoughnessTexture,
              vP = Of(RP),
              yP = this._mergedTexturesMap[vP];
            let zP, pP = 0,
              xP = 0;
            if (RP.coatRoughnessAnisotropy > 0) {
              if (jP || yP) {
                const PP = yP ? this._exporter._materialExporter.getTextureInfo(yP) : null;
                pP = RP.coatRoughnessAnisotropy, xP = RP.geometryCoatTangentAngle, zP = PP || void 0
              } else {
                let PP = RP.coatRoughness,
                  AP = RP.coatRoughnessAnisotropy;
                if (!RP._useGltfStyleAnisotropy) {
                  const JP = function(PP, JP) {
                    const RP = PP * PP,
                      AP = RP * Math.sqrt(2 / (1 + (1 - JP) * (1 - JP))),
                      fP = (1 - JP) * AP;
                    return {
                      newBaseRoughness: Math.sqrt(fP),
                      newAnisotropyStrength: Math.min(Math.sqrt((AP - RP) / Math.max(1 - RP, 1e-4)), 1)
                    }
                  }(RP.coatRoughness, RP.coatRoughnessAnisotropy);
                  PP = JP.newBaseRoughness, AP = JP.newAnisotropyStrength
                }
                JP.pbrMetallicRoughness && (JP.pbrMetallicRoughness.roughnessFactor = PP), pP = AP, xP = RP.geometryCoatTangentAngle + .5 * Math.PI, zP = void 0
              }
              RP._useGltfStyleAnisotropy || (JP.extensions.KHR_materials_openpbr = {}, (AP = this._exporter._glTF).extensionsUsed || (AP.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const LP = {
              coatFactor: RP.coatWeight,
              coatTexture: sP ?? void 0,
              coatRoughnessFactor: RP.coatRoughness,
              coatRoughnessTexture: GP ?? void 0,
              coatNormalTexture: lP ?? void 0,
              coatColorFactor: RP.coatColor.sGP(),
              coatColorTexture: wP ?? void 0,
              coatIor: 1.5 !== IP ? IP : void 0,
              coatDarkeningFactor: 1 !== gP ? gP : void 0,
              coatAnisotropyRotation: xP,
              coatAnisotropyStrength: pP,
              coatAnisotropyTexture: zP
            };
            null === LP.coatTexture && null === LP.coatRoughnessTexture && null === LP.coatRoughnessTexture && null === LP.coatAnisotropyTexture && null === LP.coatColorTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[mf] = LP
          }
          PP(JP)
        }))
      }
    }
    let of = !1;

    function Nf() {
      of || (of = !0, oA.RegisterExtension(mf, (PP => new Xf(PP))))
    }
    Nf();
    let Ff = (() => {
      var PP, JP, RP, AP, fP, SP, GP, lP, wP, IP, gP, jP, vP, yP, zP, pP, xP, LP, HP, ZP, nP, DP, TP, hP, iP, WP, mP, OP, rP, XP, NP, cP, FP, kP, qP, eP, dP, KP, BP, QP, MP, UP, tP, bP, VP, EP, uP, PJ, JJ, RJ, AJ, fJ, sJ, SJ, GJ, lJ, wJ, IJ, gJ, jJ, vJ, yJ, zJ, pJ, xJ, LJ, HJ;
      let ZJ, nJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR, TR, hR, aR, YR, iR, WR, mR, OR, rR, XR, oR, NR, cR, FR, kR, qR = DJ,
        eR = [],
        dR = [],
        KR = [],
        BR = [],
        QR = [],
        CR = [],
        MR = [],
        UR = [],
        tR = [],
        bR = [],
        VR = [],
        ER = [],
        uR = [],
        PA = [],
        JA = [],
        RA = [],
        AA = [],
        fA = [],
        sA = [],
        SA = [],
        GA = [],
        lA = [],
        wA = [],
        IA = [],
        gA = [],
        jA = [],
        vA = [],
        yA = [],
        zA = [],
        pA = [],
        xA = [],
        LA = [],
        HA = [],
        ZA = [],
        nA = [],
        DA = [],
        TA = [],
        hA = [],
        aA = [],
        YA = [],
        iA = [],
        WA = [],
        mA = [],
        OA = [],
        rA = [],
        XA = [],
        oA = [],
        NA = [],
        cA = [],
        FA = [],
        kA = [],
        qA = [],
        eA = [],
        dA = [],
        KA = [],
        BA = [],
        QA = [],
        CA = [],
        MA = [],
        UA = [],
        tA = [],
        bA = [],
        VA = [],
        EA = [],
        uA = [],
        Pf = [],
        Jf = [],
        Rf = [],
        Af = [],
        ff = [],
        sf = [],
        Sf = [],
        Gf = [],
        lf = [],
        wf = [],
        If = [],
        gf = [],
        jf = [],
        vf = [],
        yf = [],
        zf = [],
        pf = [],
        xf = [],
        Lf = [],
        Hf = [],
        Zf = [],
        nf = [],
        Df = [],
        Tf = [],
        hf = [],
        af = [],
        Yf = [],
        Wf = [],
        mf = [],
        Of = [],
        rf = [],
        Xf = [],
        of = [],
        Nf = [],
        Ff = [],
        kf = [],
        qf = [],
        ef = [],
        df = [],
        Kf = [],
        Bf = [],
        Qf = [],
        Cf = [],
        Mf = [],
        Uf = [],
        tf = [],
        bf = [],
        Vf = [],
        Ef = [],
        uf = [],
        Ps = [],
        Rs = [],
        As = [],
        fs = [],
        ss = [],
        Ss = [],
        Gs = [],
        ls = [],
        ws = [],
        Is = [],
        gs = [],
        vs = [],
        ys = [],
        zs = [],
        ps = [],
        xs = [],
        Ls = [],
        Hs = [];
      return PP = class extends qR {
        get directIntensity() {
          return (0, aP.d)(this, JP, "f")
        }
        set directIntensity(PP) {
          (0, aP.g)(this, JP, PP, "f")
        }
        get emissiveIntensity() {
          return (0, aP.d)(this, RP, "f")
        }
        set emissiveIntensity(PP) {
          (0, aP.g)(this, RP, PP, "f")
        }
        get environmentIntensity() {
          return (0, aP.d)(this, AP, "f")
        }
        set environmentIntensity(PP) {
          (0, aP.g)(this, AP, PP, "f")
        }
        get specularIntensity() {
          return (0, aP.d)(this, fP, "f")
        }
        set specularIntensity(PP) {
          (0, aP.g)(this, fP, PP, "f")
        }
        get disableBumpMap() {
          return (0, aP.d)(this, SP, "f")
        }
        set disableBumpMap(PP) {
          (0, aP.g)(this, SP, PP, "f")
        }
        get albedoTexture() {
          return (0, aP.d)(this, GP, "f")
        }
        set albedoTexture(PP) {
          (0, aP.g)(this, GP, PP, "f")
        }
        get baseWeightTexture() {
          return (0, aP.d)(this, lP, "f")
        }
        set baseWeightTexture(PP) {
          (0, aP.g)(this, lP, PP, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, aP.d)(this, wP, "f")
        }
        set baseDiffuseRoughnessTexture(PP) {
          (0, aP.g)(this, wP, PP, "f")
        }
        get ambientTexture() {
          return (0, aP.d)(this, IP, "f")
        }
        set ambientTexture(PP) {
          (0, aP.g)(this, IP, PP, "f")
        }
        get ambientTextureStrength() {
          return (0, aP.d)(this, gP, "f")
        }
        set ambientTextureStrength(PP) {
          (0, aP.g)(this, gP, PP, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, aP.d)(this, jP, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(PP) {
          (0, aP.g)(this, jP, PP, "f")
        }
        get opacityTexture() {
          return (0, aP.d)(this, vP, "f")
        }
        set opacityTexture(PP) {
          (0, aP.g)(this, vP, PP, "f")
        }
        get reflectionTexture() {
          return (0, aP.d)(this, yP, "f")
        }
        set reflectionTexture(PP) {
          (0, aP.g)(this, yP, PP, "f")
        }
        get emissiveTexture() {
          return (0, aP.d)(this, zP, "f")
        }
        set emissiveTexture(PP) {
          (0, aP.g)(this, zP, PP, "f")
        }
        get reflectivityTexture() {
          return (0, aP.d)(this, pP, "f")
        }
        set reflectivityTexture(PP) {
          (0, aP.g)(this, pP, PP, "f")
        }
        get metallicTexture() {
          return (0, aP.d)(this, xP, "f")
        }
        set metallicTexture(PP) {
          (0, aP.g)(this, xP, PP, "f")
        }
        get metallic() {
          return (0, aP.d)(this, LP, "f")
        }
        set metallic(PP) {
          (0, aP.g)(this, LP, PP, "f")
        }
        get roughness() {
          return (0, aP.d)(this, HP, "f")
        }
        set roughness(PP) {
          (0, aP.g)(this, HP, PP, "f")
        }
        get metallicF0Factor() {
          return (0, aP.d)(this, ZP, "f")
        }
        set metallicF0Factor(PP) {
          (0, aP.g)(this, ZP, PP, "f")
        }
        get metallicReflectanceColor() {
          return (0, aP.d)(this, nP, "f")
        }
        set metallicReflectanceColor(PP) {
          (0, aP.g)(this, nP, PP, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, aP.d)(this, DP, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(PP) {
          (0, aP.g)(this, DP, PP, "f")
        }
        get metallicReflectanceTexture() {
          return (0, aP.d)(this, TP, "f")
        }
        set metallicReflectanceTexture(PP) {
          (0, aP.g)(this, TP, PP, "f")
        }
        get reflectanceTexture() {
          return (0, aP.d)(this, hP, "f")
        }
        set reflectanceTexture(PP) {
          (0, aP.g)(this, hP, PP, "f")
        }
        get microSurfaceTexture() {
          return (0, aP.d)(this, iP, "f")
        }
        set microSurfaceTexture(PP) {
          (0, aP.g)(this, iP, PP, "f")
        }
        get bumpTexture() {
          return (0, aP.d)(this, WP, "f")
        }
        set bumpTexture(PP) {
          (0, aP.g)(this, WP, PP, "f")
        }
        get lightmapTexture() {
          return (0, aP.d)(this, mP, "f")
        }
        set lightmapTexture(PP) {
          (0, aP.g)(this, mP, PP, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(PP) {
          this.subSurface.refractionTexture = PP, PP ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, aP.d)(this, OP, "f")
        }
        set ambientColor(PP) {
          (0, aP.g)(this, OP, PP, "f")
        }
        get albedoColor() {
          return (0, aP.d)(this, rP, "f")
        }
        set albedoColor(PP) {
          (0, aP.g)(this, rP, PP, "f")
        }
        get baseWeight() {
          return (0, aP.d)(this, XP, "f")
        }
        set baseWeight(PP) {
          (0, aP.g)(this, XP, PP, "f")
        }
        get baseDiffuseRoughness() {
          return (0, aP.d)(this, NP, "f")
        }
        set baseDiffuseRoughness(PP) {
          (0, aP.g)(this, NP, PP, "f")
        }
        get reflectivityColor() {
          return (0, aP.d)(this, cP, "f")
        }
        set reflectivityColor(PP) {
          (0, aP.g)(this, cP, PP, "f")
        }
        get reflectionColor() {
          return (0, aP.d)(this, FP, "f")
        }
        set reflectionColor(PP) {
          (0, aP.g)(this, FP, PP, "f")
        }
        get emissiveColor() {
          return (0, aP.d)(this, kP, "f")
        }
        set emissiveColor(PP) {
          (0, aP.g)(this, kP, PP, "f")
        }
        get microSurface() {
          return (0, aP.d)(this, qP, "f")
        }
        set microSurface(PP) {
          (0, aP.g)(this, qP, PP, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(PP) {
          this.subSurface.indexOfRefraction = PP
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(PP) {
          this.subSurface.invertRefractionY = PP
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(PP) {
          this.subSurface.linkRefractionWithTransparency = PP, PP && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, aP.d)(this, eP, "f")
        }
        set useLightmapAsShadowmap(PP) {
          (0, aP.g)(this, eP, PP, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, aP.d)(this, dP, "f")
        }
        set useAlphaFromAlbedoTexture(PP) {
          (0, aP.g)(this, dP, PP, "f")
        }
        get forceAlphaTest() {
          return (0, aP.d)(this, KP, "f")
        }
        set forceAlphaTest(PP) {
          (0, aP.g)(this, KP, PP, "f")
        }
        get alphaCutOff() {
          return (0, aP.d)(this, BP, "f")
        }
        set alphaCutOff(PP) {
          (0, aP.g)(this, BP, PP, "f")
        }
        get useSpecularOverAlpha() {
          return (0, aP.d)(this, QP, "f")
        }
        set useSpecularOverAlpha(PP) {
          (0, aP.g)(this, QP, PP, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, aP.d)(this, MP, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(PP) {
          (0, aP.g)(this, MP, PP, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, aP.d)(this, UP, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(PP) {
          (0, aP.g)(this, UP, PP, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, aP.d)(this, tP, "f")
        }
        set useRoughnessFromMetallicTextureGreen(PP) {
          (0, aP.g)(this, tP, PP, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, aP.d)(this, bP, "f")
        }
        set useMetallnessFromMetallicTextureBlue(PP) {
          (0, aP.g)(this, bP, PP, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, aP.d)(this, VP, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(PP) {
          (0, aP.g)(this, VP, PP, "f")
        }
        get useAmbientInGrayScale() {
          return (0, aP.d)(this, EP, "f")
        }
        set useAmbientInGrayScale(PP) {
          (0, aP.g)(this, EP, PP, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, aP.d)(this, uP, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(PP) {
          (0, aP.g)(this, uP, PP, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === DJ.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(PP) {
          PP !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = PP ? DJ.LIGHTFALLOFF_PHYSICAL : DJ.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === DJ.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(PP) {
          PP !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = PP ? DJ.LIGHTFALLOFF_GLTF : DJ.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, aP.d)(this, PJ, "f")
        }
        set useRadianceOverAlpha(PP) {
          (0, aP.g)(this, PJ, PP, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, aP.d)(this, JJ, "f")
        }
        set useObjectSpaceNormalMap(PP) {
          (0, aP.g)(this, JJ, PP, "f")
        }
        get useParallax() {
          return (0, aP.d)(this, RJ, "f")
        }
        set useParallax(PP) {
          (0, aP.g)(this, RJ, PP, "f")
        }
        get useParallaxOcclusion() {
          return (0, aP.d)(this, AJ, "f")
        }
        set useParallaxOcclusion(PP) {
          (0, aP.g)(this, AJ, PP, "f")
        }
        get parallaxScaleBias() {
          return (0, aP.d)(this, fJ, "f")
        }
        set parallaxScaleBias(PP) {
          (0, aP.g)(this, fJ, PP, "f")
        }
        get disableLighting() {
          return (0, aP.d)(this, sJ, "f")
        }
        set disableLighting(PP) {
          (0, aP.g)(this, sJ, PP, "f")
        }
        get forceIrradianceInFragment() {
          return (0, aP.d)(this, SJ, "f")
        }
        set forceIrradianceInFragment(PP) {
          (0, aP.g)(this, SJ, PP, "f")
        }
        get maxSimultaneousLights() {
          return (0, aP.d)(this, GJ, "f")
        }
        set maxSimultaneousLights(PP) {
          (0, aP.g)(this, GJ, PP, "f")
        }
        get invertNormalMapX() {
          return (0, aP.d)(this, lJ, "f")
        }
        set invertNormalMapX(PP) {
          (0, aP.g)(this, lJ, PP, "f")
        }
        get invertNormalMapY() {
          return (0, aP.d)(this, wJ, "f")
        }
        set invertNormalMapY(PP) {
          (0, aP.g)(this, wJ, PP, "f")
        }
        get twoSidedLighting() {
          return (0, aP.d)(this, IJ, "f")
        }
        set twoSidedLighting(PP) {
          (0, aP.g)(this, IJ, PP, "f")
        }
        get useAlphaFresnel() {
          return (0, aP.d)(this, gJ, "f")
        }
        set useAlphaFresnel(PP) {
          (0, aP.g)(this, gJ, PP, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, aP.d)(this, jJ, "f")
        }
        set useLinearAlphaFresnel(PP) {
          (0, aP.g)(this, jJ, PP, "f")
        }
        get environmentBRDFTexture() {
          return (0, aP.d)(this, vJ, "f")
        }
        set environmentBRDFTexture(PP) {
          (0, aP.g)(this, vJ, PP, "f")
        }
        get forceNormalForward() {
          return (0, aP.d)(this, yJ, "f")
        }
        set forceNormalForward(PP) {
          (0, aP.g)(this, yJ, PP, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, aP.d)(this, zJ, "f")
        }
        set enableSpecularAntiAliasing(PP) {
          (0, aP.g)(this, zJ, PP, "f")
        }
        get useHorizonOcclusion() {
          return (0, aP.d)(this, pJ, "f")
        }
        set useHorizonOcclusion(PP) {
          (0, aP.g)(this, pJ, PP, "f")
        }
        get useRadianceOcclusion() {
          return (0, aP.d)(this, xJ, "f")
        }
        set useRadianceOcclusion(PP) {
          (0, aP.g)(this, xJ, PP, "f")
        }
        get unlit() {
          return (0, aP.d)(this, LJ, "f")
        }
        set unlit(PP) {
          (0, aP.g)(this, LJ, PP, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, aP.d)(this, HJ, "f")
        }
        set applyDecalMapAfterDetailMap(PP) {
          (0, aP.g)(this, HJ, PP, "f")
        }
        constructor(sP, YP) {
          super(sP, YP, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), JP.set(this, ((0, aP.l)(this, eR), (0, aP.l)(this, dR, 1))), RP.set(this, ((0, aP.l)(this, KR), (0, aP.l)(this, BR, 1))), AP.set(this, ((0, aP.l)(this, QR), (0, aP.l)(this, CR, 1))), fP.set(this, ((0, aP.l)(this, MR), (0, aP.l)(this, UR, 1))), SP.set(this, ((0, aP.l)(this, tR), (0, aP.l)(this, bR, !1))), GP.set(this, ((0, aP.l)(this, VR), (0, aP.l)(this, ER, void 0))), lP.set(this, ((0, aP.l)(this, uR), (0, aP.l)(this, PA, void 0))), wP.set(this, ((0, aP.l)(this, JA), (0, aP.l)(this, RA, void 0))), IP.set(this, ((0, aP.l)(this, AA), (0, aP.l)(this, fA, void 0))), gP.set(this, ((0, aP.l)(this, sA), (0, aP.l)(this, SA, 1))), jP.set(this, ((0, aP.l)(this, GA), (0, aP.l)(this, lA, PP.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), vP.set(this, ((0, aP.l)(this, wA), (0, aP.l)(this, IA, void 0))), yP.set(this, ((0, aP.l)(this, gA), (0, aP.l)(this, jA, void 0))), zP.set(this, ((0, aP.l)(this, vA), (0, aP.l)(this, yA, void 0))), pP.set(this, ((0, aP.l)(this, zA), (0, aP.l)(this, pA, void 0))), xP.set(this, ((0, aP.l)(this, xA), (0, aP.l)(this, LA, void 0))), LP.set(this, ((0, aP.l)(this, HA), (0, aP.l)(this, ZA, void 0))), HP.set(this, ((0, aP.l)(this, nA), (0, aP.l)(this, DA, void 0))), ZP.set(this, ((0, aP.l)(this, TA), (0, aP.l)(this, hA, 1))), nP.set(this, ((0, aP.l)(this, aA), (0, aP.l)(this, YA, CP.c.White()))), DP.set(this, ((0, aP.l)(this, iA), (0, aP.l)(this, WA, !1))), TP.set(this, ((0, aP.l)(this, mA), (0, aP.l)(this, OA, void 0))), hP.set(this, ((0, aP.l)(this, rA), (0, aP.l)(this, XA, void 0))), iP.set(this, ((0, aP.l)(this, oA), (0, aP.l)(this, NA, void 0))), WP.set(this, ((0, aP.l)(this, cA), (0, aP.l)(this, FA, void 0))), mP.set(this, ((0, aP.l)(this, kA), (0, aP.l)(this, qA, void 0))), OP.set(this, ((0, aP.l)(this, eA), (0, aP.l)(this, dA, new CP.c(0, 0, 0)))), rP.set(this, ((0, aP.l)(this, KA), (0, aP.l)(this, BA, new CP.c(1, 1, 1)))), XP.set(this, ((0, aP.l)(this, QA), (0, aP.l)(this, CA, 1))), NP.set(this, ((0, aP.l)(this, MA), (0, aP.l)(this, UA, void 0))), cP.set(this, ((0, aP.l)(this, tA), (0, aP.l)(this, bA, new CP.c(1, 1, 1)))), FP.set(this, ((0, aP.l)(this, VA), (0, aP.l)(this, EA, new CP.c(1, 1, 1)))), kP.set(this, ((0, aP.l)(this, uA), (0, aP.l)(this, Pf, new CP.c(0, 0, 0)))), qP.set(this, ((0, aP.l)(this, Jf), (0, aP.l)(this, Rf, 1))), eP.set(this, ((0, aP.l)(this, Af), (0, aP.l)(this, ff, !1))), dP.set(this, ((0, aP.l)(this, sf), (0, aP.l)(this, Sf, !1))), KP.set(this, ((0, aP.l)(this, Gf), (0, aP.l)(this, lf, !1))), BP.set(this, ((0, aP.l)(this, wf), (0, aP.l)(this, If, .4))), QP.set(this, ((0, aP.l)(this, gf), (0, aP.l)(this, jf, !0))), MP.set(this, ((0, aP.l)(this, vf), (0, aP.l)(this, yf, !1))), UP.set(this, ((0, aP.l)(this, zf), (0, aP.l)(this, pf, !0))), tP.set(this, ((0, aP.l)(this, xf), (0, aP.l)(this, Lf, !1))), bP.set(this, ((0, aP.l)(this, Hf), (0, aP.l)(this, Zf, !1))), VP.set(this, ((0, aP.l)(this, nf), (0, aP.l)(this, Df, !1))), EP.set(this, ((0, aP.l)(this, Tf), (0, aP.l)(this, hf, !1))), uP.set(this, ((0, aP.l)(this, af), (0, aP.l)(this, Yf, !1))), PJ.set(this, ((0, aP.l)(this, Wf), (0, aP.l)(this, mf, !0))), JJ.set(this, ((0, aP.l)(this, Of), (0, aP.l)(this, rf, !1))), RJ.set(this, ((0, aP.l)(this, Xf), (0, aP.l)(this, of, !1))), AJ.set(this, ((0, aP.l)(this, Nf), (0, aP.l)(this, Ff, !1))), fJ.set(this, ((0, aP.l)(this, kf), (0, aP.l)(this, qf, .05))), sJ.set(this, ((0, aP.l)(this, ef), (0, aP.l)(this, df, !1))), SJ.set(this, ((0, aP.l)(this, Kf), (0, aP.l)(this, Bf, !1))), GJ.set(this, ((0, aP.l)(this, Qf), (0, aP.l)(this, Cf, 4))), lJ.set(this, ((0, aP.l)(this, Mf), (0, aP.l)(this, Uf, !1))), wJ.set(this, ((0, aP.l)(this, tf), (0, aP.l)(this, bf, !1))), IJ.set(this, ((0, aP.l)(this, Vf), (0, aP.l)(this, Ef, !1))), gJ.set(this, ((0, aP.l)(this, uf), (0, aP.l)(this, Ps, !1))), jJ.set(this, ((0, aP.l)(this, Rs), (0, aP.l)(this, As, !1))), vJ.set(this, ((0, aP.l)(this, fs), (0, aP.l)(this, ss, null))), yJ.set(this, ((0, aP.l)(this, Ss), (0, aP.l)(this, Gs, !1))), zJ.set(this, ((0, aP.l)(this, ls), (0, aP.l)(this, ws, !1))), pJ.set(this, ((0, aP.l)(this, Is), (0, aP.l)(this, gs, !0))), xJ.set(this, ((0, aP.l)(this, vs), (0, aP.l)(this, ys, !0))), LJ.set(this, ((0, aP.l)(this, zs), (0, aP.l)(this, ps, !1))), HJ.set(this, ((0, aP.l)(this, xs), (0, aP.l)(this, Ls, !1))), (0, aP.l)(this, Hs), this._environmentBRDFTexture = oP(this.YM())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(JP) {
          let RP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const fP = TJ.d.Clone((() => new PP(JP, this.YM())), this, {
            cloneTexturesOnlyOnce: RP
          });
          return fP.id = JP, fP.name = JP, this.stencil.copyTo(fP.stencil), this._clonePlugins(fP, AP), fP
        }
        serialize() {
          const PP = super.serialize();
          return PP.customType = "BABYLON.PBRMaterial", PP
        }
        static Parse(JP, RP, AP) {
          const fP = TJ.d.Parse((() => new PP(JP.name, RP)), JP, RP, AP);
          return JP.stencil && fP.stencil.parse(JP.stencil, RP, AP), sP.c._ParsePlugins(JP, fP, RP, AP), JP.clearCoat && fP.clearCoat.parse(JP.clearCoat, RP, AP), JP.anisotropy && fP.anisotropy.parse(JP.anisotropy, RP, AP), JP.brdf && fP.brdf.parse(JP.brdf, RP, AP), JP.sheen && fP.sheen.parse(JP.sheen, RP, AP), JP.subSurface && fP.subSurface.parse(JP.subSurface, RP, AP), JP.iridescence && fP.iridescence.parse(JP.iridescence, RP, AP), fP
        }
      }, JP = new WeakMap, RP = new WeakMap, AP = new WeakMap, fP = new WeakMap, SP = new WeakMap, GP = new WeakMap, lP = new WeakMap, wP = new WeakMap, IP = new WeakMap, gP = new WeakMap, jP = new WeakMap, vP = new WeakMap, yP = new WeakMap, zP = new WeakMap, pP = new WeakMap, xP = new WeakMap, LP = new WeakMap, HP = new WeakMap, ZP = new WeakMap, nP = new WeakMap, DP = new WeakMap, TP = new WeakMap, hP = new WeakMap, iP = new WeakMap, WP = new WeakMap, mP = new WeakMap, OP = new WeakMap, rP = new WeakMap, XP = new WeakMap, NP = new WeakMap, cP = new WeakMap, FP = new WeakMap, kP = new WeakMap, qP = new WeakMap, eP = new WeakMap, dP = new WeakMap, KP = new WeakMap, BP = new WeakMap, QP = new WeakMap, MP = new WeakMap, UP = new WeakMap, tP = new WeakMap, bP = new WeakMap, VP = new WeakMap, EP = new WeakMap, uP = new WeakMap, PJ = new WeakMap, JJ = new WeakMap, RJ = new WeakMap, AJ = new WeakMap, fJ = new WeakMap, sJ = new WeakMap, SJ = new WeakMap, GJ = new WeakMap, lJ = new WeakMap, wJ = new WeakMap, IJ = new WeakMap, gJ = new WeakMap, jJ = new WeakMap, vJ = new WeakMap, yJ = new WeakMap, zJ = new WeakMap, pJ = new WeakMap, xJ = new WeakMap, LJ = new WeakMap, HJ = new WeakMap, (() => {
        const JP = "function" === typeof Symbol && Symbol.metadata ? Object.create(qR[Symbol.metadata] ?? null) : void 0;
        ZJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], nJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], hJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], aJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], YJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], iJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], WJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], mJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], OJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], rJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], XJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], oJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], NJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], cJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], FJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], kJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], qJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], eJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], dJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], KJ = [(0, YP.k)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], BJ = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], QJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], CJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], MJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], UJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], tJ = [(0, YP.B)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty", null)], bJ = [(0, YP.k)("ambient"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], VJ = [(0, YP.k)("albedo"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], EJ = [(0, YP.F)("baseWeight"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], uJ = [(0, YP.F)("baseDiffuseRoughness"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], PR = [(0, YP.k)("reflectivity"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], JR = [(0, YP.k)("reflection"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], RR = [(0, YP.k)("emissive"), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], AR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], fR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], sR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], SR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], GR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], lR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], wR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], IR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], gR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], jR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], vR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], yR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], zR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], pR = [(0, YP.F)()], xR = [(0, YP.F)()], LR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], HR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], ZR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], nR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], DR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], TR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsLightsDirty")], hR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], aR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsLightsDirty")], YR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], iR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], WR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], mR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], OR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], rR = [(0, YP.d)("_markAllSubMeshesAsTexturesDirty")], XR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], oR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], NR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], cR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsTexturesDirty")], FR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], kR = [(0, YP.F)(), (0, YP.d)("_markAllSubMeshesAsMiscDirty")], (0, aP.j)(PP, null, ZJ, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "directIntensity" in PP,
            get: PP => PP.directIntensity,
            set: (PP, JP) => {
              PP.directIntensity = JP
            }
          },
          metadata: JP
        }, dR, KR), (0, aP.j)(PP, null, nJ, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "emissiveIntensity" in PP,
            get: PP => PP.emissiveIntensity,
            set: (PP, JP) => {
              PP.emissiveIntensity = JP
            }
          },
          metadata: JP
        }, BR, QR), (0, aP.j)(PP, null, hJ, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "environmentIntensity" in PP,
            get: PP => PP.environmentIntensity,
            set: (PP, JP) => {
              PP.environmentIntensity = JP
            }
          },
          metadata: JP
        }, CR, MR), (0, aP.j)(PP, null, aJ, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: PP => "specularIntensity" in PP,
            get: PP => PP.specularIntensity,
            set: (PP, JP) => {
              PP.specularIntensity = JP
            }
          },
          metadata: JP
        }, UR, tR), (0, aP.j)(PP, null, YJ, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: PP => "disableBumpMap" in PP,
            get: PP => PP.disableBumpMap,
            set: (PP, JP) => {
              PP.disableBumpMap = JP
            }
          },
          metadata: JP
        }, bR, VR), (0, aP.j)(PP, null, iJ, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "albedoTexture" in PP,
            get: PP => PP.albedoTexture,
            set: (PP, JP) => {
              PP.albedoTexture = JP
            }
          },
          metadata: JP
        }, ER, uR), (0, aP.j)(PP, null, WJ, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "baseWeightTexture" in PP,
            get: PP => PP.baseWeightTexture,
            set: (PP, JP) => {
              PP.baseWeightTexture = JP
            }
          },
          metadata: JP
        }, PA, JA), (0, aP.j)(PP, null, mJ, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "baseDiffuseRoughnessTexture" in PP,
            get: PP => PP.baseDiffuseRoughnessTexture,
            set: (PP, JP) => {
              PP.baseDiffuseRoughnessTexture = JP
            }
          },
          metadata: JP
        }, RA, AA), (0, aP.j)(PP, null, OJ, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "ambientTexture" in PP,
            get: PP => PP.ambientTexture,
            set: (PP, JP) => {
              PP.ambientTexture = JP
            }
          },
          metadata: JP
        }, fA, sA), (0, aP.j)(PP, null, rJ, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: PP => "ambientTextureStrength" in PP,
            get: PP => PP.ambientTextureStrength,
            set: (PP, JP) => {
              PP.ambientTextureStrength = JP
            }
          },
          metadata: JP
        }, SA, GA), (0, aP.j)(PP, null, XJ, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: PP => "ambientTextureImpactOnAnalyticalLights" in PP,
            get: PP => PP.ambientTextureImpactOnAnalyticalLights,
            set: (PP, JP) => {
              PP.ambientTextureImpactOnAnalyticalLights = JP
            }
          },
          metadata: JP
        }, lA, wA), (0, aP.j)(PP, null, oJ, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "opacityTexture" in PP,
            get: PP => PP.opacityTexture,
            set: (PP, JP) => {
              PP.opacityTexture = JP
            }
          },
          metadata: JP
        }, IA, gA), (0, aP.j)(PP, null, NJ, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "reflectionTexture" in PP,
            get: PP => PP.reflectionTexture,
            set: (PP, JP) => {
              PP.reflectionTexture = JP
            }
          },
          metadata: JP
        }, jA, vA), (0, aP.j)(PP, null, cJ, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "emissiveTexture" in PP,
            get: PP => PP.emissiveTexture,
            set: (PP, JP) => {
              PP.emissiveTexture = JP
            }
          },
          metadata: JP
        }, yA, zA), (0, aP.j)(PP, null, FJ, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "reflectivityTexture" in PP,
            get: PP => PP.reflectivityTexture,
            set: (PP, JP) => {
              PP.reflectivityTexture = JP
            }
          },
          metadata: JP
        }, pA, xA), (0, aP.j)(PP, null, kJ, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "metallicTexture" in PP,
            get: PP => PP.metallicTexture,
            set: (PP, JP) => {
              PP.metallicTexture = JP
            }
          },
          metadata: JP
        }, LA, HA), (0, aP.j)(PP, null, qJ, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: PP => "metallic" in PP,
            get: PP => PP.metallic,
            set: (PP, JP) => {
              PP.metallic = JP
            }
          },
          metadata: JP
        }, ZA, nA), (0, aP.j)(PP, null, eJ, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "roughness" in PP,
            get: PP => PP.roughness,
            set: (PP, JP) => {
              PP.roughness = JP
            }
          },
          metadata: JP
        }, DA, TA), (0, aP.j)(PP, null, dJ, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: PP => "metallicF0Factor" in PP,
            get: PP => PP.metallicF0Factor,
            set: (PP, JP) => {
              PP.metallicF0Factor = JP
            }
          },
          metadata: JP
        }, hA, aA), (0, aP.j)(PP, null, KJ, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "metallicReflectanceColor" in PP,
            get: PP => PP.metallicReflectanceColor,
            set: (PP, JP) => {
              PP.metallicReflectanceColor = JP
            }
          },
          metadata: JP
        }, YA, iA), (0, aP.j)(PP, null, BJ, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "useOnlyMetallicFromMetallicReflectanceTexture" in PP,
            get: PP => PP.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (PP, JP) => {
              PP.useOnlyMetallicFromMetallicReflectanceTexture = JP
            }
          },
          metadata: JP
        }, WA, mA), (0, aP.j)(PP, null, QJ, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "metallicReflectanceTexture" in PP,
            get: PP => PP.metallicReflectanceTexture,
            set: (PP, JP) => {
              PP.metallicReflectanceTexture = JP
            }
          },
          metadata: JP
        }, OA, rA), (0, aP.j)(PP, null, CJ, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "reflectanceTexture" in PP,
            get: PP => PP.reflectanceTexture,
            set: (PP, JP) => {
              PP.reflectanceTexture = JP
            }
          },
          metadata: JP
        }, XA, oA), (0, aP.j)(PP, null, MJ, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "microSurfaceTexture" in PP,
            get: PP => PP.microSurfaceTexture,
            set: (PP, JP) => {
              PP.microSurfaceTexture = JP
            }
          },
          metadata: JP
        }, NA, cA), (0, aP.j)(PP, null, UJ, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "bumpTexture" in PP,
            get: PP => PP.bumpTexture,
            set: (PP, JP) => {
              PP.bumpTexture = JP
            }
          },
          metadata: JP
        }, FA, kA), (0, aP.j)(PP, null, tJ, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "lightmapTexture" in PP,
            get: PP => PP.lightmapTexture,
            set: (PP, JP) => {
              PP.lightmapTexture = JP
            }
          },
          metadata: JP
        }, qA, eA), (0, aP.j)(PP, null, bJ, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "ambientColor" in PP,
            get: PP => PP.ambientColor,
            set: (PP, JP) => {
              PP.ambientColor = JP
            }
          },
          metadata: JP
        }, dA, KA), (0, aP.j)(PP, null, VJ, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "albedoColor" in PP,
            get: PP => PP.albedoColor,
            set: (PP, JP) => {
              PP.albedoColor = JP
            }
          },
          metadata: JP
        }, BA, QA), (0, aP.j)(PP, null, EJ, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: PP => "baseWeight" in PP,
            get: PP => PP.baseWeight,
            set: (PP, JP) => {
              PP.baseWeight = JP
            }
          },
          metadata: JP
        }, CA, MA), (0, aP.j)(PP, null, uJ, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: PP => "baseDiffuseRoughness" in PP,
            get: PP => PP.baseDiffuseRoughness,
            set: (PP, JP) => {
              PP.baseDiffuseRoughness = JP
            }
          },
          metadata: JP
        }, UA, tA), (0, aP.j)(PP, null, PR, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "reflectivityColor" in PP,
            get: PP => PP.reflectivityColor,
            set: (PP, JP) => {
              PP.reflectivityColor = JP
            }
          },
          metadata: JP
        }, bA, VA), (0, aP.j)(PP, null, JR, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "reflectionColor" in PP,
            get: PP => PP.reflectionColor,
            set: (PP, JP) => {
              PP.reflectionColor = JP
            }
          },
          metadata: JP
        }, EA, uA), (0, aP.j)(PP, null, RR, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: PP => "emissiveColor" in PP,
            get: PP => PP.emissiveColor,
            set: (PP, JP) => {
              PP.emissiveColor = JP
            }
          },
          metadata: JP
        }, Pf, Jf), (0, aP.j)(PP, null, AR, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: PP => "microSurface" in PP,
            get: PP => PP.microSurface,
            set: (PP, JP) => {
              PP.microSurface = JP
            }
          },
          metadata: JP
        }, Rf, Af), (0, aP.j)(PP, null, fR, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: PP => "useLightmapAsShadowmap" in PP,
            get: PP => PP.useLightmapAsShadowmap,
            set: (PP, JP) => {
              PP.useLightmapAsShadowmap = JP
            }
          },
          metadata: JP
        }, ff, sf), (0, aP.j)(PP, null, sR, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAlphaFromAlbedoTexture" in PP,
            get: PP => PP.useAlphaFromAlbedoTexture,
            set: (PP, JP) => {
              PP.useAlphaFromAlbedoTexture = JP
            }
          },
          metadata: JP
        }, Sf, Gf), (0, aP.j)(PP, null, SR, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: PP => "forceAlphaTest" in PP,
            get: PP => PP.forceAlphaTest,
            set: (PP, JP) => {
              PP.forceAlphaTest = JP
            }
          },
          metadata: JP
        }, lf, wf), (0, aP.j)(PP, null, GR, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: PP => "alphaCutOff" in PP,
            get: PP => PP.alphaCutOff,
            set: (PP, JP) => {
              PP.alphaCutOff = JP
            }
          },
          metadata: JP
        }, If, gf), (0, aP.j)(PP, null, lR, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "useSpecularOverAlpha" in PP,
            get: PP => PP.useSpecularOverAlpha,
            set: (PP, JP) => {
              PP.useSpecularOverAlpha = JP
            }
          },
          metadata: JP
        }, jf, vf), (0, aP.j)(PP, null, wR, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "useMicroSurfaceFromReflectivityMapAlpha" in PP,
            get: PP => PP.useMicroSurfaceFromReflectivityMapAlpha,
            set: (PP, JP) => {
              PP.useMicroSurfaceFromReflectivityMapAlpha = JP
            }
          },
          metadata: JP
        }, yf, zf), (0, aP.j)(PP, null, IR, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRoughnessFromMetallicTextureAlpha" in PP,
            get: PP => PP.useRoughnessFromMetallicTextureAlpha,
            set: (PP, JP) => {
              PP.useRoughnessFromMetallicTextureAlpha = JP
            }
          },
          metadata: JP
        }, pf, xf), (0, aP.j)(PP, null, gR, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRoughnessFromMetallicTextureGreen" in PP,
            get: PP => PP.useRoughnessFromMetallicTextureGreen,
            set: (PP, JP) => {
              PP.useRoughnessFromMetallicTextureGreen = JP
            }
          },
          metadata: JP
        }, Lf, Hf), (0, aP.j)(PP, null, jR, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: PP => "useMetallnessFromMetallicTextureBlue" in PP,
            get: PP => PP.useMetallnessFromMetallicTextureBlue,
            set: (PP, JP) => {
              PP.useMetallnessFromMetallicTextureBlue = JP
            }
          },
          metadata: JP
        }, Zf, nf), (0, aP.j)(PP, null, vR, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAmbientOcclusionFromMetallicTextureRed" in PP,
            get: PP => PP.useAmbientOcclusionFromMetallicTextureRed,
            set: (PP, JP) => {
              PP.useAmbientOcclusionFromMetallicTextureRed = JP
            }
          },
          metadata: JP
        }, Df, Tf), (0, aP.j)(PP, null, yR, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAmbientInGrayScale" in PP,
            get: PP => PP.useAmbientInGrayScale,
            set: (PP, JP) => {
              PP.useAmbientInGrayScale = JP
            }
          },
          metadata: JP
        }, hf, af), (0, aP.j)(PP, null, zR, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAutoMicroSurfaceFromReflectivityMap" in PP,
            get: PP => PP.useAutoMicroSurfaceFromReflectivityMap,
            set: (PP, JP) => {
              PP.useAutoMicroSurfaceFromReflectivityMap = JP
            }
          },
          metadata: JP
        }, Yf, Wf), (0, aP.j)(PP, null, pR, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: PP => "usePhysicalLightFalloff" in PP,
            get: PP => PP.usePhysicalLightFalloff
          },
          metadata: JP
        }, null, eR), (0, aP.j)(PP, null, xR, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: PP => "useGLTFLightFalloff" in PP,
            get: PP => PP.useGLTFLightFalloff
          },
          metadata: JP
        }, null, eR), (0, aP.j)(PP, null, LR, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRadianceOverAlpha" in PP,
            get: PP => PP.useRadianceOverAlpha,
            set: (PP, JP) => {
              PP.useRadianceOverAlpha = JP
            }
          },
          metadata: JP
        }, mf, Of), (0, aP.j)(PP, null, HR, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: PP => "useObjectSpaceNormalMap" in PP,
            get: PP => PP.useObjectSpaceNormalMap,
            set: (PP, JP) => {
              PP.useObjectSpaceNormalMap = JP
            }
          },
          metadata: JP
        }, rf, Xf), (0, aP.j)(PP, null, ZR, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: PP => "useParallax" in PP,
            get: PP => PP.useParallax,
            set: (PP, JP) => {
              PP.useParallax = JP
            }
          },
          metadata: JP
        }, of, Nf), (0, aP.j)(PP, null, nR, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: PP => "useParallaxOcclusion" in PP,
            get: PP => PP.useParallaxOcclusion,
            set: (PP, JP) => {
              PP.useParallaxOcclusion = JP
            }
          },
          metadata: JP
        }, Ff, kf), (0, aP.j)(PP, null, DR, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: PP => "parallaxScaleBias" in PP,
            get: PP => PP.parallaxScaleBias,
            set: (PP, JP) => {
              PP.parallaxScaleBias = JP
            }
          },
          metadata: JP
        }, qf, ef), (0, aP.j)(PP, null, TR, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: PP => "disableLighting" in PP,
            get: PP => PP.disableLighting,
            set: (PP, JP) => {
              PP.disableLighting = JP
            }
          },
          metadata: JP
        }, df, Kf), (0, aP.j)(PP, null, hR, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: PP => "forceIrradianceInFragment" in PP,
            get: PP => PP.forceIrradianceInFragment,
            set: (PP, JP) => {
              PP.forceIrradianceInFragment = JP
            }
          },
          metadata: JP
        }, Bf, Qf), (0, aP.j)(PP, null, aR, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: PP => "maxSimultaneousLights" in PP,
            get: PP => PP.maxSimultaneousLights,
            set: (PP, JP) => {
              PP.maxSimultaneousLights = JP
            }
          },
          metadata: JP
        }, Cf, Mf), (0, aP.j)(PP, null, YR, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: PP => "invertNormalMapX" in PP,
            get: PP => PP.invertNormalMapX,
            set: (PP, JP) => {
              PP.invertNormalMapX = JP
            }
          },
          metadata: JP
        }, Uf, tf), (0, aP.j)(PP, null, iR, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: PP => "invertNormalMapY" in PP,
            get: PP => PP.invertNormalMapY,
            set: (PP, JP) => {
              PP.invertNormalMapY = JP
            }
          },
          metadata: JP
        }, bf, Vf), (0, aP.j)(PP, null, WR, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: PP => "twoSidedLighting" in PP,
            get: PP => PP.twoSidedLighting,
            set: (PP, JP) => {
              PP.twoSidedLighting = JP
            }
          },
          metadata: JP
        }, Ef, uf), (0, aP.j)(PP, null, mR, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: PP => "useAlphaFresnel" in PP,
            get: PP => PP.useAlphaFresnel,
            set: (PP, JP) => {
              PP.useAlphaFresnel = JP
            }
          },
          metadata: JP
        }, Ps, Rs), (0, aP.j)(PP, null, OR, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: PP => "useLinearAlphaFresnel" in PP,
            get: PP => PP.useLinearAlphaFresnel,
            set: (PP, JP) => {
              PP.useLinearAlphaFresnel = JP
            }
          },
          metadata: JP
        }, As, fs), (0, aP.j)(PP, null, rR, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: PP => "environmentBRDFTexture" in PP,
            get: PP => PP.environmentBRDFTexture,
            set: (PP, JP) => {
              PP.environmentBRDFTexture = JP
            }
          },
          metadata: JP
        }, ss, Ss), (0, aP.j)(PP, null, XR, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: PP => "forceNormalForward" in PP,
            get: PP => PP.forceNormalForward,
            set: (PP, JP) => {
              PP.forceNormalForward = JP
            }
          },
          metadata: JP
        }, Gs, ls), (0, aP.j)(PP, null, oR, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: PP => "enableSpecularAntiAliasing" in PP,
            get: PP => PP.enableSpecularAntiAliasing,
            set: (PP, JP) => {
              PP.enableSpecularAntiAliasing = JP
            }
          },
          metadata: JP
        }, ws, Is), (0, aP.j)(PP, null, NR, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: PP => "useHorizonOcclusion" in PP,
            get: PP => PP.useHorizonOcclusion,
            set: (PP, JP) => {
              PP.useHorizonOcclusion = JP
            }
          },
          metadata: JP
        }, gs, vs), (0, aP.j)(PP, null, cR, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: PP => "useRadianceOcclusion" in PP,
            get: PP => PP.useRadianceOcclusion,
            set: (PP, JP) => {
              PP.useRadianceOcclusion = JP
            }
          },
          metadata: JP
        }, ys, zs), (0, aP.j)(PP, null, FR, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: PP => "unlit" in PP,
            get: PP => PP.unlit,
            set: (PP, JP) => {
              PP.unlit = JP
            }
          },
          metadata: JP
        }, ps, xs), (0, aP.j)(PP, null, kR, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: PP => "applyDecalMapAfterDetailMap" in PP,
            get: PP => PP.applyDecalMapAfterDetailMap,
            set: (PP, JP) => {
              PP.applyDecalMapAfterDetailMap = JP
            }
          },
          metadata: JP
        }, Ls, Hs), JP && Object.defineProperty(PP, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: JP
        })
      })(), PP.PBRMATERIAL_OPAQUE = DJ.PBRMATERIAL_OPAQUE, PP.PBRMATERIAL_ALPHATEST = DJ.PBRMATERIAL_ALPHATEST, PP.PBRMATERIAL_ALPHABLEND = DJ.PBRMATERIAL_ALPHABLEND, PP.PBRMATERIAL_ALPHATESTANDBLEND = DJ.PBRMATERIAL_ALPHATESTANDBLEND, PP.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = DJ.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, PP
    })();
    const kf = "KHR_materials_diffuse_transmission";

    function qf(PP, JP) {
      const RP = JP.subSurface;
      let AP = null;
      return RP.translucencyIntensityTexture ? AP = RP.translucencyIntensityTexture : RP.thicknessTexture && RP.useMaskFromThicknessTexture && (AP = RP.thicknessTexture), AP && !RP.useGltfStyleTextures ? (iP.e.Warn(`${PP}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${JP.name}`, 1), null) : AP
    }
    class ef {
      constructor(PP) {
        this.name = kf, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
          const JP = qf(PP, RP);
          return JP && AP.push(JP), RP.subSurface.translucencyColorTexture && AP.push(RP.subSurface.translucencyColorTexture), AP
        }
        return AP
      }
      _isExtensionEnabled(PP) {
        if (PP.unlit) return !1;
        const JP = PP.subSurface;
        return !!JP.isTranslucencyEnabled && (!PP.unlit && !JP.useAlbedoToTintTranslucency && JP.useGltfStyleTextures && 1 === JP.volumeIndexOfRefraction && 0 === JP.minimumThickness && 0 === JP.maximumThickness)
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((AP => {
          if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            const AP = RP.subSurface,
              fP = qf(PP, RP),
              sP = 0 == AP.translucencyIntensity ? void 0 : AP.translucencyIntensity,
              SP = this._exporter._materialExporter.getTextureInfo(fP) ?? void 0,
              GP = !AP.translucencyColor || AP.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : AP.translucencyColor.sGP(),
              lP = this._exporter._materialExporter.getTextureInfo(AP.translucencyColorTexture) ?? void 0,
              wP = {
                diffuseTransmissionFactor: sP,
                diffuseTransmissionTexture: SP,
                diffuseTransmissionColorFactor: GP,
                diffuseTransmissionColorTexture: lP
              };
            (SP || lP) && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions = JP.extensions || {}, JP.extensions[kf] = wP
          }
          AP(JP)
        }))
      }
    }
    let df = !1;

    function Kf() {
      df || (df = !0, oA.RegisterExtension(kf, (PP => new ef(PP))))
    }
    Kf();
    const Bf = "KHR_materials_dispersion";
    class Qf {
      constructor() {
        this.name = Bf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(PP) {
        if (PP.unlit) return !1;
        const JP = PP.subSurface;
        return !(!JP.isRefractionEnabled && !JP.isDispersionEnabled)
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            const PP = {
              dispersion: RP.subSurface.dispersion
            };
            JP.extensions = JP.extensions || {}, JP.extensions[Bf] = PP
          }
          PP(JP)
        }))
      }
    }
    let Cf = !1;

    function Mf() {
      Cf || (Cf = !0, oA.RegisterExtension(Bf, (() => new Qf)))
    }
    Mf();
    const Uf = "KHR_materials_emissive_strength";
    class tf {
      constructor() {
        this.name = Uf, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(PP, JP, RP) {
        return await new Promise((PP => {
          if (!(RP instanceof Ff)) return PP(JP);
          const AP = RP.emissiveColor.scale(RP.emissiveIntensity),
            fP = Math.max(...AP.sGP());
          if (fP > 1) {
            JP.emissiveFactor = AP.scale(1 / fP).sGP(), this._wasUsed = !0;
            const PP = {
              emissiveStrength: fP
            };
            JP.extensions || (JP.extensions = {}), JP.extensions[Uf] = PP
          } else JP.emissiveFactor = AP.sGP();
          return PP(JP)
        }))
      }
    }
    let bf = !1;

    function Vf() {
      bf || (bf = !0, oA.RegisterExtension(Uf, (() => new tf)))
    }
    Vf();
    const Ef = "KHR_materials_ior";
    class uf {
      constructor() {
        this.name = Ef, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(PP) {
        return !PP.unlit && (PP instanceof EJ ? 1.5 != PP.specularIor : PP instanceof Ff && (void 0 != PP.indexOfRefraction && 1.5 != PP.indexOfRefraction))
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            const PP = {
              ior: RP.indexOfRefraction
            };
            JP.extensions = JP.extensions || {}, JP.extensions[Ef] = PP
          } else if (RP instanceof EJ && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            const PP = {
              ior: RP.specularIor
            };
            JP.extensions = JP.extensions || {}, JP.extensions[Ef] = PP
          }
          PP(JP)
        }))
      }
    }
    let Ps = !1;

    function Rs() {
      Ps || (Ps = !0, oA.RegisterExtension(Ef, (() => new uf)))
    }
    Rs();
    const As = "KHR_materials_iridescence";
    class fs {
      constructor(PP) {
        this.name = As, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof DJ) {
          if (RP.iridescence.isEnabled) return RP.iridescence.texture && AP.push(RP.iridescence.texture), RP.iridescence.thicknessTexture && RP.iridescence.thicknessTexture !== RP.iridescence.texture && AP.push(RP.iridescence.thicknessTexture), AP
        } else if (RP instanceof EJ && RP.thinFilmWeight > 0) return RP.thinFilmWeightTexture && AP.push(RP.thinFilmWeightTexture), RP.thinFilmThicknessTexture && RP.thinFilmThicknessTexture !== RP.thinFilmWeightTexture && AP.push(RP.thinFilmThicknessTexture), AP;
        return []
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof DJ) {
            if (!RP.iridescence.isEnabled) return void PP(JP);
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const AP = this._exporter._materialExporter.getTextureInfo(RP.iridescence.texture),
              fP = this._exporter._materialExporter.getTextureInfo(RP.iridescence.thicknessTexture),
              sP = {
                iridescenceFactor: RP.iridescence.intensity,
                iridescenceIor: RP.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: RP.iridescence.minimumThickness,
                iridescenceThicknessMaximum: RP.iridescence.maximumThickness,
                iridescenceTexture: AP ?? void 0,
                iridescenceThicknessTexture: fP ?? void 0
              };
            null === sP.iridescenceTexture && null === sP.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[As] = sP
          } else if (RP instanceof EJ) {
            if (RP.thinFilmWeight <= 0) return void PP(JP);
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const AP = this._exporter._materialExporter.getTextureInfo(RP.thinFilmWeightTexture),
              fP = this._exporter._materialExporter.getTextureInfo(RP.thinFilmThicknessTexture),
              sP = {
                iridescenceFactor: RP.thinFilmWeight,
                iridescenceIor: RP.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * RP.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * RP.thinFilmThickness,
                iridescenceTexture: AP ?? void 0,
                iridescenceThicknessTexture: fP ?? void 0
              };
            null === sP.iridescenceTexture && null === sP.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[As] = sP
          }
          PP(JP)
        }))
      }
    }
    let ss = !1;

    function Ss() {
      ss || (ss = !0, oA.RegisterExtension(As, (PP => new fs(PP))))
    }
    Ss();
    const Gs = "KHR_materials_sheen";
    class ls {
      constructor(PP) {
        this.name = Gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        return RP instanceof Ff && RP.sheen.isEnabled && RP.sheen.texture ? [RP.sheen.texture] : []
      }
      async postExportMaterialAsync(PP, JP, RP) {
        return await new Promise((PP => {
          if (RP instanceof Ff) {
            if (!RP.sheen.isEnabled) return void PP(JP);
            this._wasUsed = !0, null == JP.extensions && (JP.extensions = {});
            const AP = {
              sheenColorFactor: RP.sheen.color.sGP(),
              sheenRoughnessFactor: RP.sheen.roughness ?? 0
            };
            null === AP.sheenColorTexture && null === AP.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(RP), RP.sheen.texture && (AP.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(RP.sheen.texture) ?? void 0), RP.sheen.textureRoughness && !RP.sheen.useRoughnessFromMainTexture ? AP.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(RP.sheen.textureRoughness) ?? void 0 : RP.sheen.texture && RP.sheen.useRoughnessFromMainTexture && (AP.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(RP.sheen.texture) ?? void 0), JP.extensions[Gs] = AP
          }
          PP(JP)
        }))
      }
    }
    let ws = !1;

    function Is() {
      ws || (ws = !0, oA.RegisterExtension(Gs, (PP => new ls(PP))))
    }
    Is();
    const gs = "KHR_materials_fuzz";

    function vs(PP, JP) {
      const RP = new mP.h(JP.name, JP.YM());
      return RP._texture = PP, RP.coordinatesIndex = JP.coordinatesIndex, JP instanceof mP.h && (RP.uOffset = JP.uOffset, RP.vOffset = JP.vOffset, RP.uScale = JP.uScale, RP.vScale = JP.vScale, RP.wAng = JP.wAng), RP.wrapU = JP.wrapU, RP.wrapV = JP.wrapV, RP
    }
    class ys {
      constructor(PP) {
        this.name = gs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = PP
      }
      dispose() {
        for (const PP of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[PP].dispose()
        }
        this._mergedTexturesMap = {};
        for (const PP of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[PP].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        if (RP instanceof EJ) {
          const PP = [];
          if (RP.fuzzWeight > 0) {
            RP.fuzzWeightTexture && PP.push(RP.fuzzWeightTexture);
            let JP = !1;
            if (RP.fuzzRoughnessTexture && (RP._useFuzzRoughnessFromTextureAlpha ? PP.push(RP.fuzzRoughnessTexture) : JP = !0), RP.fuzzColorTexture && !JP && PP.push(RP.fuzzColorTexture), JP) {
              const JP = function(PP) {
                const JP = PP.fuzzColorTexture,
                  RP = JP && JP.getInternalTexture() ? JP.getInternalTexture().uniqueId : "NoFuzzColor",
                  AP = PP.fuzzRoughnessTexture;
                return `FuzzColor_${RP}_FuzzRoughness_${AP&&AP.getInternalTexture()?AP.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(RP);
              if (!this._cachedInternalTexturesMap[JP]) {
                const PP = await async function(PP) {
                  const JP = PP.YM(),
                    RP = PP.fuzzColorTexture,
                    AP = PP.fuzzRoughnessTexture;
                  return RP || AP ? (await SR("FuzzTexture", wR(RP ? GR(RP, 0) : lR(1), RP ? GR(RP, 1) : lR(1), RP ? GR(RP, 2) : lR(1), AP ? GR(AP, PP._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : lR(1)), JP)).getInternalTexture() : null
                }(RP);
                PP && (this._cachedInternalTexturesMap[JP] = PP)
              }
              this._cachedInternalTexturesMap[JP] && (RP.fuzzColorTexture && (this._mergedTexturesMap[RP.fuzzColorTexture.uniqueId] = vs(this._cachedInternalTexturesMap[JP], RP.fuzzColorTexture), PP.push(this._mergedTexturesMap[RP.fuzzColorTexture.uniqueId])), RP.fuzzRoughnessTexture && (this._mergedTexturesMap[RP.fuzzRoughnessTexture.uniqueId] = vs(this._cachedInternalTexturesMap[JP], RP.fuzzRoughnessTexture), PP.push(this._mergedTexturesMap[RP.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return PP
        }
        return []
      }
      async postExportMaterialAsync(PP, JP, RP) {
        return await new Promise((PP => {
          if (RP instanceof EJ) {
            if (0 == RP.fuzzWeight) return void PP(JP);
            this._wasUsed = !0, null == JP.extensions && (JP.extensions = {});
            const AP = {
              fuzzFactor: RP.fuzzWeight,
              fuzzColorFactor: RP.fuzzColor.sGP(),
              fuzzRoughnessFactor: RP.fuzzRoughness
            };
            let fP, sP;
            RP.fuzzWeightTexture && (AP.fuzzTexture = this._exporter._materialExporter.getTextureInfo(RP.fuzzWeightTexture) ?? void 0), RP.fuzzColorTexture && (fP = this._mergedTexturesMap[RP.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[RP.fuzzColorTexture.uniqueId] : RP.fuzzColorTexture, AP.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(fP) ?? void 0), RP.fuzzRoughnessTexture && (sP = this._mergedTexturesMap[RP.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[RP.fuzzRoughnessTexture.uniqueId] : RP.fuzzRoughnessTexture, AP.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(sP) ?? void 0), null === AP.fuzzColorTexture && null === AP.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[gs] = AP
          }
          PP(JP)
        }))
      }
    }
    let zs = !1;

    function ps() {
      zs || (zs = !0, oA.RegisterExtension(gs, (PP => new ys(PP))))
    }
    ps();
    const xs = "KHR_materials_specular";
    class Ls {
      constructor(PP) {
        this.name = xs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        return RP instanceof Ff && this._isExtensionEnabled(RP) ? (RP.metallicReflectanceTexture && AP.push(RP.metallicReflectanceTexture), RP.reflectanceTexture && AP.push(RP.reflectanceTexture), AP) : AP
      }
      _isExtensionEnabled(PP) {
        return !PP.unlit && (void 0 != PP.metallicF0Factor && 1 != PP.metallicF0Factor || void 0 != PP.metallicReflectanceColor && !PP.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(PP))
      }
      _hasTexturesExtension(PP) {
        return null != PP.metallicReflectanceTexture || null != PP.reflectanceTexture
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          var AP;
          if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0, JP.extensions = JP.extensions || {};
            const PP = this._exporter._materialExporter.getTextureInfo(RP.metallicReflectanceTexture) ?? void 0,
              AP = this._exporter._materialExporter.getTextureInfo(RP.reflectanceTexture) ?? void 0,
              fP = {
                specularFactor: 1 == RP.metallicF0Factor ? void 0 : RP.metallicF0Factor,
                specularTexture: PP,
                specularColorFactor: RP.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : RP.metallicReflectanceColor.sGP(),
                specularColorTexture: AP
              };
            this._hasTexturesExtension(RP) && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[xs] = fP
          } else if (RP instanceof EJ) {
            JP.extensions = JP.extensions || {};
            const fP = this._exporter._materialExporter.getTextureInfo(RP.specularWeightTexture) ?? void 0,
              sP = this._exporter._materialExporter.getTextureInfo(RP.specularColorTexture) ?? void 0,
              SP = 1 == RP.specularWeight ? void 0 : RP.specularWeight,
              GP = RP.specularColor.equalsFloats(1, 1, 1) ? void 0 : RP.specularColor.sGP();
            if (!sP && !fP && void 0 === SP && void 0 === GP) return PP(JP);
            this._wasUsed = !0;
            const lP = {
                specularEdgeColorEnabled: !0
              },
              wP = {
                specularFactor: SP,
                specularTexture: fP,
                specularColorFactor: GP,
                specularColorTexture: sP,
                extensions: {}
              };
            wP.extensions.EXT_materials_specular_edge_color = lP, (AP = this._exporter._glTF).extensionsUsed || (AP.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (fP || sP) && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[xs] = wP
          }
          PP(JP)
        }))
      }
    }
    let Hs = !1;

    function Zs() {
      Hs || (Hs = !0, oA.RegisterExtension(xs, (PP => new Ls(PP))))
    }
    Zs();
    const ns = "KHR_materials_transmission";
    class Ds {
      constructor(PP) {
        this.name = ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof Ff) {
          if (this._isExtensionEnabled(RP)) return RP.subSurface.refractionIntensityTexture && RP.subSurface.useGltfStyleTextures && AP.push(RP.subSurface.refractionIntensityTexture), AP
        } else RP instanceof EJ && (RP.transmissionWeight > 0 && RP.transmissionWeightTexture && (AP.push(RP.transmissionWeightTexture), RP.transmissionColorTexture && AP.push(RP.transmissionColorTexture)), RP.subsurfaceWeight > 0 && RP.subsurfaceWeightTexture && AP.push(RP.subsurfaceWeightTexture));
        return AP
      }
      _isExtensionEnabled(PP) {
        if (PP instanceof EJ && !PP.unlit) return PP.transmissionWeight > 0 || PP.subsurfaceWeight > 0;
        if (PP instanceof Ff && !PP.unlit) {
          const JP = PP.subSurface;
          return JP.isRefractionEnabled && void 0 != JP.refractionIntensity && 0 != JP.refractionIntensity || null != JP.refractionIntensityTexture && JP.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(PP, JP, RP) {
        if (!this._isExtensionEnabled(RP)) return JP;
        if (RP instanceof Ff) {
          this._wasUsed = !0;
          const AP = RP.subSurface,
            fP = {
              transmissionFactor: 0 === AP.refractionIntensity ? void 0 : AP.refractionIntensity
            };
          if (AP.refractionIntensityTexture)
            if (AP.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(RP);
              const PP = this._exporter._materialExporter.getTextureInfo(AP.refractionIntensityTexture);
              PP && (fP.transmissionTexture = PP)
            } else iP.e.Warn(`${PP}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          JP.extensions || (JP.extensions = {}), JP.extensions[ns] = fP
        } else if (RP instanceof EJ) {
          this._wasUsed = !0;
          const PP = {
            transmissionFactor: (1 - RP.transmissionWeight) * RP.subsurfaceWeight + RP.transmissionWeight
          };
          if (RP.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(RP);
            const JP = this._exporter._materialExporter.getTextureInfo(RP.transmissionWeightTexture);
            JP && (PP.transmissionTexture = JP)
          } else if (RP.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(RP);
            const JP = this._exporter._materialExporter.getTextureInfo(RP.subsurfaceWeightTexture);
            JP && (PP.transmissionTexture = JP)
          }
          if (0 == RP.transmissionDepth && (!RP.transmissionColor.equals(CP.c.White()) || RP.transmissionColorTexture) && JP.pbrMetallicRoughness && (JP.pbrMetallicRoughness.baseColorFactor || (JP.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), JP.pbrMetallicRoughness.baseColorFactor[0] *= RP.transmissionColor.r, JP.pbrMetallicRoughness.baseColorFactor[1] *= RP.transmissionColor.g, JP.pbrMetallicRoughness.baseColorFactor[2] *= RP.transmissionColor.b, RP.transmissionColorTexture && !JP.pbrMetallicRoughness.baseColorTexture)) {
            const PP = this._exporter._materialExporter.getTextureInfo(RP.transmissionColorTexture);
            PP && (JP.pbrMetallicRoughness.baseColorTexture = PP, this._exporter._materialNeedsUVsSet.add(RP))
          }
          JP.extensions || (JP.extensions = {}), JP.extensions[ns] = PP
        }
        return JP
      }
    }
    let Ts = !1;

    function hs() {
      Ts || (Ts = !0, oA.RegisterExtension(ns, (PP => new Ds(PP))))
    }
    hs();
    var as = RP(44825);
    const Ys = "KHR_materials_unlit";
    class is {
      constructor() {
        this.name = Ys, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          let AP = !1;
          RP instanceof Ff ? AP = RP.unlit : RP instanceof as.c && (AP = RP.disableLighting), AP && (this._wasUsed = !0, null == JP.extensions && (JP.extensions = {}), JP.extensions[Ys] = {}), PP(JP)
        }))
      }
    }
    let Ws = !1;

    function ms() {
      Ws || (Ws = !0, oA.RegisterExtension(Ys, (() => new is)))
    }
    ms();
    const Os = "KHR_materials_volume";
    class rs {
      constructor(PP) {
        this.name = Os, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof Ff) {
          if (this._isExtensionEnabled(RP)) return RP.subSurface.thicknessTexture && AP.push(RP.subSurface.thicknessTexture), AP
        } else RP instanceof EJ && (RP.transmissionWeight > 0 || RP.subsurfaceWeight > 0) && RP.geometryThicknessTexture && AP.push(RP.geometryThicknessTexture);
        return AP
      }
      _isExtensionEnabled(PP) {
        if (PP.unlit) return !1;
        const JP = PP.subSurface;
        return !(!JP.isRefractionEnabled && !JP.isTranslucencyEnabled) && (void 0 != JP.maximumThickness && 0 != JP.maximumThickness || void 0 != JP.tintColorAtDistance && JP.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != JP.tintColor && JP.tintColor != CP.c.White() || this._hasTexturesExtension(PP))
      }
      _hasTexturesExtension(PP) {
        return null != PP.subSurface.thicknessTexture
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof Ff && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            const PP = RP.subSurface,
              AP = {
                thicknessFactor: 0 == PP.maximumThickness ? void 0 : PP.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(PP.thicknessTexture) ?? void 0,
                attenuationDistance: PP.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : PP.tintColorAtDistance,
                attenuationColor: PP.tintColor.equalsFloats(1, 1, 1) ? void 0 : PP.tintColor.sGP()
              };
            this._hasTexturesExtension(RP) && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions = JP.extensions || {}, JP.extensions[Os] = AP
          } else if (RP instanceof EJ) {
            const PP = RP.transmissionWeight > 0 && !RP.geometryThinWalled,
              AP = RP.subsurfaceWeight > 0 && !RP.geometryThinWalled;
            if (PP || AP) {
              this._wasUsed = !0;
              const fP = RP.geometryThickness,
                sP = this._exporter._materialExporter.getTextureInfo(RP.geometryThicknessTexture) ?? void 0;
              let SP;
              sP && this._exporter._materialNeedsUVsSet.add(RP);
              const GP = CP.c.White().sGP();
              if (PP && RP.transmissionDepth > 0) {
                const PP = 1 / RP.transmissionDepth;
                let JP = new kP.s(-Math.log(RP.transmissionColor.r) * PP, -Math.log(RP.transmissionColor.g) * PP, -Math.log(RP.transmissionColor.b) * PP);
                const AP = new kP.s(RP.transmissionScatter.r * PP, RP.transmissionScatter.g * PP, RP.transmissionScatter.b * PP),
                  fP = JP.subtract(AP),
                  sP = Math.min(fP.x, fP.y, fP.z);
                sP < 0 && (fP.x = fP.x - sP, fP.y = fP.y - sP, fP.z = fP.z - sP), JP = fP.add(AP);
                SP = 1 / Math.max(JP.x, JP.y, JP.z), GP[0] = Math.exp(-JP.x * SP), GP[1] = Math.exp(-JP.y * SP), GP[2] = Math.exp(-JP.z * SP)
              } else SP = Number.MAX_VALUE, GP[0] = 1, GP[1] = 1, GP[2] = 1;
              let lP = 1;
              const wP = CP.c.White().sGP();
              if (AP) {
                const PP = RP.subsurfaceRadius,
                  JP = RP.subsurfaceRadiusScale,
                  AP = new kP.s(JP.r, JP.g, JP.b).multiplyByFloats(PP, PP, PP),
                  fP = new kP.s(1 / Math.max(AP.x, 1e-6), 1 / Math.max(AP.y, 1e-6), 1 / Math.max(AP.z, 1e-6));
                lP = 1 / Math.max(fP.x, fP.y, fP.z), wP[0] = Math.exp(-fP.x * lP), wP[1] = Math.exp(-fP.y * lP), wP[2] = Math.exp(-fP.z * lP)
              }
              const IP = (1 - RP.transmissionWeight) * RP.subsurfaceWeight,
                gP = IP + RP.transmissionWeight,
                jP = 1 / Math.max(gP, 1e-6),
                vP = RP.transmissionWeight * jP,
                yP = IP * jP,
                zP = GP.map(((PP, JP) => PP * vP + wP[JP] * yP)),
                pP = {
                  thicknessFactor: fP,
                  thicknessTexture: sP,
                  attenuationDistance: SP * vP + lP * yP,
                  attenuationColor: zP
                };
              JP.extensions = JP.extensions || {}, JP.extensions[Os] = pP
            }
          }
          PP(JP)
        }))
      }
    }
    let Xs = !1;

    function os() {
      Xs || (Xs = !0, oA.RegisterExtension(Os, (PP => new rs(PP))))
    }
    os();
    const Ns = "KHR_materials_volume_scatter";
    class cs {
      constructor(PP) {
        this.name = Ns, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        return RP instanceof EJ && (RP.transmissionWeight > 0 && RP.transmissionScatterTexture && AP.push(RP.transmissionScatterTexture), RP.subsurfaceWeight > 0 && RP.subsurfaceColorTexture && AP.push(RP.subsurfaceColorTexture)), AP
      }
      _isExtensionEnabled(PP) {
        if (PP.unlit) return !1;
        const JP = PP.transmissionWeight > 0 && !PP.geometryThinWalled && PP.transmissionDepth > 0 && !PP.transmissionScatter.equals(CP.c.Black()),
          RP = PP.subsurfaceWeight > 0 && !PP.geometryThinWalled;
        return !(!JP && !RP)
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          if (RP instanceof EJ && this._isExtensionEnabled(RP)) {
            this._wasUsed = !0;
            let PP = kP.s.Zero(),
              AP = 0;
            if (RP.transmissionWeight > 0) {
              PP = function(PP) {
                const JP = new kP.s(Math.sqrt(1 - PP.x), Math.sqrt(1 - PP.y), Math.sqrt(1 - PP.z)),
                  RP = new kP.s(1, 1, 1),
                  AP = RP.subtract(JP),
                  fP = RP.subtract(new kP.s(.139, .139, .139).multiplyInPlace(JP)),
                  sP = RP.add(new kP.s(1.17, 1.17, 1.17).multiplyInPlace(JP));
                return AP.multiplyInPlace(fP).divideInPlace(sP)
              }(new kP.s(RP.transmissionScatter.r, RP.transmissionScatter.g, RP.transmissionScatter.b)), AP = RP.transmissionScatterAnisotropy
            }
            const fP = kP.s.Zero();
            let sP = 0;
            RP.subsurfaceWeight > 0 && (fP.set(RP.subsurfaceColor.r, RP.subsurfaceColor.g, RP.subsurfaceColor.b), sP = RP.subsurfaceScatterAnisotropy);
            const SP = (1 - RP.transmissionWeight) * RP.subsurfaceWeight,
              GP = SP + RP.transmissionWeight,
              lP = 1 / Math.max(GP, 1e-6),
              wP = RP.transmissionWeight * lP,
              IP = SP * lP,
              gP = {
                multiscatterColorFactor: PP.multiplyByFloats(wP, wP, wP).addInPlace(fP.multiplyByFloats(IP, IP, IP)).sGP(),
                scatterAnisotropy: AP * wP + sP * IP
              };
            if (RP.subsurfaceWeight > 0 && RP.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(RP);
              const PP = this._exporter._materialExporter.getTextureInfo(RP.subsurfaceColorTexture);
              PP && (gP.multiscatterColorTexture = PP)
            } else if (RP.transmissionWeight > 0 && RP.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(RP);
              const PP = this._exporter._materialExporter.getTextureInfo(RP.transmissionScatterTexture);
              PP && (gP.multiscatterColorTexture = PP)
            }
            JP.extensions = JP.extensions || {}, JP.extensions[Ns] = gP
          }
          PP(JP)
        }))
      }
    }
    let Fs = !1;

    function ks() {
      Fs || (Fs = !0, oA.RegisterExtension(Ns, (PP => new cs(PP)), 101))
    }
    ks();
    const qs = "KHR_materials_diffuse_roughness";
    class es {
      constructor(PP) {
        this.name = qs, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(PP, JP, RP) {
        const AP = [];
        if (RP instanceof DJ) {
          if (RP._baseDiffuseRoughness) return RP._baseDiffuseRoughnessTexture && AP.push(RP._baseDiffuseRoughnessTexture), AP
        } else if (RP instanceof EJ && RP.baseDiffuseRoughness) return RP.baseDiffuseRoughnessTexture && AP.push(RP.baseDiffuseRoughnessTexture), AP;
        return []
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          let AP = null,
            fP = null;
          if (RP instanceof DJ ? (AP = RP._baseDiffuseRoughness, fP = RP._baseDiffuseRoughnessTexture) : RP instanceof EJ && (AP = RP.baseDiffuseRoughness, fP = RP.baseDiffuseRoughnessTexture), !AP) return void PP(JP);
          this._wasUsed = !0, JP.extensions = JP.extensions || {};
          const sP = {
            diffuseRoughnessFactor: AP,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(fP) ?? void 0
          };
          null !== sP.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(RP), JP.extensions[qs] = sP, PP(JP)
        }))
      }
    }
    let ds = !1;

    function Ks() {
      ds || (ds = !0, oA.RegisterExtension(qs, (PP => new es(PP))))
    }
    Ks();
    const Bs = "KHR_materials_openpbr";
    class Qs {
      constructor() {
        this.name = Bs, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(PP, JP, RP) {
        return new Promise((PP => {
          RP instanceof EJ && (this._wasUsed = !0, JP.extensions = JP.extensions || {}, JP.extensions[Bs] = {}), PP(JP)
        }))
      }
    }
    let Cs = !1;

    function Ms() {
      Cs || (Cs = !0, oA.RegisterExtension(Bs, (() => new Qs)))
    }
    Ms();
    const Us = "KHR_texture_transform";
    class ts {
      constructor() {
        this.name = Us, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(PP, JP, RP) {
        if (RP.YM() || hJ.e.Warn(`${PP}: "scene" is not defined for Babylon texture ${RP.name}!`), (0 !== RP.uAng || 0 !== RP.vAng) && (hJ.e.Warn(`${PP}: Texture ${RP.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== RP.uRotationCenter || 0 !== RP.vRotationCenter)) return;
        const AP = {};
        let fP = !1;
        if (0 === RP.uOffset && 0 === RP.vOffset || (AP.offset = [RP.uOffset, RP.vOffset], fP = !0), 1 === RP.uScale && 1 === RP.vScale || (AP.scale = [RP.uScale, RP.vScale], fP = !0), 0 !== RP.wAng) {
          if (0 !== RP.uRotationCenter || 0 !== RP.vRotationCenter) {
            if (RP.homogeneousRotationInUVTransform && RP.uScale !== RP.vScale) return void hJ.e.Warn(`${PP}: Texture ${RP.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${Us}.`);
            hJ.e.Warn(`${PP}: Texture ${RP.name} with non-origin rotation center will be exported using an adjusted offset with ${Us}.`), AP.offset = function(PP) {
              const {
                uOffset: JP,
                vOffset: RP,
                uRotationCenter: AP,
                vRotationCenter: fP,
                uScale: sP,
                vScale: SP,
                wAng: GP
              } = PP, lP = Math.cos(GP), wP = Math.sin(GP), IP = AP * sP, gP = fP * SP;
              return [JP + (IP * (1 - lP) + gP * wP), RP + (gP * (1 - lP) - IP * wP)]
            }(RP)
          }
          AP.rotation = -RP.wAng, fP = !0
        }
        0 !== RP.coordinatesIndex && (AP.texCoord = RP.coordinatesIndex, fP = !0), fP && (this._wasUsed = !0, JP.extensions || (JP.extensions = {}), JP.extensions[Us] = AP)
      }
    }
    let bs = !1;

    function Vs() {
      bs || (bs = !0, oA.RegisterExtension(Us, (() => new ts)))
    }
    Vs();
    var Es = RP(44591);
    const us = "KHR_texture_basisu";
    class PS {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(PP) {
        this.name = us, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      postExportTexture(PP, JP) {
        const RP = this._exporter._textures[JP.index],
          AP = RP.source;
        if (void 0 === AP) return;
        const fP = this._exporter._images[AP];
        "image/ktx2" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[us] = {
          source: AP
        }, this._wasUsed = !0)
      }
    }
    let JS = !1;

    function RS() {
      JS || (JS = !0, oA.RegisterExtension(us, (PP => new PS(PP))))
    }
    RS();
    const AS = "EXT_texture_webp";
    class fS {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(PP) {
        this.name = AS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      postExportTexture(PP, JP) {
        const RP = this._exporter._textures[JP.index],
          AP = RP.source;
        if (void 0 === AP) return;
        const fP = this._exporter._images[AP];
        "image/webp" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[AS] = {
          source: AP
        }, this._wasUsed = !0)
      }
    }
    let sS = !1;

    function SS() {
      sS || (sS = !0, oA.RegisterExtension(AS, (PP => new fS(PP))))
    }
    SS();
    const GS = "EXT_texture_avif";
    class lS {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(PP) {
        this.name = GS, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = PP
      }
      dispose() {}
      postExportTexture(PP, JP) {
        const RP = this._exporter._textures[JP.index],
          AP = RP.source;
        if (void 0 === AP) return;
        const fP = this._exporter._images[AP];
        "image/avif" === (fP.mimeType || (0, Es.h)(fP.uri)) && (RP.source = void 0, RP.extensions || (RP.extensions = {}), RP.extensions[GS] = {
          source: AP
        }, this._wasUsed = !0)
      }
    }
    let wS = !1;

    function IS() {
      wS || (wS = !0, oA.RegisterExtension(GS, (PP => new lS(PP))))
    }
    IS();
    class gS {
      static CreateSTL(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          sP = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          GP = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          lP = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const wP = function(PP, JP, RP) {
            const fP = [3 * PP[RP], 3 * PP[RP + 1], 3 * PP[RP + 2]],
              sP = [new AP.Cy(JP[fP[0]], JP[fP[0] + 2], JP[fP[0] + 1]), new AP.Cy(JP[fP[1]], JP[fP[1] + 2], JP[fP[1] + 1]), new AP.Cy(JP[fP[2]], JP[fP[2] + 2], JP[fP[2] + 1])],
              SP = sP[0].subtract(sP[1]),
              GP = sP[2].subtract(sP[1]);
            return {
              v: sP,
              n: AP.Cy.Cross(GP, SP).normalize()
            }
          },
          gP = function(PP, JP, RP, AP) {
            return JP = jP(PP, JP, RP.x, AP), JP = jP(PP, JP, RP.y, AP), jP(PP, JP, RP.z, AP)
          },
          jP = function(PP, JP, RP, AP) {
            return PP.setFloat32(JP, RP, AP), JP + 4
          },
          yP = function(PP) {
            if (GP) {
              let JP = PP;
              PP instanceof vP.d && (JP = PP.uIP);
              const RP = JP.getVerticesData(IP.f.PositionKind, !0, !0);
              if (!RP) return [];
              const fP = AP.Cy.Zero();
              let sP;
              for (sP = 0; sP < RP.length; sP += 3) AP.Cy.TransformCoordinatesFromFloatsToRef(RP[sP], RP[sP + 1], RP[sP + 2], PP.computeWorldMatrix(!0), fP).toArray(RP, sP);
              return RP
            }
            return PP.getVerticesData(IP.f.PositionKind) || []
          };
        GP && (SP = !0);
        let zP = "",
          pP = 0,
          xP = 0;
        if (fP) {
          for (let RP = 0; RP < PP.length; RP++) {
            const JP = PP[RP].SGP();
            pP += JP ? JP.length / 3 : 0
          }
          const JP = new ArrayBuffer(84 + 50 * pP);
          zP = new DataView(JP), xP += 80, zP.setUint32(xP, pP, sP), xP += 4
        } else lP || (zP = "solid stlmesh\r\n");
        for (let AP = 0; AP < PP.length; AP++) {
          const JP = PP[AP];
          !fP && lP && (zP += "solid " + JP.name + "\r\n"), !SP && JP instanceof wA.d && JP.bakeCurrentTransformIntoVertices();
          const RP = yP(JP),
            GP = JP.SGP() || [];
          for (let PP = 0; PP < GP.length; PP += 3) {
            const JP = wP(GP, RP, PP);
            fP ? (xP = gP(zP, xP, JP.n, sP), xP = gP(zP, xP, JP.v[0], sP), xP = gP(zP, xP, JP.v[1], sP), xP = gP(zP, xP, JP.v[2], sP), xP += 2) : (zP += "\tfacet normal " + JP.n.x + " " + JP.n.y + " " + JP.n.z + "\r\n", zP += "\t\touter loop\r\n", zP += "\t\t\tvertex " + JP.v[0].x + " " + JP.v[0].y + " " + JP.v[0].z + "\r\n", zP += "\t\t\tvertex " + JP.v[1].x + " " + JP.v[1].y + " " + JP.v[1].z + "\r\n", zP += "\t\t\tvertex " + JP.v[2].x + " " + JP.v[2].y + " " + JP.v[2].z + "\r\n", zP += "\t\tendloop\r\n", zP += "\tendfacet\r\n")
          }!fP && lP && (zP += "endsolid " + name + "\r\n")
        }
        if (fP || lP || (zP += "endsolid stlmesh"), JP) {
          const PP = document.createElement("a"),
            JP = new Blob([zP], {
              type: "application/octet-stream"
            });
          PP.href = window.URL.createObjectURL(JP), PP.download = RP + ".stl", PP.click()
        }
        return zP
      }
    }

    function jS(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const fP = [];
      for (let sP = 0; sP < PP.length / RP; sP++) {
        const SP = PP[sP * RP] * (AP ? -1 : 1),
          GP = PP[sP * RP + 1],
          lP = PP[sP * RP + 2];
        fP.push(`(${SP.toPrecision(JP.precision)}, ${GP.toPrecision(JP.precision)}, ${lP.toPrecision(JP.precision)})`)
      }
      return fP.join(", ")
    }

    function vS(PP, JP) {
      const RP = [];
      for (let AP = 0; AP < PP.length / 2; AP++) {
        const fP = PP[2 * AP],
          sP = PP[2 * AP + 1];
        RP.push(`(${fP.toPrecision(JP.precision)}, ${(1-sP).toPrecision(JP.precision)})`)
      }
      return RP.join(", ")
    }

    function yS(PP, JP, RP, AP) {
      const fP = PP.getVerticesData(IP.f.PositionKind),
        sP = PP.getVerticesData(IP.f.NormalKind);
      if (fP && sP) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${RP}"\n\t\tint[] faceVertexCounts = [${function(PP){const JP=PP.SGP()?.length?PP.getTotalIndices():PP.getTotalVertices();return Array(JP/3).fill(3).join(", ")}(PP)}]\n\t\tint[] faceVertexIndices = [${function(PP){const JP=PP.SGP(),RP=JP?.length??PP.getTotalVertices(),AP=[];if(null!==JP)for(let fP=0;fP<RP;fP++)AP.push(JP[fP]);else for(let fP=0;fP<RP;fP++)AP.push(fP);return AP.join(", ")}(PP)}]\n\t\tnormal3f[] normals = [${jS(sP,JP,void 0,AP)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${jS(fP,JP,void 0,AP)}]\n        ${function(PP,JP){let RP="";for(let fP=0;fP<4;fP++){const AP=fP>0?fP:"",sP=PP.getVerticesData(IP.f.UVKind+(AP?AP+1:""));sP&&(RP+=`\n\t\ttexCoord2f[] primvars:st${AP} = [${vS(sP,JP)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const AP=PP.getVerticesData(IP.f.ColorKind);return AP&&(RP+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        jS(AP, JP, AP.length / PP.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),RP}(PP,JP)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function zS(PP, JP, RP, AP) {
      return `\n        def "Geometry"\n        {\n        ${yS(PP,JP,RP,AP)}\n        }\n        `
    }

    function pS(PP) {
      let JP = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return JP += PP, fflate.strToU8(JP)
    }

    function xS(PP) {
      const JP = PP.m;
      return `( ${LS(JP,0)}, ${LS(JP,4)}, ${LS(JP,8)}, ${LS(JP,12)} )`
    }

    function LS(PP, JP) {
      return `(${PP[JP+0]}, ${PP[JP+1]}, ${PP[JP+2]}, ${PP[JP+3]})`
    }

    function HS(PP, JP) {
      const RP = "Object_" + PP.uniqueId,
        AP = xS(JP);
      return `def Xform "${RP}" (\n\tprepend references = @./geometries/Geometry_${PP.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${AP}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${PP.material.uniqueId}>\n}\n\n`
    }

    function ZS(PP) {
      switch (PP) {
        case TP.c.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case TP.c.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case TP.c.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function nS(PP) {
      return `(${PP.x}, ${PP.y})`
    }

    function DS(PP) {
      return `(${PP.r}, ${PP.g}, ${PP.b})`
    }

    function TS(PP) {
      return "image/jpeg" === PP || "image/png" === PP
    }

    function hS(PP, JP, RP, fP, sP, SP) {
      const GP = PP.getInternalTexture().uniqueId + "_" + PP.invertY,
        wP = PP.mimeType || (0, lP.b)(PP.getInternalTexture()?.url ?? ""),
        IP = TS(wP) ? wP : "image/png",
        gP = "image/jpeg" === IP ? "jpg" : "png";
      sP[GP] = {
        texture: PP,
        mimeType: IP,
        ext: gP
      };
      const jP = PP.coordinatesIndex > 0 ? "st" + PP.coordinatesIndex : "st",
        vP = new AP.Vector2(PP.uScale, PP.vScale),
        yP = new AP.Vector2(PP.uOffset, PP.vOffset),
        zP = PP.wAng,
        pP = Math.sin(zP),
        xP = Math.cos(zP);
      return yP.y = 1 - yP.y - vP.y, yP.x += pP * vP.x, yP.y += (1 - xP) * vP.y, `\n    def Shader "PrimvarReader_${RP}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${jP}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${RP}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${JP.uniqueId}/PrimvarReader_${RP}.outputs:result>\n        float inputs:rotation = ${(zP*(180/Math.PI)).toFixed(SP.precision)}\n        float2 inputs:scale = ${nS(vP)}\n        float2 inputs:translation = ${nS(yP)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${PP.uniqueId}_${RP}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${GP}.${gP}@\n        float2 inputs:st.connect = </Root/Materials/Material_${JP.uniqueId}/Transform2d_${RP}.outputs:result>\n        ${fP?"float4 inputs:scale = "+function(PP){return`(${PP.r}, ${PP.g}, ${PP.b}, 1.0)`}(fP):""}\n        token inputs:sourceColorSpace = "${PP.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${ZS(PP.wrapU)}"\n        token inputs:wrapT = "${ZS(PP.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${JP.needAlphaBlending()||JP.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function aS(PP, JP, RP) {
      const AP = "\t\t\t",
        fP = [],
        sP = [],
        {
          diffuseMap: SP,
          diffuse: GP,
          alphaCutOff: lP,
          emissiveMap: wP,
          emissive: IP,
          normalMap: gP,
          roughnessMap: jP,
          roughnessChannel: vP,
          roughness: yP,
          metalnessMap: zP,
          metalnessChannel: xP,
          metalness: LP,
          aoMap: HP,
          aoMapChannel: ZP,
          aoMapIntensity: nP,
          alphaMap: DP,
          ior: TP,
          clearCoatEnabled: hP,
          clearCoat: aP,
          clearCoatMap: YP,
          clearCoatRoughness: iP,
          clearCoatRoughnessMap: WP
        } = function(PP) {
          const JP = {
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
          return PP instanceof sA.StandardMaterial ? {
            ...JP,
            diffuseMap: PP.diffuseTexture,
            diffuse: PP.diffuseColor,
            alphaCutOff: PP.alphaCutOff,
            emissiveMap: PP.emissiveTexture,
            emissive: PP.emissiveColor,
            roughness: 1,
            alphaMap: PP.opacityTexture
          } : PP instanceof DJ ? {
            ...JP,
            diffuseMap: PP._albedoTexture,
            diffuse: PP._albedoColor,
            alphaCutOff: PP._alphaCutOff,
            emissiveMap: PP._emissiveTexture,
            emissive: PP._emissiveColor,
            normalMap: PP._bumpTexture,
            roughnessMap: PP._metallicTexture,
            roughnessChannel: PP._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: PP._roughness ?? 1,
            metalnessMap: PP._metallicTexture,
            metalnessChannel: PP._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: PP._metallic ?? 0,
            aoMap: PP._ambientTexture,
            aoMapChannel: PP._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: PP._ambientTextureStrength,
            alphaMap: PP._opacityTexture,
            ior: PP.subSurface.indexOfRefraction,
            clearCoatEnabled: PP.clearCoat.isEnabled,
            clearCoat: PP.clearCoat.intensity,
            clearCoatMap: PP.clearCoat.texture,
            clearCoatRoughness: PP.clearCoat.roughness,
            clearCoatRoughnessMap: PP.clearCoat.useRoughnessFromMainTexture ? PP.clearCoat.texture : PP.clearCoat.textureRoughness
          } : JP
        }(PP);
      return null !== SP ? (fP.push(`${AP}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${SP.uniqueId}_diffuse.outputs:rgb>`), PP.needAlphaBlending() ? fP.push(`${AP}float inputs:opacity.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${SP.uniqueId}_diffuse.outputs:a>`) : PP.needAlphaTesting() && (fP.push(`${AP}float inputs:opacity.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${SP.uniqueId}_diffuse.outputs:a>`), fP.push(`${AP}float inputs:opacityThreshold = ${lP}`)), sP.push(hS(SP, PP, "diffuse", GP, JP, RP))) : fP.push(`${AP}color3f inputs:diffuseColor = ${DS(GP||pP.Color3.White())}`), null !== wP ? (fP.push(`${AP}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${wP.uniqueId}_emissive.outputs:rgb>`), sP.push(hS(wP, PP, "emissive", IP, JP, RP))) : IP && IP.toLuminance() > 0 && fP.push(`${AP}color3f inputs:emissiveColor = ${DS(IP)}`), null !== gP && (fP.push(`${AP}normal3f inputs:normal.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${gP.uniqueId}_normal.outputs:rgb>`), sP.push(hS(gP, PP, "normal", null, JP, RP))), null !== HP && (fP.push(`${AP}float inputs:occlusion.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${HP.uniqueId}_occlusion.outputs:${ZP}>`), sP.push(hS(HP, PP, "occlusion", new pP.Color3(nP, nP, nP), JP, RP))), null !== jP ? (fP.push(`${AP}float inputs:roughness.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${jP.uniqueId}_roughness.outputs:${vP}>`), sP.push(hS(jP, PP, "roughness", new pP.Color3(yP, yP, yP), JP, RP))) : fP.push(`${AP}float inputs:roughness = ${yP}`), null !== zP ? (fP.push(`${AP}float inputs:metallic.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${zP.uniqueId}_metallic.outputs:${xP}>`), sP.push(hS(zP, PP, "metallic", new pP.Color3(LP, LP, LP), JP, RP))) : fP.push(`${AP}float inputs:metallic = ${LP}`), null !== DP ? (fP.push(`${AP}float inputs:opacity.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${DP.uniqueId}_opacity.outputs:r>`), fP.push(`${AP}float inputs:opacityThreshold = 0.0001`), sP.push(hS(DP, PP, "opacity", null, JP, RP))) : fP.push(`${AP}float inputs:opacity = ${PP.alpha}`), hP && (null !== YP ? (fP.push(`${AP}float inputs:clearcoat.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${YP.uniqueId}_clearcoat.outputs:r>`), sP.push(hS(YP, PP, "clearcoat", new pP.Color3(aP, aP, aP), JP, RP))) : fP.push(`${AP}float inputs:clearcoat = ${aP}`), null !== WP ? (fP.push(`${AP}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${PP.uniqueId}/Texture_${WP.uniqueId}_clearcoatRoughness.outputs:g>`), sP.push(hS(WP, PP, "clearcoatRoughness", new pP.Color3(iP, iP, iP), JP, RP))) : fP.push(`${AP}float inputs:clearcoatRoughness = ${iP}`)), fP.push(`${AP}float inputs:ior = ${TP}`), `\n\tdef Material "Material_${PP.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${fP.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${PP.uniqueId}/PreviewSurface.outputs:surface>\n\n${sP.join("\n")}\n\n\t}\n`
    }

    function YS(PP) {
      PP.computeWorldMatrix(!0);
      const JP = PP.getWorldMatrix().clone(),
        RP = PP.YM().useRightHandedSystem;
      let AP = PP.material?._getEffectiveOrientation(PP) ?? PP.sideOrientation,
        SP = !RP,
        GP = PP.parent;
      for (; GP;) {
        if (NR(GP, RP) && null === GP.parent) {
          RP || (JP.multiplyToRef(GP.getWorldMatrix().invert(), JP), AP = AP === sP.c.ClockWiseSideOrientation ? sP.c.CounterClockWiseSideOrientation : sP.c.ClockWiseSideOrientation), SP = !1;
          break
        }
        GP = GP.parent
      }
      return JP.determinant() < 0 && fP.Tools.Warn(`Mesh ${PP.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: JP,
        windingOrder: AP === sP.c.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: SP
      }
    }
    async function iS(PP, JP, RP) {
      const sP = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...JP
      };
      "undefined" === typeof fflate && await fP.Tools.LoadScriptAsync(sP.fflateUrl);
      const SP = {};
      SP[sP.modelFileName] = null;
      let GP = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      GP += function(PP) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===PP.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${PP.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${PP.planeAnchoringAlignment}"`:""}\n            `
      }(sP);
      const lP = {};
      for (const AP of PP.meshes) {
        if (0 === AP.getTotalVertices()) continue;
        const PP = AP,
          JP = PP.geometry,
          wP = PP.material;
        if (!wP || !JP || RP && !RP(PP)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(wP.getClassName())) {
          const RP = "geometries/Geometry_" + JP.uniqueId + ".usda",
            {
              matrix: AP,
              windingOrder: fP,
              convertToRightHanded: IP
            } = YS(PP);
          if (!(RP in SP)) {
            const PP = zS(JP, sP, fP, IP);
            SP[RP] = pS(PP)
          }
          wP.uniqueId in lP || (lP[wP.uniqueId] = wP), GP += HS(PP, AP)
        } else fP.Tools.Warn("USDZExportAsync does not support this material type: " + wP.getClassName())
      }
      PP.activeCamera && sP.exportCamera && (GP += function(PP, JP) {
        const RP = "Camera_" + PP.uniqueId,
          fP = xS(AP.Matrix.RotationY(Math.PI).multiply(PP.getWorldMatrix()));
        if (PP.mode === TP.c.ORTHOGRAPHIC_CAMERA) return `def Camera "${RP}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${fP}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${PP.minZ.toPrecision(JP.precision)}, ${PP.maxZ.toPrecision(JP.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(PP.orthoLeft||1)+Math.abs(PP.orthoRight||1))).toPrecision(JP.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(PP.orthoTop||1)+Math.abs(PP.orthoBottom||1))).toPrecision(JP.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const AP = PP.Ky().getAspectRatio(PP),
            sP = JP.cameraSensorWidth || 35;
          return `def Camera "${RP}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${fP}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${PP.minZ.toPrecision(JP.precision)}, ${PP.maxZ.toPrecision(JP.precision)})\n\t\t\tfloat focalLength = ${(sP/(2*Math.tan(.5*PP.fov))).toPrecision(JP.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(sP*AP).toPrecision(JP.precision)}\n\t\t\tfloat verticalAperture = ${(sP/AP).toPrecision(JP.precision)}            \n\t\t}\n\t\n\t`
        }
      }(PP.activeCamera, sP)), GP += "\n            }\n        }";
      const wP = {};
      GP += function(PP, JP, RP) {
        const AP = [];
        for (const fP in PP) {
          const sP = PP[fP];
          AP.push(aS(sP, JP, RP))
        }
        return `\n    def "Materials"\n{\n${AP.join("")}\n}\n\n`
      }(lP, wP, sP), GP += "\n    }", SP[sP.modelFileName] = fflate.strToU8(GP);
      for (const AP in wP) {
        const {
          texture: PP,
          ext: JP,
          mimeType: RP
        } = wP[AP], fP = await xR(PP);
        if (fP && TS(fP.mimeType) && fP.mimeType === RP) SP[`textures/Texture_${AP}.${JP}`] = new Uint8Array(fP.data);
        else {
          const fP = PP.getSize(),
            sP = await (0, ZP.g)(PP),
            GP = await hP.DumpTools.DumpDataAsync(fP.width, fP.height, sP, RP, void 0, !1, !0);
          SP[`textures/Texture_${AP}.${JP}`] = new Uint8Array(GP).slice()
        }
      }
      let IP = 0;
      for (const AP in SP) {
        const PP = SP[AP];
        if (!PP) continue;
        IP += 34 + AP.length;
        const JP = 63 & IP;
        if (4 !== JP) {
          const RP = new Uint8Array(64 - JP);
          SP[AP] = [PP, {
            extra: {
              12345: RP
            }
          }]
        }
        IP = PP.length
      }
      return fflate.zipSync(SP, {
        level: 0
      })
    }
    var WS = RP(45614);
    class mS {
      static Export(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (!PP || 0 === PP.bones.length) throw new Error("Invalid or empty skeleton provided");
        let AP = JP;
        JP && 0 !== JP.length || (AP = PP.animations.map((PP => PP.name)));
        let fP = null;
        for (const wP of AP) {
          const JP = PP.getAnimationRange(wP);
          JP && (fP = fP ? new WS.e("animation-range", Math.min(fP.from, JP.from), Math.max(fP.to, JP.to)) : JP)
        }
        if (!fP && (PP.animations.length > 0 && (fP = PP.getAnimationRange(PP.animations[0].name)), !fP)) throw new Error("No animation range found in skeleton");
        const sP = RP || 1 / (PP.animations[0]?.framePerSecond || 30),
          SP = this._BuildBoneHierarchy(PP, AP);
        let GP = 0;
        for (const wP of SP) wP.positionKeys.length > 0 && (GP = Math.max(GP, wP.positionKeys.length)), wP.rotationKeys.length > 0 && (GP = Math.max(GP, wP.rotationKeys.length));
        0 === GP && (GP = Math.floor((fP.to - fP.from) / sP) + 1);
        let lP = "";
        return lP += "HIERARCHY\n", lP += this._ExportHierarchy(SP, 0), lP += "MOTION\n", lP += `Frames: ${GP}\n`, lP += `Frame Time: ${sP.toFixed(6)}\n`, lP += this._ExportMotionData(SP, GP, 0, AP), lP
      }
      static _BuildBoneHierarchy(PP, JP) {
        const RP = new Map,
          AP = [];
        for (const fP of PP.bones) {
          const PP = {
            bone: fP,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          RP.set(fP, PP)
        }
        for (const fP of PP.bones) {
          const PP = RP.get(fP);
          if (fP.animations.length > 0)
            for (const RP of fP.animations) JP.includes(RP.name) && ("position" === RP.targetProperty ? (PP.hasPositionChannels = !0, PP.positionKeys.push(...RP.getKeys())) : "rotationQuaternion" === RP.targetProperty && (PP.hasRotationChannels = !0, PP.rotationKeys.push(...RP.getKeys())));
          if (fP.getParent()) {
            const JP = RP.get(fP.getParent());
            JP && JP.children.push(PP)
          } else AP.push(PP)
        }
        return AP
      }
      static _ExportHierarchy(PP, JP) {
        let RP = "";
        const AP = "    ".repeat(JP);
        for (const fP of PP) {
          const PP = fP.bone;
          if (this._IsEndSite(fP)) {
            RP += `${AP}End Site\n`, RP += `${AP}{\n`;
            const JP = this._GetBoneOffset(PP);
            RP += `${AP}    OFFSET ${JP.x.toFixed(6)} ${JP.y.toFixed(6)} ${JP.z.toFixed(6)}\n`, RP += `${AP}}\n`
          } else {
            RP += `${0===JP?"ROOT":`${AP}JOINT`} ${PP.name}\n`, RP += `${AP}{\n`;
            const sP = this._GetBoneOffset(PP);
            RP += `${AP}    OFFSET ${sP.x.toFixed(6)} ${sP.y.toFixed(6)} ${sP.z.toFixed(6)}\n`;
            const SP = [];
            fP.hasPositionChannels && SP.push("Xposition", "Yposition", "Zposition"), fP.hasRotationChannels && SP.push("Zrotation", "Xrotation", "Yrotation"), SP.length > 0 && (RP += `${AP}    CHANNELS ${SP.length} ${SP.join(" ")}\n`), fP.children.length > 0 && (RP += this._ExportHierarchy(fP.children, JP + 1)), RP += `${AP}}\n`
          }
        }
        return RP
      }
      static _IsEndSite(PP) {
        return 0 === PP.children.length
      }
      static _GetBoneOffset(PP) {
        try {
          if (!PP.getParent()) return PP.getRestMatrix().getTranslation();
          return PP.getLocalMatrix().getTranslation()
        } catch (JP) {
          return AP.Cy.Zero()
        }
      }
      static _ExportMotionData(PP, JP, RP, AP) {
        let fP = "";
        for (let sP = 0; sP < JP; sP++) {
          const JP = [];
          this._CollectFrameValues(PP, sP + RP, JP, AP), fP += JP.map((PP => PP.toFixed(6))).join(" ") + "\n"
        }
        return fP
      }
      static _CollectFrameValues(PP, JP, RP, AP) {
        for (const fP of PP)
          if (!this._IsEndSite(fP)) {
            if (fP.hasPositionChannels) {
              const PP = this._GetPositionAtFrameIndex(fP.positionKeys, JP);
              RP.push(PP.x, PP.y, PP.z)
            }
            if (fP.hasRotationChannels) {
              const PP = this._GetRotationAtFrameIndex(fP.rotationKeys, JP),
                AP = this._QuaternionToEuler(PP);
              RP.push(AP.z, AP.x, AP.y)
            }
            fP.children.length > 0 && this._CollectFrameValues(fP.children, JP, RP, AP)
          }
      }
      static _GetPositionAtFrameIndex(PP, JP) {
        if (0 === PP.length) return AP.Cy.Zero();
        return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(PP, JP) {
        if (0 === PP.length) return AP.Quaternion.Identity();
        return PP[Math.max(0, Math.min(JP, PP.length - 1))].value.clone()
      }
      static _QuaternionToEuler(PP) {
        const JP = new AP.Matrix;
        PP.toRotationMatrix(JP);
        const RP = JP.m;
        let sP, SP, GP;
        const lP = Math.sqrt(RP[0] * RP[0] + RP[1] * RP[1]);
        return lP > XR.e ? (sP = Math.atan2(RP[6], RP[10]), SP = Math.atan2(-RP[2], lP), GP = Math.atan2(RP[1], RP[0])) : (sP = Math.atan2(-RP[9], RP[5]), SP = Math.atan2(-RP[2], lP), GP = 0), new AP.Cy(fP.Tools.ToDegrees(sP), fP.Tools.ToDegrees(SP), fP.Tools.ToDegrees(GP))
      }
    }

    function OS(PP) {
      return "string" === typeof PP?.name
    }
    const rS = Symbol("__xml:meta$__"),
      XS = Symbol("__xml:name$__");

    function oS(PP, JP) {
      Object.prototype.hasOwnProperty.call(PP.metadata, rS) || (PP.metadata[rS] = []), PP.metadata[rS].push(JP)
    }

    function NS(PP) {
      return (JP, RP) => {
        JP[XS] = PP
      }
    }

    function cS() {
      return (PP, JP) => oS(JP, {
        kind: "none",
        prop: String(JP.name),
        ignore: !0
      })
    }

    function FS(PP) {
      return (JP, RP) => oS(RP, {
        kind: "attr",
        prop: String(RP.name),
        ...PP
      })
    }

    function kS(PP) {
      return (JP, RP) => oS(RP, {
        kind: "elem",
        prop: String(RP.name),
        ...PP
      })
    }

    function qS(PP) {
      const JP = "function" === typeof PP ? PP : PP?.constructor,
        RP = JP?.[Symbol.metadata];
      if (!RP) return [];
      const AP = [];
      let fP = RP;
      for (; fP;) Object.prototype.hasOwnProperty.call(fP, rS) && AP.push(...fP[rS]), fP = Object.getPrototypeOf(fP);
      return AP
    }

    function eS(PP) {
      const JP = PP?.constructor?.[XS];
      return JP || void 0
    }

    function dS(PP) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(PP)
    }

    function KS(PP) {
      if (OS(PP)) return PP;
      const JP = (PP ?? "").trim();
      if (!JP) return {
        name: ""
      };
      const RP = JP.indexOf(":");
      if (-1 === RP) return {
        name: JP
      };
      if (-1 !== JP.indexOf(":", RP + 1)) return {
        name: JP
      };
      const AP = JP.slice(0, RP),
        fP = JP.slice(RP + 1);
      return dS(AP) && dS(fP) ? {
        ns: AP,
        name: fP
      } : {
        name: JP
      }
    }

    function BS(PP, JP) {
      return JP ? `${JP}:${PP}` : PP
    }
    const QS = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      CS = Object.freeze({
        number: QS
      });

    function MS(PP) {
      const JP = PP?.eps ?? QS.eps;
      return {
        eps: JP,
        maxDecimalsCap: PP?.maxDecimalsCap ?? QS.maxDecimalsCap,
        trimTrailingZeros: PP?.trimTrailingZeros ?? QS.trimTrailingZeros,
        fixedDecimals: PP?.fixedDecimals,
        allowScientific: PP?.allowScientific ?? QS.allowScientific,
        snapNearZero: PP?.snapNearZero ?? QS.snapNearZero,
        zeroThreshold: PP?.zeroThreshold ?? JP,
        perAttributeEps: PP?.perAttributeEps
      }
    }

    function US(PP) {
      return {
        number: MS(PP?.number)
      }
    }
    class tS {
      constructor(PP) {
        if (this.o = PP, this._o = PP.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(PP) {
        if (!Number.isFinite(PP)) throw new Error(`Cannot format non-finite number: ${PP}`);
        const JP = this._o,
          RP = this._clampInt(JP.maxDecimalsCap ?? 15, 0, 20),
          AP = JP.trimTrailingZeros ?? !0,
          fP = JP.snapNearZero ?? !0,
          sP = JP.zeroThreshold ?? JP.eps,
          SP = 1 / JP.eps;
        let GP, lP = Math.round(PP * SP) / SP;
        if (Object.is(lP, -0) && (lP = 0), fP && Math.abs(lP) <= sP && (lP = 0), GP = void 0 !== JP.fixedDecimals ? this._clampInt(JP.fixedDecimals, 0, RP) : this._clampInt(Math.ceil(-Math.log10(JP.eps)), 0, RP), JP.allowScientific, 0 === GP) return String(Math.trunc(lP));
        let wP = lP.toFixed(GP);
        if (AP && void 0 === JP.fixedDecimals && (wP = wP.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(wP)) throw new Error(`Scientific notation not allowed in XML output: ${wP}`);
        return wP
      }
      _clampInt(PP, JP, RP) {
        return Number.isFinite(PP) ? (PP = Math.trunc(PP), Math.max(JP, Math.min(RP, PP))) : JP
      }
    }

    function bS(PP) {
      return PP instanceof Date
    }

    function VS(PP) {
      return "string" === typeof PP
    }

    function ES(PP) {
      return "string" === typeof PP || "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
    }

    function uS(PP) {
      return "number" === typeof PP || "boolean" === typeof PP || "bigint" === typeof PP || bS(PP)
    }
    class PG {
      constructor(PP, JP) {
        this._ns = new Map, this._prefixCount = 0, this._builder = PP, this._format = US(JP), this._nFmt = new tS(this._format)
      }
      withNamespace() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        for (const AP of JP) this._assignNamespace(AP);
        return this
      }
      serialize(PP, JP) {
        if (!(JP = JP ?? eS(PP))) throw new Error("can not find name for given object");
        const RP = KS(JP);
        RP.ns && this._assignNamespace(RP.ns, "xmlns"), this._gatherNamespaces(PP, new WeakSet);
        const AP = this._builder.ele(null, RP.name);
        for (const [fP, sP] of Array.from(this._ns.entries())) AP.att("xmlns", sP, fP);
        this._writeObjectContent(AP, PP, (new WeakSet).add(PP)), this._builder.end()
      }
      _writeObject(PP, JP, RP) {
        if (RP.has(JP)) return;
        if (RP.add(JP), Array.isArray(JP)) {
          for (const AP of JP) uS(AP) || (VS(AP) ? this._builder.text(AP) : this._writeObject(PP, AP, RP));
          return
        }
        const AP = eS(JP);
        if (!AP) return;
        const fP = KS(AP),
          sP = this._getPrefix(fP),
          SP = BS(fP.name, sP);
        PP.ele(null, SP), this._writeObjectContent(PP, JP, RP), this._builder.end()
      }
      _getPrefix(PP) {
        if (PP.ns) {
          const JP = this._ns.get(PP.ns.toLowerCase());
          if ("xmlns" !== JP) return JP
        }
      }
      _writeObjectContent(PP, JP, RP) {
        const AP = qS(JP) ?? [],
          fP = new Map;
        for (const SP of AP) {
          const PP = fP.get(SP.prop) ?? [];
          PP.push(SP), fP.set(SP.prop, PP)
        }
        const sP = Object.keys(JP).sort(((PP, JP) => {
          const RP = (fP.get(PP) ?? []).some((PP => "attr" === PP.kind));
          return RP === (fP.get(JP) ?? []).some((PP => "attr" === PP.kind)) ? 0 : RP ? -1 : 1
        }));
        for (const SP of sP) {
          const AP = JP[SP];
          if (null === AP || void 0 === AP) continue;
          const sP = fP.get(SP);
          if (sP) {
            if (sP.some((PP => !0 === PP.ignore || "none" === PP.kind))) continue;
            for (const JP of sP) {
              const RP = JP.name ?? JP.prop.toLowerCase();
              if (RP) switch (JP.kind) {
                case "attr": {
                  let fP = null;
                  if ("number" === typeof AP && this._nFmt && (fP = this._nFmt.toString(AP)), JP.formatter) {
                    fP = new JP.formatter(this._format).toString(AP)
                  }
                  if (fP = fP ?? AP.toString(), fP) {
                    const JP = KS(RP),
                      AP = this._getPrefix(JP),
                      sP = BS(JP.name, AP);
                    PP.att(null, sP, fP)
                  }
                  break
                }
              }
            }
          } else uS(AP) || (VS(AP) ? this._builder.text(AP) : this._writeObject(PP, AP, RP))
        }
      }
      _gatherNamespaces(PP, JP) {
        if (JP.has(PP)) return;
        if (JP.add(PP), Array.isArray(PP)) {
          for (const RP of PP) ES(RP) || this._gatherNamespaces(RP, JP);
          return
        }
        const RP = eS(PP);
        RP && this._assignNamespace(RP);
        const AP = qS(PP) ?? [],
          fP = new Map;
        for (const SP of AP) {
          const PP = fP.get(SP.prop) ?? [];
          PP.push(SP), fP.set(SP.prop, PP)
        }
        const sP = [];
        for (const SP of Object.keys(PP)) {
          const JP = PP[SP];
          if (null === JP || void 0 === JP) continue;
          const RP = fP.get(SP);
          if (RP) {
            if (RP.some((PP => !0 === PP.ignore || "none" === PP.kind))) continue;
            for (const PP of RP) PP.name && this._assignNamespace(PP.name)
          }
          sP.push(JP)
        }
        for (const SP of sP) ES(SP) || this._gatherNamespaces(SP, JP)
      }
      _assignNamespace(PP, JP) {
        const RP = KS(PP);
        if (RP?.ns) {
          const PP = RP.ns.toLowerCase();
          this._ns.get(PP) || this._ns.set(PP, JP ?? this._buildNsPrefix(PP))
        } else if ("xmlns" === JP) {
          const PP = RP.name.toLowerCase();
          this._ns.get(PP) || this._ns.set(PP, JP ?? this._buildNsPrefix(PP))
        }
      }
      _buildNsPrefix(PP) {
        let JP, RP = !1;
        do {
          JP = "ns" + this._prefixCount++;
          for (const PP of Array.from(this._ns.values()))
            if (PP === JP) {
              RP = !0;
              break
            }
        } while (RP);
        return JP
      }
    }
    class JG {}
    var RG;
    JG.OpenTag = "<", JG.CloseTag = ">", JG.Slash = "/", JG.Question = "?", JG.Quote = '"', JG.Equal = "=", JG.Space = " ", JG.Semicolon = ":", JG.Dec = "<?xml", JG.Xml = "xml", JG.Xmlns = "xmlns", JG.Xsi = "xsi", JG.VersionKeyword = "version", JG.EncodingKeyword = "encoding", JG.StandaloneKeyword = "standalone",
      function(PP) {
        PP[PP.Declaration = 0] = "Declaration", PP[PP.Tag = 1] = "Tag", PP[PP.Attribute = 2] = "Attribute", PP[PP.Text = 3] = "Text"
      }(RG || (RG = {}));
    class AG {
      constructor(PP) {
        this._ctxStack = [], this._d = 0, this._w = PP
      }
      dec(PP, JP, RP) {
        return this._w.write(JG.Dec), this._writeAttStr(JG.VersionKeyword, PP), JP && this._writeAttStr(JG.EncodingKeyword, JP), void 0 !== RP && this._writeAttStr(JG.StandaloneKeyword, RP ? "yes" : "no"), this._w.write(JG.Question, JG.CloseTag), this
      }
      att(PP, JP, RP) {
        const AP = this._peekContext();
        if (!AP) throw new Error("att() without open element");
        if (AP.closed) throw new Error(`att() after start tag closed for <${AP.name}>`);
        if (this._isXmlnsDecl(PP, JP)) {
          if (JP === JG.Xmlns) AP.defaultNs = RP, this._registerNamespace(AP, "", RP), this._writeAttStr(JG.Xmlns, RP);
          else if (PP) this._registerNamespace(AP, JP, RP), this._writeAttStr(`${PP}:${JP}`, RP);
          else {
            const PP = JP.slice(6);
            this._registerNamespace(AP, PP, RP), this._writeAttStr(JP, RP)
          }
          return AP.lastToken = RG.Attribute, this
        }
        let fP = JP;
        if (PP) {
          fP = `${this._ensurePrefixDeclared(AP,PP)}:${JP}`
        }
        return AP.lastToken = RG.Attribute, this._writeAttStr(fP, RP), this
      }
      ele(PP, JP) {
        const RP = this._peekContext();
        RP && this._closeOpenTagIfNeeded(RP);
        let AP = JP;
        if (PP) {
          AP = `${this._lookupPrefix(PP)??PP}:${JP}`
        }
        return this._pushContext(AP, ++this._d), this._w.write(JG.OpenTag, AP), this
      }
      text(PP) {
        const JP = this._peekContext();
        if (!JP) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(JP), JP.lastToken = RG.Text, this._w.write(this._escText(PP)), this
      }
      end() {
        const PP = this._popContext();
        return PP && (this._d--, PP.closed ? this._w.write(JG.OpenTag, JG.Slash, PP.name, JG.CloseTag) : this._w.write(JG.Slash, JG.CloseTag)), this
      }
      _pushContext(PP, JP) {
        const RP = new AG.Context(PP, JP);
        return this._ctxStack.push(RP), RP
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
      _writeAttStr(PP, JP) {
        this._w.write(JG.Space, PP, JG.Equal, JG.Quote, this._escAttr(JP), JG.Quote)
      }
      _lookupPrefix(PP) {
        let JP = this._ctxStack.length - 1;
        if (JP >= 0)
          do {
            const RP = this._ctxStack[JP--],
              AP = RP.ns2prefix?.get(PP);
            if (AP) return AP
          } while (JP >= 0)
      }
      _escText(PP) {
        return PP.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(PP) {
        return this._escText(PP).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(PP, JP) {
        if (PP) return PP === JG.Xmlns;
        const RP = JP.length,
          AP = JG.Xmlns.length;
        return RP >= AP && (JP.startsWith(JG.Xmlns) && (JP.length == AP || JP[AP] == JG.Semicolon))
      }
      _registerNamespace(PP, JP, RP) {
        if (JP === JG.Xml || JP === JG.Xmlns) throw new Error(`reserved prefix '${JP}'`);
        const AP = PP.prefix2ns.get(JP);
        if (AP && AP !== RP) throw new Error(`prefix '${JP}' already bound to a different namespace`);
        PP.ns2prefix.get(RP) || PP.ns2prefix.set(RP, JP), PP.prefix2ns.set(JP, RP)
      }
      _allocPrefix(PP) {
        let JP = 1;
        for (;;) {
          const RP = "ns" + JP++;
          if (!PP.prefix2ns.has(RP)) return RP
        }
      }
      _ensurePrefixDeclared(PP, JP) {
        const RP = this._lookupPrefix(JP);
        if (RP) return RP;
        if (PP.closed) throw new Error(`can not declare namespace after start tag closed for <${PP.name}>`);
        const AP = this._allocPrefix(PP);
        return this._writeAttStr(`${JG.Xmlns}:${AP}`, JP), this._registerNamespace(PP, AP, JP), AP
      }
      _closeOpenTagIfNeeded(PP) {
        PP.closed || (this._w.write(JG.CloseTag), PP.closed = !0)
      }
    }
    AG.Context = class {
      constructor(PP, JP) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = PP, this.depth = JP
      }
    };
    class fG {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        if (0 === JP.length) return this;
        const AP = JP.join("");
        return this._chunks.push(AP), this.count += AP.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class sG {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = PP, this._opts = JP, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        if (0 === JP.length) return this;
        const AP = JP.join("");
        if (0 === AP.length) return this;
        this._pending += AP, this._pendingChars += AP.length;
        const fP = this._opts.flushChars ?? 65536;
        return this._pendingChars >= fP && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const PP = this._encoder.encode(this._pending);
        return this._sink.push(PP), this.count += PP.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const SG = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      GG = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var lG, wG;
    ! function(PP) {
      PP.micron = "micron", PP.millimeter = "millimeter", PP.centimeter = "centimeter", PP.inch = "inch", PP.foot = "foot", PP.meter = "meter"
    }(lG || (lG = {})),
    function(PP) {
      PP.model = "model", PP.solidsupport = "solidsupport", PP.support = "support", PP.surface = "surface", PP.other = "other"
    }(wG || (wG = {}));
    const IG = "http://schemas.openxmlformats.org/package/2006/content-types",
      gG = "http://schemas.openxmlformats.org/package/2006/relationships";
    var jG;
    ! function(PP) {
      PP.Relationships = "application/vnd.openxmlformats-package.relationships+xml", PP.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", PP.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", PP.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", PP.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", PP.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", PP.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", PP.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", PP.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", PP.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", PP.Png = "image/png", PP.Jpeg = "image/jpeg", PP.Tiff = "image/tiff", PP.Xml = "application/xml"
    }(jG || (jG = {}));
    const vG = "_rels/",
      yG = "3D/",
      zG = "3dmodel.model",
      pG = ".rels",
      xG = "[Content_Types].xml";
    class LG {
      static IsKnown(PP) {
        return LG.Known.has(PP)
      }
      static IsThreeDimModel(PP) {
        return PP === LG.ThreeDimModel
      }
    }
    LG.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", LG.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", LG.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", LG.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", LG.Known = new Set([LG.ThreeDimModel, LG.Thumbnail, LG.PrintTicket, LG.MustPreserve]);
    let HG = (() => {
        let PP, JP, RP = [NS({
            ns: IG,
            name: "Types"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.items = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfContentTypes"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      ZG = (() => {
        let PP, JP, RP, AP, fP = [NS({
            ns: IG,
            name: "Default"
          })],
          sP = [],
          SP = [],
          GP = [],
          lP = [],
          wP = [];
        JP = class {
          constructor(PP, JP) {
            this.ext = (0, aP.l)(this, SP, void 0), this.ct = ((0, aP.l)(this, GP), (0, aP.l)(this, lP, void 0)), (0, aP.l)(this, wP), this.ext = PP, this.ct = JP
          }
        };
        return (0, aP.p)(JP, "ThreeMfContentType"), (() => {
          const IP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: {
              ns: IG,
              name: "Extension"
            }
          })], AP = [FS({
            name: {
              ns: IG,
              name: "ContentType"
            }
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: PP => "ext" in PP,
              get: PP => PP.ext,
              set: (PP, JP) => {
                PP.ext = JP
              }
            },
            metadata: IP
          }, SP, GP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: PP => "ct" in PP,
              get: PP => PP.ct,
              set: (PP, JP) => {
                PP.ct = JP
              }
            },
            metadata: IP
          }, lP, wP), (0, aP.j)(null, PP = {
            value: JP
          }, fP, {
            kind: "class",
            name: JP.name,
            metadata: IP
          }, null, sP), JP = PP.value, IP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IP
          }), (0, aP.l)(JP, sP)
        })(), JP
      })(),
      nG = (() => {
        let PP, JP, RP = [NS({
            ns: gG,
            name: "Relationships"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.items = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfRelationships"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      DG = (() => {
        let PP, JP, RP, AP, fP, sP = [NS({
            ns: gG,
            name: "Relationship"
          })],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        JP = class {
          constructor(PP, JP, RP) {
            this.id = (0, aP.l)(this, GP, void 0), this.type = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.target = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), (0, aP.l)(this, jP), this.id = PP, this.type = JP, this.target = RP
          }
        };
        return (0, aP.p)(JP, "ThreeMfRelationship"), (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "Id"
          })], AP = [FS({
            name: "Type"
          })], fP = [FS({
            name: "Target"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: PP => "id" in PP,
              get: PP => PP.id,
              set: (PP, JP) => {
                PP.id = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: PP => "type" in PP,
              get: PP => PP.type,
              set: (PP, JP) => {
                PP.type = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: PP => "target" in PP,
              get: PP => PP.target,
              set: (PP, JP) => {
                PP.target = JP
              }
            },
            metadata: vP
          }, gP, jP), (0, aP.j)(null, PP = {
            value: JP
          }, sP, {
            kind: "class",
            name: JP.name,
            metadata: vP
          }, null, SP), JP = PP.value, vP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          }), (0, aP.l)(JP, SP)
        })(), JP
      })();
    class TG {
      constructor(PP, JP, RP) {
        this.contentTypes = PP, this.relationships = JP, this.model = RP
      }
    }
    class hG {
      static Zero() {
        return new hG([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(PP) {
        this.values = PP
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class aG {
      constructor(PP) {
        this.o = PP, this._f = new tS(PP)
      }
      toString(PP) {
        return PP.values.map((PP => this._f.toString(PP))).join(" ")
      }
    }
    let YG = (() => {
        let PP, JP, RP, AP, fP, sP = [NS({
            ns: SG,
            name: "model"
          })],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        JP = class {
          constructor() {
            this.unit = (0, aP.l)(this, GP, lG.millimeter), this.requiredextensions = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.recommendedextensions = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.metadata = (0, aP.l)(this, jP)
          }
        };
        return (0, aP.p)(JP, "ThreeMfModel"), (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "unit"
          })], AP = [FS({
            name: "requiredextensions"
          })], fP = [FS({
            name: "recommendedextensions"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: PP => "unit" in PP,
              get: PP => PP.unit,
              set: (PP, JP) => {
                PP.unit = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: PP => "requiredextensions" in PP,
              get: PP => PP.requiredextensions,
              set: (PP, JP) => {
                PP.requiredextensions = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: PP => "recommendedextensions" in PP,
              get: PP => PP.recommendedextensions,
              set: (PP, JP) => {
                PP.recommendedextensions = JP
              }
            },
            metadata: vP
          }, gP, jP), (0, aP.j)(null, PP = {
            value: JP
          }, sP, {
            kind: "class",
            name: JP.name,
            metadata: vP
          }, null, SP), JP = PP.value, vP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          })
        })(), JP.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, aP.l)(JP, SP), JP
      })(),
      iG = (() => {
        let PP, JP, RP, AP, fP, sP = [NS({
            ns: SG,
            name: "meta"
          })],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        JP = class {
          constructor(PP, JP, RP, AP) {
            this.name = (0, aP.l)(this, GP, void 0), this.preserve = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.type = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.value = (0, aP.l)(this, jP), this.name = PP, this.value = JP, this.preserve = RP, this.type = AP
          }
        };
        return (0, aP.p)(JP, "ThreeMfMeta"), (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "name"
          })], AP = [FS({
            name: "preserve"
          })], fP = [FS({
            name: "type"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: PP => "name" in PP,
              get: PP => PP.name,
              set: (PP, JP) => {
                PP.name = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: PP => "preserve" in PP,
              get: PP => PP.preserve,
              set: (PP, JP) => {
                PP.preserve = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: PP => "type" in PP,
              get: PP => PP.type,
              set: (PP, JP) => {
                PP.type = JP
              }
            },
            metadata: vP
          }, gP, jP), (0, aP.j)(null, PP = {
            value: JP
          }, sP, {
            kind: "class",
            name: JP.name,
            metadata: vP
          }, null, SP), JP = PP.value, vP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          }), (0, aP.l)(JP, SP)
        })(), JP
      })(),
      WG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "metadatagroup"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfMetadataGroup"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      mG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "resources"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.object = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfResources"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      OG = (() => {
        let PP, JP, RP, AP, fP, sP, SP, GP, lP, wP = [NS({
            ns: SG,
            name: "object"
          })],
          IP = [],
          gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [],
          xP = [],
          LP = [],
          HP = [],
          ZP = [],
          nP = [],
          DP = [],
          TP = [],
          hP = [];
        JP = class {
          constructor(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wG.model;
            this.id = (0, aP.l)(this, gP, void 0), this.type = ((0, aP.l)(this, jP), (0, aP.l)(this, vP, void 0)), this.thumbnail = ((0, aP.l)(this, yP), (0, aP.l)(this, zP, void 0)), this.partnumber = ((0, aP.l)(this, pP), (0, aP.l)(this, xP, void 0)), this.name = ((0, aP.l)(this, LP), (0, aP.l)(this, HP, void 0)), this.pid = ((0, aP.l)(this, ZP), (0, aP.l)(this, nP, void 0)), this.pindex = ((0, aP.l)(this, DP), (0, aP.l)(this, TP, void 0)), this.metadatagroup = (0, aP.l)(this, hP), this.id = PP, this.type = JP
          }
        };
        return (0, aP.p)(JP, "ThreeMfObject"), (() => {
          const YP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "id"
          })], AP = [FS({
            name: "type"
          })], fP = [FS({
            name: "thumbnail"
          })], sP = [FS({
            name: "partnumber"
          })], SP = [FS({
            name: "name"
          })], GP = [FS({
            name: "pid"
          })], lP = [FS({
            name: "pindex"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: PP => "id" in PP,
              get: PP => PP.id,
              set: (PP, JP) => {
                PP.id = JP
              }
            },
            metadata: YP
          }, gP, jP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: PP => "type" in PP,
              get: PP => PP.type,
              set: (PP, JP) => {
                PP.type = JP
              }
            },
            metadata: YP
          }, vP, yP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: PP => "thumbnail" in PP,
              get: PP => PP.thumbnail,
              set: (PP, JP) => {
                PP.thumbnail = JP
              }
            },
            metadata: YP
          }, zP, pP), (0, aP.j)(null, null, sP, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: PP => "partnumber" in PP,
              get: PP => PP.partnumber,
              set: (PP, JP) => {
                PP.partnumber = JP
              }
            },
            metadata: YP
          }, xP, LP), (0, aP.j)(null, null, SP, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: PP => "name" in PP,
              get: PP => PP.name,
              set: (PP, JP) => {
                PP.name = JP
              }
            },
            metadata: YP
          }, HP, ZP), (0, aP.j)(null, null, GP, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: PP => "pid" in PP,
              get: PP => PP.pid,
              set: (PP, JP) => {
                PP.pid = JP
              }
            },
            metadata: YP
          }, nP, DP), (0, aP.j)(null, null, lP, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: PP => "pindex" in PP,
              get: PP => PP.pindex,
              set: (PP, JP) => {
                PP.pindex = JP
              }
            },
            metadata: YP
          }, TP, hP), (0, aP.j)(null, PP = {
            value: JP
          }, wP, {
            kind: "class",
            name: JP.name,
            metadata: YP
          }, null, IP), JP = PP.value, YP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: YP
          }), (0, aP.l)(JP, IP)
        })(), JP
      })(),
      rG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "mesh"
          })],
          AP = [];
        JP = class {
          constructor(PP, JP) {
            this.vertices = PP ?? new XG, this.triangles = JP ?? new NG
          }
        };
        return (0, aP.p)(JP, "ThreeMfMesh"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      XG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "vertices"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfVertices"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      oG = (() => {
        let PP, JP, RP, AP, fP, sP = [NS({
            ns: SG,
            name: "vertex"
          })],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        JP = class {
          constructor() {
            let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, aP.l)(this, GP, void 0), this.y = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.z = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), (0, aP.l)(this, jP), this.x = PP, this.y = JP, this.z = RP
          }
        };
        return (0, aP.p)(JP, "ThreeMfVertex"), (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "x"
          })], AP = [FS({
            name: "y"
          })], fP = [FS({
            name: "z"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: PP => "x" in PP,
              get: PP => PP.x,
              set: (PP, JP) => {
                PP.x = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: PP => "y" in PP,
              get: PP => PP.y,
              set: (PP, JP) => {
                PP.y = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: PP => "z" in PP,
              get: PP => PP.z,
              set: (PP, JP) => {
                PP.z = JP
              }
            },
            metadata: vP
          }, gP, jP), (0, aP.j)(null, PP = {
            value: JP
          }, sP, {
            kind: "class",
            name: JP.name,
            metadata: vP
          }, null, SP), JP = PP.value, vP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          }), (0, aP.l)(JP, SP)
        })(), JP
      })(),
      NG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "triangles"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfTriangles"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      cG = (() => {
        let PP, JP, RP, AP, fP, sP, SP, GP, lP, wP = [NS({
            ns: SG,
            name: "triangle"
          })],
          IP = [],
          gP = [],
          jP = [],
          vP = [],
          yP = [],
          zP = [],
          pP = [],
          xP = [],
          LP = [],
          HP = [],
          ZP = [],
          nP = [],
          DP = [],
          TP = [],
          hP = [];
        JP = class {
          constructor(PP, JP, RP) {
            this.v1 = (0, aP.l)(this, gP, void 0), this.v2 = ((0, aP.l)(this, jP), (0, aP.l)(this, vP, void 0)), this.v3 = ((0, aP.l)(this, yP), (0, aP.l)(this, zP, void 0)), this.p1 = ((0, aP.l)(this, pP), (0, aP.l)(this, xP, void 0)), this.p2 = ((0, aP.l)(this, LP), (0, aP.l)(this, HP, void 0)), this.p3 = ((0, aP.l)(this, ZP), (0, aP.l)(this, nP, void 0)), this.pid = ((0, aP.l)(this, DP), (0, aP.l)(this, TP, void 0)), (0, aP.l)(this, hP), this.v1 = PP, this.v2 = JP, this.v3 = RP
          }
        };
        return (0, aP.p)(JP, "ThreeMfTriangle"), (() => {
          const YP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "v1"
          })], AP = [FS({
            name: "v2"
          })], fP = [FS({
            name: "v3"
          })], sP = [FS({
            name: "p1"
          })], SP = [FS({
            name: "p2"
          })], GP = [FS({
            name: "p3"
          })], lP = [FS({
            name: "pid"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: PP => "v1" in PP,
              get: PP => PP.v1,
              set: (PP, JP) => {
                PP.v1 = JP
              }
            },
            metadata: YP
          }, gP, jP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: PP => "v2" in PP,
              get: PP => PP.v2,
              set: (PP, JP) => {
                PP.v2 = JP
              }
            },
            metadata: YP
          }, vP, yP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: PP => "v3" in PP,
              get: PP => PP.v3,
              set: (PP, JP) => {
                PP.v3 = JP
              }
            },
            metadata: YP
          }, zP, pP), (0, aP.j)(null, null, sP, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: PP => "p1" in PP,
              get: PP => PP.p1,
              set: (PP, JP) => {
                PP.p1 = JP
              }
            },
            metadata: YP
          }, xP, LP), (0, aP.j)(null, null, SP, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: PP => "p2" in PP,
              get: PP => PP.p2,
              set: (PP, JP) => {
                PP.p2 = JP
              }
            },
            metadata: YP
          }, HP, ZP), (0, aP.j)(null, null, GP, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: PP => "p3" in PP,
              get: PP => PP.p3,
              set: (PP, JP) => {
                PP.p3 = JP
              }
            },
            metadata: YP
          }, nP, DP), (0, aP.j)(null, null, lP, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: PP => "pid" in PP,
              get: PP => PP.pid,
              set: (PP, JP) => {
                PP.pid = JP
              }
            },
            metadata: YP
          }, TP, hP), (0, aP.j)(null, PP = {
            value: JP
          }, wP, {
            kind: "class",
            name: JP.name,
            metadata: YP
          }, null, IP), JP = PP.value, YP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: YP
          }), (0, aP.l)(JP, IP)
        })(), JP
      })(),
      FG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "components"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.component = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfComponents"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      kG = (() => {
        let PP, JP, RP, AP, fP = [NS({
            ns: SG,
            name: "component"
          })],
          sP = [],
          SP = [],
          GP = [],
          lP = [],
          wP = [];
        JP = class {
          constructor(PP, JP) {
            this.objectid = (0, aP.l)(this, SP, void 0), this.transform = ((0, aP.l)(this, GP), (0, aP.l)(this, lP, void 0)), (0, aP.l)(this, wP), this.objectid = PP, this.transform = JP
          }
        };
        return (0, aP.p)(JP, "ThreeMfComponent"), (() => {
          const IP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "objectid"
          })], AP = [FS({
            name: "transform",
            formatter: aG
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: PP => "objectid" in PP,
              get: PP => PP.objectid,
              set: (PP, JP) => {
                PP.objectid = JP
              }
            },
            metadata: IP
          }, SP, GP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: PP => "transform" in PP,
              get: PP => PP.transform,
              set: (PP, JP) => {
                PP.transform = JP
              }
            },
            metadata: IP
          }, lP, wP), (0, aP.j)(null, PP = {
            value: JP
          }, fP, {
            kind: "class",
            name: JP.name,
            metadata: IP
          }, null, sP), JP = PP.value, IP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IP
          }), (0, aP.l)(JP, sP)
        })(), JP
      })(),
      qG = (() => {
        let PP, JP, RP, AP = [NS({
            ns: SG,
            name: "basematerials"
          })],
          fP = [],
          sP = [],
          SP = [];
        JP = class {
          constructor(PP) {
            this.id = (0, aP.l)(this, sP, void 0), this.base = ((0, aP.l)(this, SP), []), this.id = PP
          }
        };
        return (0, aP.p)(JP, "ThreeMfBaseMaterials"), (() => {
          const GP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "id"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: PP => "id" in PP,
              get: PP => PP.id,
              set: (PP, JP) => {
                PP.id = JP
              }
            },
            metadata: GP
          }, sP, SP), (0, aP.j)(null, PP = {
            value: JP
          }, AP, {
            kind: "class",
            name: JP.name,
            metadata: GP
          }, null, fP), JP = PP.value, GP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: GP
          }), (0, aP.l)(JP, fP)
        })(), JP
      })(),
      eG = (() => {
        let PP, JP, RP, AP, fP = [NS({
            ns: SG,
            name: "base"
          })],
          sP = [],
          SP = [],
          GP = [],
          lP = [],
          wP = [];
        JP = class {
          constructor(PP, JP) {
            this.name = (0, aP.l)(this, SP, void 0), this.displaycolor = ((0, aP.l)(this, GP), (0, aP.l)(this, lP, void 0)), (0, aP.l)(this, wP), this.name = PP, this.displaycolor = JP
          }
        };
        return (0, aP.p)(JP, "ThreeMfBase"), (() => {
          const IP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "name"
          })], AP = [FS({
            name: "displaycolor"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: PP => "name" in PP,
              get: PP => PP.name,
              set: (PP, JP) => {
                PP.name = JP
              }
            },
            metadata: IP
          }, SP, GP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: PP => "displaycolor" in PP,
              get: PP => PP.displaycolor,
              set: (PP, JP) => {
                PP.displaycolor = JP
              }
            },
            metadata: IP
          }, lP, wP), (0, aP.j)(null, PP = {
            value: JP
          }, fP, {
            kind: "class",
            name: JP.name,
            metadata: IP
          }, null, sP), JP = PP.value, IP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: IP
          }), (0, aP.l)(JP, sP)
        })(), JP
      })(),
      dG = (() => {
        let PP, JP, RP = [NS({
            ns: SG,
            name: "build"
          })],
          AP = [];
        JP = class {
          constructor() {
            this.item = []
          }
        };
        return (0, aP.p)(JP, "ThreeMfBuild"), (() => {
          const fP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, aP.j)(null, PP = {
            value: JP
          }, RP, {
            kind: "class",
            name: JP.name,
            metadata: fP
          }, null, AP), JP = PP.value, fP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: fP
          }), (0, aP.l)(JP, AP)
        })(), JP
      })(),
      KG = (() => {
        let PP, JP, RP, AP, fP, sP = [NS({
            ns: SG,
            name: "item"
          })],
          SP = [],
          GP = [],
          lP = [],
          wP = [],
          IP = [],
          gP = [],
          jP = [];
        JP = class {
          constructor(PP, JP, RP) {
            this.objectid = (0, aP.l)(this, GP, void 0), this.transform = ((0, aP.l)(this, lP), (0, aP.l)(this, wP, void 0)), this.partnumber = ((0, aP.l)(this, IP), (0, aP.l)(this, gP, void 0)), this.metadatagroup = (0, aP.l)(this, jP), this.objectid = PP, this.transform = JP, this.partnumber = RP
          }
        };
        return (0, aP.p)(JP, "ThreeMfItem"), (() => {
          const vP = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          RP = [FS({
            name: "objectid"
          })], AP = [FS({
            name: "transform",
            formatter: aG
          })], fP = [FS({
            name: "partnumber"
          })], (0, aP.j)(null, null, RP, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: PP => "objectid" in PP,
              get: PP => PP.objectid,
              set: (PP, JP) => {
                PP.objectid = JP
              }
            },
            metadata: vP
          }, GP, lP), (0, aP.j)(null, null, AP, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: PP => "transform" in PP,
              get: PP => PP.transform,
              set: (PP, JP) => {
                PP.transform = JP
              }
            },
            metadata: vP
          }, wP, IP), (0, aP.j)(null, null, fP, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: PP => "partnumber" in PP,
              get: PP => PP.partnumber,
              set: (PP, JP) => {
                PP.partnumber = JP
              }
            },
            metadata: vP
          }, gP, jP), (0, aP.j)(null, PP = {
            value: JP
          }, sP, {
            kind: "class",
            name: JP.name,
            metadata: vP
          }, null, SP), JP = PP.value, vP && Object.defineProperty(JP, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vP
          }), (0, aP.l)(JP, SP)
        })(), JP
      })();
    class BG {
      constructor(PP, JP) {
        this._object = new OG(PP, JP)
      }
      withName(PP) {
        return this._object.name = PP, this
      }
      withThumbnail(PP) {
        return this._object.thumbnail = PP, this
      }
      withProperty(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = PP, this._object.id = JP, this
      }
      build() {
        return this._object
      }
      reset(PP, JP) {
        this._object = new OG(PP, JP)
      }
    }
    class QG extends BG {
      constructor(PP) {
        super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wG.model), this._object.content = new FG
      }
      withComponent(PP, JP) {
        return this._object.content.component.push(new kG(PP, JP)), this
      }
    }
    class CG extends BG {
      constructor(PP) {
        super(PP, wG.model)
      }
      withPostProcessHandlers(PP, JP) {
        return this._vh = PP, this._th = JP, this
      }
      withData(PP) {
        return this._object.content = this._buildMesh(PP), this
      }
      withMaterial(PP, JP) {
        return this._object.pid = PP, this._object.pindex = JP, this
      }
      _buildMesh(PP) {
        const JP = this._buildVertices(PP.positions),
          RP = this._buildTriangle(PP.indices);
        return new rG(JP, RP)
      }
      _buildVertices(PP) {
        const JP = new XG;
        if (PP)
          for (let RP = 0; RP < PP.length;) {
            const AP = PP[RP++],
              fP = PP[RP++],
              sP = PP[RP++];
            let SP = new oG(AP, fP, sP);
            this._vh && (SP = this._vh(SP)), JP.vertex.push(SP)
          }
        return JP
      }
      _buildTriangle(PP) {
        const JP = new NG;
        if (PP)
          for (let RP = 0; RP < PP.length;) {
            const AP = PP[RP++],
              fP = PP[RP++],
              sP = PP[RP++];
            let SP = new cG(AP, fP, sP);
            this._th && (SP = this._th(SP)), JP.triangle.push(SP)
          }
        return JP
      }
    }
    class MG {
      constructor(PP) {
        this._m = new qG(PP)
      }
      withColor(PP, JP) {
        this._m.base = this._m.base ?? [];
        let RP = this._m.base.find((JP => JP.name.toLowerCase() === PP.toLowerCase()));
        return RP ? (RP.displaycolor = this._rgbaToHex(JP), this) : (RP = new eG(PP, this._rgbaToHex(JP)), this._m.base.push(RP), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(PP) {
        const JP = PP => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(PP, 1 / 2.2)))),
          RP = JP(PP.r).toString(16).padStart(2, "0").toUpperCase(),
          AP = JP(PP.g).toString(16).padStart(2, "0").toUpperCase(),
          fP = JP(PP.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof PP.a) {
          return `#${RP}${AP}${fP}${Math.round(Math.min(255,Math.max(0,255*PP.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${RP}${AP}${fP}`
      }
    }
    class UG {
      constructor() {
        this._model = new YG, this._objects = new Map
      }
      withMetaData(PP, JP, RP, AP) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new iG(PP, JP, RP, AP)), this
      }
      withMaterial(PP) {
        return PP instanceof MG && (PP = PP.build()), PP && (this._model.resources = this._model.resources ?? new mG, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(PP)), this
      }
      withMesh(PP) {
        return PP instanceof CG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
      }
      withComponents(PP) {
        return PP instanceof QG && (PP = PP.build()), this._model.resources = this._model.resources ?? new mG, this._model.resources.object.push(PP), this
      }
      withBuild(PP, JP, RP) {
        return this._model.build = this._model.build ?? new dG, this._model.build.item?.push(new KG(PP, JP, RP)), this
      }
      withUnit(PP) {
        return this._model.unit = PP, this
      }
      reset() {
        return this._model = new YG, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    UG.KnownMetaSet = new Set(YG.KnownMeta.map((PP => PP.toLowerCase())));
    class tG {
      withContentType(PP) {
        this._cts || (this._cts = new HG);
        const JP = this._cts.items;
        return JP.some((JP => JP.ext === PP.ext && JP.ct === PP.ct)) || JP.push(PP), this
      }
      withRelationship(PP) {
        this._rs || (this._rs = new nG);
        const JP = this._rs.items;
        return JP.some((JP => JP.id === PP.id)) || JP.push(PP), this.withContentType(new ZG("rels", jG.Relationships)), this
      }
      withModel(PP) {
        return PP instanceof UG && (PP = PP.build()), this._m = PP, this.withContentType(new ZG("model", jG.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const PP = `${yG}${zG}`;
        if (!this._rs) {
          const JP = `/${PP}`;
          this.withRelationship(new DG("rel0", LG.ThreeDimModel, JP))
        }
        return new TG(this._cts, this._rs, this._m)
      }
    }
    class bG {
      constructor(PP) {
        this._o = PP
      }
      get options() {
        return this._o
      }
      async serializeAsync(PP) {
        const JP = await this.ensureZipLibReadyAsync();
        if (!JP) return;
        const RP = JP.Zip,
          AP = JP.ZipDeflate;
        if (!RP || !AP) throw new Error("fflate Zip / ZipDeflate not available");
        const fP = function(PP, JP, RP) {
          const fP = new AP(JP, {
            level: 6
          });
          PP.add(fP);
          const sP = function(PP) {
              return {
                push: (JP, RP) => PP.push(JP, RP)
              }
            }(fP),
            SP = new sG(sP),
            GP = new AG(SP).dec("1.0", "UTF-8");
          new PG(GP).serialize(RP), SP.finish()
        };
        for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
        const lP = this.toDocument(...SP);
        if (!lP) return;
        const wP = new RP(PP);
        fP(wP, xG, lP.contentTypes), fP(wP, `${vG}${pG}`, lP.relationships), fP(wP, `${yG}${zG}`, lP.model), wP.end()
      }
      toDocument() {
        const PP = (new UG).withUnit(this._o?.unit ?? lG.millimeter);
        if (this.options.metadata)
          for (const fP in this.options.metadata) PP.withMetaData(fP, this.options.metadata[fP]);
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return (new tG).withModel(this.toModel(PP, ...RP)).build()
      }
    }
    class VG {
      static async SerializeToMemoryAsync(PP) {
        const JP = new Array;
        let RP = 0;
        for (var AP = arguments.length, fP = new Array(AP > 1 ? AP - 1 : 0), sP = 1; sP < AP; sP++) fP[sP - 1] = arguments[sP];
        if (await PP.serializeAsync((function(PP, AP, fP) {
            JP.push(AP), RP += AP.length
          }), ...fP), !RP) return;
        const SP = new Uint8Array(RP);
        let GP = 0;
        for (const lP of JP) SP.set(lP, GP), GP += lP.length;
        return SP
      }
    }
    class EG {}
    EG.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class uG {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = PP, this._to = JP, this._step = RP, this._i = PP
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const PP = this._i;
        return this._i += this._step, PP
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class Pl extends bG {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...Pl.DefaultOptions,
          ...PP
        })
      }
      toModel(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        RP = RP.filter((PP => PP instanceof wA.d || PP instanceof vP.d));
        const fP = new uG,
          sP = PP,
          SP = new Map,
          GP = this.options.exportInstances ? [] : null;
        for (let lP = 0; lP < RP.length; lP++) {
          const PP = RP[lP];
          if (PP instanceof vP.d) {
            GP?.push(PP);
            continue
          }
          const JP = PP.name || `mesh${lP}`,
            AP = PP.getWorldMatrix(),
            wP = this._handleBabylonTo3mfMatrixTransformToRef(AP, hG.Zero()),
            IP = PP.wW;
          if (void 0 === IP) continue;
          const gP = 1 == IP.length;
          for (let RP = 0; RP < IP.length; RP++) {
            const AP = IP[RP],
              GP = this._extractSubMesh(PP, AP);
            if (GP) {
              const PP = gP ? `${JP}` : `${JP}_${RP}`,
                lP = new CG(fP.next()).withData(GP).withName(PP).build();
              sP.withMesh(lP), sP.withBuild(lP.id, wP), SP.set(AP, lP)
            }
          }
        }
        if (GP && GP.length) {
          const PP = this._groupBy(GP, (PP => PP.uIP));
          for (const [JP, RP] of Array.from(PP.entries()))
            if (RP && RP.length)
              for (let PP = 0; PP < RP.length; PP++) {
                const AP = RP[PP].getWorldMatrix(),
                  fP = JP.wW;
                for (let PP = 0; PP < fP.length; PP++) {
                  const JP = fP[PP],
                    RP = SP.get(JP);
                  RP && sP.withBuild(RP.id, this._handleBabylonTo3mfMatrixTransformToRef(AP, hG.Zero()))
                }
              }
        }
        return sP.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const PP = globalThis;
          return PP.fflate || await fP.Tools.LoadScriptAsync(EG.FFLATEUrl), PP.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(PP, JP) {
        const RP = PP.SGP();
        if (!RP) return;
        const AP = PP.getVerticesData(Pl._PositionKind);
        if (!AP) return;
        if (0 == JP.indexStart && JP.indexCount == RP.length) return {
          positions: AP,
          indices: RP
        };
        const fP = JP.indexStart,
          sP = new Map,
          SP = [],
          GP = new Uint32Array(JP.indexCount);
        for (let lP = 0; lP < JP.indexCount; lP++) {
          const PP = RP[fP + lP];
          let JP = sP.get(PP);
          if (void 0 === JP) {
            JP = sP.size, sP.set(PP, JP);
            const RP = 3 * PP;
            SP.push(AP[RP], AP[RP + 1], AP[RP + 2])
          }
          GP[lP] = JP
        }
        return {
          positions: new Float32Array(SP),
          indices: GP
        }
      }
      _groupBy(PP, JP) {
        const RP = new Map;
        for (const AP of PP) {
          const PP = JP(AP),
            fP = RP.get(PP);
          fP ? fP.push(AP) : RP.set(PP, [AP])
        }
        return RP
      }
      _handleBabylonTo3mfMatrixTransformToRef(PP, JP) {
        const RP = PP.multiplyToRef(Pl._R_BJS_TO_3MF, kP.d.Zero()).m;
        return JP.values = [RP[0], RP[1], RP[2], RP[4], RP[5], RP[6], RP[8], RP[9], RP[10], RP[12], RP[13], RP[14]], JP
      }
    }
    Pl.DefaultOptions = {
      unit: lG.meter,
      exportInstances: !1
    }, Pl._PositionKind = "position", Pl._R_BJS_TO_3MF = kP.d.RotationX(Math.PI / 2).multiply(kP.d.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);