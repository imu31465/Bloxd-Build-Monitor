export const id = 270;
export const ids = [270, 275];
export const modules = {
  54712: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(54648),
      aC = lC(42521);
    let PC = !1;

    function AC() {
      PC || (PC = !0, aC.b.prototype._sphericalPolynomialTargetSize = 0, aC.b.prototype.forceSphericalPolynomialsRecompute = function() {
        this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
      }, Object.defineProperty(aC.b.prototype, "sphericalPolynomial", {
        get: function() {
          if (this._texture) {
            if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
            if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = oC.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialComputed = !0 : this._texture._sphericalPolynomialPromise.then((CC => {
              this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
            }))), null
          }
          return null
        },
        set: function(CC) {
          this._texture && (this._texture._sphericalPolynomial = CC)
        },
        enumerable: !0,
        configurable: !0
      }))
    }
  },
  39266: (CC, DC, lC) => {
    lC.d(DC, {
      Color3: () => oC.e,
      e: () => oC.f
    });
    var oC = lC(39268);
    (0, oC.g)()
  },
  39847: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39854);
    class aC {
      static GetPlanes(CC) {
        const DC = [];
        for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
        return aC.GetPlanesToRef(CC, DC), DC
      }
      static GetNearPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
      }
      static GetFarPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
      }
      static GetLeftPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
      }
      static GetRightPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
      }
      static GetTopPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
      }
      static GetBottomPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
      }
      static GetPlanesToRef(CC, DC) {
        aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
      }
      static IsPointInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; lC++)
          if (DC[lC].dotCoordinate(CC) < 0) return !1;
        return !0
      }
    }
  },
  39854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC, aC) {
        this.normal = new oC.k(CC, DC, lC), this.d = aC
      }
      OaC() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let CC = this.normal.getHashCode();
        return CC = 397 * CC ^ this.d, CC
      }
      normalize() {
        const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let DC = 0;
        return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
      }
      transform(CC) {
        const DC = aC._TmpMatrix;
        CC.invertToRef(DC);
        const lC = DC.m,
          oC = this.normal.x,
          PC = this.normal.y,
          AC = this.normal.z,
          KC = this.d,
          LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
          vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
          bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
          cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
        return new aC(LC, vC, bC, cC)
      }
      dotCoordinate(CC) {
        return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
      }
      copyFromPoints(CC, DC, lC) {
        const oC = DC.x - CC.x,
          aC = DC.y - CC.y,
          PC = DC.z - CC.z,
          AC = lC.x - CC.x,
          KC = lC.y - CC.y,
          LC = lC.z - CC.z,
          vC = aC * LC - PC * KC,
          bC = PC * AC - oC * LC,
          cC = oC * KC - aC * AC,
          hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
        let kC;
        return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
      }
      isFrontFacingTo(CC, DC) {
        return oC.k.Dot(this.normal, CC) <= DC
      }
      signedDistanceTo(CC) {
        return oC.k.Dot(CC, this.normal) + this.d
      }
      static FromArray(CC) {
        return new aC(CC[0], CC[1], CC[2], CC[3])
      }
      static FromPoints(CC, DC, lC) {
        const oC = new aC(0, 0, 0, 0);
        return oC.copyFromPoints(CC, DC, lC), oC
      }
      static FromPositionAndNormal(CC, DC) {
        const lC = new aC(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(CC, DC, lC)
      }
      static FromPositionAndNormalToRef(CC, DC, lC) {
        return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
      }
      static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
        const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
        return oC.k.Dot(lC, DC) + aC
      }
    }
    aC._TmpMatrix = oC.d.Identity()
  },
  39136: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      Matrix: () => oC.d,
      Quaternion: () => oC.e,
      RegisterMathVector: () => oC.f,
      TmpVectors: () => oC.g,
      Vector2: () => oC.i,
      tQ: () => oC.k,
      Vector4: () => oC.l
    });
    var oC = lC(39144);
    (0, oC.f)()
  },
  40182: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    class oC {
      constructor(CC, DC, lC, oC) {
        this.x = CC, this.y = DC, this.width = lC, this.height = oC
      }
      toGlobal(CC, DC) {
        return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
      }
      toGlobalToRef(CC, DC, lC) {
        return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
      }
      clone() {
        return new oC(this.x, this.y, this.width, this.height)
      }
    }
  },
  54648: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(42517),
      AC = lC(39147),
      KC = lC(39268);
    class LC {
      constructor(CC, DC, lC, oC) {
        this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
      }
    }
    class vC {
      static _NearestPow2Floor(CC) {
        return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(CC) {
        if (!CC.isCube) return null;
        CC.YV()?.eQ().flushFramebuffer();
        const DC = CC.getSize().width,
          lC = CC._sphericalPolynomialTargetSize,
          oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
          aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
          PC = oC > 0 && oC < DC && aC,
          AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
          KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
          LC = CC.readPixels(0, AC, void 0, !1),
          vC = CC.readPixels(1, AC, void 0, !1);
        let bC, cC;
        CC.isRenderTarget ? (bC = CC.readPixels(3, AC, void 0, !1), cC = CC.readPixels(2, AC, void 0, !1)) : (bC = CC.readPixels(2, AC, void 0, !1), cC = CC.readPixels(3, AC, void 0, !1));
        const hC = CC.readPixels(4, AC, void 0, !1),
          kC = CC.readPixels(5, AC, void 0, !1),
          QC = CC.gammaSpace,
          rC = oC > 0 && oC < DC && !PC;
        return new Promise((CC => {
          Promise.all([vC, LC, bC, cC, hC, kC]).then((lC => {
            let [aC, PC, AC, LC, vC, bC] = lC, cC = KC;
            if (rC) {
              const CC = 4;
              aC = this._DownsampleFace(aC, DC, oC, CC), PC = this._DownsampleFace(PC, DC, oC, CC), AC = this._DownsampleFace(AC, DC, oC, CC), LC = this._DownsampleFace(LC, DC, oC, CC), vC = this._DownsampleFace(vC, DC, oC, CC), bC = this._DownsampleFace(bC, DC, oC, CC), cC = oC
            }
            const hC = {
              size: cC,
              right: PC,
              left: aC,
              up: AC,
              down: LC,
              front: vC,
              back: bC,
              format: 5,
              type: aC instanceof Float32Array ? 1 : 0,
              gammaSpace: QC
            };
            CC(this.ConvertCubeMapToSphericalPolynomial(hC))
          }))
        }))
      }
      static _AreaElement(CC, DC) {
        return Math.atan2(CC * DC, Math.sqrt(CC * CC + DC * DC + 1))
      }
      static _DownsampleFace(CC, DC, lC, oC) {
        const aC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
          PC = lC * lC * oC,
          AC = new Float32Array(PC),
          KC = DC / lC,
          LC = 1 / (KC * KC);
        for (let bC = 0; bC < lC; bC++) {
          const CC = Math.floor(bC * KC),
            PC = Math.floor((bC + 1) * KC);
          for (let vC = 0; vC < lC; vC++) {
            const cC = Math.floor(vC * KC),
              hC = Math.floor((vC + 1) * KC),
              kC = (bC * lC + vC) * oC;
            for (let lC = 0; lC < oC; lC++) {
              let KC = 0;
              for (let AC = CC; AC < PC; AC++)
                for (let CC = cC; CC < hC; CC++) KC += aC[(AC * DC + CC) * oC + lC];
              AC[kC + lC] = KC * LC
            }
          }
        }
        if (CC instanceof Float32Array) return AC;
        const vC = new(0, CC.constructor)(PC);
        for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
        return vC
      }
      static ConvertCubeMapToSphericalPolynomial(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
        if (lC > 0 && CC.size > lC) {
          const DC = 5 === CC.format ? 4 : 3,
            oC = ["right", "left", "up", "down", "front", "back"],
            aC = {};
          for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
          CC = {
            ...CC,
            ...aC,
            size: lC
          }
        }
        const oC = new PC.e;
        let LC = 0;
        const vC = 2 / CC.size,
          bC = vC,
          cC = .5 * vC,
          hC = cC - 1;
        for (let PC = 0; PC < 6; PC++) {
          const DC = this._FileFaces[PC],
            lC = CC[DC.name];
          let kC = hC;
          const QC = 5 === CC.format ? 4 : 3;
          for (let PC = 0; PC < CC.size; PC++) {
            let rC = hC;
            for (let bC = 0; bC < CC.size; bC++) {
              const hC = DC.worldAxisForFileX.scale(rC).add(DC.worldAxisForFileY.scale(kC)).add(DC.worldAxisForNormal);
              hC.normalize();
              const yC = this._AreaElement(rC - cC, kC - cC) - this._AreaElement(rC - cC, kC + cC) - this._AreaElement(rC + cC, kC - cC) + this._AreaElement(rC + cC, kC + cC);
              let iC = lC[PC * CC.size * QC + bC * QC + 0],
                XC = lC[PC * CC.size * QC + bC * QC + 1],
                RC = lC[PC * CC.size * QC + bC * QC + 2];
              isNaN(iC) && (iC = 0), isNaN(XC) && (XC = 0), isNaN(RC) && (RC = 0), 0 === CC.type && (iC /= 255, XC /= 255, RC /= 255), CC.gammaSpace && (iC = Math.pow((0, aC.Clamp)(iC), AC.i), XC = Math.pow((0, aC.Clamp)(XC), AC.i), RC = Math.pow((0, aC.Clamp)(RC), AC.i));
              const EC = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const CC = Math.max(iC, XC, RC);
                if (CC > EC) {
                  const DC = EC / CC;
                  iC *= DC, XC *= DC, RC *= DC
                }
              } else iC = (0, aC.Clamp)(iC, 0, EC), XC = (0, aC.Clamp)(XC, 0, EC), RC = (0, aC.Clamp)(RC, 0, EC);
              const xC = new KC.e(iC, XC, RC);
              oC.addLight(hC, xC, yC), LC += yC, rC += vC
            }
            kC += bC
          }
        }
        const kC = 6 * (4 * Math.PI) / 6 / LC;
        return oC.scaleInPlace(kC), oC.convertIncidentRadianceToIrradiance(), oC.convertIrradianceToLambertianRadiance(), PC.i.FromHarmonics(oC)
      }
    }
    vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, -1)), new LC("front", new oC.k(0, 0, 1), new oC.k(1, 0, 0), new oC.k(0, -1, 0)), new LC("back", new oC.k(0, 0, -1), new oC.k(-1, 0, 0), new oC.k(0, -1, 0))], vC.MAX_HDRI_VALUE = 4096, vC.PRESERVE_CLAMPED_COLORS = !1
  },
  54484: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC.i,
      d: () => oC.n
    });
    var oC = lC(42585);
    (0, oC.q)()
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  54687: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC
    });
    var oC = lC(54675),
      aC = lC(54691);
    class PC {
      static ExpandRGBDTexture(CC) {
        const DC = CC._texture;
        if (!DC || !CC.isRGBD) return;
        const aC = DC.eQ(),
          PC = aC.getCaps(),
          AC = DC.isReady;
        let KC = !1;
        PC.textureHalfFloatRender && PC.textureHalfFloatLinearFiltering ? (KC = !0, DC.type = 2) : PC.textureFloatRender && PC.textureFloatLinearFiltering && (KC = !0, DC.type = 1), KC && (DC.isReady = !1, DC._isRGBD = !1, DC.invertY = !1);
        const LC = async () => {
          const PC = aC.isWebGPU,
            AC = PC ? 1 : 0;
          DC.isReady = !1, PC ? await lC.e(666).then((() => lC(65190))) : await lC.e(648).then((() => lC(65195)));
          const KC = new oC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aC, !1, void 0, DC.type, void 0, null, !1, void 0, AC);
          KC.externalTextureSamplerBinding = !0;
          const LC = aC.createRenderTargetTexture(DC.width, {
            generateDepthBuffer: !1,
            generateMipMaps: !1,
            generateStencilBuffer: !1,
            samplingMode: DC.samplingMode,
            type: DC.type,
            format: 5
          });
          KC.onEffectCreatedObservable.addOnce((lC => {
            lC.executeWhenCompiled((() => {
              KC.onApply = CC => {
                CC._bindTexture("textureSampler", DC), CC.setFloat2("scale", 1, 1)
              }, CC.YV()?.postProcessManager.directRender([KC], LC, !0), aC.restoreDefaultFramebuffer(), aC._releaseTexture(DC), KC && KC.dispose(), LC._swapAndDie(DC), DC.isReady = !0
            }))
          }))
        };
        KC && (AC ? LC() : CC.onLoadObservable.addOnce(LC))
      }
      static async EncodeTextureToRGBD(CC, DC) {
        let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        return DC.eQ().isWebGPU ? await lC.e(667).then((() => lC(65214))) : await lC.e(649).then((() => lC(65207))), await (0, aC.d)("rgbdEncode", CC, DC, oC, 1, 5)
      }
    }
  },
  65022: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AsyncLoop: () => oC.d,
      RegisterTools: () => oC.h,
      Tools: () => oC.j,
      className: () => oC.k
    });
    var oC = lC(42651);
    (0, oC.h)()
  },
  54730: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    class oC {
      constructor(CC) {
        this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
          workerPromise: Promise.resolve(CC),
          idle: !0
        })))
      }
      dispose() {
        for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
          CC.terminate()
        }));
        this._workerInfos.length = 0, this._pendingActions.length = 0
      }
      push(CC) {
        this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
      }
      _executeOnIdleWorker(CC) {
        for (const DC of this._workerInfos)
          if (DC.idle) return this._execute(DC, CC), !0;
        return !1
      }
      _execute(CC, DC) {
        CC.idle = !1, CC.workerPromise.then((lC => {
          DC(lC, (() => {
            const DC = this._pendingActions.shift();
            DC ? this._execute(CC, DC) : CC.idle = !0
          }))
        }))
      }
    }
    class aC extends oC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.DefaultOptions;
        super([]), this._maxWorkers = CC, this._createWorkerAsync = DC, this._options = lC
      }
      push(CC) {
        if (!this._executeOnIdleWorker(CC))
          if (this._workerInfos.length < this._maxWorkers) {
            const DC = {
              workerPromise: this._createWorkerAsync(),
              idle: !1
            };
            this._workerInfos.push(DC), this._execute(DC, CC)
          } else this._pendingActions.push(CC)
      }
      _execute(CC, DC) {
        CC.timeoutId && (clearTimeout(CC.timeoutId), delete CC.timeoutId), super._execute(CC, ((lC, oC) => {
          DC(lC, (() => {
            oC(), CC.idle && (CC.timeoutId = setTimeout((() => {
              CC.workerPromise.then((CC => {
                CC.terminate()
              }));
              const DC = this._workerInfos.indexOf(CC); - 1 !== DC && this._workerInfos.splice(DC, 1)
            }), this._options.idleTimeElapsedBeforeRelease))
          }))
        }))
      }
    }
    aC.DefaultOptions = {
      idleTimeElapsedBeforeRelease: 1e3
    }
  },
  65063: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AbstractThreeMfSerializer: () => GK,
      BVHExporter: () => BA,
      ContentTypeFileName: () => rK,
      DefaultXmlSerializerFormatOptions: () => HA,
      DefaultXmlSerializerNumberOptions: () => VA,
      EXT_lights_area: () => Xa,
      EXT_mesh_gpu_instancing: () => Jo,
      EXT_texture_avif: () => AA,
      EXT_texture_webp: () => lA,
      GLTF2Export: () => qo,
      GLTFData: () => vC,
      GetXmlFieldMeta: () => qA,
      GetXmlName: () => tA,
      IsQualifiedName: () => sA,
      KHR_draco_mesh_compression: () => po,
      KHR_interactivity: () => ca,
      KHR_lights_punctual: () => Ka,
      KHR_materials_anisotropy: () => na,
      KHR_materials_clearcoat: () => Ba,
      KHR_materials_coat: () => Ma,
      KHR_materials_diffuse_roughness: () => tP,
      KHR_materials_diffuse_transmission: () => Ja,
      KHR_materials_dispersion: () => Wa,
      KHR_materials_emissive_strength: () => ga,
      KHR_materials_fuzz: () => hP,
      KHR_materials_ior: () => pa,
      KHR_materials_iridescence: () => oP,
      KHR_materials_openpbr: () => VP,
      KHR_materials_sheen: () => KP,
      KHR_materials_specular: () => yP,
      KHR_materials_transmission: () => EP,
      KHR_materials_unlit: () => jP,
      KHR_materials_volume: () => ZP,
      KHR_materials_volume_scatter: () => MP,
      KHR_texture_basisu: () => NP,
      KHR_texture_transform: () => fP,
      Known3mfRelationshipTypes: () => yK,
      KnownI3mfContentType: () => bK,
      Matrix3d: () => nK,
      MatrixFormatter: () => wK,
      ModelFileName: () => kK,
      NumberFormatter: () => fA,
      OBJExport: () => AC,
      Object3dDirName: () => hK,
      OpenXmlContentTypesNamespace: () => LK,
      OpenXmlRelationshipsNamespace: () => vK,
      RegisterEXT_lights_area: () => Ea,
      RegisterEXT_mesh_gpu_instancing: () => Vo,
      RegisterEXT_texture_avif: () => LA,
      RegisterEXT_texture_webp: () => aA,
      RegisterKHR_draco_mesh_compression: () => Da,
      RegisterKHR_interactivity: () => ka,
      RegisterKHR_lights_punctual: () => va,
      RegisterKHR_materials_anisotropy: () => ua,
      RegisterKHR_materials_clearcoat: () => Za,
      RegisterKHR_materials_coat: () => ea,
      RegisterKHR_materials_diffuse_roughness: () => JP,
      RegisterKHR_materials_diffuse_transmission: () => Va,
      RegisterKHR_materials_dispersion: () => fa,
      RegisterKHR_materials_emissive_strength: () => Ya,
      RegisterKHR_materials_fuzz: () => QP,
      RegisterKHR_materials_ior: () => DP,
      RegisterKHR_materials_iridescence: () => PP,
      RegisterKHR_materials_openpbr: () => WP,
      RegisterKHR_materials_sheen: () => vP,
      RegisterKHR_materials_specular: () => XP,
      RegisterKHR_materials_transmission: () => nP,
      RegisterKHR_materials_unlit: () => BP,
      RegisterKHR_materials_volume: () => TP,
      RegisterKHR_materials_volume_scatter: () => eP,
      RegisterKHR_texture_basisu: () => CA,
      RegisterKHR_texture_transform: () => gP,
      RelationshipDirName: () => cK,
      RelationshipFileName: () => QK,
      ResolveFormatOptions: () => mA,
      ResolveNumberOptions: () => WA,
      STLExport: () => vA,
      ST_ObjectType: () => KK,
      ST_Unit: () => AK,
      StringXmlWriter: () => lK,
      ThreeDimModelNamespace: () => aK,
      ThreeMf: () => gK,
      ThreeMfBase: () => tK,
      ThreeMfBaseMaterials: () => qK,
      ThreeMfBuild: () => FK,
      ThreeMfComponent: () => eK,
      ThreeMfComponents: () => IK,
      ThreeMfComponentsBuilder: () => VK,
      ThreeMfContentType: () => XK,
      ThreeMfContentTypes: () => iK,
      ThreeMfDocument: () => xK,
      ThreeMfDocumentBuilder: () => fK,
      ThreeMfItem: () => JK,
      ThreeMfMaterialBuilder: () => WK,
      ThreeMfMesh: () => ZK,
      ThreeMfMeshBuilder: () => HK,
      ThreeMfMeta: () => jK,
      ThreeMfMetadataGroup: () => SK,
      ThreeMfModel: () => uK,
      ThreeMfModelBuilder: () => mK,
      ThreeMfObject: () => sK,
      ThreeMfObjectBuilder: () => OK,
      ThreeMfRelationship: () => EK,
      ThreeMfRelationships: () => RK,
      ThreeMfResources: () => BK,
      ThreeMfSerializer: () => NK,
      ThreeMfSerializerGlobalConfiguration: () => zK,
      ThreeMfTriangle: () => MK,
      ThreeMfTriangles: () => dK,
      ThreeMfVertex: () => TK,
      ThreeMfVertices: () => UK,
      ToQualifiedString: () => OA,
      TokenType: () => CK,
      TriangleSetsNamespace: () => PK,
      USDZExportAsync: () => jA,
      Utf8XmlWriterToBytes: () => oK,
      XmlAttr: () => IA,
      XmlBuilder: () => DK,
      XmlElem: () => eA,
      XmlIgnore: () => MA,
      XmlName: () => dA,
      XmlNameToParts: () => JA,
      XmlSerializer: () => NA,
      _ConvertToGLTFPBRMetallicRoughness: () => jl,
      _SolveMetallic: () => ul,
      __IGLTFExporterExtension: () => KC
    });
    var oC = lC(39136),
      aC = lC(65022),
      PC = lC(42843);
    class AC {
      static OBJ(CC, DC, lC, AC) {
        const KC = [];
        let LC = 1,
          vC = 1;
        DC && (lC || (lC = "mat"), KC.push("mtllib " + lC + ".mtl"));
        for (let bC = 0; bC < CC.length; bC++) {
          const lC = CC[bC],
            cC = lC.name || `mesh${bC}}`;
          KC.push(`o ${cC}`);
          let hC = null;
          if (AC) {
            const CC = lC.computeWorldMatrix(!0);
            hC = new oC.Matrix, CC.invertToRef(hC), lC.bakeTransformIntoVertices(CC)
          }
          if (DC) {
            const CC = lC.material;
            CC && KC.push("usemtl " + CC.id)
          }
          const kC = lC.geometry;
          if (!kC) {
            aC.Tools.Warn("No geometry is present on the mesh");
            continue
          }
          const QC = kC.getVerticesData("position"),
            rC = kC.getVerticesData("normal"),
            yC = kC.getVerticesData("uv"),
            iC = kC.VaC();
          let XC = 0,
            RC = 0;
          if (!QC || !iC) {
            aC.Tools.Warn("There are no position vertices or indices on the mesh!");
            continue
          }
          const EC = CC[0].YV().useRightHandedSystem ? 1 : -1;
          for (let CC = 0; CC < QC.length; CC += 3) KC.push("v " + QC[CC] * EC + " " + QC[CC + 1] + " " + QC[CC + 2]), XC++;
          if (null != rC)
            for (let CC = 0; CC < rC.length; CC += 3) KC.push("vn " + rC[CC] * EC + " " + rC[CC + 1] + " " + rC[CC + 2]);
          if (null != yC)
            for (let CC = 0; CC < yC.length; CC += 2) KC.push("vt " + yC[CC] + " " + yC[CC + 1]), RC++;
          const xC = ["", "", ""],
            nC = (lC.material || lC.YV().defaultMaterial)._getEffectiveOrientation(lC),
            [wC, uC] = nC === PC.b.ClockWiseSideOrientation ? [2, 1] : [1, 2];
          for (let CC = 0; CC < iC.length; CC += 3) {
            const DC = [String(iC[CC] + LC), String(iC[CC + wC] + LC), String(iC[CC + uC] + LC)],
              lC = [String(iC[CC] + vC), String(iC[CC + wC] + vC), String(iC[CC + uC] + vC)],
              oC = DC,
              aC = null != yC ? lC : xC,
              PC = null != rC ? DC : xC;
            KC.push("f " + oC[0] + "/" + aC[0] + "/" + PC[0] + " " + oC[1] + "/" + aC[1] + "/" + PC[1] + " " + oC[2] + "/" + aC[2] + "/" + PC[2])
          }
          AC && hC && lC.bakeTransformIntoVertices(hC), LC += XC, vC += RC
        }
        return KC.join("\n")
      }
      static MTL(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
        const lC = [],
          oC = CC.material;
        lC.push("newmtl " + DC), lC.push("  Ns " + oC.specularPower.toFixed(4)), lC.push("  Ni 1.5000"), lC.push("  d " + oC.alpha.toFixed(4)), lC.push("  Tr 0.0000"), lC.push("  Tf 1.0000 1.0000 1.0000"), lC.push("  illum 2"), lC.push("  Ka " + oC.ambientColor.r.toFixed(4) + " " + oC.ambientColor.g.toFixed(4) + " " + oC.ambientColor.b.toFixed(4)), lC.push("  Kd " + oC.diffuseColor.r.toFixed(4) + " " + oC.diffuseColor.g.toFixed(4) + " " + oC.diffuseColor.b.toFixed(4)), lC.push("  Ks " + oC.specularColor.r.toFixed(4) + " " + oC.specularColor.g.toFixed(4) + " " + oC.specularColor.b.toFixed(4)), lC.push("  Ke " + oC.emissiveColor.r.toFixed(4) + " " + oC.emissiveColor.g.toFixed(4) + " " + oC.emissiveColor.b.toFixed(4));
        oC.ambientTexture && lC.push("  map_Ka " + oC.ambientTexture.name), oC.diffuseTexture && lC.push("  map_Kd " + oC.diffuseTexture.name), oC.specularTexture && lC.push("  map_Ks " + oC.specularTexture.name), oC.bumpTexture && lC.push("  map_bump -imfchan z " + oC.bumpTexture.name), oC.opacityTexture && lC.push("  map_d " + oC.opacityTexture.name);
        return lC.join("\n")
      }
    }
    var KC = 0,
      LC = lC(54484);
    class vC {
      constructor() {
        this.files = {}
      }
      get glTFFiles() {
        return this.files
      }
      downloadFiles() {
        for (const CC in this.files) {
          const DC = this.files[CC],
            lC = new Blob([DC], {
              type: (0, LC.c)(CC)
            });
          aC.Tools.Download(lC, CC)
        }
      }
    }
    var bC = lC(43496),
      cC = lC(43441),
      hC = lC(54469),
      kC = lC(43451),
      QC = lC(42352),
      rC = lC(39165),
      yC = lC(39266),
      iC = lC(39177);
    const XC = iC.HighestCommonFactor,
      RC = {
        ...iC,
        TwoPi: 2 * Math.PI,
        Sign: Math.sign,
        Log2: Math.log2,
        HCF: XC
      };
    var EC = lC(54691),
      xC = lC(43471),
      nC = lC(54429),
      wC = lC(54434),
      uC = lC(54708);
    (0, uC.RegisterDumpTools)();
    var jC = lC(42530),
      SC = lC(42534),
      BC = lC(40814),
      sC = lC(42669),
      ZC = lC(43006),
      UC = lC(54687);
    let TC = 0;
    const dC = (CC, DC, lC, oC) => {
        if (!CC[lC]) {
          const aC = CC.useDelayedTextureLoading;
          CC.useDelayedTextureLoading = !1;
          const PC = CC._blockEntityCollection;
          CC._blockEntityCollection = !1;
          const AC = ZC.c.CreateFromBase64String(DC, oC + TC++, CC, !0, !1, ZC.c.BILINEAR_SAMPLINGMODE);
          CC._blockEntityCollection = PC;
          const KC = CC.eQ().getLoadedTexturesCache(),
            LC = KC.indexOf(AC.getInternalTexture()); - 1 !== LC && KC.splice(LC, 1), AC.isRGBD = !0, AC.wrapU = ZC.c.CLAMP_ADDRESSMODE, AC.wrapV = ZC.c.CLAMP_ADDRESSMODE, CC[lC] = AC, CC.useDelayedTextureLoading = aC, UC.d.ExpandRGBDTexture(AC);
          const vC = CC.eQ().IQ.add((() => {
            AC.isRGBD = !0;
            const DC = CC.onBeforeRenderObservable.add((() => {
              AC.isReady() && (CC.onBeforeRenderObservable.remove(DC), UC.d.ExpandRGBDTexture(AC))
            }))
          }));
          CC.DH.add((() => {
            CC.eQ().IQ.remove(vC)
          }))
        }
        return CC[lC]
      },
      MC = CC => dC(CC, "data:image/png;base64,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", "environmentBRDFTexture", "EnvironmentBRDFTexture"),
      IC = CC => dC(CC, "data:image/png;base64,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", "environmentFuzzBRDFTexture", "EnvironmentFuzzBRDFTexture"),
      eC = CC => dC(CC, "data:image/png;base64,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", "openPBREnvironmentBRDFTexture", "OpenPBREnvironmentBRDFTexture");
    var qC = lC(42644),
      tC = lC(39144),
      FC = lC(42704),
      JC = lC(42837),
      OC = lC(42899);
    class VC extends JC.c {
      constructor() {
        super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 0, this.CONDUCTOR_SPECULAR_MODEL = 0
      }
    }
    let HC = (() => {
      var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC;
      let bC, cC, hC, kC, QC, rC, yC, iC, XC, RC = OC.e,
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [];
      return CC = class extends RC {
        get useEnergyConservation() {
          return (0, jC.d)(this, DC, "f")
        }
        set useEnergyConservation(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get useSmithVisibilityHeightCorrelated() {
          return (0, jC.d)(this, lC, "f")
        }
        set useSmithVisibilityHeightCorrelated(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get useSphericalHarmonics() {
          return (0, jC.d)(this, oC, "f")
        }
        set useSphericalHarmonics(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        get useSpecularGlossinessInputEnergyConservation() {
          return (0, jC.d)(this, aC, "f")
        }
        set useSpecularGlossinessInputEnergyConservation(CC) {
          (0, jC.f)(this, aC, CC, "f")
        }
        get mixIblRadianceWithIrradiance() {
          return (0, jC.d)(this, PC, "f")
        }
        set mixIblRadianceWithIrradiance(CC) {
          (0, jC.f)(this, PC, CC, "f")
        }
        get useLegacySpecularEnergyConservation() {
          return (0, jC.d)(this, AC, "f")
        }
        set useLegacySpecularEnergyConservation(CC) {
          (0, jC.f)(this, AC, CC, "f")
        }
        get baseDiffuseModel() {
          return (0, jC.d)(this, KC, "f")
        }
        set baseDiffuseModel(CC) {
          (0, jC.f)(this, KC, CC, "f")
        }
        get dielectricSpecularModel() {
          return (0, jC.d)(this, LC, "f")
        }
        set dielectricSpecularModel(CC) {
          (0, jC.f)(this, LC, CC, "f")
        }
        get conductorSpecularModel() {
          return (0, jC.d)(this, vC, "f")
        }
        set conductorSpecularModel(CC) {
          (0, jC.f)(this, vC, CC, "f")
        }
        _markAllSubMeshesAsMiscDirty() {
          this._internalMarkAllSubMeshesAsMiscDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(bC) {
          let cC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bC, "PBRBRDF", 90, new VC, cC), this._useEnergyConservation = CC.DEFAULT_USE_ENERGY_CONSERVATION, DC.set(this, (0, jC.k)(this, EC, CC.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, jC.k)(this, xC), CC.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED), lC.set(this, (0, jC.k)(this, nC, CC.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)), this._useSphericalHarmonics = ((0, jC.k)(this, wC), CC.DEFAULT_USE_SPHERICAL_HARMONICS), oC.set(this, (0, jC.k)(this, uC, CC.DEFAULT_USE_SPHERICAL_HARMONICS)), this._useSpecularGlossinessInputEnergyConservation = ((0, jC.k)(this, BC), CC.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION), aC.set(this, (0, jC.k)(this, sC, CC.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)), this._mixIblRadianceWithIrradiance = ((0, jC.k)(this, ZC), CC.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE), PC.set(this, (0, jC.k)(this, UC, CC.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)), this._useLegacySpecularEnergyConservation = ((0, jC.k)(this, TC), CC.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION), AC.set(this, (0, jC.k)(this, dC, CC.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)), this._baseDiffuseModel = ((0, jC.k)(this, MC), CC.DEFAULT_DIFFUSE_MODEL), KC.set(this, (0, jC.k)(this, IC, CC.DEFAULT_DIFFUSE_MODEL)), this._dielectricSpecularModel = ((0, jC.k)(this, eC), CC.DEFAULT_DIELECTRIC_SPECULAR_MODEL), LC.set(this, (0, jC.k)(this, qC, CC.DEFAULT_DIELECTRIC_SPECULAR_MODEL)), this._conductorSpecularModel = ((0, jC.k)(this, tC), CC.DEFAULT_CONDUCTOR_SPECULAR_MODEL), vC.set(this, (0, jC.k)(this, FC, CC.DEFAULT_CONDUCTOR_SPECULAR_MODEL)), this._internalMarkAllSubMeshesAsMiscDirty = (0, jC.k)(this, JC), this._internalMarkAllSubMeshesAsMiscDirty = bC._dirtyCallbacks[16], this._enable(!0)
        }
        prepareDefines(CC) {
          CC.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, CC.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, CC.SPHERICAL_HARMONICS = this._useSphericalHarmonics, CC.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = this._useSpecularGlossinessInputEnergyConservation, CC.MIX_IBL_RADIANCE_WITH_IRRADIANCE = this._mixIblRadianceWithIrradiance && !this._material._disableLighting, CC.LEGACY_SPECULAR_ENERGY_CONSERVATION = this._useLegacySpecularEnergyConservation, CC.BASE_DIFFUSE_MODEL = this._baseDiffuseModel, CC.DIELECTRIC_SPECULAR_MODEL = this._dielectricSpecularModel, CC.CONDUCTOR_SPECULAR_MODEL = this._conductorSpecularModel
        }
        getClassName() {
          return "PBRBRDFConfiguration"
        }
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, aC = new WeakMap, PC = new WeakMap, AC = new WeakMap, KC = new WeakMap, LC = new WeakMap, vC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(RC[Symbol.metadata] ?? null) : void 0;
        bC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], cC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], hC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], kC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], QC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], rC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], yC = [(0, SC.J)("baseDiffuseModel"), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], iC = [(0, SC.J)("dielectricSpecularModel"), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], XC = [(0, SC.J)("conductorSpecularModel"), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], (0, jC.g)(CC, null, bC, {
          kind: "accessor",
          name: "useEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: CC => "useEnergyConservation" in CC,
            get: CC => CC.useEnergyConservation,
            set: (CC, DC) => {
              CC.useEnergyConservation = DC
            }
          },
          metadata: DC
        }, EC, xC), (0, jC.g)(CC, null, cC, {
          kind: "accessor",
          name: "useSmithVisibilityHeightCorrelated",
          static: !1,
          private: !1,
          access: {
            has: CC => "useSmithVisibilityHeightCorrelated" in CC,
            get: CC => CC.useSmithVisibilityHeightCorrelated,
            set: (CC, DC) => {
              CC.useSmithVisibilityHeightCorrelated = DC
            }
          },
          metadata: DC
        }, nC, wC), (0, jC.g)(CC, null, hC, {
          kind: "accessor",
          name: "useSphericalHarmonics",
          static: !1,
          private: !1,
          access: {
            has: CC => "useSphericalHarmonics" in CC,
            get: CC => CC.useSphericalHarmonics,
            set: (CC, DC) => {
              CC.useSphericalHarmonics = DC
            }
          },
          metadata: DC
        }, uC, BC), (0, jC.g)(CC, null, kC, {
          kind: "accessor",
          name: "useSpecularGlossinessInputEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: CC => "useSpecularGlossinessInputEnergyConservation" in CC,
            get: CC => CC.useSpecularGlossinessInputEnergyConservation,
            set: (CC, DC) => {
              CC.useSpecularGlossinessInputEnergyConservation = DC
            }
          },
          metadata: DC
        }, sC, ZC), (0, jC.g)(CC, null, QC, {
          kind: "accessor",
          name: "mixIblRadianceWithIrradiance",
          static: !1,
          private: !1,
          access: {
            has: CC => "mixIblRadianceWithIrradiance" in CC,
            get: CC => CC.mixIblRadianceWithIrradiance,
            set: (CC, DC) => {
              CC.mixIblRadianceWithIrradiance = DC
            }
          },
          metadata: DC
        }, UC, TC), (0, jC.g)(CC, null, rC, {
          kind: "accessor",
          name: "useLegacySpecularEnergyConservation",
          static: !1,
          private: !1,
          access: {
            has: CC => "useLegacySpecularEnergyConservation" in CC,
            get: CC => CC.useLegacySpecularEnergyConservation,
            set: (CC, DC) => {
              CC.useLegacySpecularEnergyConservation = DC
            }
          },
          metadata: DC
        }, dC, MC), (0, jC.g)(CC, null, yC, {
          kind: "accessor",
          name: "baseDiffuseModel",
          static: !1,
          private: !1,
          access: {
            has: CC => "baseDiffuseModel" in CC,
            get: CC => CC.baseDiffuseModel,
            set: (CC, DC) => {
              CC.baseDiffuseModel = DC
            }
          },
          metadata: DC
        }, IC, eC), (0, jC.g)(CC, null, iC, {
          kind: "accessor",
          name: "dielectricSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: CC => "dielectricSpecularModel" in CC,
            get: CC => CC.dielectricSpecularModel,
            set: (CC, DC) => {
              CC.dielectricSpecularModel = DC
            }
          },
          metadata: DC
        }, qC, tC), (0, jC.g)(CC, null, XC, {
          kind: "accessor",
          name: "conductorSpecularModel",
          static: !1,
          private: !1,
          access: {
            has: CC => "conductorSpecularModel" in CC,
            get: CC => CC.conductorSpecularModel,
            set: (CC, DC) => {
              CC.conductorSpecularModel = DC
            }
          },
          metadata: DC
        }, FC, JC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC.DEFAULT_USE_ENERGY_CONSERVATION = !0, CC.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, CC.DEFAULT_USE_SPHERICAL_HARMONICS = !0, CC.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, CC.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, CC.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION = !0, CC.DEFAULT_DIFFUSE_MODEL = 0, CC.DEFAULT_DIELECTRIC_SPECULAR_MODEL = 0, CC.DEFAULT_CONDUCTOR_SPECULAR_MODEL = 0, CC
    })();
    var WC = lC(42821),
      mC = lC(39268),
      fC = lC(42828),
      GC = lC(42676),
      gC = lC(42890),
      zC = lC(42888),
      YC = lC(42892),
      NC = lC(42873);
    class pC extends JC.c {
      constructor() {
        super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIRECTUV = 0, this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, this.CLEARCOAT_REMAP_F0 = !1, this.CLEARCOAT_TINT = !1, this.CLEARCOAT_TINT_TEXTURE = !1, this.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TINT_GAMMATEXTURE = !1
      }
    }
    let CD = (() => {
      var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC;
      let bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC = OC.e,
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [],
        FC = [],
        JC = [],
        VC = [],
        HC = [],
        WC = [],
        fC = [],
        GC = [],
        gC = [],
        YC = [],
        CD = [],
        DD = [],
        lD = [],
        oD = [],
        aD = [],
        PD = [],
        AD = [],
        KD = [];
      return CC = class extends uC {
        get isEnabled() {
          return (0, jC.d)(this, DC, "f")
        }
        set isEnabled(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get indexOfRefraction() {
          return (0, jC.d)(this, lC, "f")
        }
        set indexOfRefraction(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get texture() {
          return (0, jC.d)(this, oC, "f")
        }
        set texture(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, jC.d)(this, aC, "f")
        }
        set useRoughnessFromMainTexture(CC) {
          (0, jC.f)(this, aC, CC, "f")
        }
        get textureRoughness() {
          return (0, jC.d)(this, PC, "f")
        }
        set textureRoughness(CC) {
          (0, jC.f)(this, PC, CC, "f")
        }
        get remapF0OnInterfaceChange() {
          return (0, jC.d)(this, AC, "f")
        }
        set remapF0OnInterfaceChange(CC) {
          (0, jC.f)(this, AC, CC, "f")
        }
        get bumpTexture() {
          return (0, jC.d)(this, KC, "f")
        }
        set bumpTexture(CC) {
          (0, jC.f)(this, KC, CC, "f")
        }
        get isTintEnabled() {
          return (0, jC.d)(this, LC, "f")
        }
        set isTintEnabled(CC) {
          (0, jC.f)(this, LC, CC, "f")
        }
        get tintTexture() {
          return (0, jC.d)(this, vC, "f")
        }
        set tintTexture(CC) {
          (0, jC.f)(this, vC, CC, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(bC) {
          let cC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(bC, "PBRClearCoat", 100, new pC, cC), this._isEnabled = !1, DC.set(this, (0, jC.k)(this, BC, !1)), this.intensity = ((0, jC.k)(this, sC), (0, jC.k)(this, ZC, 1)), this.roughness = ((0, jC.k)(this, UC), (0, jC.k)(this, TC, 0)), this._indexOfRefraction = ((0, jC.k)(this, dC), CC._DefaultIndexOfRefraction), lC.set(this, (0, jC.k)(this, MC, CC._DefaultIndexOfRefraction)), this._texture = ((0, jC.k)(this, IC), null), oC.set(this, (0, jC.k)(this, eC, null)), this._useRoughnessFromMainTexture = ((0, jC.k)(this, qC), !0), aC.set(this, (0, jC.k)(this, tC, !0)), this._textureRoughness = ((0, jC.k)(this, FC), null), PC.set(this, (0, jC.k)(this, JC, null)), this._remapF0OnInterfaceChange = ((0, jC.k)(this, VC), !0), AC.set(this, (0, jC.k)(this, HC, !0)), this._bumpTexture = ((0, jC.k)(this, WC), null), KC.set(this, (0, jC.k)(this, fC, null)), this._isTintEnabled = ((0, jC.k)(this, GC), !1), LC.set(this, (0, jC.k)(this, gC, !1)), this.tintColor = ((0, jC.k)(this, YC), (0, jC.k)(this, CD, mC.e.White())), this.tintColorAtDistance = ((0, jC.k)(this, DD), (0, jC.k)(this, lD, 1)), this.tintThickness = ((0, jC.k)(this, oD), (0, jC.k)(this, aD, 1)), this._tintTexture = ((0, jC.k)(this, PD), null), vC.set(this, (0, jC.k)(this, AD, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, jC.k)(this, KD), this._internalMarkAllSubMeshesAsTexturesDirty = bC._dirtyCallbacks[1]
        }
        isReadyForSubMesh(CC, DC, lC) {
          if (!this._isEnabled) return !0;
          const oC = this._material._disableBumpMap;
          if (CC._areTexturesDirty && DC.texturesEnabled) {
            if (this._texture && zC.d.ClearCoatTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && zC.d.ClearCoatTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1;
            if (lC.getCaps().standardDerivatives && this._bumpTexture && zC.d.ClearCoatBumpTextureEnabled && !oC && !this._bumpTexture.isReady()) return !1;
            if (this._isTintEnabled && this._tintTexture && zC.d.ClearCoatTintTextureEnabled && !this._tintTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(DC, lC) {
          this._isEnabled ? (DC.CLEARCOAT = !0, DC.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, DC.CLEARCOAT_REMAP_F0 = this._remapF0OnInterfaceChange, DC._areTexturesDirty && lC.texturesEnabled && (this._texture && zC.d.ClearCoatTextureEnabled ? (0, NC.fb)(this._texture, DC, "CLEARCOAT_TEXTURE") : DC.CLEARCOAT_TEXTURE = !1, this._textureRoughness && zC.d.ClearCoatTextureEnabled ? (0, NC.fb)(this._textureRoughness, DC, "CLEARCOAT_TEXTURE_ROUGHNESS") : DC.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this._bumpTexture && zC.d.ClearCoatBumpTextureEnabled ? (0, NC.fb)(this._bumpTexture, DC, "CLEARCOAT_BUMP") : DC.CLEARCOAT_BUMP = !1, DC.CLEARCOAT_DEFAULTIOR = this._indexOfRefraction === CC._DefaultIndexOfRefraction, this._isTintEnabled ? (DC.CLEARCOAT_TINT = !0, this._tintTexture && zC.d.ClearCoatTintTextureEnabled ? ((0, NC.fb)(this._tintTexture, DC, "CLEARCOAT_TINT_TEXTURE"), DC.CLEARCOAT_TINT_GAMMATEXTURE = this._tintTexture.gammaSpace) : DC.CLEARCOAT_TINT_TEXTURE = !1) : (DC.CLEARCOAT_TINT = !1, DC.CLEARCOAT_TINT_TEXTURE = !1))) : (DC.CLEARCOAT = !1, DC.CLEARCOAT_TEXTURE = !1, DC.CLEARCOAT_TEXTURE_ROUGHNESS = !1, DC.CLEARCOAT_BUMP = !1, DC.CLEARCOAT_TINT = !1, DC.CLEARCOAT_TINT_TEXTURE = !1, DC.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, DC.CLEARCOAT_DEFAULTIOR = !1, DC.CLEARCOAT_TEXTUREDIRECTUV = 0, DC.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, DC.CLEARCOAT_BUMPDIRECTUV = 0, DC.CLEARCOAT_REMAP_F0 = !1, DC.CLEARCOAT_TINT_TEXTUREDIRECTUV = 0, DC.CLEARCOAT_TINT_GAMMATEXTURE = !1)
        }
        bindForSubMesh(CC, DC, lC, oC) {
          if (!this._isEnabled) return;
          const aC = oC.materialDefines,
            PC = this._material.isFrozen,
            AC = this._material._disableBumpMap,
            KC = this._material._invertNormalMapX,
            LC = this._material._invertNormalMapY;
          if (!CC.useUbo || !PC || !CC.isSync) {
            (this._texture || this._textureRoughness) && zC.d.ClearCoatTextureEnabled && (CC.updateFloat4("vClearCoatInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, NC.C)(this._texture, CC, "clearCoat"), this._textureRoughness && !aC.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, NC.C)(this._textureRoughness, CC, "clearCoatRoughness")), this._bumpTexture && lC.getCaps().standardDerivatives && zC.d.ClearCoatTextureEnabled && !AC && (CC.updateFloat2("vClearCoatBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level), (0, NC.C)(this._bumpTexture, CC, "clearCoatBump"), DC._mirroredCameraPosition ? CC.updateFloat2("vClearCoatTangentSpaceParams", KC ? 1 : -1, LC ? 1 : -1) : CC.updateFloat2("vClearCoatTangentSpaceParams", KC ? -1 : 1, LC ? -1 : 1)), this._tintTexture && zC.d.ClearCoatTintTextureEnabled && (CC.updateFloat2("vClearCoatTintInfos", this._tintTexture.coordinatesIndex, this._tintTexture.level), (0, NC.C)(this._tintTexture, CC, "clearCoatTint")), CC.updateFloat2("vClearCoatParams", this.intensity, this.roughness);
            const oC = 1 - this._indexOfRefraction,
              PC = 1 + this._indexOfRefraction,
              vC = Math.pow(-oC / PC, 2),
              bC = 1 / this._indexOfRefraction;
            CC.updateFloat4("vClearCoatRefractionParams", vC, bC, oC, PC), this._isTintEnabled && (CC.updateFloat4("vClearCoatTintParams", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintThickness)), CC.updateFloat("clearCoatColorAtDistance", Math.max(1e-5, this.tintColorAtDistance)))
          }
          DC.texturesEnabled && (this._texture && zC.d.ClearCoatTextureEnabled && CC.setTexture("clearCoatSampler", this._texture), this._textureRoughness && !aC.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE && zC.d.ClearCoatTextureEnabled && CC.setTexture("clearCoatRoughnessSampler", this._textureRoughness), this._bumpTexture && lC.getCaps().standardDerivatives && zC.d.ClearCoatBumpTextureEnabled && !AC && CC.setTexture("clearCoatBumpSampler", this._bumpTexture), this._isTintEnabled && this._tintTexture && zC.d.ClearCoatTintTextureEnabled && CC.setTexture("clearCoatTintSampler", this._tintTexture))
        }
        hasTexture(CC) {
          return this._texture === CC || (this._textureRoughness === CC || (this._bumpTexture === CC || this._tintTexture === CC))
        }
        getActiveTextures(CC) {
          this._texture && CC.push(this._texture), this._textureRoughness && CC.push(this._textureRoughness), this._bumpTexture && CC.push(this._bumpTexture), this._tintTexture && CC.push(this._tintTexture)
        }
        getAnimatables(CC) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && CC.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && CC.push(this._textureRoughness), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && CC.push(this._bumpTexture), this._tintTexture && this._tintTexture.animations && this._tintTexture.animations.length > 0 && CC.push(this._tintTexture)
        }
        dispose(CC) {
          CC && (this._texture?.dispose(), this._textureRoughness?.dispose(), this._bumpTexture?.dispose(), this._tintTexture?.dispose())
        }
        getClassName() {
          return "PBRClearCoatConfiguration"
        }
        addFallbacks(CC, DC, lC) {
          return CC.CLEARCOAT_BUMP && DC.addFallback(lC++, "CLEARCOAT_BUMP"), CC.CLEARCOAT_TINT && DC.addFallback(lC++, "CLEARCOAT_TINT"), CC.CLEARCOAT && DC.addFallback(lC++, "CLEARCOAT"), lC
        }
        getSamplers(CC) {
          CC.push("clearCoatSampler", "clearCoatRoughnessSampler", "clearCoatBumpSampler", "clearCoatTintSampler")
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
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, aC = new WeakMap, PC = new WeakMap, AC = new WeakMap, KC = new WeakMap, LC = new WeakMap, vC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(uC[Symbol.metadata] ?? null) : void 0;
        bC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], cC = [(0, SC.J)()], hC = [(0, SC.J)()], kC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], QC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], rC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], iC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], XC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], RC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], EC = [(0, SC.l)()], xC = [(0, SC.J)()], nC = [(0, SC.J)()], wC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], (0, jC.g)(CC, null, bC, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: DC
        }, BC, sC), (0, jC.g)(CC, null, kC, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: CC => "indexOfRefraction" in CC,
            get: CC => CC.indexOfRefraction,
            set: (CC, DC) => {
              CC.indexOfRefraction = DC
            }
          },
          metadata: DC
        }, MC, IC), (0, jC.g)(CC, null, QC, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: CC => "texture" in CC,
            get: CC => CC.texture,
            set: (CC, DC) => {
              CC.texture = DC
            }
          },
          metadata: DC
        }, eC, qC), (0, jC.g)(CC, null, rC, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRoughnessFromMainTexture" in CC,
            get: CC => CC.useRoughnessFromMainTexture,
            set: (CC, DC) => {
              CC.useRoughnessFromMainTexture = DC
            }
          },
          metadata: DC
        }, tC, FC), (0, jC.g)(CC, null, yC, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "textureRoughness" in CC,
            get: CC => CC.textureRoughness,
            set: (CC, DC) => {
              CC.textureRoughness = DC
            }
          },
          metadata: DC
        }, JC, VC), (0, jC.g)(CC, null, iC, {
          kind: "accessor",
          name: "remapF0OnInterfaceChange",
          static: !1,
          private: !1,
          access: {
            has: CC => "remapF0OnInterfaceChange" in CC,
            get: CC => CC.remapF0OnInterfaceChange,
            set: (CC, DC) => {
              CC.remapF0OnInterfaceChange = DC
            }
          },
          metadata: DC
        }, HC, WC), (0, jC.g)(CC, null, XC, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "bumpTexture" in CC,
            get: CC => CC.bumpTexture,
            set: (CC, DC) => {
              CC.bumpTexture = DC
            }
          },
          metadata: DC
        }, fC, GC), (0, jC.g)(CC, null, RC, {
          kind: "accessor",
          name: "isTintEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isTintEnabled" in CC,
            get: CC => CC.isTintEnabled,
            set: (CC, DC) => {
              CC.isTintEnabled = DC
            }
          },
          metadata: DC
        }, gC, YC), (0, jC.g)(CC, null, wC, {
          kind: "accessor",
          name: "tintTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintTexture" in CC,
            get: CC => CC.tintTexture,
            set: (CC, DC) => {
              CC.tintTexture = DC
            }
          },
          metadata: DC
        }, AD, KD), (0, jC.g)(null, null, cC, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensity" in CC,
            get: CC => CC.intensity,
            set: (CC, DC) => {
              CC.intensity = DC
            }
          },
          metadata: DC
        }, ZC, UC), (0, jC.g)(null, null, hC, {
          kind: "field",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "roughness" in CC,
            get: CC => CC.roughness,
            set: (CC, DC) => {
              CC.roughness = DC
            }
          },
          metadata: DC
        }, TC, dC), (0, jC.g)(null, null, EC, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintColor" in CC,
            get: CC => CC.tintColor,
            set: (CC, DC) => {
              CC.tintColor = DC
            }
          },
          metadata: DC
        }, CD, DD), (0, jC.g)(null, null, xC, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintColorAtDistance" in CC,
            get: CC => CC.tintColorAtDistance,
            set: (CC, DC) => {
              CC.tintColorAtDistance = DC
            }
          },
          metadata: DC
        }, lD, oD), (0, jC.g)(null, null, nC, {
          kind: "field",
          name: "tintThickness",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintThickness" in CC,
            get: CC => CC.tintThickness,
            set: (CC, DC) => {
              CC.tintThickness = DC
            }
          },
          metadata: DC
        }, aD, PD), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC._DefaultIndexOfRefraction = 1.5, CC
    })();
    class DD extends JC.c {
      constructor() {
        super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
      }
    }
    let lD = (() => {
      var CC, DC, lC, oC;
      let aC, PC, AC, KC, LC, vC, bC, cC = OC.e,
        hC = [],
        kC = [],
        QC = [],
        rC = [],
        yC = [],
        iC = [],
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        BC = [];
      return CC = class extends cC {
        get isEnabled() {
          return (0, jC.d)(this, DC, "f")
        }
        set isEnabled(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get texture() {
          return (0, jC.d)(this, lC, "f")
        }
        set texture(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get thicknessTexture() {
          return (0, jC.d)(this, oC, "f")
        }
        set thicknessTexture(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(aC) {
          let PC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(aC, "PBRIridescence", 110, new DD, PC), this._isEnabled = !1, DC.set(this, (0, jC.k)(this, hC, !1)), this.intensity = ((0, jC.k)(this, kC), (0, jC.k)(this, QC, 1)), this.minimumThickness = ((0, jC.k)(this, rC), (0, jC.k)(this, yC, CC._DefaultMinimumThickness)), this.maximumThickness = ((0, jC.k)(this, iC), (0, jC.k)(this, XC, CC._DefaultMaximumThickness)), this.indexOfRefraction = ((0, jC.k)(this, RC), (0, jC.k)(this, EC, CC._DefaultIndexOfRefraction)), this._texture = ((0, jC.k)(this, xC), null), lC.set(this, (0, jC.k)(this, nC, null)), this._thicknessTexture = ((0, jC.k)(this, wC), null), oC.set(this, (0, jC.k)(this, uC, null)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, jC.k)(this, BC), this._internalMarkAllSubMeshesAsTexturesDirty = aC._dirtyCallbacks[1]
        }
        isReadyForSubMesh(CC, DC) {
          if (!this._isEnabled) return !0;
          if (CC._areTexturesDirty && DC.texturesEnabled) {
            if (this._texture && zC.d.IridescenceTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._thicknessTexture && zC.d.IridescenceTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(CC, DC) {
          this._isEnabled ? (CC.IRIDESCENCE = !0, CC._areTexturesDirty && DC.texturesEnabled && (this._texture && zC.d.IridescenceTextureEnabled ? (0, NC.fb)(this._texture, CC, "IRIDESCENCE_TEXTURE") : CC.IRIDESCENCE_TEXTURE = !1, this._thicknessTexture && zC.d.IridescenceTextureEnabled ? (0, NC.fb)(this._thicknessTexture, CC, "IRIDESCENCE_THICKNESS_TEXTURE") : CC.IRIDESCENCE_THICKNESS_TEXTURE = !1)) : (CC.IRIDESCENCE = !1, CC.IRIDESCENCE_TEXTURE = !1, CC.IRIDESCENCE_THICKNESS_TEXTURE = !1, CC.IRIDESCENCE_TEXTUREDIRECTUV = 0, CC.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0)
        }
        bindForSubMesh(CC, DC) {
          if (!this._isEnabled) return;
          const lC = this._material.isFrozen;
          CC.useUbo && lC && CC.isSync || ((this._texture || this._thicknessTexture) && zC.d.IridescenceTextureEnabled && (CC.updateFloat4("vIridescenceInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._thicknessTexture?.coordinatesIndex ?? 0, this._thicknessTexture?.level ?? 0), this._texture && (0, NC.C)(this._texture, CC, "iridescence"), this._thicknessTexture && (0, NC.C)(this._thicknessTexture, CC, "iridescenceThickness")), CC.updateFloat4("vIridescenceParams", this.intensity, this.indexOfRefraction, this.minimumThickness, this.maximumThickness)), DC.texturesEnabled && (this._texture && zC.d.IridescenceTextureEnabled && CC.setTexture("iridescenceSampler", this._texture), this._thicknessTexture && zC.d.IridescenceTextureEnabled && CC.setTexture("iridescenceThicknessSampler", this._thicknessTexture))
        }
        hasTexture(CC) {
          return this._texture === CC || this._thicknessTexture === CC
        }
        getActiveTextures(CC) {
          this._texture && CC.push(this._texture), this._thicknessTexture && CC.push(this._thicknessTexture)
        }
        getAnimatables(CC) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && CC.push(this._texture), this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && CC.push(this._thicknessTexture)
        }
        dispose(CC) {
          CC && (this._texture?.dispose(), this._thicknessTexture?.dispose())
        }
        getClassName() {
          return "PBRIridescenceConfiguration"
        }
        addFallbacks(CC, DC, lC) {
          return CC.IRIDESCENCE && DC.addFallback(lC++, "IRIDESCENCE"), lC
        }
        getSamplers(CC) {
          CC.push("iridescenceSampler", "iridescenceThicknessSampler")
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
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(cC[Symbol.metadata] ?? null) : void 0;
        aC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], PC = [(0, SC.J)()], AC = [(0, SC.J)()], KC = [(0, SC.J)()], LC = [(0, SC.J)()], vC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], bC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], (0, jC.g)(CC, null, aC, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: DC
        }, hC, kC), (0, jC.g)(CC, null, vC, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: CC => "texture" in CC,
            get: CC => CC.texture,
            set: (CC, DC) => {
              CC.texture = DC
            }
          },
          metadata: DC
        }, nC, wC), (0, jC.g)(CC, null, bC, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "thicknessTexture" in CC,
            get: CC => CC.thicknessTexture,
            set: (CC, DC) => {
              CC.thicknessTexture = DC
            }
          },
          metadata: DC
        }, uC, BC), (0, jC.g)(null, null, PC, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensity" in CC,
            get: CC => CC.intensity,
            set: (CC, DC) => {
              CC.intensity = DC
            }
          },
          metadata: DC
        }, QC, rC), (0, jC.g)(null, null, AC, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: CC => "minimumThickness" in CC,
            get: CC => CC.minimumThickness,
            set: (CC, DC) => {
              CC.minimumThickness = DC
            }
          },
          metadata: DC
        }, yC, iC), (0, jC.g)(null, null, KC, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: CC => "maximumThickness" in CC,
            get: CC => CC.maximumThickness,
            set: (CC, DC) => {
              CC.maximumThickness = DC
            }
          },
          metadata: DC
        }, XC, RC), (0, jC.g)(null, null, LC, {
          kind: "field",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: CC => "indexOfRefraction" in CC,
            get: CC => CC.indexOfRefraction,
            set: (CC, DC) => {
              CC.indexOfRefraction = DC
            }
          },
          metadata: DC
        }, EC, xC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC._DefaultMinimumThickness = 100, CC._DefaultMaximumThickness = 400, CC._DefaultIndexOfRefraction = 1.3, CC
    })();
    class oD extends JC.c {
      constructor() {
        super(...arguments), this.ANISOTROPIC = !1, this.ANISOTROPIC_TEXTURE = !1, this.ANISOTROPIC_TEXTUREDIRECTUV = 0, this.ANISOTROPIC_LEGACY = !1, this.MAINUV1 = !1
      }
    }
    let aD = (() => {
      var CC, DC, lC, oC;
      let aC, PC, AC, KC, LC, vC = OC.e,
        bC = [],
        cC = [],
        hC = [],
        kC = [],
        QC = [],
        rC = [],
        yC = [],
        iC = [],
        XC = [],
        RC = [];
      return CC = class extends vC {
        get isEnabled() {
          return (0, jC.d)(this, DC, "f")
        }
        set isEnabled(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        set angle(CC) {
          this.direction.x = Math.cos(CC), this.direction.y = Math.sin(CC)
        }
        get angle() {
          return Math.atan2(this.direction.y, this.direction.x)
        }
        get texture() {
          return (0, jC.d)(this, lC, "f")
        }
        set texture(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get legacy() {
          return (0, jC.d)(this, oC, "f")
        }
        set legacy(CC) {
          (0, jC.f)(this, oC, CC, "f")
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
        constructor(CC) {
          let aC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(CC, "PBRAnisotropic", 110, new oD, aC), this._isEnabled = !1, DC.set(this, (0, jC.k)(this, bC, !1)), this.intensity = ((0, jC.k)(this, cC), (0, jC.k)(this, hC, 1)), this.direction = ((0, jC.k)(this, kC), (0, jC.k)(this, QC, new tC.i(1, 0))), this._texture = ((0, jC.k)(this, rC), null), lC.set(this, (0, jC.k)(this, yC, null)), this._legacy = ((0, jC.k)(this, iC), !1), oC.set(this, (0, jC.k)(this, XC, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, jC.k)(this, RC), this._internalMarkAllSubMeshesAsTexturesDirty = CC._dirtyCallbacks[1], this._internalMarkAllSubMeshesAsMiscDirty = CC._dirtyCallbacks[16]
        }
        isReadyForSubMesh(CC, DC) {
          return !this._isEnabled || !(CC._areTexturesDirty && DC.texturesEnabled && this._texture && zC.d.AnisotropicTextureEnabled && !this._texture.isReadyOrNotBlocking())
        }
        prepareDefinesBeforeAttributes(CC, DC, lC) {
          this._isEnabled ? (CC.ANISOTROPIC = this._isEnabled, this._isEnabled && !lC.isVerticesDataPresent(FC.l.TangentKind) && (CC._needUVs = !0, CC.MAINUV1 = !0), CC._areTexturesDirty && DC.texturesEnabled && (this._texture && zC.d.AnisotropicTextureEnabled ? (0, NC.fb)(this._texture, CC, "ANISOTROPIC_TEXTURE") : CC.ANISOTROPIC_TEXTURE = !1), CC._areMiscDirty && (CC.ANISOTROPIC_LEGACY = this._legacy)) : (CC.ANISOTROPIC = !1, CC.ANISOTROPIC_TEXTURE = !1, CC.ANISOTROPIC_TEXTUREDIRECTUV = 0, CC.ANISOTROPIC_LEGACY = !1)
        }
        bindForSubMesh(CC, DC) {
          if (!this._isEnabled) return;
          const lC = this._material.isFrozen;
          CC.useUbo && lC && CC.isSync || (this._texture && zC.d.AnisotropicTextureEnabled && (CC.updateFloat2("vAnisotropyInfos", this._texture.coordinatesIndex, this._texture.level), (0, NC.C)(this._texture, CC, "anisotropy")), CC.updateFloat3("vAnisotropy", this.direction.x, this.direction.y, this.intensity)), DC.texturesEnabled && this._texture && zC.d.AnisotropicTextureEnabled && CC.setTexture("anisotropySampler", this._texture)
        }
        hasTexture(CC) {
          return this._texture === CC
        }
        getActiveTextures(CC) {
          this._texture && CC.push(this._texture)
        }
        getAnimatables(CC) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && CC.push(this._texture)
        }
        dispose(CC) {
          CC && this._texture && this._texture.dispose()
        }
        getClassName() {
          return "PBRAnisotropicConfiguration"
        }
        addFallbacks(CC, DC, lC) {
          return CC.ANISOTROPIC && DC.addFallback(lC++, "ANISOTROPIC"), lC
        }
        getSamplers(CC) {
          CC.push("anisotropySampler")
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
        parse(CC, DC, lC) {
          super.parse(CC, DC, lC), void 0 === CC.legacy && (this.legacy = !0)
        }
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(vC[Symbol.metadata] ?? null) : void 0;
        aC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], PC = [(0, SC.J)()], AC = [(0, SC.B)()], KC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], LC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], (0, jC.g)(CC, null, aC, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: DC
        }, bC, cC), (0, jC.g)(CC, null, KC, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: CC => "texture" in CC,
            get: CC => CC.texture,
            set: (CC, DC) => {
              CC.texture = DC
            }
          },
          metadata: DC
        }, yC, iC), (0, jC.g)(CC, null, LC, {
          kind: "accessor",
          name: "legacy",
          static: !1,
          private: !1,
          access: {
            has: CC => "legacy" in CC,
            get: CC => CC.legacy,
            set: (CC, DC) => {
              CC.legacy = DC
            }
          },
          metadata: DC
        }, XC, RC), (0, jC.g)(null, null, PC, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensity" in CC,
            get: CC => CC.intensity,
            set: (CC, DC) => {
              CC.intensity = DC
            }
          },
          metadata: DC
        }, hC, kC), (0, jC.g)(null, null, AC, {
          kind: "field",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: CC => "direction" in CC,
            get: CC => CC.direction,
            set: (CC, DC) => {
              CC.direction = DC
            }
          },
          metadata: DC
        }, QC, rC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC
    })();
    class PD extends JC.c {
      constructor() {
        super(...arguments), this.SHEEN = !1, this.SHEEN_TEXTURE = !1, this.SHEEN_GAMMATEXTURE = !1, this.SHEEN_TEXTURE_ROUGHNESS = !1, this.SHEEN_TEXTUREDIRECTUV = 0, this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0, this.SHEEN_LINKWITHALBEDO = !1, this.SHEEN_ROUGHNESS = !1, this.SHEEN_ALBEDOSCALING = !1, this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1
      }
    }
    let AD = (() => {
      var CC, DC, lC, oC, aC, PC, AC, KC;
      let LC, vC, bC, cC, hC, kC, QC, rC, yC, iC = OC.e,
        XC = [],
        RC = [],
        EC = [],
        xC = [],
        nC = [],
        wC = [],
        uC = [],
        BC = [],
        sC = [],
        ZC = [],
        UC = [],
        TC = [],
        dC = [],
        MC = [],
        IC = [],
        eC = [],
        qC = [],
        tC = [];
      return CC = class extends iC {
        get isEnabled() {
          return (0, jC.d)(this, DC, "f")
        }
        set isEnabled(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get linkSheenWithAlbedo() {
          return (0, jC.d)(this, lC, "f")
        }
        set linkSheenWithAlbedo(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get texture() {
          return (0, jC.d)(this, oC, "f")
        }
        set texture(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        get useRoughnessFromMainTexture() {
          return (0, jC.d)(this, aC, "f")
        }
        set useRoughnessFromMainTexture(CC) {
          (0, jC.f)(this, aC, CC, "f")
        }
        get roughness() {
          return (0, jC.d)(this, PC, "f")
        }
        set roughness(CC) {
          (0, jC.f)(this, PC, CC, "f")
        }
        get textureRoughness() {
          return (0, jC.d)(this, AC, "f")
        }
        set textureRoughness(CC) {
          (0, jC.f)(this, AC, CC, "f")
        }
        get albedoScaling() {
          return (0, jC.d)(this, KC, "f")
        }
        set albedoScaling(CC) {
          (0, jC.f)(this, KC, CC, "f")
        }
        _markAllSubMeshesAsTexturesDirty() {
          this._enable(this._isEnabled), this._internalMarkAllSubMeshesAsTexturesDirty()
        }
        isCompatible() {
          return !0
        }
        constructor(CC) {
          let LC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(CC, "Sheen", 120, new PD, LC), this._isEnabled = !1, DC.set(this, (0, jC.k)(this, XC, !1)), this._linkSheenWithAlbedo = ((0, jC.k)(this, RC), !1), lC.set(this, (0, jC.k)(this, EC, !1)), this.intensity = ((0, jC.k)(this, xC), (0, jC.k)(this, nC, 1)), this.color = ((0, jC.k)(this, wC), (0, jC.k)(this, uC, mC.e.White())), this._texture = ((0, jC.k)(this, BC), null), oC.set(this, (0, jC.k)(this, sC, null)), this._useRoughnessFromMainTexture = ((0, jC.k)(this, ZC), !0), aC.set(this, (0, jC.k)(this, UC, !0)), this._roughness = ((0, jC.k)(this, TC), null), PC.set(this, (0, jC.k)(this, dC, null)), this._textureRoughness = ((0, jC.k)(this, MC), null), AC.set(this, (0, jC.k)(this, IC, null)), this._albedoScaling = ((0, jC.k)(this, eC), !1), KC.set(this, (0, jC.k)(this, qC, !1)), this._internalMarkAllSubMeshesAsTexturesDirty = (0, jC.k)(this, tC), this._internalMarkAllSubMeshesAsTexturesDirty = CC._dirtyCallbacks[1]
        }
        isReadyForSubMesh(CC, DC) {
          if (!this._isEnabled) return !0;
          if (CC._areTexturesDirty && DC.texturesEnabled) {
            if (this._texture && zC.d.SheenTextureEnabled && !this._texture.isReadyOrNotBlocking()) return !1;
            if (this._textureRoughness && zC.d.SheenTextureEnabled && !this._textureRoughness.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(CC, DC) {
          this._isEnabled ? (CC.SHEEN = !0, CC.SHEEN_LINKWITHALBEDO = this._linkSheenWithAlbedo, CC.SHEEN_ROUGHNESS = null !== this._roughness, CC.SHEEN_ALBEDOSCALING = this._albedoScaling, CC.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = this._useRoughnessFromMainTexture, CC._areTexturesDirty && DC.texturesEnabled && (this._texture && zC.d.SheenTextureEnabled ? ((0, NC.fb)(this._texture, CC, "SHEEN_TEXTURE"), CC.SHEEN_GAMMATEXTURE = this._texture.gammaSpace) : CC.SHEEN_TEXTURE = !1, this._textureRoughness && zC.d.SheenTextureEnabled ? (0, NC.fb)(this._textureRoughness, CC, "SHEEN_TEXTURE_ROUGHNESS") : CC.SHEEN_TEXTURE_ROUGHNESS = !1)) : (CC.SHEEN = !1, CC.SHEEN_TEXTURE = !1, CC.SHEEN_TEXTURE_ROUGHNESS = !1, CC.SHEEN_LINKWITHALBEDO = !1, CC.SHEEN_ROUGHNESS = !1, CC.SHEEN_ALBEDOSCALING = !1, CC.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE = !1, CC.SHEEN_GAMMATEXTURE = !1, CC.SHEEN_TEXTUREDIRECTUV = 0, CC.SHEEN_TEXTURE_ROUGHNESSDIRECTUV = 0)
        }
        bindForSubMesh(CC, DC, lC, oC) {
          if (!this._isEnabled) return;
          const aC = oC.materialDefines,
            PC = this._material.isFrozen;
          CC.useUbo && PC && CC.isSync || ((this._texture || this._textureRoughness) && zC.d.SheenTextureEnabled && (CC.updateFloat4("vSheenInfos", this._texture?.coordinatesIndex ?? 0, this._texture?.level ?? 0, this._textureRoughness?.coordinatesIndex ?? 0, this._textureRoughness?.level ?? 0), this._texture && (0, NC.C)(this._texture, CC, "sheen"), this._textureRoughness && !aC.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && (0, NC.C)(this._textureRoughness, CC, "sheenRoughness")), CC.updateFloat4("vSheenColor", this.color.r, this.color.g, this.color.b, this.intensity), null !== this._roughness && CC.updateFloat("vSheenRoughness", this._roughness)), DC.texturesEnabled && (this._texture && zC.d.SheenTextureEnabled && CC.setTexture("sheenSampler", this._texture), this._textureRoughness && !aC.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE && zC.d.SheenTextureEnabled && CC.setTexture("sheenRoughnessSampler", this._textureRoughness))
        }
        hasTexture(CC) {
          return this._texture === CC || this._textureRoughness === CC
        }
        getActiveTextures(CC) {
          this._texture && CC.push(this._texture), this._textureRoughness && CC.push(this._textureRoughness)
        }
        getAnimatables(CC) {
          this._texture && this._texture.animations && this._texture.animations.length > 0 && CC.push(this._texture), this._textureRoughness && this._textureRoughness.animations && this._textureRoughness.animations.length > 0 && CC.push(this._textureRoughness)
        }
        dispose(CC) {
          CC && (this._texture?.dispose(), this._textureRoughness?.dispose())
        }
        getClassName() {
          return "PBRSheenConfiguration"
        }
        addFallbacks(CC, DC, lC) {
          return CC.SHEEN && DC.addFallback(lC++, "SHEEN"), lC
        }
        getSamplers(CC) {
          CC.push("sheenSampler", "sheenRoughnessSampler")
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
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, aC = new WeakMap, PC = new WeakMap, AC = new WeakMap, KC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(iC[Symbol.metadata] ?? null) : void 0;
        LC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], vC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], bC = [(0, SC.J)()], cC = [(0, SC.l)()], hC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], kC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], QC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], rC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], yC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], (0, jC.g)(CC, null, LC, {
          kind: "accessor",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: DC
        }, XC, RC), (0, jC.g)(CC, null, vC, {
          kind: "accessor",
          name: "linkSheenWithAlbedo",
          static: !1,
          private: !1,
          access: {
            has: CC => "linkSheenWithAlbedo" in CC,
            get: CC => CC.linkSheenWithAlbedo,
            set: (CC, DC) => {
              CC.linkSheenWithAlbedo = DC
            }
          },
          metadata: DC
        }, EC, xC), (0, jC.g)(CC, null, hC, {
          kind: "accessor",
          name: "texture",
          static: !1,
          private: !1,
          access: {
            has: CC => "texture" in CC,
            get: CC => CC.texture,
            set: (CC, DC) => {
              CC.texture = DC
            }
          },
          metadata: DC
        }, sC, ZC), (0, jC.g)(CC, null, kC, {
          kind: "accessor",
          name: "useRoughnessFromMainTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRoughnessFromMainTexture" in CC,
            get: CC => CC.useRoughnessFromMainTexture,
            set: (CC, DC) => {
              CC.useRoughnessFromMainTexture = DC
            }
          },
          metadata: DC
        }, UC, TC), (0, jC.g)(CC, null, QC, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "roughness" in CC,
            get: CC => CC.roughness,
            set: (CC, DC) => {
              CC.roughness = DC
            }
          },
          metadata: DC
        }, dC, MC), (0, jC.g)(CC, null, rC, {
          kind: "accessor",
          name: "textureRoughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "textureRoughness" in CC,
            get: CC => CC.textureRoughness,
            set: (CC, DC) => {
              CC.textureRoughness = DC
            }
          },
          metadata: DC
        }, IC, eC), (0, jC.g)(CC, null, yC, {
          kind: "accessor",
          name: "albedoScaling",
          static: !1,
          private: !1,
          access: {
            has: CC => "albedoScaling" in CC,
            get: CC => CC.albedoScaling,
            set: (CC, DC) => {
              CC.albedoScaling = DC
            }
          },
          metadata: DC
        }, qC, tC), (0, jC.g)(null, null, bC, {
          kind: "field",
          name: "intensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "intensity" in CC,
            get: CC => CC.intensity,
            set: (CC, DC) => {
              CC.intensity = DC
            }
          },
          metadata: DC
        }, nC, wC), (0, jC.g)(null, null, cC, {
          kind: "field",
          name: "color",
          static: !1,
          private: !1,
          access: {
            has: CC => "color" in CC,
            get: CC => CC.color,
            set: (CC, DC) => {
              CC.color = DC
            }
          },
          metadata: DC
        }, uC, BC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC
    })();
    class KD extends JC.c {
      constructor() {
        super(...arguments), this.SUBSURFACE = !1, this.SS_REFRACTION = !1, this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_TRANSLUCENCY = !1, this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, this.SS_SCATTERING = !1, this.SS_DISPERSION = !1, this.SS_THICKNESSANDMASK_TEXTURE = !1, this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, this.SS_HAS_THICKNESS = !1, this.SS_REFRACTIONINTENSITY_TEXTURE = !1, this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, this.SS_REFRACTIONMAP_3D = !1, this.SS_REFRACTIONMAP_OPPOSITEZ = !1, this.SS_LODINREFRACTIONALPHA = !1, this.SS_GAMMAREFRACTION = !1, this.SS_RGBDREFRACTION = !1, this.SS_LINEARSPECULARREFRACTION = !1, this.SS_LINKREFRACTIONTOTRANSPARENCY = !1, this.SS_ALBEDOFORREFRACTIONTINT = !1, this.SS_ALBEDOFORTRANSLUCENCYTINT = !1, this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, this.SS_USE_THICKNESS_AS_DEPTH = !1, this.SS_USE_GLTF_TEXTURES = !1, this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1, this.SS_TRANSLUCENCY_LEGACY = !1
      }
    }
    let LD = (() => {
      var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC;
      let iC, XC, RC, EC, xC, nC, wC, uC, BC, sC, ZC, UC, TC, dC, MC, IC, eC, qC, FC, JC, VC, HC, WC, fC, GC, gC, YC, pC, CD, DD, lD = OC.e,
        oD = [],
        aD = [],
        PD = [],
        AD = [],
        LD = [],
        vD = [],
        bD = [],
        cD = [],
        hD = [],
        kD = [],
        QD = [],
        rD = [],
        yD = [],
        iD = [],
        XD = [],
        RD = [],
        ED = [],
        xD = [],
        nD = [],
        wD = [],
        uD = [],
        jD = [],
        SD = [],
        BD = [],
        sD = [],
        ZD = [],
        UD = [],
        TD = [],
        dD = [],
        MD = [],
        ID = [],
        eD = [],
        qD = [],
        tD = [],
        FD = [],
        JD = [],
        OD = [],
        VD = [],
        HD = [],
        WD = [],
        mD = [],
        fD = [],
        GD = [],
        gD = [],
        zD = [],
        YD = [],
        ND = [],
        pD = [],
        Cl = [],
        Dl = [],
        ll = [],
        ol = [],
        al = [],
        Pl = [],
        Al = [],
        Kl = [],
        Ll = [],
        vl = [],
        bl = [],
        cl = [];
      return CC = class extends lD {
        get isRefractionEnabled() {
          return (0, jC.d)(this, DC, "f")
        }
        set isRefractionEnabled(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get isTranslucencyEnabled() {
          return (0, jC.d)(this, lC, "f")
        }
        set isTranslucencyEnabled(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get isDispersionEnabled() {
          return (0, jC.d)(this, oC, "f")
        }
        set isDispersionEnabled(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        get isScatteringEnabled() {
          return (0, jC.d)(this, aC, "f")
        }
        set isScatteringEnabled(CC) {
          (0, jC.f)(this, aC, CC, "f")
        }
        get scatteringDiffusionProfile() {
          return this._scene.subSurfaceConfiguration ? this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex] : null
        }
        set scatteringDiffusionProfile(CC) {
          this._scene.enableSubSurfaceForPrePass() && CC && (this._scatteringDiffusionProfileIndex = this._scene.subSurfaceConfiguration.addDiffusionProfile(CC))
        }
        get useAlbedoToTintRefraction() {
          return (0, jC.d)(this, PC, "f")
        }
        set useAlbedoToTintRefraction(CC) {
          (0, jC.f)(this, PC, CC, "f")
        }
        get useAlbedoToTintTranslucency() {
          return (0, jC.d)(this, AC, "f")
        }
        set useAlbedoToTintTranslucency(CC) {
          (0, jC.f)(this, AC, CC, "f")
        }
        get thicknessTexture() {
          return (0, jC.d)(this, KC, "f")
        }
        set thicknessTexture(CC) {
          (0, jC.f)(this, KC, CC, "f")
        }
        get refractionTexture() {
          return (0, jC.d)(this, LC, "f")
        }
        set refractionTexture(CC) {
          (0, jC.f)(this, LC, CC, "f")
        }
        get indexOfRefraction() {
          return (0, jC.d)(this, vC, "f")
        }
        set indexOfRefraction(CC) {
          (0, jC.f)(this, vC, CC, "f")
        }
        get volumeIndexOfRefraction() {
          return this._volumeIndexOfRefraction >= 1 ? this._volumeIndexOfRefraction : this._indexOfRefraction
        }
        set volumeIndexOfRefraction(CC) {
          const DC = CC >= 1 ? CC : -1;
          this._volumeIndexOfRefraction !== DC && (this._volumeIndexOfRefraction = DC, this._markAllSubMeshesAsTexturesDirty())
        }
        get invertRefractionY() {
          return (0, jC.d)(this, bC, "f")
        }
        set invertRefractionY(CC) {
          (0, jC.f)(this, bC, CC, "f")
        }
        get linkRefractionWithTransparency() {
          return (0, jC.d)(this, cC, "f")
        }
        set linkRefractionWithTransparency(CC) {
          (0, jC.f)(this, cC, CC, "f")
        }
        get useMaskFromThicknessTexture() {
          return (0, jC.d)(this, hC, "f")
        }
        set useMaskFromThicknessTexture(CC) {
          (0, jC.f)(this, hC, CC, "f")
        }
        get refractionIntensityTexture() {
          return (0, jC.d)(this, kC, "f")
        }
        set refractionIntensityTexture(CC) {
          (0, jC.f)(this, kC, CC, "f")
        }
        get translucencyIntensityTexture() {
          return (0, jC.d)(this, QC, "f")
        }
        set translucencyIntensityTexture(CC) {
          (0, jC.f)(this, QC, CC, "f")
        }
        get translucencyColorTexture() {
          return (0, jC.d)(this, rC, "f")
        }
        set translucencyColorTexture(CC) {
          (0, jC.f)(this, rC, CC, "f")
        }
        get useGltfStyleTextures() {
          return (0, jC.d)(this, yC, "f")
        }
        set useGltfStyleTextures(CC) {
          (0, jC.f)(this, yC, CC, "f")
        }
        get legacyTransluceny() {
          return this.legacyTranslucency
        }
        set legacyTransluceny(CC) {
          this.legacyTranslucency = CC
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
        constructor(iC) {
          let XC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          super(iC, "PBRSubSurface", 130, new KD, XC), this._isRefractionEnabled = !1, DC.set(this, (0, jC.k)(this, oD, !1)), this._isTranslucencyEnabled = ((0, jC.k)(this, aD), !1), lC.set(this, (0, jC.k)(this, PD, !1)), this._isDispersionEnabled = ((0, jC.k)(this, AD), !1), oC.set(this, (0, jC.k)(this, LD, !1)), this._isScatteringEnabled = ((0, jC.k)(this, vD), !1), aC.set(this, (0, jC.k)(this, bD, !1)), this._scatteringDiffusionProfileIndex = ((0, jC.k)(this, cD), (0, jC.k)(this, hD, 0)), this.refractionIntensity = ((0, jC.k)(this, kD), (0, jC.k)(this, QD, 1)), this.translucencyIntensity = ((0, jC.k)(this, rD), (0, jC.k)(this, yD, 1)), this._useAlbedoToTintRefraction = ((0, jC.k)(this, iD), !1), PC.set(this, (0, jC.k)(this, XD, !1)), this._useAlbedoToTintTranslucency = ((0, jC.k)(this, RD), !1), AC.set(this, (0, jC.k)(this, ED, !1)), this._thicknessTexture = ((0, jC.k)(this, xD), null), KC.set(this, (0, jC.k)(this, nD, null)), this._refractionTexture = ((0, jC.k)(this, wD), null), LC.set(this, (0, jC.k)(this, uD, null)), this._indexOfRefraction = ((0, jC.k)(this, jD), 1.5), vC.set(this, (0, jC.k)(this, SD, 1.5)), this._volumeIndexOfRefraction = ((0, jC.k)(this, BD), (0, jC.k)(this, sD, -1)), this._invertRefractionY = ((0, jC.k)(this, ZD), !1), bC.set(this, (0, jC.k)(this, UD, !1)), this._linkRefractionWithTransparency = ((0, jC.k)(this, TD), !1), cC.set(this, (0, jC.k)(this, dD, !1)), this.minimumThickness = ((0, jC.k)(this, MD), (0, jC.k)(this, ID, 0)), this.maximumThickness = ((0, jC.k)(this, eD), (0, jC.k)(this, qD, 1)), this.useThicknessAsDepth = ((0, jC.k)(this, tD), (0, jC.k)(this, FD, !1)), this.tintColor = ((0, jC.k)(this, JD), (0, jC.k)(this, OD, mC.e.White())), this.tintColorAtDistance = ((0, jC.k)(this, VD), (0, jC.k)(this, HD, 1)), this.dispersion = ((0, jC.k)(this, WD), (0, jC.k)(this, mD, 0)), this.diffusionDistance = ((0, jC.k)(this, fD), (0, jC.k)(this, GD, mC.e.White())), this._useMaskFromThicknessTexture = ((0, jC.k)(this, gD), !1), hC.set(this, (0, jC.k)(this, zD, !1)), this._refractionIntensityTexture = ((0, jC.k)(this, YD), null), kC.set(this, (0, jC.k)(this, ND, null)), this._translucencyIntensityTexture = ((0, jC.k)(this, pD), null), QC.set(this, (0, jC.k)(this, Cl, null)), this.translucencyColor = ((0, jC.k)(this, Dl), (0, jC.k)(this, ll, null)), this._translucencyColorTexture = ((0, jC.k)(this, ol), null), rC.set(this, (0, jC.k)(this, al, null)), this._useGltfStyleTextures = ((0, jC.k)(this, Pl), !0), yC.set(this, (0, jC.k)(this, Al, !0)), this.applyAlbedoAfterSubSurface = ((0, jC.k)(this, Kl), (0, jC.k)(this, Ll, CC.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)), this.legacyTranslucency = ((0, jC.k)(this, vl), (0, jC.k)(this, bl, CC.DEFAULT_LEGACY_TRANSLUCENCY)), this._scene = (0, jC.k)(this, cl), this._scene = iC.YV(), this.registerForExtraEvents = !0, this._internalMarkAllSubMeshesAsTexturesDirty = iC._dirtyCallbacks[1], this._internalMarkScenePrePassDirty = iC._dirtyCallbacks[32]
        }
        isReadyForSubMesh(CC, DC) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return !0;
          if (CC._areTexturesDirty && DC.texturesEnabled) {
            if (this._thicknessTexture && zC.d.ThicknessTextureEnabled && !this._thicknessTexture.isReadyOrNotBlocking()) return !1;
            if (this._refractionIntensityTexture && zC.d.RefractionIntensityTextureEnabled && !this._refractionIntensityTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyColorTexture && zC.d.TranslucencyColorTextureEnabled && !this._translucencyColorTexture.isReadyOrNotBlocking()) return !1;
            if (this._translucencyIntensityTexture && zC.d.TranslucencyIntensityTextureEnabled && !this._translucencyIntensityTexture.isReadyOrNotBlocking()) return !1;
            const CC = this._getRefractionTexture(DC);
            if (CC && zC.d.RefractionTextureEnabled && !CC.isReadyOrNotBlocking()) return !1
          }
          return !0
        }
        prepareDefinesBeforeAttributes(CC, DC) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return CC.SUBSURFACE = !1, CC.SS_DISPERSION = !1, CC.SS_TRANSLUCENCY = !1, CC.SS_SCATTERING = !1, CC.SS_REFRACTION = !1, CC.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, CC.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, CC.SS_THICKNESSANDMASK_TEXTURE = !1, CC.SS_THICKNESSANDMASK_TEXTUREDIRECTUV = 0, CC.SS_HAS_THICKNESS = !1, CC.SS_REFRACTIONINTENSITY_TEXTURE = !1, CC.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV = 0, CC.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, CC.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV = 0, CC.SS_REFRACTIONMAP_3D = !1, CC.SS_REFRACTIONMAP_OPPOSITEZ = !1, CC.SS_LODINREFRACTIONALPHA = !1, CC.SS_GAMMAREFRACTION = !1, CC.SS_RGBDREFRACTION = !1, CC.SS_LINEARSPECULARREFRACTION = !1, CC.SS_LINKREFRACTIONTOTRANSPARENCY = !1, CC.SS_ALBEDOFORREFRACTIONTINT = !1, CC.SS_ALBEDOFORTRANSLUCENCYTINT = !1, CC.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, CC.SS_USE_THICKNESS_AS_DEPTH = !1, CC.SS_USE_GLTF_TEXTURES = !1, CC.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, CC.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV = 0, CC.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = !1, void(CC.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = !1);
          if (CC._areTexturesDirty) {
            if (CC.SUBSURFACE = !0, CC.SS_DISPERSION = this._isDispersionEnabled, CC.SS_TRANSLUCENCY = this._isTranslucencyEnabled, CC.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = !1, CC.SS_TRANSLUCENCY_LEGACY = this.legacyTranslucency, CC.SS_SCATTERING = this._isScatteringEnabled, CC.SS_THICKNESSANDMASK_TEXTURE = !1, CC.SS_REFRACTIONINTENSITY_TEXTURE = !1, CC.SS_TRANSLUCENCYINTENSITY_TEXTURE = !1, CC.SS_HAS_THICKNESS = !1, CC.SS_USE_GLTF_TEXTURES = !1, CC.SS_REFRACTION = !1, CC.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = !1, CC.SS_REFRACTIONMAP_3D = !1, CC.SS_GAMMAREFRACTION = !1, CC.SS_RGBDREFRACTION = !1, CC.SS_LINEARSPECULARREFRACTION = !1, CC.SS_REFRACTIONMAP_OPPOSITEZ = !1, CC.SS_LODINREFRACTIONALPHA = !1, CC.SS_LINKREFRACTIONTOTRANSPARENCY = !1, CC.SS_ALBEDOFORREFRACTIONTINT = !1, CC.SS_ALBEDOFORTRANSLUCENCYTINT = !1, CC.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = !1, CC.SS_USE_THICKNESS_AS_DEPTH = !1, CC.SS_TRANSLUCENCYCOLOR_TEXTURE = !1, CC.SS_APPLY_ALBEDO_AFTER_SUBSURFACE = this.applyAlbedoAfterSubSurface, CC._areTexturesDirty && DC.texturesEnabled && (this._thicknessTexture && zC.d.ThicknessTextureEnabled && (0, NC.fb)(this._thicknessTexture, CC, "SS_THICKNESSANDMASK_TEXTURE"), this._refractionIntensityTexture && zC.d.RefractionIntensityTextureEnabled && (0, NC.fb)(this._refractionIntensityTexture, CC, "SS_REFRACTIONINTENSITY_TEXTURE"), this._translucencyIntensityTexture && zC.d.TranslucencyIntensityTextureEnabled && (0, NC.fb)(this._translucencyIntensityTexture, CC, "SS_TRANSLUCENCYINTENSITY_TEXTURE"), this._translucencyColorTexture && zC.d.TranslucencyColorTextureEnabled && ((0, NC.fb)(this._translucencyColorTexture, CC, "SS_TRANSLUCENCYCOLOR_TEXTURE"), CC.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA = this._translucencyColorTexture.gammaSpace)), CC.SS_HAS_THICKNESS = this.maximumThickness - this.minimumThickness !== 0, CC.SS_USE_GLTF_TEXTURES = this._useGltfStyleTextures, CC.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._refractionIntensityTexture, CC.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS = this._useMaskFromThicknessTexture && !this._translucencyIntensityTexture, this._isRefractionEnabled && DC.texturesEnabled) {
              const lC = this._getRefractionTexture(DC);
              lC && zC.d.RefractionTextureEnabled && (CC.SS_REFRACTION = !0, CC.SS_REFRACTIONMAP_3D = lC.isCube, CC.SS_GAMMAREFRACTION = lC.gammaSpace, CC.SS_RGBDREFRACTION = lC.isRGBD, CC.SS_LINEARSPECULARREFRACTION = lC.linearSpecularLOD, CC.SS_REFRACTIONMAP_OPPOSITEZ = this._scene.useRightHandedSystem && lC.isCube ? !lC.invertZ : lC.invertZ, CC.SS_LODINREFRACTIONALPHA = lC.lodLevelInAlpha, CC.SS_LINKREFRACTIONTOTRANSPARENCY = this._linkRefractionWithTransparency, CC.SS_ALBEDOFORREFRACTIONTINT = this._useAlbedoToTintRefraction, CC.SS_USE_LOCAL_REFRACTIONMAP_CUBIC = lC.isCube && lC.boundingBoxSize, CC.SS_USE_THICKNESS_AS_DEPTH = this.useThicknessAsDepth)
            }
            this._isTranslucencyEnabled && (CC.SS_ALBEDOFORTRANSLUCENCYTINT = this._useAlbedoToTintTranslucency)
          }
        }
        hardBindForSubMesh(CC, DC, lC, oC) {
          if (this._isRefractionEnabled || this._isTranslucencyEnabled || this._isScatteringEnabled)
            if (0 === this.maximumThickness && 0 === this.minimumThickness) CC.updateFloat2("vThicknessParam", 0, 0);
            else {
              oC.getRenderingMesh().getWorldMatrix().decompose(tC.g.tQ[0]);
              const DC = Math.max(Math.abs(tC.g.tQ[0].x), Math.abs(tC.g.tQ[0].y), Math.abs(tC.g.tQ[0].z));
              CC.updateFloat2("vThicknessParam", this.minimumThickness * DC, (this.maximumThickness - this.minimumThickness) * DC)
            }
        }
        bindForSubMesh(CC, DC, lC, oC) {
          if (!this._isRefractionEnabled && !this._isTranslucencyEnabled && !this._isScatteringEnabled) return;
          const aC = oC.materialDefines,
            PC = this._material.isFrozen,
            AC = this._material.realTimeFiltering,
            KC = aC.LODBASEDMICROSFURACE,
            LC = this._getRefractionTexture(DC);
          if (!CC.useUbo || !PC || !CC.isSync) {
            if (this._thicknessTexture && zC.d.ThicknessTextureEnabled && (CC.updateFloat2("vThicknessInfos", this._thicknessTexture.coordinatesIndex, this._thicknessTexture.level), (0, NC.C)(this._thicknessTexture, CC, "thickness")), this._refractionIntensityTexture && zC.d.RefractionIntensityTextureEnabled && aC.SS_REFRACTIONINTENSITY_TEXTURE && (CC.updateFloat2("vRefractionIntensityInfos", this._refractionIntensityTexture.coordinatesIndex, this._refractionIntensityTexture.level), (0, NC.C)(this._refractionIntensityTexture, CC, "refractionIntensity")), this._translucencyColorTexture && zC.d.TranslucencyColorTextureEnabled && aC.SS_TRANSLUCENCYCOLOR_TEXTURE && (CC.updateFloat2("vTranslucencyColorInfos", this._translucencyColorTexture.coordinatesIndex, this._translucencyColorTexture.level), (0, NC.C)(this._translucencyColorTexture, CC, "translucencyColor")), this._translucencyIntensityTexture && zC.d.TranslucencyIntensityTextureEnabled && aC.SS_TRANSLUCENCYINTENSITY_TEXTURE && (CC.updateFloat2("vTranslucencyIntensityInfos", this._translucencyIntensityTexture.coordinatesIndex, this._translucencyIntensityTexture.level), (0, NC.C)(this._translucencyIntensityTexture, CC, "translucencyIntensity")), LC && zC.d.RefractionTextureEnabled) {
              CC.QDC("refractionMatrix", LC.getRefractionTextureMatrix());
              let DC = 1;
              LC.isCube || LC.depth && (DC = LC.depth);
              const lC = LC.getSize().width,
                oC = this.volumeIndexOfRefraction;
              if (CC.updateFloat4("vRefractionInfos", LC.level, 1 / oC, DC, this._invertRefractionY ? -1 : 1), CC.updateFloat4("vRefractionMicrosurfaceInfos", lC, LC.lodGenerationScale, LC.lodGenerationOffset, 1 / this.indexOfRefraction), AC && CC.updateFloat2("vRefractionFilteringInfo", lC, Math.log2(lC)), LC.boundingBoxSize) {
                const DC = LC;
                CC.updateVector3("vRefractionPosition", DC.boundingBoxPosition), CC.updateVector3("vRefractionSize", DC.boundingBoxSize)
              }
            }
            this._isScatteringEnabled && CC.updateFloat("scatteringDiffusionProfile", this._scatteringDiffusionProfileIndex), CC.updateColor3("vDiffusionDistance", this.diffusionDistance), CC.updateFloat4("vTintColor", this.tintColor.r, this.tintColor.g, this.tintColor.b, Math.max(1e-5, this.tintColorAtDistance)), CC.updateColor4("vTranslucencyColor", this.translucencyColor ?? this.tintColor, 0), CC.updateFloat3("vSubSurfaceIntensity", this.refractionIntensity, this.translucencyIntensity, 0), CC.updateFloat("dispersion", this.dispersion)
          }
          DC.texturesEnabled && (this._thicknessTexture && zC.d.ThicknessTextureEnabled && CC.setTexture("thicknessSampler", this._thicknessTexture), this._refractionIntensityTexture && zC.d.RefractionIntensityTextureEnabled && aC.SS_REFRACTIONINTENSITY_TEXTURE && CC.setTexture("refractionIntensitySampler", this._refractionIntensityTexture), this._translucencyIntensityTexture && zC.d.TranslucencyIntensityTextureEnabled && aC.SS_TRANSLUCENCYINTENSITY_TEXTURE && CC.setTexture("translucencyIntensitySampler", this._translucencyIntensityTexture), this._translucencyColorTexture && zC.d.TranslucencyColorTextureEnabled && aC.SS_TRANSLUCENCYCOLOR_TEXTURE && CC.setTexture("translucencyColorSampler", this._translucencyColorTexture), LC && zC.d.RefractionTextureEnabled && (KC ? CC.setTexture("refractionSampler", LC) : (CC.setTexture("refractionSampler", LC._lodTextureMid || LC), CC.setTexture("refractionSamplerLow", LC._lodTextureLow || LC), CC.setTexture("refractionSamplerHigh", LC._lodTextureHigh || LC))))
        }
        _getRefractionTexture(CC) {
          return this._refractionTexture ? this._refractionTexture : this._isRefractionEnabled ? CC.environmentTexture : null
        }
        get disableAlphaBlending() {
          return this._isRefractionEnabled && this._linkRefractionWithTransparency
        }
        fillRenderTargetTextures(CC) {
          zC.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget && CC.push(this._refractionTexture)
        }
        hasTexture(CC) {
          return this._thicknessTexture === CC || (this._refractionTexture === CC || (this._refractionIntensityTexture === CC || (this._translucencyIntensityTexture === CC || this._translucencyColorTexture === CC)))
        }
        hasRenderTargetTextures() {
          return !!(zC.d.RefractionTextureEnabled && this._refractionTexture && this._refractionTexture.isRenderTarget)
        }
        getActiveTextures(CC) {
          this._thicknessTexture && CC.push(this._thicknessTexture), this._refractionTexture && CC.push(this._refractionTexture), this._refractionIntensityTexture && CC.push(this._refractionIntensityTexture), this._translucencyColorTexture && CC.push(this._translucencyColorTexture), this._translucencyIntensityTexture && CC.push(this._translucencyIntensityTexture)
        }
        getAnimatables(CC) {
          this._thicknessTexture && this._thicknessTexture.animations && this._thicknessTexture.animations.length > 0 && CC.push(this._thicknessTexture), this._refractionTexture && this._refractionTexture.animations && this._refractionTexture.animations.length > 0 && CC.push(this._refractionTexture), this._refractionIntensityTexture && this._refractionIntensityTexture.animations && this._refractionIntensityTexture.animations.length > 0 && CC.push(this._refractionIntensityTexture), this._translucencyColorTexture && this._translucencyColorTexture.animations && this._translucencyColorTexture.animations.length > 0 && CC.push(this._translucencyColorTexture), this._translucencyIntensityTexture && this._translucencyIntensityTexture.animations && this._translucencyIntensityTexture.animations.length > 0 && CC.push(this._translucencyIntensityTexture)
        }
        dispose(CC) {
          CC && (this._thicknessTexture && this._thicknessTexture.dispose(), this._refractionTexture && this._refractionTexture.dispose(), this._refractionIntensityTexture && this._refractionIntensityTexture.dispose(), this._translucencyColorTexture && this._translucencyColorTexture.dispose(), this._translucencyIntensityTexture && this._translucencyIntensityTexture.dispose())
        }
        getClassName() {
          return "PBRSubSurfaceConfiguration"
        }
        addFallbacks(CC, DC, lC) {
          return CC.SS_SCATTERING && DC.addFallback(lC++, "SS_SCATTERING"), CC.SS_TRANSLUCENCY && DC.addFallback(lC++, "SS_TRANSLUCENCY"), lC
        }
        getSamplers(CC) {
          CC.push("thicknessSampler", "refractionIntensitySampler", "translucencyIntensitySampler", "refractionSampler", "refractionSamplerLow", "refractionSamplerHigh", "translucencyColorSampler")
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
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, aC = new WeakMap, PC = new WeakMap, AC = new WeakMap, KC = new WeakMap, LC = new WeakMap, vC = new WeakMap, bC = new WeakMap, cC = new WeakMap, hC = new WeakMap, kC = new WeakMap, QC = new WeakMap, rC = new WeakMap, yC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(lD[Symbol.metadata] ?? null) : void 0;
        iC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], XC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], RC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], EC = [(0, SC.J)(), (0, SC.e)("_markScenePrePassDirty")], xC = [(0, SC.J)()], nC = [(0, SC.J)()], wC = [(0, SC.J)()], uC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], BC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], sC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ZC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], UC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], TC = [(0, SC.J)()], dC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], MC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], IC = [(0, SC.J)()], eC = [(0, SC.J)()], qC = [(0, SC.J)()], FC = [(0, SC.l)()], JC = [(0, SC.J)()], VC = [(0, SC.J)()], HC = [(0, SC.l)()], WC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], fC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], GC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], gC = [(0, SC.l)()], YC = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], pC = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], CD = [(0, SC.J)()], DD = [(0, SC.J)()], (0, jC.g)(CC, null, iC, {
          kind: "accessor",
          name: "isRefractionEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isRefractionEnabled" in CC,
            get: CC => CC.isRefractionEnabled,
            set: (CC, DC) => {
              CC.isRefractionEnabled = DC
            }
          },
          metadata: DC
        }, oD, aD), (0, jC.g)(CC, null, XC, {
          kind: "accessor",
          name: "isTranslucencyEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isTranslucencyEnabled" in CC,
            get: CC => CC.isTranslucencyEnabled,
            set: (CC, DC) => {
              CC.isTranslucencyEnabled = DC
            }
          },
          metadata: DC
        }, PD, AD), (0, jC.g)(CC, null, RC, {
          kind: "accessor",
          name: "isDispersionEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isDispersionEnabled" in CC,
            get: CC => CC.isDispersionEnabled,
            set: (CC, DC) => {
              CC.isDispersionEnabled = DC
            }
          },
          metadata: DC
        }, LD, vD), (0, jC.g)(CC, null, EC, {
          kind: "accessor",
          name: "isScatteringEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isScatteringEnabled" in CC,
            get: CC => CC.isScatteringEnabled,
            set: (CC, DC) => {
              CC.isScatteringEnabled = DC
            }
          },
          metadata: DC
        }, bD, cD), (0, jC.g)(CC, null, uC, {
          kind: "accessor",
          name: "useAlbedoToTintRefraction",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAlbedoToTintRefraction" in CC,
            get: CC => CC.useAlbedoToTintRefraction,
            set: (CC, DC) => {
              CC.useAlbedoToTintRefraction = DC
            }
          },
          metadata: DC
        }, XD, RD), (0, jC.g)(CC, null, BC, {
          kind: "accessor",
          name: "useAlbedoToTintTranslucency",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAlbedoToTintTranslucency" in CC,
            get: CC => CC.useAlbedoToTintTranslucency,
            set: (CC, DC) => {
              CC.useAlbedoToTintTranslucency = DC
            }
          },
          metadata: DC
        }, ED, xD), (0, jC.g)(CC, null, sC, {
          kind: "accessor",
          name: "thicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "thicknessTexture" in CC,
            get: CC => CC.thicknessTexture,
            set: (CC, DC) => {
              CC.thicknessTexture = DC
            }
          },
          metadata: DC
        }, nD, wD), (0, jC.g)(CC, null, ZC, {
          kind: "accessor",
          name: "refractionTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "refractionTexture" in CC,
            get: CC => CC.refractionTexture,
            set: (CC, DC) => {
              CC.refractionTexture = DC
            }
          },
          metadata: DC
        }, uD, jD), (0, jC.g)(CC, null, UC, {
          kind: "accessor",
          name: "indexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: CC => "indexOfRefraction" in CC,
            get: CC => CC.indexOfRefraction,
            set: (CC, DC) => {
              CC.indexOfRefraction = DC
            }
          },
          metadata: DC
        }, SD, BD), (0, jC.g)(CC, null, dC, {
          kind: "accessor",
          name: "invertRefractionY",
          static: !1,
          private: !1,
          access: {
            has: CC => "invertRefractionY" in CC,
            get: CC => CC.invertRefractionY,
            set: (CC, DC) => {
              CC.invertRefractionY = DC
            }
          },
          metadata: DC
        }, UD, TD), (0, jC.g)(CC, null, MC, {
          kind: "accessor",
          name: "linkRefractionWithTransparency",
          static: !1,
          private: !1,
          access: {
            has: CC => "linkRefractionWithTransparency" in CC,
            get: CC => CC.linkRefractionWithTransparency,
            set: (CC, DC) => {
              CC.linkRefractionWithTransparency = DC
            }
          },
          metadata: DC
        }, dD, MD), (0, jC.g)(CC, null, WC, {
          kind: "accessor",
          name: "useMaskFromThicknessTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "useMaskFromThicknessTexture" in CC,
            get: CC => CC.useMaskFromThicknessTexture,
            set: (CC, DC) => {
              CC.useMaskFromThicknessTexture = DC
            }
          },
          metadata: DC
        }, zD, YD), (0, jC.g)(CC, null, fC, {
          kind: "accessor",
          name: "refractionIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "refractionIntensityTexture" in CC,
            get: CC => CC.refractionIntensityTexture,
            set: (CC, DC) => {
              CC.refractionIntensityTexture = DC
            }
          },
          metadata: DC
        }, ND, pD), (0, jC.g)(CC, null, GC, {
          kind: "accessor",
          name: "translucencyIntensityTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "translucencyIntensityTexture" in CC,
            get: CC => CC.translucencyIntensityTexture,
            set: (CC, DC) => {
              CC.translucencyIntensityTexture = DC
            }
          },
          metadata: DC
        }, Cl, Dl), (0, jC.g)(CC, null, YC, {
          kind: "accessor",
          name: "translucencyColorTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "translucencyColorTexture" in CC,
            get: CC => CC.translucencyColorTexture,
            set: (CC, DC) => {
              CC.translucencyColorTexture = DC
            }
          },
          metadata: DC
        }, al, Pl), (0, jC.g)(CC, null, pC, {
          kind: "accessor",
          name: "useGltfStyleTextures",
          static: !1,
          private: !1,
          access: {
            has: CC => "useGltfStyleTextures" in CC,
            get: CC => CC.useGltfStyleTextures,
            set: (CC, DC) => {
              CC.useGltfStyleTextures = DC
            }
          },
          metadata: DC
        }, Al, Kl), (0, jC.g)(null, null, xC, {
          kind: "field",
          name: "_scatteringDiffusionProfileIndex",
          static: !1,
          private: !1,
          access: {
            has: CC => "_scatteringDiffusionProfileIndex" in CC,
            get: CC => CC._scatteringDiffusionProfileIndex,
            set: (CC, DC) => {
              CC._scatteringDiffusionProfileIndex = DC
            }
          },
          metadata: DC
        }, hD, kD), (0, jC.g)(null, null, nC, {
          kind: "field",
          name: "refractionIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "refractionIntensity" in CC,
            get: CC => CC.refractionIntensity,
            set: (CC, DC) => {
              CC.refractionIntensity = DC
            }
          },
          metadata: DC
        }, QD, rD), (0, jC.g)(null, null, wC, {
          kind: "field",
          name: "translucencyIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "translucencyIntensity" in CC,
            get: CC => CC.translucencyIntensity,
            set: (CC, DC) => {
              CC.translucencyIntensity = DC
            }
          },
          metadata: DC
        }, yD, iD), (0, jC.g)(null, null, TC, {
          kind: "field",
          name: "_volumeIndexOfRefraction",
          static: !1,
          private: !1,
          access: {
            has: CC => "_volumeIndexOfRefraction" in CC,
            get: CC => CC._volumeIndexOfRefraction,
            set: (CC, DC) => {
              CC._volumeIndexOfRefraction = DC
            }
          },
          metadata: DC
        }, sD, ZD), (0, jC.g)(null, null, IC, {
          kind: "field",
          name: "minimumThickness",
          static: !1,
          private: !1,
          access: {
            has: CC => "minimumThickness" in CC,
            get: CC => CC.minimumThickness,
            set: (CC, DC) => {
              CC.minimumThickness = DC
            }
          },
          metadata: DC
        }, ID, eD), (0, jC.g)(null, null, eC, {
          kind: "field",
          name: "maximumThickness",
          static: !1,
          private: !1,
          access: {
            has: CC => "maximumThickness" in CC,
            get: CC => CC.maximumThickness,
            set: (CC, DC) => {
              CC.maximumThickness = DC
            }
          },
          metadata: DC
        }, qD, tD), (0, jC.g)(null, null, qC, {
          kind: "field",
          name: "useThicknessAsDepth",
          static: !1,
          private: !1,
          access: {
            has: CC => "useThicknessAsDepth" in CC,
            get: CC => CC.useThicknessAsDepth,
            set: (CC, DC) => {
              CC.useThicknessAsDepth = DC
            }
          },
          metadata: DC
        }, FD, JD), (0, jC.g)(null, null, FC, {
          kind: "field",
          name: "tintColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintColor" in CC,
            get: CC => CC.tintColor,
            set: (CC, DC) => {
              CC.tintColor = DC
            }
          },
          metadata: DC
        }, OD, VD), (0, jC.g)(null, null, JC, {
          kind: "field",
          name: "tintColorAtDistance",
          static: !1,
          private: !1,
          access: {
            has: CC => "tintColorAtDistance" in CC,
            get: CC => CC.tintColorAtDistance,
            set: (CC, DC) => {
              CC.tintColorAtDistance = DC
            }
          },
          metadata: DC
        }, HD, WD), (0, jC.g)(null, null, VC, {
          kind: "field",
          name: "dispersion",
          static: !1,
          private: !1,
          access: {
            has: CC => "dispersion" in CC,
            get: CC => CC.dispersion,
            set: (CC, DC) => {
              CC.dispersion = DC
            }
          },
          metadata: DC
        }, mD, fD), (0, jC.g)(null, null, HC, {
          kind: "field",
          name: "diffusionDistance",
          static: !1,
          private: !1,
          access: {
            has: CC => "diffusionDistance" in CC,
            get: CC => CC.diffusionDistance,
            set: (CC, DC) => {
              CC.diffusionDistance = DC
            }
          },
          metadata: DC
        }, GD, gD), (0, jC.g)(null, null, gC, {
          kind: "field",
          name: "translucencyColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "translucencyColor" in CC,
            get: CC => CC.translucencyColor,
            set: (CC, DC) => {
              CC.translucencyColor = DC
            }
          },
          metadata: DC
        }, ll, ol), (0, jC.g)(null, null, CD, {
          kind: "field",
          name: "applyAlbedoAfterSubSurface",
          static: !1,
          private: !1,
          access: {
            has: CC => "applyAlbedoAfterSubSurface" in CC,
            get: CC => CC.applyAlbedoAfterSubSurface,
            set: (CC, DC) => {
              CC.applyAlbedoAfterSubSurface = DC
            }
          },
          metadata: DC
        }, Ll, vl), (0, jC.g)(null, null, DD, {
          kind: "field",
          name: "legacyTranslucency",
          static: !1,
          private: !1,
          access: {
            has: CC => "legacyTranslucency" in CC,
            get: CC => CC.legacyTranslucency,
            set: (CC, DC) => {
              CC.legacyTranslucency = DC
            }
          },
          metadata: DC
        }, bl, cl), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE = !1, CC.DEFAULT_LEGACY_TRANSLUCENCY = !1, CC
    })();
    var vD = lC(42897),
      bD = lC(42880),
      cD = lC(42902),
      hD = lC(42905),
      kD = lC(42910),
      QD = lC(42915),
      rD = lC(42923),
      yD = lC(42930),
      iD = lC(42405);
    const XD = {
      effect: null,
      subMesh: null
    };
    class RD extends((0, rD.c)((0, QD.e)(JC.c))) {}
    class ED extends((0, fC.c)(RD)) {
      constructor(CC) {
        super(CC), this.PBR = !0, this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.ALBEDO = !1, this.GAMMAALBEDO = !1, this.ALBEDODIRECTUV = 0, this.VERTEXCOLOR = !1, this.BASE_WEIGHT = !1, this.BASE_WEIGHTDIRECTUV = 0, this.BASE_DIFFUSE_ROUGHNESS = !1, this.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.AMBIENTINGRAYSCALE = !1, this.OPACITY = !1, this.VERTEXALPHA = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHAFROMALBEDO = !1, this.ALPHATESTVALUE = "0.5", this.SPECULAROVERALPHA = !1, this.RADIANCEOVERALPHA = !1, this.ALPHAFRESNEL = !1, this.LINEARALPHAFRESNEL = !1, this.PREMULTIPLYALPHA = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTUV = 0, this.GAMMAEMISSIVE = !1, this.REFLECTIVITY = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.MICROSURFACEFROMREFLECTIVITYMAP = !1, this.MICROSURFACEAUTOMATIC = !1, this.LODBASEDMICROSFURACE = !1, this.MICROSURFACEMAP = !1, this.MICROSURFACEMAPDIRECTUV = 0, this.METALLICWORKFLOW = !1, this.ROUGHNESSSTOREINMETALMAPALPHA = !1, this.ROUGHNESSSTOREINMETALMAPGREEN = !1, this.METALLNESSSTOREINMETALMAPBLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.METALLIC_REFLECTANCE = !1, this.METALLIC_REFLECTANCE_GAMMA = !1, this.METALLIC_REFLECTANCEDIRECTUV = 0, this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = !1, this.REFLECTANCE = !1, this.REFLECTANCE_GAMMA = !1, this.REFLECTANCEDIRECTUV = 0, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.NORMAL = !1, this.TANGENT = !1, this.BUMP = !1, this.BUMPDIRECTUV = 0, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.LIGHTMAP = !1, this.LIGHTMAPDIRECTUV = 0, this.USELIGHTMAPASSHADOWMAP = !1, this.GAMMALIGHTMAP = !1, this.RGBDLIGHTMAP = !1, this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1, this.LINEARSPECULARREFLECTION = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.MULTIVIEW = !1, this.ORDER_INDEPENDENT_TRANSPARENCY = !1, this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.PBR = !0, this.NORMALXYSCALE = !0
      }
    }
    class xD extends((0, yD.d)(gC.b)) {}
    let nD = (() => {
      var CC, DC;
      let oC, aC = xD,
        AC = [],
        KC = [];
      return CC = class extends aC {
        get realTimeFiltering() {
          return this._realTimeFiltering
        }
        set realTimeFiltering(CC) {
          this._realTimeFiltering = CC, this.RoC(1)
        }
        get realTimeFilteringQuality() {
          return this._realTimeFilteringQuality
        }
        set realTimeFilteringQuality(CC) {
          this._realTimeFilteringQuality = CC, this.RoC(1)
        }
        get canRenderToMRT() {
          return !0
        }
        get debugMode() {
          return (0, jC.d)(this, DC, "f")
        }
        set debugMode(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        constructor(lC, oC) {
          super(lC, oC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || CC.ForceGLSL), this._directIntensity = 1, this._emissiveIntensity = 1, this._environmentIntensity = 1, this._specularIntensity = 1, this._lightingInfos = new tC.l(this._directIntensity, this._emissiveIntensity, this._environmentIntensity, this._specularIntensity), this._disableBumpMap = !1, this._albedoTexture = null, this._baseWeightTexture = null, this._baseDiffuseRoughnessTexture = null, this._ambientTexture = null, this._ambientTextureStrength = 1, this._ambientTextureImpactOnAnalyticalLights = CC.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, this._opacityTexture = null, this._reflectionTexture = null, this._emissiveTexture = null, this._reflectivityTexture = null, this._metallicTexture = null, this._metallic = null, this._roughness = null, this._metallicF0Factor = 1, this._metallicReflectanceColor = mC.e.White(), this._useOnlyMetallicFromMetallicReflectanceTexture = !1, this._metallicReflectanceTexture = null, this._reflectanceTexture = null, this._microSurfaceTexture = null, this._bumpTexture = null, this._lightmapTexture = null, this._ambientColor = new mC.e(0, 0, 0), this._albedoColor = new mC.e(1, 1, 1), this._baseWeight = 1, this._baseDiffuseRoughness = null, this._reflectivityColor = new mC.e(1, 1, 1), this._reflectionColor = new mC.e(1, 1, 1), this._emissiveColor = new mC.e(0, 0, 0), this._microSurface = .9, this._useLightmapAsShadowmap = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromAlbedoTexture = !1, this._useSpecularOverAlpha = !0, this._useMicroSurfaceFromReflectivityMapAlpha = !1, this._useRoughnessFromMetallicTextureAlpha = !0, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallnessFromMetallicTextureBlue = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useAmbientInGrayScale = !1, this._useAutoMicroSurfaceFromReflectivityMap = !1, this._lightFalloff = CC.LIGHTFALLOFF_PHYSICAL, this._useRadianceOverAlpha = !0, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new sC.f(16), this._globalAmbientColor = new mC.e(0, 0, 0), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, DC.set(this, (0, jC.k)(this, AC, 0)), this.debugLimit = ((0, jC.k)(this, KC), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this.brdf = new HC(this), this.clearCoat = new CD(this), this.iridescence = new lD(this), this.anisotropy = new aD(this), this.sheen = new AD(this), this.subSurface = new LD(this), this.detailMap = new vD.b(this), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), zC.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget && this._renderTargets.push(this._reflectionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = MC(this.YV()), this.prePassConfiguration = new WC.b
        }
        get hasRenderTargetTextures() {
          return !!(zC.d.ReflectionTextureEnabled && this._reflectionTexture && this._reflectionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures
        }
        get isPrePassCapable() {
          return !this.disableDepthWrite
        }
        getClassName() {
          return "PBRBaseMaterial"
        }
        get _disableAlphaBlending() {
          return this._transparencyMode === CC.PBRMATERIAL_OPAQUE || this._transparencyMode === CC.PBRMATERIAL_ALPHATEST || this.subSurface?.disableAlphaBlending
        }
        needAlphaBlending() {
          return this._hasTransparencyMode ? this._transparencyModeIsBlend : !this._disableAlphaBlending && (this.alpha < 1 || null != this._opacityTexture || this._shouldUseAlphaFromAlbedoTexture())
        }
        needAlphaTesting() {
          return this._hasTransparencyMode ? this._transparencyModeIsTest : !this.subSurface?.disableAlphaBlending && (this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === CC.PBRMATERIAL_ALPHATEST))
        }
        _shouldUseAlphaFromAlbedoTexture() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha && this._useAlphaFromAlbedoTexture && this._transparencyMode !== CC.PBRMATERIAL_OPAQUE
        }
        _hasAlphaChannel() {
          return null != this._albedoTexture && this._albedoTexture.hasAlpha || null != this._opacityTexture
        }
        getAlphaTestTexture() {
          return this._albedoTexture
        }
        isReadyForSubMesh(CC, DC, lC) {
          this._uniformBufferLayoutBuilt || this.buildUniformLayout();
          const oC = DC._drawWrapper;
          if (oC.effect && this.isFrozen && oC._wasPreviouslyReady && oC._wasPreviouslyUsingInstances === lC) return !0;
          DC.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), DC.materialDefines = new ED(this._eventInfo.defineNames));
          const aC = DC.materialDefines;
          if (this._isReadyForSubMesh(DC)) return !0;
          const PC = this.YV(),
            AC = PC.eQ();
          if (aC._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, PC.texturesEnabled)) {
            if (this._albedoTexture && zC.d.DiffuseTextureEnabled && !this._albedoTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseWeightTexture && zC.d.BaseWeightTextureEnabled && !this._baseWeightTexture.isReadyOrNotBlocking()) return !1;
            if (this._baseDiffuseRoughnessTexture && zC.d.BaseDiffuseRoughnessTextureEnabled && !this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()) return !1;
            if (this._ambientTexture && zC.d.AmbientTextureEnabled && !this._ambientTexture.isReadyOrNotBlocking()) return !1;
            if (this._opacityTexture && zC.d.OpacityTextureEnabled && !this._opacityTexture.isReadyOrNotBlocking()) return !1;
            const CC = this._getReflectionTexture();
            if (CC && zC.d.ReflectionTextureEnabled) {
              if (!CC.isReadyOrNotBlocking()) return !1;
              if (CC.irradianceTexture) {
                if (!CC.irradianceTexture.isReadyOrNotBlocking()) return !1
              } else if (!CC.sphericalPolynomial && CC.getInternalTexture()?._sphericalPolynomialPromise) return !1
            }
            if (this._lightmapTexture && zC.d.LightmapTextureEnabled && !this._lightmapTexture.isReadyOrNotBlocking()) return !1;
            if (this._emissiveTexture && zC.d.EmissiveTextureEnabled && !this._emissiveTexture.isReadyOrNotBlocking()) return !1;
            if (zC.d.SpecularTextureEnabled) {
              if (this._metallicTexture) {
                if (!this._metallicTexture.isReadyOrNotBlocking()) return !1
              } else if (this._reflectivityTexture && !this._reflectivityTexture.isReadyOrNotBlocking()) return !1;
              if (this._metallicReflectanceTexture && !this._metallicReflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._reflectanceTexture && !this._reflectanceTexture.isReadyOrNotBlocking()) return !1;
              if (this._microSurfaceTexture && !this._microSurfaceTexture.isReadyOrNotBlocking()) return !1
            }
            if (AC.getCaps().standardDerivatives && this._bumpTexture && zC.d.BumpTextureEnabled && !this._disableBumpMap && !this._bumpTexture.isReady()) return !1;
            if (this._environmentBRDFTexture && zC.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1
          }
          if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = aC, this._eventInfo.subMesh = DC, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
          if (aC._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
          if (aC.AREALIGHTUSED || aC.CLUSTLIGHT_BATCH)
            for (let cC = 0; cC < CC.lightSources.length; cC++)
              if (!CC.lightSources[cC]._isReady()) return !1;
          if (AC.getCaps().standardDerivatives || CC.isVerticesDataPresent(FC.l.NormalKind) || (CC.createNormals(!0), BC.c.Warn("PBRMaterial: Normals have been created for the mesh: " + CC.name)), !(0, NC.b)(PC, CC, this._maxSimultaneousLights, this._disableLighting)) return !1;
          const KC = DC.effect,
            LC = aC._areLightsDisposed,
            vC = this._prepareEffect(CC, DC.getRenderingMesh(), aC, this.onCompiled, this.onError, lC, null);
          let bC = !1;
          if (vC)
            if (this._onEffectCreatedObservable && (XD.effect = vC, XD.subMesh = DC, this._onEffectCreatedObservable.notifyObservers(XD)), this.allowShaderHotSwapping && KC && !vC.isReady()) {
              if (aC.markAsUnprocessed(), bC = this.isFrozen, LC) return aC._areLightsDisposed = !0, !1
            } else PC.resetCachedMaterial(), DC.setEffect(vC, aC, this._materialContext);
          return !(!DC.effect || !DC.effect.isReady()) && (aC._renderId = PC.getRenderId(), oC._wasPreviouslyReady = !bC, oC._wasPreviouslyUsingInstances = !!lC, this._checkScenePerformancePriority(), !0)
        }
        isMetallicWorkflow() {
          return !(null == this._metallic && null == this._roughness && !this._metallicTexture)
        }
        _prepareEffect(DC, lC, oC) {
          let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
            KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
          if (this._prepareDefines(DC, lC, oC, AC, KC), !oC.isDirty) return null;
          oC.markAsProcessed();
          const LC = this.YV().eQ(),
            vC = new YC.b;
          let bC = 0;
          oC.USESPHERICALINVERTEX && vC.addFallback(bC++, "USESPHERICALINVERTEX"), oC.FOG && vC.addFallback(bC, "FOG"), oC.SPECULARAA && vC.addFallback(bC, "SPECULARAA"), oC.POINTSIZE && vC.addFallback(bC, "POINTSIZE"), oC.LOGARITHMICDEPTH && vC.addFallback(bC, "LOGARITHMICDEPTH"), oC.PARALLAX && vC.addFallback(bC, "PARALLAX"), oC.PARALLAX_RHS && vC.addFallback(bC, "PARALLAX_RHS"), oC.PARALLAXOCCLUSION && vC.addFallback(bC++, "PARALLAXOCCLUSION"), oC.ENVIRONMENTBRDF && vC.addFallback(bC++, "ENVIRONMENTBRDF"), oC.TANGENT && vC.addFallback(bC++, "TANGENT"), oC.BUMP && vC.addFallback(bC++, "BUMP"), bC = (0, NC.D)(oC, vC, this._maxSimultaneousLights, bC), oC.SPECULARTERM && vC.addFallback(bC++, "SPECULARTERM"), oC.USESPHERICALFROMREFLECTIONMAP && vC.addFallback(bC++, "USESPHERICALFROMREFLECTIONMAP"), oC.USEIRRADIANCEMAP && vC.addFallback(bC++, "USEIRRADIANCEMAP"), oC.LIGHTMAP && vC.addFallback(bC++, "LIGHTMAP"), oC.NORMAL && vC.addFallback(bC++, "NORMAL"), oC.AMBIENT && vC.addFallback(bC++, "AMBIENT"), oC.EMISSIVE && vC.addFallback(bC++, "EMISSIVE"), oC.VERTEXCOLOR && vC.addFallback(bC++, "VERTEXCOLOR"), oC.MORPHTARGETS && vC.addFallback(bC++, "MORPHTARGETS"), oC.MULTIVIEW && vC.addFallback(0, "MULTIVIEW");
          const cC = [FC.l.PositionKind];
          oC.NORMAL && cC.push(FC.l.NormalKind), oC.TANGENT && cC.push(FC.l.TangentKind);
          for (let CC = 1; CC <= 6; ++CC) oC["UV" + CC] && cC.push(`uv${1===CC?"":CC}`);
          oC.VERTEXCOLOR && cC.push(FC.l.ColorKind), (0, NC.K)(cC, DC, oC, vC), (0, NC.O)(cC, oC), (0, NC.Q)(cC, DC, oC), (0, NC.G)(cC, DC, oC);
          let hC = "pbr";
          const kC = ["world", "view", "viewProjection", "vEyePosition", "vLightsType", "vAmbientColor", "vAlbedoColor", "baseWeight", "baseDiffuseRoughness", "vReflectivityColor", "vMetallicReflectanceFactors", "vEmissiveColor", "visibility", "vFogInfos", "vFogColor", "pointSize", "vAlbedoInfos", "vBaseWeightInfos", "vBaseDiffuseRoughnessInfos", "vAmbientInfos", "vOpacityInfos", "vEmissiveInfos", "vReflectivityInfos", "vMetallicReflectanceInfos", "vReflectanceInfos", "vMicroSurfaceSamplerInfos", "vBumpInfos", "vLightmapInfos", "mBones", "albedoMatrix", "baseWeightMatrix", "baseDiffuseRoughnessMatrix", "ambientMatrix", "opacityMatrix", "emissiveMatrix", "reflectivityMatrix", "normalMatrix", "microSurfaceSamplerMatrix", "bumpMatrix", "lightmapMatrix", "metallicReflectanceMatrix", "reflectanceMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams"],
            QC = ["albedoSampler", "baseWeightSampler", "baseDiffuseRoughnessSampler", "reflectivitySampler", "ambientSampler", "emissiveSampler", "bumpSampler", "lightmapSampler", "opacitySampler", "microSurfaceSampler", "environmentBrdfSampler", "boneSampler", "metallicReflectanceSampler", "reflectanceSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
          (0, NC.rb)(kC, QC, !0);
          const rC = ["Material", "Scene", "Mesh"],
            yC = {
              maxSimultaneousLights: this._maxSimultaneousLights,
              maxSimultaneousMorphTargets: oC.NUM_MORPH_INFLUENCERS
            };
          if (this._eventInfo.fallbacks = vC, this._eventInfo.fallbackRank = bC, this._eventInfo.defines = oC, this._eventInfo.uniforms = kC, this._eventInfo.attributes = cC, this._eventInfo.samplers = QC, this._eventInfo.uniformBuffersNames = rC, this._eventInfo.customCode = void 0, this._eventInfo.mesh = DC, this._eventInfo.indexParameters = yC, this._callbackPluginEventGeneric(128, this._eventInfo), kD.d.AddUniformsAndSamplers(kC, QC), WC.b.AddUniforms(kC), WC.b.AddSamplers(QC), (0, bD.b)(kC), this._useVertexPulling) {
            const CC = lC?.geometry;
            CC && (this._vertexPullingMetadata = (0, cD.h)(CC), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((CC, DC) => {
              kC.push(`vp_${DC}_info`)
            })))
          } else this._vertexPullingMetadata = null;
          GC.e && (GC.e.PrepareUniforms(kC, oC), GC.e.PrepareSamplers(QC, oC)), (0, NC.tb)({
            uniformsNames: kC,
            uniformBuffersNames: rC,
            samplers: QC,
            defines: oC,
            maxSimultaneousLights: this._maxSimultaneousLights,
            shaderLanguage: this._shaderLanguage
          });
          const iC = {};
          this.customShaderNameResolve && (hC = this.customShaderNameResolve(hC, kC, rC, QC, oC, cC, iC));
          const XC = oC.toString(),
            RC = LC.createEffect(hC, {
              attributes: cC,
              uniformsNames: kC,
              uniformBuffersNames: rC,
              samplers: QC,
              defines: XC,
              fallbacks: vC,
              onCompiled: aC,
              onError: PC,
              indexParameters: yC,
              processFinalCode: iC.processFinalCode,
              processCodeAfterIncludes: this._eventInfo.customCode,
              multiTarget: oC.PREPASS,
              shaderLanguage: this._shaderLanguage,
              extraInitializationsAsync: CC._ShaderLoader.getLoadCallback(this._shaderLanguage)
            }, LC);
          return this._eventInfo.customCode = void 0, RC
        }
        _prepareDefines(DC, lC, oC) {
          let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
            PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
          const AC = lC.hasThinInstances,
            KC = this.YV(),
            LC = KC.eQ();
          (0, NC.cb)(KC, DC, oC, !0, this._maxSimultaneousLights, this._disableLighting), oC._needNormals = !0, (0, NC.ib)(KC, oC);
          const vC = this.needAlphaBlendingForMesh(DC) && this.YV().useOrderIndependentTransparency;
          if ((0, NC.ob)(KC, oC, this.canRenderToMRT && !vC), (0, NC.lb)(KC, oC, vC), kD.d.PrepareDefines(LC.currentRenderPassId, DC, oC), oC.METALLICWORKFLOW = this.isMetallicWorkflow(), oC._areTexturesDirty) {
            oC._needUVs = !1;
            for (let CC = 1; CC <= 6; ++CC) oC["MAINUV" + CC] = !1;
            if (KC.texturesEnabled) {
              oC.ALBEDODIRECTUV = 0, oC.BASE_WEIGHTDIRECTUV = 0, oC.BASE_DIFFUSE_ROUGHNESSDIRECTUV = 0, oC.AMBIENTDIRECTUV = 0, oC.OPACITYDIRECTUV = 0, oC.EMISSIVEDIRECTUV = 0, oC.REFLECTIVITYDIRECTUV = 0, oC.MICROSURFACEMAPDIRECTUV = 0, oC.METALLIC_REFLECTANCEDIRECTUV = 0, oC.REFLECTANCEDIRECTUV = 0, oC.BUMPDIRECTUV = 0, oC.LIGHTMAPDIRECTUV = 0, LC.getCaps().textureLOD && (oC.LODBASEDMICROSFURACE = !0), this._albedoTexture && zC.d.DiffuseTextureEnabled ? ((0, NC.fb)(this._albedoTexture, oC, "ALBEDO"), oC.GAMMAALBEDO = this._albedoTexture.gammaSpace) : oC.ALBEDO = !1, this._baseWeightTexture && zC.d.BaseWeightTextureEnabled ? (0, NC.fb)(this._baseWeightTexture, oC, "BASE_WEIGHT") : oC.BASE_WEIGHT = !1, this._baseDiffuseRoughnessTexture && zC.d.BaseDiffuseRoughnessTextureEnabled ? (0, NC.fb)(this._baseDiffuseRoughnessTexture, oC, "BASE_DIFFUSE_ROUGHNESS") : oC.BASE_DIFFUSE_ROUGHNESS = !1, this._ambientTexture && zC.d.AmbientTextureEnabled ? ((0, NC.fb)(this._ambientTexture, oC, "AMBIENT"), oC.AMBIENTINGRAYSCALE = this._useAmbientInGrayScale) : oC.AMBIENT = !1, this._opacityTexture && zC.d.OpacityTextureEnabled ? ((0, NC.fb)(this._opacityTexture, oC, "OPACITY"), oC.OPACITYRGB = this._opacityTexture.getAlphaFromRGB) : oC.OPACITY = !1;
              const CC = this._getReflectionTexture(),
                DC = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || LC.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
              (0, NC._)(KC, CC, oC, this.realTimeFiltering, this.realTimeFilteringQuality, !DC), this._lightmapTexture && zC.d.LightmapTextureEnabled ? ((0, NC.fb)(this._lightmapTexture, oC, "LIGHTMAP"), oC.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, oC.GAMMALIGHTMAP = this._lightmapTexture.gammaSpace, oC.RGBDLIGHTMAP = this._lightmapTexture.isRGBD) : oC.LIGHTMAP = !1, this._emissiveTexture && zC.d.EmissiveTextureEnabled ? ((0, NC.fb)(this._emissiveTexture, oC, "EMISSIVE"), oC.GAMMAEMISSIVE = this._emissiveTexture.gammaSpace) : oC.EMISSIVE = !1, zC.d.SpecularTextureEnabled ? (this._metallicTexture ? ((0, NC.fb)(this._metallicTexture, oC, "REFLECTIVITY"), oC.ROUGHNESSSTOREINMETALMAPALPHA = this._useRoughnessFromMetallicTextureAlpha, oC.ROUGHNESSSTOREINMETALMAPGREEN = !this._useRoughnessFromMetallicTextureAlpha && this._useRoughnessFromMetallicTextureGreen, oC.METALLNESSSTOREINMETALMAPBLUE = this._useMetallnessFromMetallicTextureBlue, oC.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed, oC.REFLECTIVITY_GAMMA = !1) : this._reflectivityTexture ? ((0, NC.fb)(this._reflectivityTexture, oC, "REFLECTIVITY"), oC.MICROSURFACEFROMREFLECTIVITYMAP = this._useMicroSurfaceFromReflectivityMapAlpha, oC.MICROSURFACEAUTOMATIC = this._useAutoMicroSurfaceFromReflectivityMap, oC.REFLECTIVITY_GAMMA = this._reflectivityTexture.gammaSpace) : oC.REFLECTIVITY = !1, this._metallicReflectanceTexture || this._reflectanceTexture ? (oC.METALLIC_REFLECTANCE_USE_ALPHA_ONLY = this._useOnlyMetallicFromMetallicReflectanceTexture, this._metallicReflectanceTexture ? ((0, NC.fb)(this._metallicReflectanceTexture, oC, "METALLIC_REFLECTANCE"), oC.METALLIC_REFLECTANCE_GAMMA = this._metallicReflectanceTexture.gammaSpace) : oC.METALLIC_REFLECTANCE = !1, this._reflectanceTexture && (!this._metallicReflectanceTexture || this._metallicReflectanceTexture && this._useOnlyMetallicFromMetallicReflectanceTexture) ? ((0, NC.fb)(this._reflectanceTexture, oC, "REFLECTANCE"), oC.REFLECTANCE_GAMMA = this._reflectanceTexture.gammaSpace) : oC.REFLECTANCE = !1) : (oC.METALLIC_REFLECTANCE = !1, oC.REFLECTANCE = !1), this._microSurfaceTexture ? (0, NC.fb)(this._microSurfaceTexture, oC, "MICROSURFACEMAP") : oC.MICROSURFACEMAP = !1) : (oC.REFLECTIVITY = !1, oC.MICROSURFACEMAP = !1), LC.getCaps().standardDerivatives && this._bumpTexture && zC.d.BumpTextureEnabled && !this._disableBumpMap ? ((0, NC.fb)(this._bumpTexture, oC, "BUMP"), this._useParallax && this._albedoTexture && zC.d.DiffuseTextureEnabled ? (oC.PARALLAX = !0, oC.PARALLAX_RHS = KC.useRightHandedSystem, oC.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : oC.PARALLAX = !1, oC.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (oC.BUMP = !1, oC.PARALLAX = !1, oC.PARALLAX_RHS = !1, oC.PARALLAXOCCLUSION = !1, oC.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && zC.d.ReflectionTextureEnabled ? (oC.ENVIRONMENTBRDF = !0, oC.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (oC.ENVIRONMENTBRDF = !1, oC.ENVIRONMENTBRDF_RGBD = !1), this._shouldUseAlphaFromAlbedoTexture() ? oC.ALPHAFROMALBEDO = !0 : oC.ALPHAFROMALBEDO = !1
            }
            oC.SPECULAROVERALPHA = this._useSpecularOverAlpha, this._lightFalloff === CC.LIGHTFALLOFF_STANDARD ? (oC.USEPHYSICALLIGHTFALLOFF = !1, oC.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === CC.LIGHTFALLOFF_GLTF ? (oC.USEPHYSICALLIGHTFALLOFF = !1, oC.USEGLTFLIGHTFALLOFF = !0) : (oC.USEPHYSICALLIGHTFALLOFF = !0, oC.USEGLTFLIGHTFALLOFF = !1), oC.RADIANCEOVERALPHA = this._useRadianceOverAlpha, !this.backFaceCulling && this._twoSidedLighting ? oC.TWOSIDEDLIGHTING = !0 : oC.TWOSIDEDLIGHTING = !1, oC.MIRRORED = !!KC._mirroredCameraPosition, oC.SPECULARAA = LC.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
          }(oC._areTexturesDirty || oC._areMiscDirty) && (oC.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, oC.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, oC.ALPHABLEND = this.needAlphaBlendingForMesh(DC), oC.ALPHAFRESNEL = this._useAlphaFresnel || this._useLinearAlphaFresnel, oC.LINEARALPHAFRESNEL = this._useLinearAlphaFresnel), oC._areTexturesDirty && (oC.TEXTURE_REPETITION_MODE = LC.version > 1 || LC.isWebGPU ? this.textureRepetitionMode : 0), oC._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(oC), oC.FORCENORMALFORWARD = this._forceNormalForward, oC.RADIANCEOCCLUSION = this._useRadianceOcclusion, oC.HORIZONOCCLUSION = this._useHorizonOcclusion, oC._areMiscDirty && ((0, NC.gb)(DC, KC, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(DC), oC, this._applyDecalMapAfterDetailMap, this._useVertexPulling, lC, this._isVertexOutputInvariant), oC.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !DC.isVerticesDataPresent(FC.l.NormalKind), oC.DEBUGMODE = this._debugMode), (0, NC.Y)(KC, LC, this, oC, !!aC, PC, AC), this._eventInfo.defines = oC, this._eventInfo.mesh = DC, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, NC.W)(DC, oC, !0, !0, !0, this._transparencyMode !== CC.PBRMATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
        }
        forceCompilation(CC, DC, lC) {
          const oC = {
            clipPlane: !1,
            useInstances: !1,
            ...lC
          };
          this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
          (() => {
            if (this._breakShaderLoadedCheck) return;
            const lC = new ED(this._eventInfo.defineNames),
              aC = this._prepareEffect(CC, CC, lC, void 0, void 0, oC.useInstances, oC.clipPlane);
            this._onEffectCreatedObservable && (XD.effect = aC, XD.subMesh = null, this._onEffectCreatedObservable.notifyObservers(XD)), aC.isReady() ? DC && DC(this) : aC.onCompileObservable.add((() => {
              DC && DC(this)
            }))
          })()
        }
        buildUniformLayout() {
          const CC = this._uniformBuffer;
          CC.addUniform("vAlbedoInfos", 2), CC.addUniform("vBaseWeightInfos", 2), CC.addUniform("vBaseDiffuseRoughnessInfos", 2), CC.addUniform("vAmbientInfos", 4), CC.addUniform("vOpacityInfos", 2), CC.addUniform("vEmissiveInfos", 2), CC.addUniform("vLightmapInfos", 2), CC.addUniform("vReflectivityInfos", 3), CC.addUniform("vMicroSurfaceSamplerInfos", 2), CC.addUniform("vBumpInfos", 3), CC.addUniform("albedoMatrix", 16), CC.addUniform("baseWeightMatrix", 16), CC.addUniform("baseDiffuseRoughnessMatrix", 16), CC.addUniform("ambientMatrix", 16), CC.addUniform("opacityMatrix", 16), CC.addUniform("emissiveMatrix", 16), CC.addUniform("lightmapMatrix", 16), CC.addUniform("reflectivityMatrix", 16), CC.addUniform("microSurfaceSamplerMatrix", 16), CC.addUniform("bumpMatrix", 16), CC.addUniform("vTangentSpaceParams", 2), CC.addUniform("vAlbedoColor", 4), CC.addUniform("baseWeight", 1), CC.addUniform("baseDiffuseRoughness", 1), CC.addUniform("vLightingIntensity", 4), CC.addUniform("pointSize", 1), CC.addUniform("vReflectivityColor", 4), CC.addUniform("vEmissiveColor", 3), CC.addUniform("vAmbientColor", 3), CC.addUniform("vDebugMode", 2), CC.addUniform("vMetallicReflectanceFactors", 4), CC.addUniform("vMetallicReflectanceInfos", 2), CC.addUniform("metallicReflectanceMatrix", 16), CC.addUniform("vReflectanceInfos", 2), CC.addUniform("reflectanceMatrix", 16), CC.addUniform("cameraInfo", 4), CC.addUniform("vTextureRepetitionHexTilingParams", 4), (0, NC.qb)(CC, !0, !0, !0, !0, !0), super.buildUniformLayout()
        }
        bindForSubMesh(CC, DC, lC) {
          const oC = this.YV(),
            aC = lC.materialDefines;
          if (!aC) return;
          const PC = lC.effect;
          if (!PC) return;
          this._activeEffect = PC, DC.getMeshUniformBuffer().bindToEffect(PC, "Mesh"), DC.transferToEffect(CC);
          const AC = oC.eQ();
          this._uniformBuffer.bindToEffect(PC, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, oC, DC, CC, this.isFrozen), kD.d.Bind(AC.currentRenderPassId, this._activeEffect, DC, CC, this);
          const KC = oC.activeCamera;
          KC ? this._uniformBuffer.updateFloat4("cameraInfo", KC.minZ, KC.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
          const LC = this.textureRepetitionHexTilingParams;
          this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", LC[0], LC[1], LC[2], LC[3]), this._eventInfo.subMesh = lC, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), aC.OBJECTSPACE_NORMALMAP && (CC.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
          const vC = this._mustRebind(oC, PC, lC, DC.visibility),
            bC = AC._features.needToAlwaysBindUniformBuffers;
          (0, NC.f)(DC, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, cD.d)(this._activeEffect, this._vertexPullingMetadata);
          let cC = null;
          const hC = this._uniformBuffer;
          if (vC) {
            if (this.bindViewProjection(PC), cC = this._getReflectionTexture(), !hC.useUbo || !this.isFrozen || !hC.isSync || lC._drawWrapper._forceRebindOnNextCall) {
              if (oC.texturesEnabled && (this._albedoTexture && zC.d.DiffuseTextureEnabled && (hC.updateFloat2("vAlbedoInfos", this._albedoTexture.coordinatesIndex, this._albedoTexture.level), (0, NC.C)(this._albedoTexture, hC, "albedo")), this._baseWeightTexture && zC.d.BaseWeightTextureEnabled && (hC.updateFloat2("vBaseWeightInfos", this._baseWeightTexture.coordinatesIndex, this._baseWeightTexture.level), (0, NC.C)(this._baseWeightTexture, hC, "baseWeight")), this._baseDiffuseRoughnessTexture && zC.d.BaseDiffuseRoughnessTextureEnabled && (hC.updateFloat2("vBaseDiffuseRoughnessInfos", this._baseDiffuseRoughnessTexture.coordinatesIndex, this._baseDiffuseRoughnessTexture.level), (0, NC.C)(this._baseDiffuseRoughnessTexture, hC, "baseDiffuseRoughness")), this._ambientTexture && zC.d.AmbientTextureEnabled && (hC.updateFloat4("vAmbientInfos", this._ambientTexture.coordinatesIndex, this._ambientTexture.level, this._ambientTextureStrength, this._ambientTextureImpactOnAnalyticalLights), (0, NC.C)(this._ambientTexture, hC, "ambient")), this._opacityTexture && zC.d.OpacityTextureEnabled && (hC.updateFloat2("vOpacityInfos", this._opacityTexture.coordinatesIndex, this._opacityTexture.level), (0, NC.C)(this._opacityTexture, hC, "opacity")), this._emissiveTexture && zC.d.EmissiveTextureEnabled && (hC.updateFloat2("vEmissiveInfos", this._emissiveTexture.coordinatesIndex, this._emissiveTexture.level), (0, NC.C)(this._emissiveTexture, hC, "emissive")), this._lightmapTexture && zC.d.LightmapTextureEnabled && (hC.updateFloat2("vLightmapInfos", this._lightmapTexture.coordinatesIndex, this._lightmapTexture.level), (0, NC.C)(this._lightmapTexture, hC, "lightmap")), zC.d.SpecularTextureEnabled && (this._metallicTexture ? (hC.updateFloat3("vReflectivityInfos", this._metallicTexture.coordinatesIndex, this._metallicTexture.level, this._ambientTextureStrength), (0, NC.C)(this._metallicTexture, hC, "reflectivity")) : this._reflectivityTexture && (hC.updateFloat3("vReflectivityInfos", this._reflectivityTexture.coordinatesIndex, this._reflectivityTexture.level, 1), (0, NC.C)(this._reflectivityTexture, hC, "reflectivity")), this._metallicReflectanceTexture && (hC.updateFloat2("vMetallicReflectanceInfos", this._metallicReflectanceTexture.coordinatesIndex, this._metallicReflectanceTexture.level), (0, NC.C)(this._metallicReflectanceTexture, hC, "metallicReflectance")), this._reflectanceTexture && aC.REFLECTANCE && (hC.updateFloat2("vReflectanceInfos", this._reflectanceTexture.coordinatesIndex, this._reflectanceTexture.level), (0, NC.C)(this._reflectanceTexture, hC, "reflectance")), this._microSurfaceTexture && (hC.updateFloat2("vMicroSurfaceSamplerInfos", this._microSurfaceTexture.coordinatesIndex, this._microSurfaceTexture.level), (0, NC.C)(this._microSurfaceTexture, hC, "microSurfaceSampler"))), this._bumpTexture && AC.getCaps().standardDerivatives && zC.d.BumpTextureEnabled && !this._disableBumpMap && (hC.updateFloat3("vBumpInfos", this._bumpTexture.coordinatesIndex, this._bumpTexture.level, this._parallaxScaleBias), (0, NC.C)(this._bumpTexture, hC, "bump"), oC._mirroredCameraPosition ? hC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : hC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, NC.l)(oC, aC, hC, this._reflectionColor, cC, this.realTimeFiltering, !0, !0, !0, !0, !0)), this.pointsCloud && hC.updateFloat("pointSize", this.pointSize), aC.METALLICWORKFLOW) {
                mC.j.Color4[0].r = void 0 === this._metallic || null === this._metallic ? 1 : this._metallic, mC.j.Color4[0].g = void 0 === this._roughness || null === this._roughness ? 1 : this._roughness;
                const CC = this.subSurface?._indexOfRefraction ?? 1.5,
                  DC = 1;
                mC.j.Color4[0].b = CC;
                const lC = Math.pow((CC - DC) / (CC + DC), 2);
                mC.j.Color4[0].a = lC, hC.updateDirectColor4("vReflectivityColor", mC.j.Color4[0]), hC.updateColor4("vMetallicReflectanceFactors", this._metallicReflectanceColor, this._metallicF0Factor)
              } else hC.updateColor4("vReflectivityColor", this._reflectivityColor, this._microSurface);
              hC.updateColor3("vEmissiveColor", zC.d.EmissiveTextureEnabled ? this._emissiveColor : mC.e.BlackReadOnly), !aC.SS_REFRACTION && this.subSurface?._linkRefractionWithTransparency ? hC.updateColor4("vAlbedoColor", this._albedoColor, 1) : hC.updateColor4("vAlbedoColor", this._albedoColor, this.alpha), hC.updateFloat("baseWeight", this._baseWeight), hC.updateFloat("baseDiffuseRoughness", this._baseDiffuseRoughness || 0), this._lightingInfos.x = this._directIntensity, this._lightingInfos.y = this._emissiveIntensity, this._lightingInfos.z = this._environmentIntensity * oC.environmentIntensity, this._lightingInfos.w = this._specularIntensity, hC.updateVector4("vLightingIntensity", this._lightingInfos), oC.ambientColor.multiplyToRef(this._ambientColor, this._globalAmbientColor), hC.updateColor3("vAmbientColor", this._globalAmbientColor), hC.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
            }
            oC.texturesEnabled && (this._albedoTexture && zC.d.DiffuseTextureEnabled && hC.setTexture("albedoSampler", this._albedoTexture), this._baseWeightTexture && zC.d.BaseWeightTextureEnabled && hC.setTexture("baseWeightSampler", this._baseWeightTexture), this._baseDiffuseRoughnessTexture && zC.d.BaseDiffuseRoughnessTextureEnabled && hC.setTexture("baseDiffuseRoughnessSampler", this._baseDiffuseRoughnessTexture), this._ambientTexture && zC.d.AmbientTextureEnabled && hC.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && zC.d.OpacityTextureEnabled && hC.setTexture("opacitySampler", this._opacityTexture), (0, NC.p)(oC, aC, hC, cC, this.realTimeFiltering), aC.ENVIRONMENTBRDF && hC.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), this._emissiveTexture && zC.d.EmissiveTextureEnabled && hC.setTexture("emissiveSampler", this._emissiveTexture), this._lightmapTexture && zC.d.LightmapTextureEnabled && hC.setTexture("lightmapSampler", this._lightmapTexture), zC.d.SpecularTextureEnabled && (this._metallicTexture ? hC.setTexture("reflectivitySampler", this._metallicTexture) : this._reflectivityTexture && hC.setTexture("reflectivitySampler", this._reflectivityTexture), this._metallicReflectanceTexture && hC.setTexture("metallicReflectanceSampler", this._metallicReflectanceTexture), this._reflectanceTexture && aC.REFLECTANCE && hC.setTexture("reflectanceSampler", this._reflectanceTexture), this._microSurfaceTexture && hC.setTexture("microSurfaceSampler", this._microSurfaceTexture)), this._bumpTexture && AC.getCaps().standardDerivatives && zC.d.BumpTextureEnabled && !this._disableBumpMap && hC.setTexture("bumpSampler", this._bumpTexture)), this.YV().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(DC) && this.YV().depthPeelingRenderer.bind(PC), this._eventInfo.subMesh = lC, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, bD.c)(this._activeEffect, this, oC), this.bindEyePosition(PC)
          } else bC && (this._needToBindSceneUbo = !0);
          !vC && this.isFrozen && !bC || !oC.lightsEnabled || this._disableLighting || (0, NC.r)(oC, DC, this._activeEffect, aC, this._maxSimultaneousLights), !vC && this.isFrozen || ((oC.fogEnabled && DC.applyFog && oC.fogMode !== qC.e.FOGMODE_NONE || cC || this.subSurface.refractionTexture || DC.receiveShadows || aC.PREPASS || aC.CLUSTLIGHT_BATCH) && this.bindView(PC), (0, NC.i)(oC, DC, this._activeEffect, !0), aC.NUM_MORPH_INFLUENCERS && (0, NC.v)(DC, this._activeEffect), aC.BAKED_VERTEX_ANIMATION_TEXTURE && DC.bakedVertexAnimationManager?.bind(PC, aC.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, NC.u)(aC, this._activeEffect, oC)), this._afterBind(DC, this._activeEffect, lC), hC.update()
        }
        getAnimatables() {
          const CC = super.getAnimatables();
          return this._albedoTexture && this._albedoTexture.animations && this._albedoTexture.animations.length > 0 && CC.push(this._albedoTexture), this._baseWeightTexture && this._baseWeightTexture.animations && this._baseWeightTexture.animations.length > 0 && CC.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && this._baseDiffuseRoughnessTexture.animations && this._baseDiffuseRoughnessTexture.animations.length > 0 && CC.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && this._ambientTexture.animations && this._ambientTexture.animations.length > 0 && CC.push(this._ambientTexture), this._opacityTexture && this._opacityTexture.animations && this._opacityTexture.animations.length > 0 && CC.push(this._opacityTexture), this._reflectionTexture && this._reflectionTexture.animations && this._reflectionTexture.animations.length > 0 && CC.push(this._reflectionTexture), this._emissiveTexture && this._emissiveTexture.animations && this._emissiveTexture.animations.length > 0 && CC.push(this._emissiveTexture), this._metallicTexture && this._metallicTexture.animations && this._metallicTexture.animations.length > 0 ? CC.push(this._metallicTexture) : this._reflectivityTexture && this._reflectivityTexture.animations && this._reflectivityTexture.animations.length > 0 && CC.push(this._reflectivityTexture), this._bumpTexture && this._bumpTexture.animations && this._bumpTexture.animations.length > 0 && CC.push(this._bumpTexture), this._lightmapTexture && this._lightmapTexture.animations && this._lightmapTexture.animations.length > 0 && CC.push(this._lightmapTexture), this._metallicReflectanceTexture && this._metallicReflectanceTexture.animations && this._metallicReflectanceTexture.animations.length > 0 && CC.push(this._metallicReflectanceTexture), this._reflectanceTexture && this._reflectanceTexture.animations && this._reflectanceTexture.animations.length > 0 && CC.push(this._reflectanceTexture), this._microSurfaceTexture && this._microSurfaceTexture.animations && this._microSurfaceTexture.animations.length > 0 && CC.push(this._microSurfaceTexture), CC
        }
        _getReflectionTexture() {
          return this._reflectionTexture ? this._reflectionTexture : this.YV().environmentTexture
        }
        getActiveTextures() {
          const CC = super.getActiveTextures();
          return this._albedoTexture && CC.push(this._albedoTexture), this._baseWeightTexture && CC.push(this._baseWeightTexture), this._baseDiffuseRoughnessTexture && CC.push(this._baseDiffuseRoughnessTexture), this._ambientTexture && CC.push(this._ambientTexture), this._opacityTexture && CC.push(this._opacityTexture), this._reflectionTexture && CC.push(this._reflectionTexture), this._emissiveTexture && CC.push(this._emissiveTexture), this._reflectivityTexture && CC.push(this._reflectivityTexture), this._metallicTexture && CC.push(this._metallicTexture), this._metallicReflectanceTexture && CC.push(this._metallicReflectanceTexture), this._reflectanceTexture && CC.push(this._reflectanceTexture), this._microSurfaceTexture && CC.push(this._microSurfaceTexture), this._bumpTexture && CC.push(this._bumpTexture), this._lightmapTexture && CC.push(this._lightmapTexture), CC
        }
        hasTexture(CC) {
          return !!super.hasTexture(CC) || (this._albedoTexture === CC || (this._baseWeightTexture === CC || (this._baseDiffuseRoughnessTexture === CC || (this._ambientTexture === CC || (this._opacityTexture === CC || (this._reflectionTexture === CC || (this._emissiveTexture === CC || (this._reflectivityTexture === CC || (this._metallicTexture === CC || (this._metallicReflectanceTexture === CC || (this._reflectanceTexture === CC || (this._microSurfaceTexture === CC || (this._bumpTexture === CC || this._lightmapTexture === CC)))))))))))))
        }
        setPrePassRenderer() {
          if (!this.subSurface?.isScatteringEnabled) return !1;
          const CC = this.YV().enableSubSurfaceForPrePass();
          return CC && (CC.enabled = !0), !0
        }
        dispose(CC, DC) {
          this._breakShaderLoadedCheck = !0, DC && (this._environmentBRDFTexture && this.YV().environmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._albedoTexture?.dispose(), this._baseWeightTexture?.dispose(), this._baseDiffuseRoughnessTexture?.dispose(), this._ambientTexture?.dispose(), this._opacityTexture?.dispose(), this._reflectionTexture?.dispose(), this._emissiveTexture?.dispose(), this._metallicTexture?.dispose(), this._reflectivityTexture?.dispose(), this._bumpTexture?.dispose(), this._lightmapTexture?.dispose(), this._metallicReflectanceTexture?.dispose(), this._reflectanceTexture?.dispose(), this._microSurfaceTexture?.dispose()), this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(CC, DC)
        }
      }, DC = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(aC[Symbol.metadata] ?? null) : void 0;
        oC = [(0, SC.e)("_markAllSubMeshesAsMiscDirty")], (0, jC.g)(CC, null, oC, {
          kind: "accessor",
          name: "debugMode",
          static: !1,
          private: !1,
          access: {
            has: CC => "debugMode" in CC,
            get: CC => CC.debugMode,
            set: (CC, DC) => {
              CC.debugMode = DC
            }
          },
          metadata: DC
        }, AC, KC), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC.PBRMATERIAL_OPAQUE = PC.b.MATERIAL_OPAQUE, CC.PBRMATERIAL_ALPHATEST = PC.b.MATERIAL_ALPHATEST, CC.PBRMATERIAL_ALPHABLEND = PC.b.MATERIAL_ALPHABLEND, CC.PBRMATERIAL_ALPHATESTANDBLEND = PC.b.MATERIAL_ALPHATESTANDBLEND, CC.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = 0, CC.LIGHTFALLOFF_PHYSICAL = 0, CC.LIGHTFALLOFF_GLTF = 1, CC.LIGHTFALLOFF_STANDARD = 2, CC.ForceGLSL = !1, CC._ShaderLoader = new hD.d((() => [Promise.all([lC.e(641), lC.e(652)]).then((() => lC(65297))), Promise.all([lC.e(646), lC.e(642), lC.e(703), lC.e(655), lC.e(702)]).then((() => lC(65317)))]), (() => [Promise.all([lC.e(660), lC.e(662), lC.e(669)]).then((() => lC(65388))), Promise.all([lC.e(660), lC.e(663), lC.e(706), lC.e(673), lC.e(705)]).then((() => lC(65414)))])), CC
    })();
    Object.getOwnPropertyDescriptor(nD.prototype, "decalMap") || Object.defineProperty(nD.prototype, "decalMap", (0, iD.h)("PBRBaseMaterial", "decalMap")), (0, lC(54712).e)();
    var wD = lC(42557);
    var uD = lC(42651),
      jD = lC(54694),
      SD = lC(42360),
      BD = lC(42366),
      sD = lC(42466);
    let ZD = !1;
    const UD = new mC.f,
      TD = new mC.f;
    class dD extends jD.c {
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
      set wrapU(CC) {
        if (this._textures)
          for (let DC = 0; DC < this._textures.length; DC++) this._textures[DC].wrapU = CC
      }
      set wrapV(CC) {
        if (this._textures)
          for (let DC = 0; DC < this._textures.length; DC++) this._textures[DC].wrapV = CC
      }
      constructor(CC, DC, lC, oC, aC, PC) {
        const AC = !(!aC || !aC.generateMipMaps) && aC.generateMipMaps,
          KC = !(!aC || !aC.generateDepthTexture) && aC.generateDepthTexture,
          LC = aC && aC.depthTextureFormat ? aC.depthTextureFormat : 15,
          vC = !aC || void 0 === aC.doNotChangeAspectRatio || aC.doNotChangeAspectRatio,
          bC = !(!aC || !aC.drawOnlyOnFirstAttachmentByDefault) && aC.drawOnlyOnFirstAttachmentByDefault;
        if (super(CC, DC, oC, AC, vC, void 0, void 0, void 0, void 0, void 0, void 0, void 0, !0), ZD || (ZD = !0, BD.ThinEngine.prototype.restoreSingleAttachment = function() {
            const CC = this._gl;
            this.bindAttachments([CC.BACK])
          }, BD.ThinEngine.prototype.restoreSingleAttachmentForRenderTarget = function() {
            const CC = this._gl;
            this.bindAttachments([CC.COLOR_ATTACHMENT0])
          }, BD.ThinEngine.prototype.buildTextureLayout = function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const lC = this._gl,
              oC = [];
            if (DC) oC.push(lC.BACK);
            else
              for (let aC = 0; aC < CC.length; aC++) CC[aC] ? oC.push(lC["COLOR_ATTACHMENT" + aC]) : oC.push(lC.NONE);
            return oC
          }, BD.ThinEngine.prototype.bindAttachments = function(CC) {
            const DC = this._gl,
              lC = this._currentRenderTarget?.textures;
            if (this._integerMRTAttachmentsMask = 0, lC)
              for (let oC = 0; oC < CC.length; oC++) CC[oC] !== DC.NONE && lC[oC] && (0, sD.j)(lC[oC].format) && (this._integerMRTAttachmentsMask |= 1 << oC);
            DC.drawBuffers(CC)
          }, BD.ThinEngine.prototype.clearAttachments = function(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
              PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
            const AC = this._currentRenderTarget?.textures;
            let KC = !1;
            if (lC && CC && AC)
              for (let LC = 0; LC < DC.length; LC++) {
                const CC = AC[LC];
                if (DC[LC] !== this._gl.NONE && CC && (0, sD.j)(CC.format)) {
                  if (this._webGLVersion < 2) throw new Error("ThinEngine.clearAttachments: integer MRT attachments require WebGL2");
                  KC = !0;
                  break
                }
              }
            if (!KC || !CC || !AC) return this.bindAttachments(DC), void this.clear(CC, lC, oC, aC, PC);
            this.bindAttachments(DC), this._applyColorWriteState();
            for (let LC = 0; LC < DC.length; LC++) {
              const lC = AC[LC];
              if (DC[LC] !== this._gl.NONE && lC) {
                let DC = CC;
                if ((0, sD.j)(lC.format)) {
                  const oC = (0, sD.l)(lC.type);
                  DC = oC ? UD : TD;
                  const aC = oC ? 255 : 1;
                  DC.r = Math.round(CC.r * aC), DC.g = Math.round(CC.g * aC), DC.b = Math.round(CC.b * aC), DC.a = Math.round(CC.a * aC)
                }
                this._clearColorAttachment(LC, DC, lC.format, lC.type)
              }
            }
            if (oC || aC) {
              const CC = this._integerMRTAttachmentsMask;
              this._integerMRTAttachmentsMask = 0;
              try {
                this.clear(null, !1, oC, aC, PC)
              } finally {
                this._integerMRTAttachmentsMask = CC
              }
            }
          }, BD.ThinEngine.prototype.unBindMultiColorAttachmentFramebuffer = function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              lC = arguments.length > 2 ? arguments[2] : void 0;
            this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, CC.disableAutomaticMSAAResolve || this.resolveMultiFramebuffer(CC), DC || this.generateMipMapsMultiFramebuffer(CC), lC && (CC._MSAAFramebuffer && this._bindUnboundFramebuffer(CC._framebuffer), lC()), this._bindUnboundFramebuffer(null)
          }, BD.ThinEngine.prototype.createMultipleRenderTarget = function(CC, DC) {
            let lC, oC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
              aC = !1,
              PC = !0,
              AC = !1,
              KC = !1,
              LC = 1,
              vC = 1,
              bC = [],
              cC = [],
              hC = [],
              kC = [],
              QC = [],
              rC = [],
              yC = [],
              iC = [],
              XC = [],
              RC = !1;
            const EC = this._createHardwareRenderTargetWrapper(!0, !1, CC);
            void 0 !== DC && (aC = void 0 !== DC.generateMipMaps && DC.generateMipMaps, PC = void 0 === DC.generateDepthBuffer || DC.generateDepthBuffer, AC = void 0 !== DC.generateStencilBuffer && DC.generateStencilBuffer, KC = void 0 !== DC.generateDepthTexture && DC.generateDepthTexture, LC = DC.dLC ?? 1, vC = DC.samples ?? vC, bC = DC.types || bC, cC = DC.samplingModes || cC, hC = DC.useSRGBBuffers || hC, kC = DC.formats || kC, QC = DC.targetTypes || QC, rC = DC.faceIndex || rC, yC = DC.layerIndex || yC, iC = DC.layerCounts || iC, XC = DC.labels || XC, RC = DC.dontCreateTextures ?? !1, this.hr > 1 && (13 === DC.depthTextureFormat || 17 === DC.depthTextureFormat || 16 === DC.depthTextureFormat || 14 === DC.depthTextureFormat || 18 === DC.depthTextureFormat) && (lC = DC.depthTextureFormat)), void 0 === lC && (lC = AC ? 13 : 14);
            const xC = this._gl,
              nC = this._currentFramebuffer,
              wC = xC.createFramebuffer();
            this._bindUnboundFramebuffer(wC);
            const uC = CC.width ?? CC,
              jC = CC.height ?? CC,
              SC = [],
              sC = [],
              ZC = this.hr > 1 && (13 === lC || 17 === lC || 18 === lC);
            EC.label = DC?.label ?? "MultiRenderTargetWrapper", EC._framebuffer = wC, EC._generateDepthBuffer = KC || PC, EC._generateStencilBuffer = KC ? ZC : AC, EC._depthStencilBuffer = this._setupFramebufferDepthAttachments(EC._generateStencilBuffer, EC._generateDepthBuffer, uC, jC, 1, lC), EC._attachments = sC;
            for (let UC = 0; UC < LC; UC++) {
              let CC = cC[UC] || 3,
                DC = bC[UC] || 0,
                lC = hC[UC] || !1;
              const oC = kC[UC] || 5,
                PC = QC[UC] || 3553,
                AC = iC[UC] ?? 1;
              (1 !== DC || this._caps.textureFloatLinearFiltering) && (2 !== DC || this._caps.textureHalfFloatLinearFiltering) || (CC = 1);
              const KC = this._getSamplingParameters(CC, aC);
              1 !== DC || this._caps.textureFloat || (DC = 0, BC.c.Warn("Float textures are not supported. Render target forced to TEXTURETYPE_UNSIGNED_BYTE type")), lC = lC && this._caps.supportSRGBBuffers && (this.hr > 1 || this.isWebGPU);
              const LC = this.hr > 1,
                vC = xC[LC ? "COLOR_ATTACHMENT" + UC : "COLOR_ATTACHMENT" + UC + "_WEBGL"];
              if (sC.push(vC), -1 === PC || RC) continue;
              const rC = new SD.c(this, 6);
              SC[UC] = rC, xC.activeTexture(xC["TEXTURE" + UC]), xC.bindTexture(PC, rC._hardwareTexture.underlyingResource), xC.texParameteri(PC, xC.TEXTURE_MAG_FILTER, KC.mag), xC.texParameteri(PC, xC.TEXTURE_MIN_FILTER, KC.min), xC.texParameteri(PC, xC.TEXTURE_WRAP_S, xC.CLAMP_TO_EDGE), xC.texParameteri(PC, xC.TEXTURE_WRAP_T, xC.CLAMP_TO_EDGE);
              const yC = this._getRGBABufferInternalSizedFormat(DC, oC, lC),
                nC = this._getInternalFormat(oC),
                wC = this._getWebGLTextureType(DC);
              if (!LC || 35866 !== PC && 32879 !== PC)
                if (34067 === PC) {
                  for (let CC = 0; CC < 6; CC++) xC.texImage2D(xC.TEXTURE_CUBE_MAP_POSITIVE_X + CC, 0, yC, uC, jC, 0, nC, wC, null);
                  rC.isCube = !0
                } else xC.texImage2D(xC.TEXTURE_2D, 0, yC, uC, jC, 0, nC, wC, null);
              else 35866 === PC ? rC.is2DArray = !0 : rC.is3D = !0, rC.baseDepth = rC.depth = AC, xC.texImage3D(PC, 0, yC, uC, jC, AC, 0, nC, wC, null);
              aC && xC.generateMipmap(PC), this._bindTextureDirectly(PC, null), rC.baseWidth = uC, rC.baseHeight = jC, rC.width = uC, rC.height = jC, rC.isReady = !0, rC.samples = 1, rC.generateMipMaps = aC, rC.samplingMode = CC, rC.type = DC, rC._useSRGBBuffer = lC, rC.format = oC, rC.label = XC[UC] ?? EC.label + "-Texture" + UC, this._internalTexturesCache.push(rC)
            }
            if (KC && this._caps.depthTextureExtension && !RC) {
              const CC = new SD.c(this, 14);
              let DC = 5,
                oC = xC.DEPTH_COMPONENT16,
                PC = xC.DEPTH_COMPONENT,
                AC = xC.UNSIGNED_SHORT,
                KC = xC.DEPTH_ATTACHMENT;
              this.hr < 2 ? oC = xC.DEPTH_COMPONENT : 14 === lC ? (DC = 1, AC = xC.FLOAT, oC = xC.DEPTH_COMPONENT32F) : 18 === lC ? (DC = 0, AC = xC.FLOAT_32_UNSIGNED_INT_24_8_REV, oC = xC.DEPTH32F_STENCIL8, PC = xC.DEPTH_STENCIL, KC = xC.DEPTH_STENCIL_ATTACHMENT) : 16 === lC ? (DC = 0, AC = xC.UNSIGNED_INT, oC = xC.DEPTH_COMPONENT24, KC = xC.DEPTH_ATTACHMENT) : 13 !== lC && 17 !== lC || (DC = 12, AC = xC.UNSIGNED_INT_24_8, oC = xC.DEPTH24_STENCIL8, PC = xC.DEPTH_STENCIL, KC = xC.DEPTH_STENCIL_ATTACHMENT), this._bindTextureDirectly(xC.TEXTURE_2D, CC, !0), xC.texParameteri(xC.TEXTURE_2D, xC.TEXTURE_MAG_FILTER, xC.NEAREST), xC.texParameteri(xC.TEXTURE_2D, xC.TEXTURE_MIN_FILTER, xC.NEAREST), xC.texParameteri(xC.TEXTURE_2D, xC.TEXTURE_WRAP_S, xC.CLAMP_TO_EDGE), xC.texParameteri(xC.TEXTURE_2D, xC.TEXTURE_WRAP_T, xC.CLAMP_TO_EDGE), xC.texImage2D(xC.TEXTURE_2D, 0, oC, uC, jC, 0, PC, AC, null), xC.framebufferTexture2D(xC.FRAMEBUFFER, KC, xC.TEXTURE_2D, CC._hardwareTexture.underlyingResource, 0), this._bindTextureDirectly(xC.TEXTURE_2D, null), EC._depthStencilTexture = CC, EC._depthStencilTextureWithStencil = ZC, CC.baseWidth = uC, CC.baseHeight = jC, CC.width = uC, CC.height = jC, CC.isReady = !0, CC.samples = 1, CC.generateMipMaps = aC, CC.samplingMode = 1, CC.format = lC, CC.type = DC, CC.label = EC.label + "-DepthStencil", SC[LC] = CC, this._internalTexturesCache.push(CC)
            }
            if (EC.setTextures(SC), oC && xC.drawBuffers(sC), this._bindUnboundFramebuffer(nC), EC.setLayerAndFaceIndices(yC, rC), this.resetTextureCache(), RC) {
              if (vC > 1) {
                const CC = xC.createFramebuffer();
                if (!CC) throw new Error("Unable to create multi sampled framebuffer");
                EC._samples = vC, EC._MSAAFramebuffer = CC, LC > 0 && oC && (this._bindUnboundFramebuffer(CC), xC.drawBuffers(sC), this._bindUnboundFramebuffer(nC))
              }
            } else this.updateMultipleRenderTargetTextureSampleCount(EC, vC, oC);
            return EC
          }, BD.ThinEngine.prototype.updateMultipleRenderTargetTextureSampleCount = function(CC, DC) {
            let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
            if (this.hr < 2 || !CC) return 1;
            if (CC.samples === DC) return DC;
            const oC = this._gl;
            DC = Math.min(DC, this.getCaps().maxMSAASamples), CC._depthStencilBuffer && (oC.deleteRenderbuffer(CC._depthStencilBuffer), CC._depthStencilBuffer = null), CC._MSAAFramebuffer && (oC.deleteFramebuffer(CC._MSAAFramebuffer), CC._MSAAFramebuffer = null);
            const aC = CC._attachments.length;
            for (let AC = 0; AC < aC; AC++) {
              const DC = CC.textures[AC]._hardwareTexture;
              DC?.releaseMSAARenderBuffers()
            }
            if (DC > 1 && "function" === typeof oC.renderbufferStorageMultisample) {
              const PC = oC.createFramebuffer();
              if (!PC) throw new Error("Unable to create multi sampled framebuffer");
              CC._MSAAFramebuffer = PC, this._bindUnboundFramebuffer(PC);
              const AC = [];
              for (let lC = 0; lC < aC; lC++) {
                const aC = CC.textures[lC],
                  PC = aC._hardwareTexture,
                  KC = oC[this.hr > 1 ? "COLOR_ATTACHMENT" + lC : "COLOR_ATTACHMENT" + lC + "_WEBGL"],
                  LC = this._createRenderBuffer(aC.width, aC.height, DC, -1, this._getRGBABufferInternalSizedFormat(aC.type, aC.format, aC._useSRGBBuffer), KC);
                if (!LC) throw new Error("Unable to create multi sampled framebuffer");
                PC.addMSAARenderBuffer(LC), aC.samples = DC, AC.push(KC)
              }
              lC && oC.drawBuffers(AC)
            } else this._bindUnboundFramebuffer(CC._framebuffer);
            const PC = CC._depthStencilTexture ? CC._depthStencilTexture.format : void 0;
            return CC._depthStencilBuffer = this._setupFramebufferDepthAttachments(CC._generateStencilBuffer, CC._generateDepthBuffer, CC.width, CC.height, DC, PC), this._bindUnboundFramebuffer(null), CC._samples = DC, DC
          }, BD.ThinEngine.prototype.generateMipMapsMultiFramebuffer = function(CC) {
            const DC = CC,
              lC = this._gl;
            if (DC.isMulti)
              for (let oC = 0; oC < DC._attachments.length; oC++) {
                const CC = DC.textures[oC];
                !CC?.generateMipMaps || CC?.isCube || CC?.is3D || (this._bindTextureDirectly(lC.TEXTURE_2D, CC, !0), lC.generateMipmap(lC.TEXTURE_2D), this._bindTextureDirectly(lC.TEXTURE_2D, null))
              }
          }, BD.ThinEngine.prototype.resolveMultiFramebuffer = function(CC) {
            const DC = CC,
              lC = this._gl;
            if (!DC._MSAAFramebuffer || !DC.isMulti) return;
            let oC = DC.resolveMSAAColors ? lC.COLOR_BUFFER_BIT : 0;
            oC |= DC._generateDepthBuffer && DC.resolveMSAADepth ? lC.DEPTH_BUFFER_BIT : 0, oC |= DC._generateStencilBuffer && DC.resolveMSAAStencil ? lC.STENCIL_BUFFER_BIT : 0;
            const aC = DC._attachments,
              PC = aC.length;
            lC.bindFramebuffer(lC.READ_FRAMEBUFFER, DC._MSAAFramebuffer), lC.bindFramebuffer(lC.DRAW_FRAMEBUFFER, DC._framebuffer);
            for (let AC = 0; AC < PC; AC++) {
              const CC = DC.textures[AC];
              for (let DC = 0; DC < PC; DC++) aC[DC] = lC.NONE;
              aC[AC] = lC[this.hr > 1 ? "COLOR_ATTACHMENT" + AC : "COLOR_ATTACHMENT" + AC + "_WEBGL"], lC.readBuffer(aC[AC]), lC.drawBuffers(aC), lC.blitFramebuffer(0, 0, CC.width, CC.height, 0, 0, CC.width, CC.height, oC, lC.NEAREST)
            }
            for (let AC = 0; AC < PC; AC++) aC[AC] = lC[this.hr > 1 ? "COLOR_ATTACHMENT" + AC : "COLOR_ATTACHMENT" + AC + "_WEBGL"];
            lC.drawBuffers(aC), lC.bindFramebuffer(this._gl.FRAMEBUFFER, DC._MSAAFramebuffer)
          }), !this.isSupported) return void this.dispose();
        this._textureNames = PC;
        const cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [],
          iC = [],
          XC = [];
        this._initTypes(lC, cC, hC, kC, QC, rC, yC, iC, XC, aC);
        const RC = !aC || void 0 === aC.generateDepthBuffer || aC.generateDepthBuffer,
          EC = !(!aC || void 0 === aC.generateStencilBuffer) && aC.generateStencilBuffer,
          xC = aC && aC.samples ? aC.samples : 1;
        this._multiRenderTargetOptions = {
          samplingModes: hC,
          generateMipMaps: AC,
          generateDepthBuffer: RC,
          generateStencilBuffer: EC,
          generateDepthTexture: KC,
          depthTextureFormat: LC,
          types: cC,
          dLC: lC,
          useSRGBBuffers: kC,
          samples: xC,
          formats: QC,
          targetTypes: rC,
          faceIndex: yC,
          layerIndex: iC,
          layerCounts: XC,
          labels: PC,
          label: CC
        }, this._count = lC, this._drawOnlyOnFirstAttachmentByDefault = bC, lC > 0 && (this._createInternalTextures(), this._createTextures(PC))
      }
      _initTypes(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        for (let bC = 0; bC < CC; bC++) vC && vC.types && void 0 !== vC.types[bC] ? DC.push(vC.types[bC]) : DC.push(vC && vC.defaultType ? vC.defaultType : 0), vC && vC.samplingModes && void 0 !== vC.samplingModes[bC] ? lC.push(vC.samplingModes[bC]) : lC.push(ZC.c.BILINEAR_SAMPLINGMODE), vC && vC.useSRGBBuffers && void 0 !== vC.useSRGBBuffers[bC] ? oC.push(vC.useSRGBBuffers[bC]) : oC.push(!1), vC && vC.formats && void 0 !== vC.formats[bC] ? aC.push(vC.formats[bC]) : aC.push(5), vC && vC.targetTypes && void 0 !== vC.targetTypes[bC] ? PC.push(vC.targetTypes[bC]) : PC.push(3553), vC && vC.faceIndex && void 0 !== vC.faceIndex[bC] ? AC.push(vC.faceIndex[bC]) : AC.push(0), vC && vC.layerIndex && void 0 !== vC.layerIndex[bC] ? KC.push(vC.layerIndex[bC]) : KC.push(0), vC && vC.layerCounts && void 0 !== vC.layerCounts[bC] ? LC.push(vC.layerCounts[bC]) : LC.push(1)
      }
      _createInternaTextureIndexMapping() {
        const CC = {},
          DC = [];
        if (!this._renderTarget) return DC;
        const lC = this._renderTarget.textures;
        for (let oC = 0; oC < lC.length; oC++) {
          const aC = lC[oC];
          if (!aC) continue;
          const PC = CC[aC.uniqueId];
          void 0 !== PC ? DC[oC] = PC : CC[aC.uniqueId] = oC
        }
        return DC
      }
      _rebuild() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (this._count < 1 || CC) return;
        const oC = this._createInternaTextureIndexMapping();
        this.releaseInternalTextures(), this._createInternalTextures(), DC && (this._releaseTextures(), this._createTextures(lC));
        const aC = this._renderTarget.textures;
        for (let PC = 0; PC < aC.length; PC++) {
          const CC = this._textures[PC];
          void 0 !== oC[PC] && this._renderTarget.setTexture(aC[oC[PC]], PC), CC._texture = aC[PC], CC._texture && (CC._noMipmap = !CC._texture.useMipMaps, CC._useSRGBBuffer = CC._texture._useSRGBBuffer)
        }
        1 !== this.samples && this._renderTarget.setSamples(this.samples, !this._drawOnlyOnFirstAttachmentByDefault, !0)
      }
      _createInternalTextures() {
        this._renderTarget = this._getEngine().createMultipleRenderTarget(this._size, this._multiRenderTargetOptions, !this._drawOnlyOnFirstAttachmentByDefault), this._texture = this._renderTarget.texture
      }
      _releaseTextures() {
        if (this._textures)
          for (let CC = 0; CC < this._textures.length; CC++) this._textures[CC]._texture = null, this._textures[CC].dispose()
      }
      _createTextures(CC) {
        const DC = this._renderTarget.textures;
        this._textures = [];
        for (let lC = 0; lC < DC.length; lC++) {
          const oC = new ZC.c(null, this.YV());
          CC?.[lC] && (oC.name = CC[lC]), oC._texture = DC[lC], oC._texture && (oC._noMipmap = !oC._texture.useMipMaps, oC._useSRGBBuffer = oC._texture._useSRGBBuffer), this._textures.push(oC)
        }
      }
      setInternalTexture(CC, DC) {
        let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this.renderTarget && (0 === DC && (this._texture = CC), this.renderTarget.setTexture(CC, DC, lC), this.textures[DC] || (this.textures[DC] = new ZC.c(null, this.YV()), this.textures[DC].name = this._textureNames?.[DC] ?? this.textures[DC].name), this.textures[DC]._texture = CC, this.textures[DC]._noMipmap = !CC.useMipMaps, this.textures[DC]._useSRGBBuffer = CC._useSRGBBuffer, this._count = this.renderTarget.textures ? this.renderTarget.textures.length : 0, this._multiRenderTargetOptions.types && (this._multiRenderTargetOptions.types[DC] = CC.type), this._multiRenderTargetOptions.samplingModes && (this._multiRenderTargetOptions.samplingModes[DC] = CC.samplingMode), this._multiRenderTargetOptions.useSRGBBuffers && (this._multiRenderTargetOptions.useSRGBBuffers[DC] = CC._useSRGBBuffer), this._multiRenderTargetOptions.targetTypes && -1 !== this._multiRenderTargetOptions.targetTypes[DC])) {
          let lC;
          lC = CC.is2DArray ? 35866 : CC.isCube ? 34067 : CC.is3D ? 32879 : 3553, this._multiRenderTargetOptions.targetTypes[DC] = lC
        }
      }
      setLayerAndFaceIndex(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        this.textures[CC] && this.renderTarget && (this._multiRenderTargetOptions.layerIndex && (this._multiRenderTargetOptions.layerIndex[CC] = DC), this._multiRenderTargetOptions.faceIndex && (this._multiRenderTargetOptions.faceIndex[CC] = lC), this.renderTarget.setLayerAndFaceIndex(CC, DC, lC))
      }
      setLayerAndFaceIndices(CC, DC) {
        this.renderTarget && (this._multiRenderTargetOptions.layerIndex = CC, this._multiRenderTargetOptions.faceIndex = DC, this.renderTarget.setLayerAndFaceIndices(CC, DC))
      }
      get samples() {
        return this._samples
      }
      set samples(CC) {
        this._renderTarget ? this._samples = this._renderTarget.setSamples(CC) : this._samples = CC
      }
      resize(CC) {
        this._processSizeParameter(CC), this._rebuild(!1, void 0, this._textureNames)
      }
      updateCount(CC, DC, lC) {
        this._multiRenderTargetOptions.dLC = CC, this._count = CC;
        const oC = [],
          aC = [],
          PC = [],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [];
        this._textureNames = lC, this._initTypes(CC, oC, aC, PC, AC, KC, LC, vC, bC, DC), this._multiRenderTargetOptions.types = oC, this._multiRenderTargetOptions.samplingModes = aC, this._multiRenderTargetOptions.useSRGBBuffers = PC, this._multiRenderTargetOptions.formats = AC, this._multiRenderTargetOptions.targetTypes = KC, this._multiRenderTargetOptions.faceIndex = LC, this._multiRenderTargetOptions.layerIndex = vC, this._multiRenderTargetOptions.layerCounts = bC, this._multiRenderTargetOptions.labels = lC, this._rebuild(!1, !0, lC)
      }
      _unbindFrameBuffer(CC, DC) {
        this._renderTarget && CC.unBindMultiColorAttachmentFramebuffer(this._renderTarget, this.isCube, (() => {
          this.onAfterRenderObservable.notifyObservers(DC)
        }))
      }
      dispose() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._releaseTextures(), CC ? this._texture = null : this.releaseInternalTextures(), super.dispose()
      }
      releaseInternalTextures() {
        const CC = this._renderTarget?.textures;
        if (CC) {
          for (let DC = CC.length - 1; DC >= 0; DC--) this._textures[DC]._texture = null;
          this._renderTarget?.dispose(), this._renderTarget = null
        }
      }
    }
    var MD = lC(42721);
    class ID {
      constructor(CC) {
        this.name = MD.d.NAME_GEOMETRYBUFFERRENDERER, this.mr = CC
      }
      register() {
        this.mr._gatherRenderTargetsStage.registerStep(MD.d.STEP_GATHERRENDERTARGETS_GEOMETRYBUFFERRENDERER, this, this._gatherRenderTargets)
      }
      rebuild() {}
      dispose() {}
      _gatherRenderTargets(CC) {
        this.mr._geometryBufferRenderer && CC.push(this.mr._geometryBufferRenderer.getGBuffer())
      }
    }
    let eD = !1;
    var qD;
    ! function(CC) {
      CC[CC.Small = 0] = "Small", CC[CC.Medium = 1] = "Medium", CC[CC.Large = 2] = "Large", CC[CC.ExtraLarge = 3] = "ExtraLarge"
    }(qD || (qD = {}));
    const tD = ["diffuseSampler", "bumpSampler", "reflectivitySampler", "albedoSampler", "morphTargets", "boneSampler", "transmissionWeightSampler", "subsurfaceWeightSampler", "iblShadowSampler"],
      FD = ["world", "mBones", "viewProjection", "diffuseMatrix", "alphaCutOff", "view", "previousWorld", "previousViewProjection", "mPreviousBones", "bumpMatrix", "reflectivityMatrix", "albedoMatrix", "reflectivityColor", "albedoColor", "reflectionMatrix", "vTransmissionWeight", "vSubsurfaceWeight", "vEyePosition", "vTransmissionScatterAnisotropy", "vSubsurfaceScatterAnisotropy", "shadowTextureSize", "metallic", "glossiness", "vTangentSpaceParams", "vBumpInfos", "morphTargetInfluences", "morphTargetCount", "morphTargetTextureInfo", "morphTargetTextureIndices", "boneTextureInfo", "objectId", "meshBlendTag"];
    class JD {
      get renderTransparentMeshes() {
        return this._renderTransparentMeshes
      }
      set renderTransparentMeshes(CC) {
        if (CC && this._enableMeshBlendTag && !this._scene.eQ().getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
        this._renderTransparentMeshes = CC
      }
      get normalsAreUnsigned() {
        return this._normalsAreUnsigned
      }
      _linkPrePassRenderer(CC) {
        if (this._enableObjectId || this._enableMeshBlendTag) throw new Error("GeometryBufferRenderer: object ID and mesh-blending tag textures are not supported when linked to the PrePassRenderer");
        this._linkedWithPrePass = !0, this._prePassRenderer = CC, this._multiRenderTarget && (this._multiRenderTarget.onClearObservable.clear(), this._multiRenderTarget.onClearObservable.add((() => {})))
      }
      _unlinkPrePassRenderer() {
        this._linkedWithPrePass = !1, this._createRenderTargets()
      }
      _resetLayout() {
        this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableReflectivity = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._attachmentsFromPrePass = []
      }
      _forceTextureType(CC, DC) {
        CC === JD.POSITION_TEXTURE_TYPE ? (this._positionIndex = DC, this._enablePosition = !0) : CC === JD.VELOCITY_TEXTURE_TYPE ? (this._velocityIndex = DC, this._enableVelocity = !0) : CC === JD.VELOCITY_LINEAR_TEXTURE_TYPE ? (this._velocityLinearIndex = DC, this._enableVelocityLinear = !0) : CC === JD.REFLECTIVITY_TEXTURE_TYPE ? (this._reflectivityIndex = DC, this._enableReflectivity = !0) : CC === JD.DEPTH_TEXTURE_TYPE ? (this._depthIndex = DC, this._enableDepth = !0) : CC === JD.NORMAL_TEXTURE_TYPE ? (this._normalIndex = DC, this._enableNormal = !0) : CC === JD.SCREENSPACE_DEPTH_TEXTURE_TYPE ? (this._screenspaceDepthIndex = DC, this._enableScreenspaceDepth = !0) : CC === JD.IRRADIANCE_TEXTURE_TYPE ? (this._irradianceIndex = DC, this._enableIrradiance = !0) : CC === JD.OBJECT_ID_TEXTURE_TYPE ? (this._objectIdIndex = DC, this._enableObjectId = !0) : CC === JD.MESH_BLEND_TAG_TEXTURE_TYPE && (this._meshBlendTagIndex = DC, this._enableMeshBlendTag = !0)
      }
      _setAttachments(CC) {
        this._attachmentsFromPrePass = CC
      }
      _linkInternalTexture(CC) {
        this._multiRenderTarget.setInternalTexture(CC, 0, !1)
      }
      get renderList() {
        return this._multiRenderTarget.renderList
      }
      set renderList(CC) {
        this._multiRenderTarget.renderList = CC
      }
      get isSupported() {
        return this._multiRenderTarget.isSupported
      }
      getTextureIndex(CC) {
        switch (CC) {
          case JD.POSITION_TEXTURE_TYPE:
            return this._positionIndex;
          case JD.VELOCITY_TEXTURE_TYPE:
            return this._velocityIndex;
          case JD.VELOCITY_LINEAR_TEXTURE_TYPE:
            return this._velocityLinearIndex;
          case JD.REFLECTIVITY_TEXTURE_TYPE:
            return this._reflectivityIndex;
          case JD.DEPTH_TEXTURE_TYPE:
            return this._depthIndex;
          case JD.NORMAL_TEXTURE_TYPE:
            return this._normalIndex;
          case JD.SCREENSPACE_DEPTH_TEXTURE_TYPE:
            return this._screenspaceDepthIndex;
          case JD.IRRADIANCE_TEXTURE_TYPE:
            return this._irradianceIndex;
          case JD.OBJECT_ID_TEXTURE_TYPE:
            return this._objectIdIndex;
          case JD.MESH_BLEND_TAG_TEXTURE_TYPE:
            return this._meshBlendTagIndex;
          default:
            return -1
        }
      }
      get enableDepth() {
        return this._enableDepth
      }
      set enableDepth(CC) {
        this._enableDepth = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableNormal() {
        return this._enableNormal
      }
      set enableNormal(CC) {
        this._enableNormal = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enablePosition() {
        return this._enablePosition
      }
      set enablePosition(CC) {
        this._enablePosition = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableVelocity() {
        return this._enableVelocity
      }
      set enableVelocity(CC) {
        this._enableVelocity = CC, CC || (this._previousTransformationMatrices = {}), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets()), this._scene.needsPreviousWorldMatrices = CC
      }
      get enableVelocityLinear() {
        return this._enableVelocityLinear
      }
      set enableVelocityLinear(CC) {
        this._enableVelocityLinear = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableReflectivity() {
        return this._enableReflectivity
      }
      set enableReflectivity(CC) {
        this._enableReflectivity = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableScreenspaceDepth() {
        return this._enableScreenspaceDepth
      }
      set enableScreenspaceDepth(CC) {
        this._enableScreenspaceDepth = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableIrradiance() {
        return this._enableIrradiance
      }
      set enableIrradiance(CC) {
        this._enableIrradiance = CC, this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableObjectId() {
        return this._enableObjectId
      }
      set enableObjectId(CC) {
        if (CC && this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: object ID textures are not supported when linked to the PrePassRenderer");
        if (CC && 1 !== this.samples) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (CC && !this._enableObjectId && !this._linkedWithPrePass) {
          const CC = this._scene.eQ(),
            DC = Math.min(CC.getCaps().maxDrawBuffers ?? 1, 8),
            lC = this._assignRenderTargetIndices()[0] + 1;
          if (CC.getCaps().drawBuffersExtension && lC > DC) throw new Error(`GeometryBufferRenderer: ${lC} color attachments were requested, but this engine supports at most ${DC}`)
        }
        this._enableObjectId = CC, CC || (this._objectIdIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
      }
      get enableMeshBlendingTag() {
        return this._enableMeshBlendTag
      }
      set enableMeshBlendingTag(CC) {
        if (this._enableMeshBlendTag !== CC) {
          if (CC) {
            const CC = this._scene.eQ();
            if (! function(CC) {
                return "NATIVE" !== CC.shaderPlatformName && (CC.isWebGPU || 2 === CC.hr)
              }(CC)) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require WebGL2 or WebGPU");
            if (this.renderTransparentMeshes && !CC.isWebGPU && !CC.getCaps().blendParametersPerTarget) throw new Error("GeometryBufferRenderer: transparent mesh-blending tags require per-target blend parameters");
            if (this._linkedWithPrePass) throw new Error("GeometryBufferRenderer: mesh-blending tag textures are not supported when linked to the PrePassRenderer");
            if (1 !== this.samples) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
            if (!this._enableMeshBlendTag) {
              const DC = Math.min(CC.getCaps().maxDrawBuffers ?? 1, 8),
                lC = this._assignRenderTargetIndices()[0] + 1;
              if (CC.getCaps().drawBuffersExtension && lC > DC) throw new Error(`GeometryBufferRenderer: ${lC} color attachments were requested, but this engine supports at most ${DC}`)
            }
          }
          this._enableMeshBlendTag = CC, CC || (this._meshBlendTagIndex = -1), this._linkedWithPrePass || (this.dispose(), this._createRenderTargets())
        }
      }
      get mr() {
        return this._scene
      }
      get ratio() {
        return "object" === typeof this._ratioOrDimensions ? 1 : this._ratioOrDimensions
      }
      get shaderLanguage() {
        return this._shaderLanguage
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        var aC;
        this._previousTransformationMatrices = {}, this._previousBonesTransformationMatrices = {}, this.excludedSkinnedMeshesFromVelocity = [], this._renderTransparentMeshes = !0, this.generateNormalsInWorldSpace = !1, this._normalsAreUnsigned = !1, this._resizeObserver = null, this._enableDepth = !0, this._enableNormal = !0, this._enablePosition = !1, this._enableVelocity = !1, this._enableVelocityLinear = !1, this._enableReflectivity = !1, this._enableScreenspaceDepth = !1, this._enableIrradiance = !1, this._enableObjectId = !1, this._enableMeshBlendTag = !1, this._clearColor = new mC.f(0, 0, 0, 0), this._clearDepthColor = new mC.f(0, 0, 0, 1), this._positionIndex = -1, this._velocityIndex = -1, this._velocityLinearIndex = -1, this._reflectivityIndex = -1, this._depthIndex = -1, this._normalIndex = -1, this._screenspaceDepthIndex = -1, this._irradianceIndex = -1, this._objectIdIndex = -1, this._meshBlendTagIndex = -1, this._linkedWithPrePass = !1, this.generateIrradianceWithScatterMask = !1, this.useSpecificClearForDepthTexture = !1, this._shaderLanguage = 0, this._shadersLoaded = !1, this._scene = CC, this._ratioOrDimensions = DC, this._useUbo = CC.eQ().supportsUniformBuffers, this._depthFormat = lC, this._textureTypesAndFormats = oC || {}, this._initShaderSourceAsync(), aC = JD, eD || (eD = !0, Object.defineProperty(qC.e.prototype, "geometryBufferRenderer", {
          get: function() {
            return this._geometryBufferRenderer
          },
          set: function(CC) {
            CC && CC.isSupported && (this._geometryBufferRenderer = CC)
          },
          enumerable: !0,
          configurable: !0
        }), qC.e.prototype.enableGeometryBufferRenderer = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
            DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 15,
            lC = arguments.length > 2 ? arguments[2] : void 0;
          return this._geometryBufferRenderer || (this._geometryBufferRenderer = new aC(this, CC, DC, lC), this._geometryBufferRenderer.isSupported || (this._geometryBufferRenderer = null)), this._geometryBufferRenderer
        }, qC.e.prototype.disableGeometryBufferRenderer = function() {
          this._geometryBufferRenderer && (this._geometryBufferRenderer.dispose(), this._geometryBufferRenderer = null)
        }, aC._SceneComponentInitialization = CC => {
          let DC = CC._getComponent(MD.d.NAME_GEOMETRYBUFFERRENDERER);
          DC || (DC = new ID(CC), CC.saC(DC))
        }), JD._SceneComponentInitialization(this._scene), this._createRenderTargets()
      }
      async _initShaderSourceAsync() {
        this._scene.eQ().isWebGPU && !JD.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([lC.e(661).then((() => lC(65607))), Promise.all([lC.e(660), lC.e(672)]).then((() => lC(65610)))])) : await Promise.all([lC.e(644).then((() => lC(65618))), lC.e(643).then((() => lC(65622)))]), this._shadersLoaded = !0
      }
      isReady(CC, DC) {
        if (!this._shadersLoaded) return !1;
        const lC = CC.OQ();
        if (lC && lC.disableDepthWrite) return !1;
        if (function(CC) {
            return CC._isGaussianSplatting || "GaussianSplattingMesh" === (DC = CC.getClassName()) || "GaussianSplattingStream" === DC;
            var DC
          }(CC.getMesh())) return !1;
        const oC = [],
          aC = [FC.l.PositionKind],
          PC = CC.getMesh();
        PC.isVerticesDataPresent(FC.l.NormalKind) && (oC.push("#define HAS_NORMAL_ATTRIBUTE"), aC.push(FC.l.NormalKind));
        let AC = !1,
          KC = !1;
        if (lC) {
          let CC = !1;
          if (lC.needAlphaTestingForMesh(PC) && lC.getAlphaTestTexture() && (oC.push("#define ALPHATEST"), oC.push(`#define ALPHATEST_UV${lC.getAlphaTestTexture().coordinatesIndex+1}`), CC = !0), (lC.bumpTexture || lC.normalTexture || lC.geometryNormalTexture) && zC.d.BumpTextureEnabled) {
            const DC = lC.bumpTexture || lC.normalTexture || lC.geometryNormalTexture;
            oC.push("#define BUMP"), oC.push(`#define BUMP_UV${DC.coordinatesIndex+1}`), CC = !0
          }
          if (this._enableReflectivity) {
            let DC = !1;
            if ("PBRMetallicRoughnessMaterial" === lC.getClassName()) lC.metallicRoughnessTexture && (oC.push("#define ORMTEXTURE"), oC.push(`#define REFLECTIVITY_UV${lC.metallicRoughnessTexture.coordinatesIndex+1}`), oC.push("#define METALLICWORKFLOW"), CC = !0, DC = !0), null != lC.metallic && (oC.push("#define METALLIC"), oC.push("#define METALLICWORKFLOW"), DC = !0), null != lC.roughness && (oC.push("#define ROUGHNESS"), oC.push("#define METALLICWORKFLOW"), DC = !0), DC && (lC.baseTexture && (oC.push("#define ALBEDOTEXTURE"), oC.push(`#define ALBEDO_UV${lC.baseTexture.coordinatesIndex+1}`), lC.baseTexture.gammaSpace && oC.push("#define GAMMAALBEDO"), CC = !0), lC.baseColor && oC.push("#define ALBEDOCOLOR"));
            else if ("PBRSpecularGlossinessMaterial" === lC.getClassName()) lC.specularGlossinessTexture ? (oC.push("#define SPECULARGLOSSINESSTEXTURE"), oC.push(`#define REFLECTIVITY_UV${lC.specularGlossinessTexture.coordinatesIndex+1}`), CC = !0, lC.specularGlossinessTexture.gammaSpace && oC.push("#define GAMMAREFLECTIVITYTEXTURE")) : lC.specularColor && oC.push("#define REFLECTIVITYCOLOR"), null != lC.glossiness && oC.push("#define GLOSSINESS");
            else if ("PBRMaterial" === lC.getClassName()) lC.metallicTexture && (oC.push("#define ORMTEXTURE"), oC.push(`#define REFLECTIVITY_UV${lC.metallicTexture.coordinatesIndex+1}`), oC.push("#define METALLICWORKFLOW"), CC = !0, DC = !0), null != lC.metallic && (oC.push("#define METALLIC"), oC.push("#define METALLICWORKFLOW"), DC = !0), null != lC.roughness && (oC.push("#define ROUGHNESS"), oC.push("#define METALLICWORKFLOW"), DC = !0), DC ? (lC.albedoTexture && (oC.push("#define ALBEDOTEXTURE"), oC.push(`#define ALBEDO_UV${lC.albedoTexture.coordinatesIndex+1}`), lC.albedoTexture.gammaSpace && oC.push("#define GAMMAALBEDO"), CC = !0), lC.albedoColor && oC.push("#define ALBEDOCOLOR")) : (lC.reflectivityTexture ? (oC.push("#define SPECULARGLOSSINESSTEXTURE"), oC.push(`#define REFLECTIVITY_UV${lC.reflectivityTexture.coordinatesIndex+1}`), lC.reflectivityTexture.gammaSpace && oC.push("#define GAMMAREFLECTIVITYTEXTURE"), CC = !0) : lC.reflectivityColor && oC.push("#define REFLECTIVITYCOLOR"), null != lC.microSurface && oC.push("#define GLOSSINESS"));
            else if ("StandardMaterial" === lC.getClassName()) lC.specularTexture && (oC.push("#define REFLECTIVITYTEXTURE"), oC.push(`#define REFLECTIVITY_UV${lC.specularTexture.coordinatesIndex+1}`), lC.specularTexture.gammaSpace && oC.push("#define GAMMAREFLECTIVITYTEXTURE"), CC = !0), lC.specularColor && oC.push("#define REFLECTIVITYCOLOR");
            else if ("OpenPBRMaterial" === lC.getClassName()) {
              const DC = lC;
              oC.push("#define METALLIC"), oC.push("#define ROUGHNESS"), DC._useRoughnessFromMetallicTextureGreen && DC.baseMetalnessTexture ? (oC.push("#define ORMTEXTURE"), oC.push(`#define REFLECTIVITY_UV${DC.baseMetalnessTexture.coordinatesIndex+1}`), CC = !0) : DC.baseMetalnessTexture ? (oC.push("#define METALLIC_TEXTURE"), oC.push(`#define METALLIC_UV${DC.baseMetalnessTexture.coordinatesIndex+1}`), CC = !0) : DC.specularRoughnessTexture && (oC.push("#define ROUGHNESS_TEXTURE"), oC.push(`#define ROUGHNESS_UV${DC.specularRoughnessTexture.coordinatesIndex+1}`), CC = !0), DC.baseColorTexture && (oC.push("#define ALBEDOTEXTURE"), oC.push(`#define ALBEDO_UV${DC.baseColorTexture.coordinatesIndex+1}`), DC.baseColorTexture.gammaSpace && oC.push("#define GAMMAALBEDO"), CC = !0), DC.baseColor && oC.push("#define ALBEDOCOLOR")
            }
          }
          if (this._enableIrradiance && this.generateIrradianceWithScatterMask && (oC.push("#define IRRADIANCE_SCATTER_MASK"), "OpenPBRMaterial" === lC.getClassName())) {
            const DC = lC;
            DC.subsurfaceWeight > 0 && DC.subsurfaceWeightTexture && (oC.push("#define SUBSURFACE_WEIGHT"), oC.push(`#define SUBSURFACEWEIGHT_UV${DC.subsurfaceWeightTexture.coordinatesIndex+1}`), CC = !0), DC.transmissionWeight > 0 && DC.transmissionWeightTexture && (oC.push("#define TRANSMISSION_WEIGHT"), oC.push(`#define TRANSMISSIONWEIGHT_UV${DC.transmissionWeightTexture.coordinatesIndex+1}`), CC = !0)
          }
          CC && (oC.push("#define NEED_UV"), PC.isVerticesDataPresent(FC.l.UVKind) && (aC.push(FC.l.UVKind), oC.push("#define UV1"), AC = !0), PC.isVerticesDataPresent(FC.l.UV2Kind) && (aC.push(FC.l.UV2Kind), oC.push("#define UV2"), KC = !0))
        }
        if (this._enableDepth && (oC.push("#define DEPTH"), oC.push("#define DEPTH_INDEX " + this._depthIndex)), this._enableNormal && (oC.push("#define NORMAL"), oC.push("#define NORMAL_INDEX " + this._normalIndex)), this._enablePosition && (oC.push("#define POSITION"), oC.push("#define POSITION_INDEX " + this._positionIndex)), this._enableVelocity && (oC.push("#define VELOCITY"), oC.push("#define VELOCITY_INDEX " + this._velocityIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(PC) && oC.push("#define BONES_VELOCITY_ENABLED")), this._enableVelocityLinear && (oC.push("#define VELOCITY_LINEAR"), oC.push("#define VELOCITY_LINEAR_INDEX " + this._velocityLinearIndex), -1 === this.excludedSkinnedMeshesFromVelocity.indexOf(PC) && oC.push("#define BONES_VELOCITY_ENABLED")), this._enableReflectivity && (oC.push("#define REFLECTIVITY"), oC.push("#define REFLECTIVITY_INDEX " + this._reflectivityIndex)), this._enableScreenspaceDepth && -1 !== this._screenspaceDepthIndex && (oC.push("#define SCREENSPACE_DEPTH_INDEX " + this._screenspaceDepthIndex), oC.push("#define SCREENSPACE_DEPTH")), this._enableIrradiance && -1 !== this._irradianceIndex) {
          oC.push("#define IRRADIANCE_INDEX " + this._irradianceIndex), oC.push("#define IRRADIANCE");
          const CC = this._scene;
          if (CC.environmentTexture) {
            const DC = {};
            let aC = !1,
              PC = 0;
            "OpenPBRMaterial" !== lC.getClassName() && "StandardMaterial" !== lC.getClassName() && "PBRMetallicRoughnessMaterial" !== lC.getClassName() && "PBRSpecularGlossinessMaterial" !== lC.getClassName() && "PBRMaterial" !== lC.getClassName() || (aC = !!lC.realtimeFiltering, PC = lC.realtimeFilteringQuality || 0), (0, NC._)(CC, CC.environmentTexture, DC, aC, PC, !0);
            for (const CC in DC) DC[CC] && oC.push("#define " + CC);
            DC.USEIRRADIANCEMAP || oC.push("#define SPHERICAL_HARMONICS");
            const AC = CC.postProcessRenderPipelineManager.supportedPipelines.find((CC => "IBLShadowsRenderPipeline" === CC.getClassName()));
            if (AC) {
              const CC = AC;
              CC._getAccumulatedTexture() && (oC.push("#define IBL_SHADOW_TEXTURE"), CC.coloredShadows && oC.push("#define COLORED_IBL_SHADOWS"))
            }
          }
        }
        this._enableObjectId && (oC.push("#define OBJECT_ID"), oC.push("#define OBJECT_ID_INDEX " + this._objectIdIndex)), this._enableMeshBlendTag && (oC.push("#define MESH_BLEND_TAG"), oC.push("#define MESH_BLEND_TAG_INDEX " + this._meshBlendTagIndex)), this.generateNormalsInWorldSpace && oC.push("#define NORMAL_WORLDSPACE"), this._normalsAreUnsigned && oC.push("#define ENCODE_NORMAL"), PC.useBones && PC.computeBonesUsingShaders && PC.skeleton ? (aC.push(FC.l.MatricesIndicesKind), aC.push(FC.l.MatricesWeightsKind), PC.numBoneInfluencers > 4 && (aC.push(FC.l.MatricesIndicesExtraKind), aC.push(FC.l.MatricesWeightsExtraKind)), oC.push("#define NUM_BONE_INFLUENCERS " + PC.numBoneInfluencers), oC.push("#define BONETEXTURE " + PC.skeleton.isUsingTextureForMatrices), oC.push("#define BonesPerMesh " + (PC.skeleton.bones.length + 1))) : (oC.push("#define NUM_BONE_INFLUENCERS 0"), oC.push("#define BONETEXTURE false"), oC.push("#define BonesPerMesh 0"));
        const LC = PC.morphTargetManager ? (0, NC.S)(PC.morphTargetManager, oC, aC, PC, !0, !0, !1, AC, KC, !1) : 0;
        DC && (oC.push("#define INSTANCES"), (0, NC.vb)(aC, this._enableVelocity || this._enableVelocityLinear), CC.getRenderingMesh().hasThinInstances && oC.push("#define THIN_INSTANCES")), this._linkedWithPrePass ? oC.push("#define SCENE_MRT_COUNT " + this._attachmentsFromPrePass.length) : oC.push("#define SCENE_MRT_COUNT " + this._multiRenderTarget.textures.length), (0, bD.f)(lC, this._scene, oC);
        const vC = this._scene.eQ(),
          bC = CC._getDrawWrapper(void 0, !0),
          cC = bC.defines,
          hC = oC.join("\n");
        return cC !== hC && bC.setEffect(vC.createEffect("geometry", {
          attributes: aC,
          uniformsNames: FD,
          samplers: tD,
          defines: hC,
          onCompiled: null,
          fallbacks: null,
          onError: null,
          uniformBuffersNames: ["Scene"],
          indexParameters: {
            buffersCount: this._multiRenderTarget.textures.length - 1,
            maxSimultaneousMorphTargets: LC
          },
          shaderLanguage: this.shaderLanguage
        }, vC), hC), bC.effect.isReady()
      }
      getGBuffer() {
        return this._multiRenderTarget
      }
      get samples() {
        return this._multiRenderTarget.samples
      }
      set samples(CC) {
        if (this._enableObjectId && 1 !== CC) throw new Error("GeometryBufferRenderer: object ID textures currently require samples to be 1");
        if (this._enableMeshBlendTag && 1 !== CC) throw new Error("GeometryBufferRenderer: mesh-blending tag textures require samples to be 1");
        this._multiRenderTarget.samples = CC
      }
      dispose() {
        if (this._resizeObserver) {
          this._scene.eQ().onResizeObservable.remove(this._resizeObserver), this._resizeObserver = null
        }
        this._multiRenderTarget?.renderTarget && this.mr.eQ()._currentRenderTarget === this._multiRenderTarget.renderTarget && this.mr.eQ().unBindFramebuffer(this._multiRenderTarget?.renderTarget), this.getGBuffer().dispose()
      }
      _assignRenderTargetIndices() {
        const CC = [],
          DC = [];
        let lC = 0;
        return this._enableDepth && (this._depthIndex = lC, lC++, CC.push("gBuffer_Depth"), DC.push(this._textureTypesAndFormats[JD.DEPTH_TEXTURE_TYPE])), this._enableNormal && (this._normalIndex = lC, lC++, CC.push("gBuffer_Normal"), DC.push(this._textureTypesAndFormats[JD.NORMAL_TEXTURE_TYPE])), this._enablePosition && (this._positionIndex = lC, lC++, CC.push("gBuffer_Position"), DC.push(this._textureTypesAndFormats[JD.POSITION_TEXTURE_TYPE])), this._enableVelocity && (this._velocityIndex = lC, lC++, CC.push("gBuffer_Velocity"), DC.push(this._textureTypesAndFormats[JD.VELOCITY_TEXTURE_TYPE])), this._enableVelocityLinear && (this._velocityLinearIndex = lC, lC++, CC.push("gBuffer_VelocityLinear"), DC.push(this._textureTypesAndFormats[JD.VELOCITY_LINEAR_TEXTURE_TYPE])), this._enableReflectivity && (this._reflectivityIndex = lC, lC++, CC.push("gBuffer_Reflectivity"), DC.push(this._textureTypesAndFormats[JD.REFLECTIVITY_TEXTURE_TYPE])), this._enableScreenspaceDepth && (this._screenspaceDepthIndex = lC, lC++, CC.push("gBuffer_ScreenspaceDepth"), DC.push(this._textureTypesAndFormats[JD.SCREENSPACE_DEPTH_TEXTURE_TYPE])), this._enableIrradiance && (this._irradianceIndex = lC, lC++, CC.push("gBuffer_Irradiance"), DC.push(this._textureTypesAndFormats[JD.IRRADIANCE_TEXTURE_TYPE])), this._enableObjectId && (this._objectIdIndex = lC, lC++, CC.push("gBuffer_ObjectId"), DC.push({
          textureType: 0,
          textureFormat: 5,
          samplingMode: 1
        })), this._enableMeshBlendTag && (this._meshBlendTagIndex = lC, lC++, CC.push("gBuffer_MeshBlendTag"), DC.push({
          textureType: 0,
          textureFormat: 8,
          samplingMode: 1
        })), [lC, CC, DC]
      }
      _createRenderTargets() {
        const CC = this._scene.eQ(),
          [DC, lC, oC] = this._assignRenderTargetIndices(),
          aC = Math.min(CC.getCaps().maxDrawBuffers ?? 1, 8);
        if (CC.getCaps().drawBuffersExtension && DC > aC) throw new Error(`GeometryBufferRenderer: ${DC} color attachments were requested, but this engine supports at most ${aC}`);
        let AC = 0;
        CC._caps.textureFloat && CC._caps.textureFloatLinearFiltering ? AC = 1 : CC._caps.textureHalfFloat && CC._caps.textureHalfFloatLinearFiltering && (AC = 2);
        const KC = this._getRenderTargetDimensions(),
          LC = [],
          vC = [],
          bC = [];
        for (const PC of oC) PC ? (LC.push(PC.textureType), vC.push(PC.textureFormat), bC.push(PC.samplingMode ?? 2)) : (LC.push(AC), vC.push(5), bC.push(2));
        if (this._normalsAreUnsigned = 11 === LC[JD.NORMAL_TEXTURE_TYPE] || 13 === LC[JD.NORMAL_TEXTURE_TYPE], this._multiRenderTarget = new dD("gBuffer", KC, DC, this._scene, {
            generateMipMaps: !1,
            generateDepthTexture: !0,
            types: LC,
            formats: vC,
            samplingModes: bC,
            depthTextureFormat: this._depthFormat
          }, lC.concat("gBuffer_DepthBuffer")), !this.isSupported) return;
        this._multiRenderTarget.wrapU = ZC.c.CLAMP_ADDRESSMODE, this._multiRenderTarget.wrapV = ZC.c.CLAMP_ADDRESSMODE, this._multiRenderTarget.refreshRate = 1, this._multiRenderTarget.renderParticles = !1, this._multiRenderTarget.renderList = null;
        const cC = [!0],
          hC = [!1],
          kC = [!0];
        for (let PC = 1; PC < DC; ++PC) cC.push(!0), kC.push(!1), hC.push(!0);
        const QC = CC.buildTextureLayout(cC),
          rC = CC.buildTextureLayout(hC),
          yC = CC.buildTextureLayout(kC);
        this._multiRenderTarget.onClearObservable.add((CC => {
          const DC = this.useSpecificClearForDepthTexture ? rC : QC;
          CC.clearAttachments(this._clearColor, DC, !0, !0, !0), this.useSpecificClearForDepthTexture && CC.clearAttachments(this._clearDepthColor, yC, !0, !1, !1), CC.bindAttachments(QC)
        })), this._resizeObserver = CC.onResizeObservable.add((() => {
          this._multiRenderTarget && this._multiRenderTarget.resize(this._getRenderTargetDimensions())
        }));
        const iC = CC => {
          const DC = CC.getRenderingMesh(),
            lC = CC.getEffectiveMesh(),
            oC = this._scene,
            aC = oC.eQ(),
            AC = CC.OQ();
          if (!AC) return;
          if (lC._internalAbstractMeshDataInfo._isActiveIntermediate = !1, (this._enableVelocity || this._enableVelocityLinear) && !this._previousTransformationMatrices[lC.uniqueId] && (this._previousTransformationMatrices[lC.uniqueId] = {
              Zc: tC.d.Identity(),
              viewProjection: oC.getTransformMatrix()
            }, DC.skeleton)) {
            const CC = DC.skeleton.getTransformMatrices(DC);
            this._previousBonesTransformationMatrices[DC.uniqueId] = this._copyBonesTransformationMatrices(CC, new Float32Array(CC.length))
          }
          const KC = DC._getInstancesRenderList(CC._id, !!CC.getReplacementMesh());
          if (KC.mustReturn) return;
          const LC = aC.getCaps().instancedArrays && (null !== KC.visibleInstances[CC._id] || DC.hasThinInstances),
            vC = lC.getWorldMatrix();
          if (this.isReady(CC, LC)) {
            const bC = CC._getDrawWrapper();
            if (!bC) return;
            const cC = bC.effect;
            let hC;
            aC.enableEffect(bC), LC || DC._bind(CC, cC, AC.fillMode), this._useUbo ? ((0, NC.z)(cC, this._scene.getSceneUniformBuffer()), this._scene.finalizeSceneUbo()) : (cC.setMatrix("viewProjection", oC.getTransformMatrix()), cC.setMatrix("view", oC.getViewMatrix()), this._scene.bindEyePosition(cC, "vEyePosition"));
            if (DC._instanceDataStorage.isFrozen || !AC.backFaceCulling && null === AC.sideOrientation) hC = DC._effectiveSideOrientation;
            else {
              const CC = lC._getWorldMatrixDeterminant();
              hC = AC._getEffectiveOrientation(DC), CC < 0 && (hC = hC === PC.b.ClockWiseSideOrientation ? PC.b.CounterClockWiseSideOrientation : PC.b.ClockWiseSideOrientation)
            }
            if (AC._preBind(bC, hC), AC.needAlphaTestingForMesh(lC)) {
              const CC = AC.getAlphaTestTexture();
              CC && (cC.setTexture("diffuseSampler", CC), cC.setMatrix("diffuseMatrix", CC.getTextureMatrix()), cC.setFloat("alphaCutOff", AC.alphaCutOff ?? .4))
            }
            if ((AC.bumpTexture || AC.normalTexture || AC.geometryNormalTexture) && oC.eQ().getCaps().standardDerivatives && zC.d.BumpTextureEnabled) {
              const CC = AC.bumpTexture || AC.normalTexture || AC.geometryNormalTexture;
              cC.setFloat3("vBumpInfos", CC.coordinatesIndex, 1 / CC.level, AC.parallaxScaleBias), cC.setMatrix("bumpMatrix", CC.getTextureMatrix()), cC.setTexture("bumpSampler", CC), cC.setFloat2("vTangentSpaceParams", AC.invertNormalMapX ? -1 : 1, AC.invertNormalMapY ? -1 : 1)
            }
            if (this._enableReflectivity)
              if ("PBRMetallicRoughnessMaterial" === AC.getClassName()) null !== AC.metallicRoughnessTexture && (cC.setTexture("reflectivitySampler", AC.metallicRoughnessTexture), cC.setMatrix("reflectivityMatrix", AC.metallicRoughnessTexture.getTextureMatrix())), null !== AC.metallic && cC.setFloat("metallic", AC.metallic), null !== AC.roughness && cC.setFloat("glossiness", 1 - AC.roughness), null !== AC.baseTexture && (cC.setTexture("albedoSampler", AC.baseTexture), cC.setMatrix("albedoMatrix", AC.baseTexture.getTextureMatrix())), null !== AC.baseColor && cC.setColor3("albedoColor", AC.baseColor);
              else if ("PBRSpecularGlossinessMaterial" === AC.getClassName()) null !== AC.specularGlossinessTexture ? (cC.setTexture("reflectivitySampler", AC.specularGlossinessTexture), cC.setMatrix("reflectivityMatrix", AC.specularGlossinessTexture.getTextureMatrix())) : null !== AC.specularColor && cC.setColor3("reflectivityColor", AC.specularColor), null !== AC.glossiness && cC.setFloat("glossiness", AC.glossiness);
            else if ("PBRMaterial" === AC.getClassName()) null !== AC.metallicTexture && (cC.setTexture("reflectivitySampler", AC.metallicTexture), cC.setMatrix("reflectivityMatrix", AC.metallicTexture.getTextureMatrix())), null !== AC.metallic && cC.setFloat("metallic", AC.metallic), null !== AC.roughness && cC.setFloat("glossiness", 1 - AC.roughness), null !== AC.roughness || null !== AC.metallic || null !== AC.metallicTexture ? (null !== AC.albedoTexture && (cC.setTexture("albedoSampler", AC.albedoTexture), cC.setMatrix("albedoMatrix", AC.albedoTexture.getTextureMatrix())), null !== AC.albedoColor && cC.setColor3("albedoColor", AC.albedoColor)) : (null !== AC.reflectivityTexture ? (cC.setTexture("reflectivitySampler", AC.reflectivityTexture), cC.setMatrix("reflectivityMatrix", AC.reflectivityTexture.getTextureMatrix())) : null !== AC.reflectivityColor && cC.setColor3("reflectivityColor", AC.reflectivityColor), null !== AC.microSurface && cC.setFloat("glossiness", AC.microSurface));
            else if ("StandardMaterial" === AC.getClassName()) null !== AC.specularTexture && (cC.setTexture("reflectivitySampler", AC.specularTexture), cC.setMatrix("reflectivityMatrix", AC.specularTexture.getTextureMatrix())), null !== AC.specularColor && cC.setColor3("reflectivityColor", AC.specularColor);
            else if ("OpenPBRMaterial" === AC.getClassName()) {
              const CC = AC;
              CC._useRoughnessFromMetallicTextureGreen && CC.baseMetalnessTexture ? (cC.setTexture("reflectivitySampler", CC.baseMetalnessTexture), cC.setMatrix("reflectivityMatrix", CC.baseMetalnessTexture.getTextureMatrix())) : CC.baseMetalnessTexture ? (cC.setTexture("metallicSampler", CC.baseMetalnessTexture), cC.setMatrix("metallicMatrix", CC.baseMetalnessTexture.getTextureMatrix())) : CC.specularRoughnessTexture && (cC.setTexture("roughnessSampler", CC.specularRoughnessTexture), cC.setMatrix("roughnessMatrix", CC.specularRoughnessTexture.getTextureMatrix())), cC.setFloat("metallic", CC.baseMetalness), cC.setFloat("glossiness", 1 - CC.specularRoughness), null !== CC.baseColorTexture && (cC.setTexture("albedoSampler", CC.baseColorTexture), cC.setMatrix("albedoMatrix", CC.baseColorTexture.getTextureMatrix())), null !== CC.baseColor && cC.setColor3("albedoColor", CC.baseColor)
            }
            if (this._enableIrradiance && oC.environmentTexture) {
              const CC = oC.environmentTexture,
                DC = oC.postProcessRenderPipelineManager.supportedPipelines.find((CC => "IBLShadowsRenderPipeline" === CC.getClassName()));
              if (DC) {
                const CC = DC._getAccumulatedTexture();
                CC && (cC.setTexture("iblShadowSampler", CC), cC.setFloat2("shadowTextureSize", CC.getSize().width, CC.getSize().height))
              }
              if (cC.setMatrix("reflectionMatrix", CC.getReflectionTextureMatrix()), cC.setFloat2("vReflectionInfos", CC.level * oC.iblIntensity, 0), cC.setTexture("reflectionSampler", CC), CC.irradianceTexture && (cC.setTexture("irradianceSampler", CC.irradianceTexture), CC.irradianceTexture._dominantDirection && cC.setVector3("vReflectionDominantDirection", CC.irradianceTexture._dominantDirection)), CC.sphericalPolynomial) {
                const DC = CC.sphericalPolynomial;
                if (DC.preScaledHarmonics) {
                  const CC = DC.preScaledHarmonics;
                  cC.setVector3("vSphericalL00", CC.l00), cC.setVector3("vSphericalL1_1", CC.l1_1), cC.setVector3("vSphericalL10", CC.l10), cC.setVector3("vSphericalL11", CC.l11), cC.setVector3("vSphericalL2_2", CC.l2_2), cC.setVector3("vSphericalL2_1", CC.l2_1), cC.setVector3("vSphericalL20", CC.l20), cC.setVector3("vSphericalL21", CC.l21), cC.setVector3("vSphericalL22", CC.l22)
                } else cC.setFloat3("vSphericalX", DC.x.x, DC.x.y, DC.x.z), cC.setFloat3("vSphericalY", DC.y.x, DC.y.y, DC.y.z), cC.setFloat3("vSphericalZ", DC.z.x, DC.z.y, DC.z.z), cC.setFloat3("vSphericalXX_ZZ", DC.xx.x - DC.zz.x, DC.xx.y - DC.zz.y, DC.xx.z - DC.zz.z), cC.setFloat3("vSphericalYY_ZZ", DC.yy.x - DC.zz.x, DC.yy.y - DC.zz.y, DC.yy.z - DC.zz.z), cC.setFloat3("vSphericalZZ", DC.zz.x, DC.zz.y, DC.zz.z), cC.setFloat3("vSphericalXY", DC.xy.x, DC.xy.y, DC.xy.z), cC.setFloat3("vSphericalYZ", DC.yz.x, DC.yz.y, DC.yz.z), cC.setFloat3("vSphericalZX", DC.zx.x, DC.zx.y, DC.zx.z)
              }
              if (this.generateIrradianceWithScatterMask && "OpenPBRMaterial" === AC.getClassName()) {
                const CC = AC;
                cC.setFloat("vSubsurfaceWeight", CC.subsurfaceWeight), CC.subsurfaceWeightTexture && (cC.setTexture("subsurfaceWeightSampler", CC.subsurfaceWeightTexture), cC.setMatrix("subsurfaceWeightMatrix", CC.subsurfaceWeightTexture.getTextureMatrix())), cC.setFloat("vTransmissionWeight", CC.transmissionWeight), CC.transmissionWeightTexture && (cC.setTexture("transmissionWeightSampler", CC.transmissionWeightTexture), cC.setMatrix("transmissionWeightMatrix", CC.transmissionWeightTexture.getTextureMatrix())), cC.setFloat("vTransmissionScatterAnisotropy", CC.transmissionScatterAnisotropy), cC.setFloat("vSubsurfaceScatterAnisotropy", CC.subsurfaceScatterAnisotropy)
              }
            }
            if ((0, bD.c)(cC, AC, this._scene), DC.useBones && DC.computeBonesUsingShaders && DC.skeleton) {
              const CC = DC.skeleton;
              if (CC.isUsingTextureForMatrices && cC.getUniformIndex("boneTextureInfo") > -1) {
                const lC = CC.getTransformMatrixTexture(DC);
                cC.setTexture("boneSampler", lC), cC.setFloat2("boneTextureInfo", CC._textureWidth, CC._textureHeight)
              } else cC.setMatrices("mBones", DC.skeleton.getTransformMatrices(DC));
              (this._enableVelocity || this._enableVelocityLinear) && cC.setMatrices("mPreviousBones", this._previousBonesTransformationMatrices[DC.uniqueId])
            }
            if ((0, NC.v)(DC, cC), DC.morphTargetManager && DC.morphTargetManager.isUsingTextureForTargets && DC.morphTargetManager._bind(cC), (this._enableVelocity || this._enableVelocityLinear) && (cC.setMatrix("previousWorld", this._previousTransformationMatrices[lC.uniqueId].Zc), cC.setMatrix("previousViewProjection", this._previousTransformationMatrices[lC.uniqueId].viewProjection)), this._enableObjectId) {
              let CC = DC.uniqueId;
              if (this.objectIdProvider) CC = (0, kD.f)(DC, this.objectIdProvider);
              else if (CC > 16777215) throw new Error(`Invalid geometry object ID ${CC} for mesh "${DC.name}". Object IDs must be integers between 0 and 0xFFFFFF.`);
              cC.setFloat("objectId", CC)
            }
            if (this._enableMeshBlendTag) {
              const CC = this.meshBlendTagProvider ? (0, kD.e)(DC, this.meshBlendTagProvider) : DC.meshBlendingTag;
              cC.setInt("meshBlendTag", CC)
            }
            LC && DC.hasThinInstances && cC.setMatrix("world", vC), DC._processRendering(lC, CC, cC, AC.fillMode, KC, LC, ((CC, DC) => {
              CC || cC.setMatrix("world", DC)
            }))
          }(this._enableVelocity || this._enableVelocityLinear) && (this._previousTransformationMatrices[lC.uniqueId].Zc = vC.clone(), this._previousTransformationMatrices[lC.uniqueId].viewProjection = this._scene.getTransformMatrix().clone(), DC.skeleton && this._copyBonesTransformationMatrices(DC.skeleton.getTransformMatrices(DC), this._previousBonesTransformationMatrices[lC.uniqueId]))
        };
        this._multiRenderTarget.customIsReadyFunction = (DC, lC, oC) => {
          if ((oC || 0 === lC) && DC.PU)
            for (let aC = 0; aC < DC.PU.length; ++aC) {
              const lC = DC.PU[aC],
                oC = lC.OQ(),
                PC = lC.getRenderingMesh();
              if (!oC) continue;
              const AC = PC._getInstancesRenderList(lC._id, !!lC.getReplacementMesh()),
                KC = CC.getCaps().instancedArrays && (null !== AC.visibleInstances[lC._id] || PC.hasThinInstances);
              if (!this.isReady(lC, KC)) return !1
            }
          return !0
        }, this._multiRenderTarget.customRenderFunction = (DC, lC, oC, aC) => {
          let PC;
          if (this._linkedWithPrePass) {
            if (!this._prePassRenderer.enabled) return;
            this._scene.eQ().bindAttachments(this._attachmentsFromPrePass)
          }
          if (aC.length) {
            for (CC.setColorWrite(!1), PC = 0; PC < aC.length; PC++) iC(aC.data[PC]);
            CC.setColorWrite(!0)
          }
          for (PC = 0; PC < DC.length; PC++) iC(DC.data[PC]);
          for (CC.setDepthWrite(!1), PC = 0; PC < lC.length; PC++) iC(lC.data[PC]);
          if (this.renderTransparentMeshes)
            for (PC = 0; PC < oC.length; PC++) iC(oC.data[PC]);
          CC.setDepthWrite(!0)
        }
      }
      _getRenderTargetDimensions() {
        if ("object" === typeof this._ratioOrDimensions) return {
          width: Math.max(1, Math.floor(this._ratioOrDimensions.width)),
          height: Math.max(1, Math.floor(this._ratioOrDimensions.height))
        };
        const CC = this._scene.eQ();
        return {
          width: Math.max(1, Math.floor(CC.getRenderWidth() * this._ratioOrDimensions)),
          height: Math.max(1, Math.floor(CC.getRenderHeight() * this._ratioOrDimensions))
        }
      }
      _copyBonesTransformationMatrices(CC, DC) {
        for (let lC = 0; lC < CC.length; lC++) DC[lC] = CC[lC];
        return DC
      }
    }
    JD.ForceGLSL = !1, JD.DEPTH_TEXTURE_TYPE = 0, JD.NORMAL_TEXTURE_TYPE = 1, JD.POSITION_TEXTURE_TYPE = 2, JD.VELOCITY_TEXTURE_TYPE = 3, JD.REFLECTIVITY_TEXTURE_TYPE = 4, JD.SCREENSPACE_DEPTH_TEXTURE_TYPE = 5, JD.VELOCITY_LINEAR_TEXTURE_TYPE = 6, JD.IRRADIANCE_TEXTURE_TYPE = 7, JD.OBJECT_ID_TEXTURE_TYPE = 8, JD.MESH_BLEND_TAG_TEXTURE_TYPE = 9, JD._SceneComponentInitialization = CC => {
      throw (0, iD.l)("GeometryBufferRendererSceneComponent")
    };
    var OD = lC(39182);
    const VD = {
      effect: null,
      subMesh: null
    };

    function HD(CC) {
      if ("number" === typeof CC) return 1;
      if (CC instanceof tC.i) return 2;
      if (CC instanceof tC.k || CC instanceof mC.e) return 3;
      if (CC instanceof tC.l || CC instanceof mC.f) return 4;
      throw new Error("Unsupported OpenPBR property type.")
    }
    class WD {
      populateVectorFromLinkedProperties(CC) {
        const DC = HD(CC);
        for (const lC in this.linkedProperties) {
          const CC = this.linkedProperties[lC],
            oC = CC.numComponents;
          if (DC < oC || CC.targetUniformComponentOffset > DC - oC) return void(1 == oC ? BC.c.Error(`Float property ${CC.name} has an offset that is too large.`) : BC.c.Error(`Vector${oC} property ${CC.name} won't fit in Vector${DC} or has an offset that is too large.`));
          "number" === typeof CC.value ? WD._tmpArray[CC.targetUniformComponentOffset] = CC.value : CC.value.toArray(WD._tmpArray, CC.targetUniformComponentOffset)
        }
        CC.Nb(WD._tmpArray)
      }
      constructor(CC, DC) {
        this.linkedProperties = {}, this.firstLinkedKey = "", this.name = CC, this.numComponents = DC
      }
    }
    WD._tmpArray = [0, 0, 0, 0];
    class mD {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          PC = arguments.length > 5 ? arguments[5] : void 0;
        this.targetUniformComponentNum = 4, this.targetUniformComponentOffset = 0, this.name = CC, this.targetUniformName = lC, this.defaultValue = DC, this.value = DC, this.targetUniformComponentNum = oC, this.targetUniformComponentOffset = aC, this.requiredDefine = PC
      }
      get numComponents() {
        return "number" === typeof this.defaultValue ? 1 : HD(this.defaultValue)
      }
    }
    class fD {
      get samplerName() {
        return this.samplerPrefix + "Sampler"
      }
      get samplerInfoName() {
        return "v" + this.samplerPrefix.charAt(0).toUpperCase() + this.samplerPrefix.slice(1) + "Infos"
      }
      get samplerMatrixName() {
        return this.samplerPrefix + "Matrix"
      }
      constructor(CC, DC, lC) {
        this.value = null, this.samplerPrefix = "", this.textureDefine = "", this.name = CC, this.samplerPrefix = DC, this.textureDefine = lC
      }
    }
    class GD extends((0, rD.c)((0, QD.e)(JC.c))) {}
    class gD extends(function(CC) {
      return class extends CC {
        constructor() {
          super(...arguments), this.REFLECTION = !1, this.REFLECTIONMAP_3D = !1, this.REFLECTIONMAP_SPHERICAL = !1, this.REFLECTIONMAP_PLANAR = !1, this.REFLECTIONMAP_CUBIC = !1, this.USE_LOCAL_REFLECTIONMAP_CUBIC = !1, this.REFLECTIONMAP_PROJECTION = !1, this.REFLECTIONMAP_SKYBOX = !1, this.REFLECTIONMAP_EXPLICIT = !1, this.REFLECTIONMAP_EQUIRECTANGULAR = !1, this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED = !1, this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED = !1, this.INVERTCUBICMAP = !1, this.USESPHERICALFROMREFLECTIONMAP = !1, this.USEIRRADIANCEMAP = !1, this.USE_IRRADIANCE_DOMINANT_DIRECTION = !1, this.USESPHERICALINVERTEX = !1, this.REFLECTIONMAP_OPPOSITEZ = !1, this.LODINREFLECTIONALPHA = !1, this.GAMMAREFLECTION = !1, this.RGBDREFLECTION = !1
        }
      }
    }(GD)) {}
    class zD extends((0, fC.c)(gD)) {
      constructor(CC) {
        super(CC), this.NUM_SAMPLES = "0", this.REALTIME_FILTERING = !1, this.IBL_CDF_FILTERING = !1, this.LIGHTCOUNT = 0, this.VERTEXCOLOR = !1, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.VERTEXALPHA = !1, this.ALPHATEST = !1, this.DEPTHPREPASS = !1, this.ALPHABLEND = !1, this.ALPHA_FROM_BASE_COLOR_TEXTURE = !1, this.ALPHATESTVALUE = "0.5", this.PREMULTIPLYALPHA = !1, this.REFLECTIVITY_GAMMA = !1, this.REFLECTIVITYDIRECTUV = 0, this.SPECULARTERM = !1, this.LODBASEDMICROSFURACE = !0, this.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = !1, this.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = !1, this.AOSTOREINMETALMAPRED = !1, this.SPECULAR_WEIGHT_IN_ALPHA = !1, this.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = !1, this.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = !1, this.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = !1, this.USE_GLTF_STYLE_ANISOTROPY = !1, this.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = !1, this.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = !1, this.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = !1, this.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = !1, this.ENVIRONMENTBRDF = !1, this.ENVIRONMENTBRDF_RGBD = !1, this.FUZZENVIRONMENTBRDF = !1, this.NORMAL = !1, this.TANGENT = !1, this.OBJECTSPACE_NORMALMAP = !1, this.PARALLAX = !1, this.PARALLAX_RHS = !1, this.PARALLAXOCCLUSION = !1, this.NORMALXYSCALE = !0, this.ANISOTROPIC = !1, this.ANISOTROPIC_OPENPBR = !0, this.ANISOTROPIC_BASE = !1, this.ANISOTROPIC_COAT = !1, this.FUZZ_IBL_SAMPLES = 6, this.REFRACTION_HIGH_QUALITY_BLUR = !1, this.FUZZ = !1, this.THIN_FILM = !1, this.IRIDESCENCE = !1, this.DISPERSION = !1, this.SCATTERING = !1, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !1, this.SSS_SAMPLE_COUNT = 16, this.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !1, this.TRANSMISSION_SLAB = !1, this.TRANSMISSION_SLAB_VOLUME = !1, this.SUBSURFACE_SLAB = !1, this.GEOMETRY_THIN_WALLED = !1, this.REFRACTED_BACKGROUND = !1, this.REFRACTED_LIGHTS = !1, this.REFRACTED_ENVIRONMENT = !1, this.REFRACTED_ENVIRONMENT_OPPOSITEZ = !1, this.REFRACTED_ENVIRONMENT_LOCAL_CUBE = !1, this.RADIANCEOCCLUSION = !1, this.HORIZONOCCLUSION = !1, this.INSTANCES = !1, this.THIN_INSTANCES = !1, this.INSTANCESCOLOR = !1, this.NUM_BONE_INFLUENCERS = 0, this.BonesPerMesh = 0, this.BONETEXTURE = !1, this.BONES_VELOCITY_ENABLED = !1, this.NONUNIFORMSCALING = !1, this.MORPHTARGETS = !1, this.MORPHTARGETS_POSITION = !1, this.MORPHTARGETS_NORMAL = !1, this.MORPHTARGETS_TANGENT = !1, this.MORPHTARGETS_UV = !1, this.MORPHTARGETS_UV2 = !1, this.MORPHTARGETS_COLOR = !1, this.MORPHTARGETTEXTURE_HASPOSITIONS = !1, this.MORPHTARGETTEXTURE_HASNORMALS = !1, this.MORPHTARGETTEXTURE_HASTANGENTS = !1, this.MORPHTARGETTEXTURE_HASUVS = !1, this.MORPHTARGETTEXTURE_HASUV2S = !1, this.MORPHTARGETTEXTURE_HASCOLORS = !1, this.NUM_MORPH_INFLUENCERS = 0, this.MORPHTARGETS_TEXTURE = !1, this.USEPHYSICALLIGHTFALLOFF = !1, this.USEGLTFLIGHTFALLOFF = !1, this.TWOSIDEDLIGHTING = !1, this.MIRRORED = !1, this.SHADOWFLOAT = !1, this.CLIPPLANE = !1, this.CLIPPLANE2 = !1, this.CLIPPLANE3 = !1, this.CLIPPLANE4 = !1, this.CLIPPLANE5 = !1, this.CLIPPLANE6 = !1, this.POINTSIZE = !1, this.FOG = !1, this.LOGARITHMICDEPTH = !1, this.CAMERA_ORTHOGRAPHIC = !1, this.CAMERA_PERSPECTIVE = !1, this.AREALIGHTSUPPORTED = !0, this.FORCENORMALFORWARD = !1, this.SPECULARAA = !1, this.UNLIT = !1, this.DECAL_AFTER_DETAIL = !1, this.TEXTURE_REPETITION_MODE = 0, this.DEBUGMODE = 0, this.USE_VERTEX_PULLING = !1, this.VERTEX_PULLING_USE_INDEX_BUFFER = !1, this.VERTEX_PULLING_INDEX_BUFFER_32BITS = !1, this.RIGHT_HANDED = !1, this.CLUSTLIGHT_SLICES = 0, this.CLUSTLIGHT_BATCH = 0, this.BRDF_V_HEIGHT_CORRELATED = !0, this.MS_BRDF_ENERGY_CONSERVATION = !0, this.SPHERICAL_HARMONICS = !0, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !0, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, this.BASE_DIFFUSE_MODEL = 0, this.DIELECTRIC_SPECULAR_MODEL = 1, this.CONDUCTOR_SPECULAR_MODEL = 1, this.rebuild()
      }
      reset() {
        super.reset(), this.ALPHATESTVALUE = "0.5", this.NORMALXYSCALE = !0
      }
    }
    class YD extends((0, yD.d)(gC.b)) {}
    let ND = (() => {
        var CC, DC, oC, aC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, UC, TC, dC, MC, qC, JC, OC, VC, HC, fC, gC, pC, CD, DD, lD, oD, aD, PD, AD, KD, LD, vD, QD, rD, yD, iD, XD, RD, ED, xD, nD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, OD, HD, GD, gD, ND, pD, Cl, Dl, ll, ol, al, Pl, Al, Kl, Ll, vl, bl, cl, hl, kl, Ql, rl, yl, il, Xl, Rl, El, xl, nl, wl, ul, jl, Sl, Bl, sl;
        let Zl, Ul, Tl, dl, Ml, Il, el, ql, tl, Fl, Jl, Ol, Vl, Hl, Wl, ml, fl, Gl, gl, zl, Yl, Nl, pl, Co, Do, oo, ao, Po, Ao, Ko, Lo, vo, bo, co, ho, ko, Qo, ro, yo, io, Xo, Ro, Eo, xo, no, wo, uo, jo, So, Bo, so, Zo, Uo, To, Mo, Io, eo, qo, to, Fo, Jo, Oo, Vo, Ho, Wo, mo, fo, Go, go, zo, Yo, No, po, Ca, Da, la, oa, aa, Pa, Aa, Ka, La, va, ba, ca, ha, ka, Qa, ra, ya, ia, Xa, Ra, Ea, xa, na, wa, ua, ja, Sa, Ba, sa, Za, Ua, Ta, da = YD,
          Ma = [],
          Ia = [],
          ea = [],
          qa = [],
          ta = [],
          Fa = [],
          Ja = [],
          Oa = [],
          Va = [],
          Ha = [],
          Wa = [],
          ma = [],
          fa = [],
          Ga = [],
          ga = [],
          za = [],
          Ya = [],
          Na = [],
          pa = [],
          CP = [],
          DP = [],
          lP = [],
          oP = [],
          aP = [],
          PP = [],
          AP = [],
          KP = [],
          LP = [],
          vP = [],
          bP = [],
          cP = [],
          hP = [],
          kP = [],
          QP = [],
          rP = [],
          yP = [],
          iP = [],
          XP = [],
          RP = [],
          EP = [],
          xP = [],
          nP = [],
          wP = [],
          uP = [],
          jP = [],
          SP = [],
          BP = [],
          sP = [],
          ZP = [],
          UP = [],
          TP = [],
          dP = [],
          MP = [],
          IP = [],
          eP = [],
          qP = [],
          tP = [],
          FP = [],
          JP = [],
          OP = [],
          VP = [],
          HP = [],
          WP = [],
          mP = [],
          fP = [],
          GP = [],
          gP = [],
          zP = [],
          YP = [],
          NP = [],
          pP = [],
          CA = [],
          DA = [],
          lA = [],
          oA = [],
          aA = [],
          PA = [],
          AA = [],
          KA = [],
          LA = [],
          vA = [],
          bA = [],
          cA = [],
          hA = [],
          kA = [],
          QA = [],
          rA = [],
          yA = [],
          iA = [],
          XA = [],
          RA = [],
          EA = [],
          xA = [],
          nA = [],
          wA = [],
          uA = [],
          jA = [],
          SA = [],
          BA = [],
          sA = [],
          ZA = [],
          UA = [],
          TA = [],
          dA = [],
          MA = [],
          IA = [],
          eA = [],
          qA = [],
          tA = [],
          FA = [],
          JA = [],
          OA = [],
          VA = [],
          HA = [],
          WA = [],
          mA = [],
          fA = [],
          GA = [],
          gA = [],
          zA = [],
          YA = [],
          NA = [],
          pA = [],
          CK = [],
          DK = [],
          lK = [],
          oK = [],
          aK = [],
          PK = [],
          AK = [],
          KK = [],
          LK = [],
          vK = [],
          bK = [],
          cK = [],
          hK = [],
          kK = [],
          QK = [],
          rK = [],
          yK = [],
          iK = [],
          XK = [],
          RK = [],
          EK = [],
          xK = [],
          nK = [],
          wK = [],
          uK = [],
          jK = [],
          SK = [],
          BK = [],
          sK = [],
          ZK = [],
          UK = [],
          TK = [],
          dK = [],
          MK = [],
          IK = [],
          eK = [],
          qK = [],
          tK = [],
          FK = [],
          JK = [],
          OK = [],
          VK = [],
          HK = [],
          WK = [],
          mK = [],
          fK = [],
          GK = [],
          gK = [],
          zK = [],
          YK = [],
          NK = [],
          pK = [],
          CL = [],
          DL = [],
          lL = [],
          oL = [],
          aL = [],
          PL = [],
          AL = [],
          KL = [],
          LL = [],
          vL = [],
          bL = [],
          cL = [],
          hL = [],
          kL = [],
          QL = [],
          rL = [],
          yL = [],
          iL = [],
          XL = [],
          RL = [],
          EL = [],
          xL = [],
          nL = [],
          wL = [],
          uL = [],
          jL = [],
          SL = [],
          BL = [],
          sL = [],
          ZL = [];
        return CC = class extends da {
          get baseWeight() {
            return (0, jC.d)(this, DC, "f")
          }
          set baseWeight(CC) {
            (0, jC.f)(this, DC, CC, "f")
          }
          get baseWeightTexture() {
            return (0, jC.d)(this, oC, "f")
          }
          set baseWeightTexture(CC) {
            (0, jC.f)(this, oC, CC, "f")
          }
          get baseColor() {
            return (0, jC.d)(this, aC, "f")
          }
          set baseColor(CC) {
            (0, jC.f)(this, aC, CC, "f")
          }
          get baseColorTexture() {
            return (0, jC.d)(this, AC, "f")
          }
          set baseColorTexture(CC) {
            (0, jC.f)(this, AC, CC, "f")
          }
          get baseDiffuseRoughness() {
            return (0, jC.d)(this, KC, "f")
          }
          set baseDiffuseRoughness(CC) {
            (0, jC.f)(this, KC, CC, "f")
          }
          get baseDiffuseRoughnessTexture() {
            return (0, jC.d)(this, LC, "f")
          }
          set baseDiffuseRoughnessTexture(CC) {
            (0, jC.f)(this, LC, CC, "f")
          }
          get baseMetalness() {
            return (0, jC.d)(this, vC, "f")
          }
          set baseMetalness(CC) {
            (0, jC.f)(this, vC, CC, "f")
          }
          get baseMetalnessTexture() {
            return (0, jC.d)(this, bC, "f")
          }
          set baseMetalnessTexture(CC) {
            (0, jC.f)(this, bC, CC, "f")
          }
          get specularWeight() {
            return (0, jC.d)(this, cC, "f")
          }
          set specularWeight(CC) {
            (0, jC.f)(this, cC, CC, "f")
          }
          get specularWeightTexture() {
            return (0, jC.d)(this, hC, "f")
          }
          set specularWeightTexture(CC) {
            (0, jC.f)(this, hC, CC, "f")
          }
          get specularColor() {
            return (0, jC.d)(this, kC, "f")
          }
          set specularColor(CC) {
            (0, jC.f)(this, kC, CC, "f")
          }
          get specularColorTexture() {
            return (0, jC.d)(this, QC, "f")
          }
          set specularColorTexture(CC) {
            (0, jC.f)(this, QC, CC, "f")
          }
          get specularRoughness() {
            return (0, jC.d)(this, rC, "f")
          }
          set specularRoughness(CC) {
            (0, jC.f)(this, rC, CC, "f")
          }
          get specularRoughnessTexture() {
            return (0, jC.d)(this, yC, "f")
          }
          set specularRoughnessTexture(CC) {
            (0, jC.f)(this, yC, CC, "f")
          }
          get specularRoughnessAnisotropy() {
            return (0, jC.d)(this, iC, "f")
          }
          set specularRoughnessAnisotropy(CC) {
            (0, jC.f)(this, iC, CC, "f")
          }
          get specularRoughnessAnisotropyTexture() {
            return (0, jC.d)(this, XC, "f")
          }
          set specularRoughnessAnisotropyTexture(CC) {
            (0, jC.f)(this, XC, CC, "f")
          }
          get specularIor() {
            return (0, jC.d)(this, RC, "f")
          }
          set specularIor(CC) {
            (0, jC.f)(this, RC, CC, "f")
          }
          get transmissionWeight() {
            return (0, jC.d)(this, EC, "f")
          }
          set transmissionWeight(CC) {
            (0, jC.f)(this, EC, CC, "f")
          }
          get transmissionWeightTexture() {
            return (0, jC.d)(this, xC, "f")
          }
          set transmissionWeightTexture(CC) {
            (0, jC.f)(this, xC, CC, "f")
          }
          get transmissionColor() {
            return (0, jC.d)(this, nC, "f")
          }
          set transmissionColor(CC) {
            (0, jC.f)(this, nC, CC, "f")
          }
          get transmissionColorTexture() {
            return (0, jC.d)(this, wC, "f")
          }
          set transmissionColorTexture(CC) {
            (0, jC.f)(this, wC, CC, "f")
          }
          get transmissionDepth() {
            return (0, jC.d)(this, uC, "f")
          }
          set transmissionDepth(CC) {
            (0, jC.f)(this, uC, CC, "f")
          }
          get transmissionDepthTexture() {
            return (0, jC.d)(this, UC, "f")
          }
          set transmissionDepthTexture(CC) {
            (0, jC.f)(this, UC, CC, "f")
          }
          get transmissionScatter() {
            return (0, jC.d)(this, TC, "f")
          }
          set transmissionScatter(CC) {
            (0, jC.f)(this, TC, CC, "f")
          }
          get transmissionScatterTexture() {
            return (0, jC.d)(this, dC, "f")
          }
          set transmissionScatterTexture(CC) {
            (0, jC.f)(this, dC, CC, "f")
          }
          get transmissionScatterAnisotropy() {
            return (0, jC.d)(this, MC, "f")
          }
          set transmissionScatterAnisotropy(CC) {
            (0, jC.f)(this, MC, CC, "f")
          }
          get transmissionDispersionScale() {
            return (0, jC.d)(this, qC, "f")
          }
          set transmissionDispersionScale(CC) {
            (0, jC.f)(this, qC, CC, "f")
          }
          get transmissionDispersionScaleTexture() {
            return (0, jC.d)(this, JC, "f")
          }
          set transmissionDispersionScaleTexture(CC) {
            (0, jC.f)(this, JC, CC, "f")
          }
          get transmissionDispersionAbbeNumber() {
            return (0, jC.d)(this, OC, "f")
          }
          set transmissionDispersionAbbeNumber(CC) {
            (0, jC.f)(this, OC, CC, "f")
          }
          get subsurfaceWeight() {
            return (0, jC.d)(this, VC, "f")
          }
          set subsurfaceWeight(CC) {
            (0, jC.f)(this, VC, CC, "f")
          }
          get subsurfaceWeightTexture() {
            return (0, jC.d)(this, HC, "f")
          }
          set subsurfaceWeightTexture(CC) {
            (0, jC.f)(this, HC, CC, "f")
          }
          get subsurfaceColor() {
            return (0, jC.d)(this, fC, "f")
          }
          set subsurfaceColor(CC) {
            (0, jC.f)(this, fC, CC, "f")
          }
          get subsurfaceColorTexture() {
            return (0, jC.d)(this, gC, "f")
          }
          set subsurfaceColorTexture(CC) {
            (0, jC.f)(this, gC, CC, "f")
          }
          get subsurfaceRadius() {
            return (0, jC.d)(this, pC, "f")
          }
          set subsurfaceRadius(CC) {
            (0, jC.f)(this, pC, CC, "f")
          }
          get subsurfaceRadiusScale() {
            return (0, jC.d)(this, CD, "f")
          }
          set subsurfaceRadiusScale(CC) {
            (0, jC.f)(this, CD, CC, "f")
          }
          get subsurfaceRadiusScaleTexture() {
            return (0, jC.d)(this, DD, "f")
          }
          set subsurfaceRadiusScaleTexture(CC) {
            (0, jC.f)(this, DD, CC, "f")
          }
          get subsurfaceScatterAnisotropy() {
            return (0, jC.d)(this, lD, "f")
          }
          set subsurfaceScatterAnisotropy(CC) {
            (0, jC.f)(this, lD, CC, "f")
          }
          get coatWeight() {
            return (0, jC.d)(this, oD, "f")
          }
          set coatWeight(CC) {
            (0, jC.f)(this, oD, CC, "f")
          }
          get coatWeightTexture() {
            return (0, jC.d)(this, aD, "f")
          }
          set coatWeightTexture(CC) {
            (0, jC.f)(this, aD, CC, "f")
          }
          get coatColor() {
            return (0, jC.d)(this, PD, "f")
          }
          set coatColor(CC) {
            (0, jC.f)(this, PD, CC, "f")
          }
          get coatColorTexture() {
            return (0, jC.d)(this, AD, "f")
          }
          set coatColorTexture(CC) {
            (0, jC.f)(this, AD, CC, "f")
          }
          get coatRoughness() {
            return (0, jC.d)(this, KD, "f")
          }
          set coatRoughness(CC) {
            (0, jC.f)(this, KD, CC, "f")
          }
          get coatRoughnessTexture() {
            return (0, jC.d)(this, LD, "f")
          }
          set coatRoughnessTexture(CC) {
            (0, jC.f)(this, LD, CC, "f")
          }
          get coatRoughnessAnisotropy() {
            return (0, jC.d)(this, vD, "f")
          }
          set coatRoughnessAnisotropy(CC) {
            (0, jC.f)(this, vD, CC, "f")
          }
          get coatRoughnessAnisotropyTexture() {
            return (0, jC.d)(this, QD, "f")
          }
          set coatRoughnessAnisotropyTexture(CC) {
            (0, jC.f)(this, QD, CC, "f")
          }
          get coatIor() {
            return (0, jC.d)(this, rD, "f")
          }
          set coatIor(CC) {
            (0, jC.f)(this, rD, CC, "f")
          }
          get coatDarkening() {
            return (0, jC.d)(this, yD, "f")
          }
          set coatDarkening(CC) {
            (0, jC.f)(this, yD, CC, "f")
          }
          get coatDarkeningTexture() {
            return (0, jC.d)(this, iD, "f")
          }
          set coatDarkeningTexture(CC) {
            (0, jC.f)(this, iD, CC, "f")
          }
          get fuzzWeight() {
            return (0, jC.d)(this, XD, "f")
          }
          set fuzzWeight(CC) {
            (0, jC.f)(this, XD, CC, "f")
          }
          get fuzzWeightTexture() {
            return (0, jC.d)(this, RD, "f")
          }
          set fuzzWeightTexture(CC) {
            (0, jC.f)(this, RD, CC, "f")
          }
          get fuzzColor() {
            return (0, jC.d)(this, ED, "f")
          }
          set fuzzColor(CC) {
            (0, jC.f)(this, ED, CC, "f")
          }
          get fuzzColorTexture() {
            return (0, jC.d)(this, xD, "f")
          }
          set fuzzColorTexture(CC) {
            (0, jC.f)(this, xD, CC, "f")
          }
          get fuzzRoughness() {
            return (0, jC.d)(this, nD, "f")
          }
          set fuzzRoughness(CC) {
            (0, jC.f)(this, nD, CC, "f")
          }
          get fuzzRoughnessTexture() {
            return (0, jC.d)(this, jD, "f")
          }
          set fuzzRoughnessTexture(CC) {
            (0, jC.f)(this, jD, CC, "f")
          }
          get geometryThinWalled() {
            return (0, jC.d)(this, SD, "f")
          }
          set geometryThinWalled(CC) {
            (0, jC.f)(this, SD, CC, "f")
          }
          get geometryNormalTexture() {
            return (0, jC.d)(this, BD, "f")
          }
          set geometryNormalTexture(CC) {
            (0, jC.f)(this, BD, CC, "f")
          }
          get geometryTangent() {
            return (0, jC.d)(this, sD, "f")
          }
          set geometryTangent(CC) {
            (0, jC.f)(this, sD, CC, "f")
          }
          get geometryTangentAngle() {
            return Math.atan2(this.geometryTangent.y, this.geometryTangent.x)
          }
          set geometryTangentAngle(CC) {
            this.geometryTangent = new tC.i(Math.cos(CC), Math.sin(CC))
          }
          get geometryTangentTexture() {
            return (0, jC.d)(this, ZD, "f")
          }
          set geometryTangentTexture(CC) {
            (0, jC.f)(this, ZD, CC, "f")
          }
          get geometryCoatNormalTexture() {
            return (0, jC.d)(this, UD, "f")
          }
          set geometryCoatNormalTexture(CC) {
            (0, jC.f)(this, UD, CC, "f")
          }
          get geometryCoatTangent() {
            return (0, jC.d)(this, TD, "f")
          }
          set geometryCoatTangent(CC) {
            (0, jC.f)(this, TD, CC, "f")
          }
          get geometryCoatTangentAngle() {
            return Math.atan2(this.geometryCoatTangent.y, this.geometryCoatTangent.x)
          }
          set geometryCoatTangentAngle(CC) {
            this.geometryCoatTangent = new tC.i(Math.cos(CC), Math.sin(CC))
          }
          get geometryCoatTangentTexture() {
            return (0, jC.d)(this, dD, "f")
          }
          set geometryCoatTangentTexture(CC) {
            (0, jC.f)(this, dD, CC, "f")
          }
          get geometryOpacity() {
            return (0, jC.d)(this, MD, "f")
          }
          set geometryOpacity(CC) {
            (0, jC.f)(this, MD, CC, "f")
          }
          get geometryOpacityTexture() {
            return (0, jC.d)(this, ID, "f")
          }
          set geometryOpacityTexture(CC) {
            (0, jC.f)(this, ID, CC, "f")
          }
          get geometryThickness() {
            return (0, jC.d)(this, eD, "f")
          }
          set geometryThickness(CC) {
            (0, jC.f)(this, eD, CC, "f")
          }
          get geometryThicknessTexture() {
            return (0, jC.d)(this, qD, "f")
          }
          set geometryThicknessTexture(CC) {
            (0, jC.f)(this, qD, CC, "f")
          }
          get emissionLuminance() {
            return (0, jC.d)(this, tD, "f")
          }
          set emissionLuminance(CC) {
            (0, jC.f)(this, tD, CC, "f")
          }
          get emissionColor() {
            return (0, jC.d)(this, FD, "f")
          }
          set emissionColor(CC) {
            (0, jC.f)(this, FD, CC, "f")
          }
          get emissionColorTexture() {
            return (0, jC.d)(this, OD, "f")
          }
          set emissionColorTexture(CC) {
            (0, jC.f)(this, OD, CC, "f")
          }
          get thinFilmWeight() {
            return (0, jC.d)(this, HD, "f")
          }
          set thinFilmWeight(CC) {
            (0, jC.f)(this, HD, CC, "f")
          }
          get thinFilmWeightTexture() {
            return (0, jC.d)(this, GD, "f")
          }
          set thinFilmWeightTexture(CC) {
            (0, jC.f)(this, GD, CC, "f")
          }
          get thinFilmThickness() {
            return (0, jC.d)(this, gD, "f")
          }
          set thinFilmThickness(CC) {
            (0, jC.f)(this, gD, CC, "f")
          }
          get thinFilmThicknessMin() {
            return (0, jC.d)(this, ND, "f")
          }
          set thinFilmThicknessMin(CC) {
            (0, jC.f)(this, ND, CC, "f")
          }
          get thinFilmThicknessTexture() {
            return (0, jC.d)(this, pD, "f")
          }
          set thinFilmThicknessTexture(CC) {
            (0, jC.f)(this, pD, CC, "f")
          }
          get thinFilmIor() {
            return (0, jC.d)(this, Cl, "f")
          }
          set thinFilmIor(CC) {
            (0, jC.f)(this, Cl, CC, "f")
          }
          get ambientOcclusionTexture() {
            return (0, jC.d)(this, Dl, "f")
          }
          set ambientOcclusionTexture(CC) {
            (0, jC.f)(this, Dl, CC, "f")
          }
          get sssQuality() {
            return this._sssQuality
          }
          set sssQuality(CC) {
            this._sssQuality !== CC && (this._sssQuality = CC, this.RoC(1))
          }
          get sssIrradianceTexture() {
            return this._sssIrradianceTexture
          }
          set sssIrradianceTexture(CC) {
            this._sssIrradianceTexture !== CC && (this._sssIrradianceTexture = CC, this._markAllSubMeshesAsTexturesDirty())
          }
          get sssDepthTexture() {
            return this._sssDepthTexture
          }
          set sssDepthTexture(CC) {
            this._sssDepthTexture !== CC && (this._sssDepthTexture = CC, this._markAllSubMeshesAsTexturesDirty())
          }
          get directIntensity() {
            return (0, jC.d)(this, ll, "f")
          }
          set directIntensity(CC) {
            (0, jC.f)(this, ll, CC, "f")
          }
          get environmentIntensity() {
            return (0, jC.d)(this, ol, "f")
          }
          set environmentIntensity(CC) {
            (0, jC.f)(this, ol, CC, "f")
          }
          get useSpecularWeightFromTextureAlpha() {
            return (0, jC.d)(this, al, "f")
          }
          set useSpecularWeightFromTextureAlpha(CC) {
            (0, jC.f)(this, al, CC, "f")
          }
          get forceAlphaTest() {
            return (0, jC.d)(this, Pl, "f")
          }
          set forceAlphaTest(CC) {
            (0, jC.f)(this, Pl, CC, "f")
          }
          get alphaCutOff() {
            return (0, jC.d)(this, Al, "f")
          }
          set alphaCutOff(CC) {
            (0, jC.f)(this, Al, CC, "f")
          }
          get useAmbientOcclusionFromMetallicTextureRed() {
            return (0, jC.d)(this, Kl, "f")
          }
          set useAmbientOcclusionFromMetallicTextureRed(CC) {
            (0, jC.f)(this, Kl, CC, "f")
          }
          get useAmbientInGrayScale() {
            return (0, jC.d)(this, Ll, "f")
          }
          set useAmbientInGrayScale(CC) {
            (0, jC.f)(this, Ll, CC, "f")
          }
          get hasTransparency() {
            return this.subsurfaceWeight > 0 || this.transmissionWeight > 0
          }
          get hasScattering() {
            return this.transmissionWeight > 0 && this.transmissionDepth > 0 && !this.transmissionScatter.equals(mC.e.BlackReadOnly) || this.subsurfaceWeight > 0
          }
          get usePhysicalLightFalloff() {
            return this._lightFalloff === PC.b.LIGHTFALLOFF_PHYSICAL
          }
          set usePhysicalLightFalloff(CC) {
            CC !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = CC ? PC.b.LIGHTFALLOFF_PHYSICAL : PC.b.LIGHTFALLOFF_STANDARD)
          }
          get useGLTFLightFalloff() {
            return this._lightFalloff === PC.b.LIGHTFALLOFF_GLTF
          }
          set useGLTFLightFalloff(CC) {
            CC !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = CC ? PC.b.LIGHTFALLOFF_GLTF : PC.b.LIGHTFALLOFF_STANDARD)
          }
          get useObjectSpaceNormalMap() {
            return (0, jC.d)(this, vl, "f")
          }
          set useObjectSpaceNormalMap(CC) {
            (0, jC.f)(this, vl, CC, "f")
          }
          get useParallax() {
            return (0, jC.d)(this, bl, "f")
          }
          set useParallax(CC) {
            (0, jC.f)(this, bl, CC, "f")
          }
          get useParallaxOcclusion() {
            return (0, jC.d)(this, cl, "f")
          }
          set useParallaxOcclusion(CC) {
            (0, jC.f)(this, cl, CC, "f")
          }
          get parallaxScaleBias() {
            return (0, jC.d)(this, hl, "f")
          }
          set parallaxScaleBias(CC) {
            (0, jC.f)(this, hl, CC, "f")
          }
          get disableLighting() {
            return (0, jC.d)(this, kl, "f")
          }
          set disableLighting(CC) {
            (0, jC.f)(this, kl, CC, "f")
          }
          get forceIrradianceInFragment() {
            return (0, jC.d)(this, Ql, "f")
          }
          set forceIrradianceInFragment(CC) {
            (0, jC.f)(this, Ql, CC, "f")
          }
          get maxSimultaneousLights() {
            return (0, jC.d)(this, rl, "f")
          }
          set maxSimultaneousLights(CC) {
            (0, jC.f)(this, rl, CC, "f")
          }
          get invertNormalMapX() {
            return (0, jC.d)(this, yl, "f")
          }
          set invertNormalMapX(CC) {
            (0, jC.f)(this, yl, CC, "f")
          }
          get invertNormalMapY() {
            return (0, jC.d)(this, il, "f")
          }
          set invertNormalMapY(CC) {
            (0, jC.f)(this, il, CC, "f")
          }
          get twoSidedLighting() {
            return (0, jC.d)(this, Xl, "f")
          }
          set twoSidedLighting(CC) {
            (0, jC.f)(this, Xl, CC, "f")
          }
          get useAlphaFresnel() {
            return (0, jC.d)(this, Rl, "f")
          }
          set useAlphaFresnel(CC) {
            (0, jC.f)(this, Rl, CC, "f")
          }
          get useLinearAlphaFresnel() {
            return (0, jC.d)(this, El, "f")
          }
          set useLinearAlphaFresnel(CC) {
            (0, jC.f)(this, El, CC, "f")
          }
          get environmentBRDFTexture() {
            return (0, jC.d)(this, xl, "f")
          }
          set environmentBRDFTexture(CC) {
            (0, jC.f)(this, xl, CC, "f")
          }
          get forceNormalForward() {
            return (0, jC.d)(this, nl, "f")
          }
          set forceNormalForward(CC) {
            (0, jC.f)(this, nl, CC, "f")
          }
          get enableSpecularAntiAliasing() {
            return (0, jC.d)(this, wl, "f")
          }
          set enableSpecularAntiAliasing(CC) {
            (0, jC.f)(this, wl, CC, "f")
          }
          get useHorizonOcclusion() {
            return (0, jC.d)(this, ul, "f")
          }
          set useHorizonOcclusion(CC) {
            (0, jC.f)(this, ul, CC, "f")
          }
          get useRadianceOcclusion() {
            return (0, jC.d)(this, jl, "f")
          }
          set useRadianceOcclusion(CC) {
            (0, jC.f)(this, jl, CC, "f")
          }
          get unlit() {
            return (0, jC.d)(this, Sl, "f")
          }
          set unlit(CC) {
            (0, jC.f)(this, Sl, CC, "f")
          }
          get applyDecalMapAfterDetailMap() {
            return (0, jC.d)(this, Bl, "f")
          }
          set applyDecalMapAfterDetailMap(CC) {
            (0, jC.f)(this, Bl, CC, "f")
          }
          get backgroundRefractionTexture() {
            return this._backgroundRefractionTexture
          }
          set backgroundRefractionTexture(CC) {
            this._backgroundRefractionTexture = CC, this._markAllSubMeshesAsTexturesDirty()
          }
          get refractionHighQualityBlur() {
            return this._refractionHighQualityBlur
          }
          set refractionHighQualityBlur(CC) {
            this._refractionHighQualityBlur !== CC && (this._refractionHighQualityBlur = CC, this.RoC(1))
          }
          get realTimeFiltering() {
            return this._realTimeFiltering
          }
          set realTimeFiltering(CC) {
            this._realTimeFiltering = CC, this.RoC(1)
          }
          get realTimeFilteringQuality() {
            return this._realTimeFilteringQuality
          }
          set realTimeFilteringQuality(CC) {
            this._realTimeFilteringQuality = CC, this.RoC(1)
          }
          get fuzzSampleNumber() {
            return this._fuzzSampleNumber
          }
          set fuzzSampleNumber(CC) {
            this._fuzzSampleNumber = CC, this.RoC(1)
          }
          get canRenderToMRT() {
            return !0
          }
          get debugMode() {
            return (0, jC.d)(this, sl, "f")
          }
          set debugMode(CC) {
            (0, jC.f)(this, sl, CC, "f")
          }
          constructor(lC, SC) {
            super(lC, SC, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || CC.ForceGLSL), DC.set(this, ((0, jC.k)(this, Ma), (0, jC.k)(this, Ia, void 0))), this._baseWeight = ((0, jC.k)(this, ea), new mD("base_weight", 1, "vBaseWeight", 1)), oC.set(this, (0, jC.k)(this, qa, void 0)), this._baseWeightTexture = ((0, jC.k)(this, ta), new fD("base_weight", "baseWeight", "BASE_WEIGHT")), aC.set(this, (0, jC.k)(this, Fa, void 0)), this._baseColor = ((0, jC.k)(this, Ja), new mD("base_color", mC.e.White(), "vBaseColor", 4)), AC.set(this, (0, jC.k)(this, Oa, void 0)), this._baseColorTexture = ((0, jC.k)(this, Va), new fD("base_color", "baseColor", "BASE_COLOR")), KC.set(this, (0, jC.k)(this, Ha, void 0)), this._baseDiffuseRoughness = ((0, jC.k)(this, Wa), new mD("base_diffuse_roughness", 0, "vBaseDiffuseRoughness", 1)), LC.set(this, (0, jC.k)(this, ma, void 0)), this._baseDiffuseRoughnessTexture = ((0, jC.k)(this, fa), new fD("base_diffuse_roughness", "baseDiffuseRoughness", "BASE_DIFFUSE_ROUGHNESS")), vC.set(this, (0, jC.k)(this, Ga, void 0)), this._baseMetalness = ((0, jC.k)(this, ga), new mD("base_metalness", 0, "vReflectanceInfo", 4, 0)), bC.set(this, (0, jC.k)(this, za, void 0)), this._baseMetalnessTexture = ((0, jC.k)(this, Ya), new fD("base_metalness", "baseMetalness", "BASE_METALNESS")), cC.set(this, (0, jC.k)(this, Na, void 0)), this._specularWeight = ((0, jC.k)(this, pa), new mD("specular_weight", 1, "vReflectanceInfo", 4, 3)), hC.set(this, (0, jC.k)(this, CP, void 0)), this._specularWeightTexture = ((0, jC.k)(this, DP), new fD("specular_weight", "specularWeight", "SPECULAR_WEIGHT")), kC.set(this, (0, jC.k)(this, lP, void 0)), this._specularColor = ((0, jC.k)(this, oP), new mD("specular_color", mC.e.White(), "vSpecularColor", 4)), QC.set(this, (0, jC.k)(this, aP, void 0)), this._specularColorTexture = ((0, jC.k)(this, PP), new fD("specular_color", "specularColor", "SPECULAR_COLOR")), rC.set(this, (0, jC.k)(this, AP, void 0)), this._specularRoughness = ((0, jC.k)(this, KP), new mD("specular_roughness", .3, "vReflectanceInfo", 4, 1)), yC.set(this, (0, jC.k)(this, LP, void 0)), this._specularRoughnessTexture = ((0, jC.k)(this, vP), new fD("specular_roughness", "specularRoughness", "SPECULAR_ROUGHNESS")), iC.set(this, (0, jC.k)(this, bP, void 0)), this._specularRoughnessAnisotropy = ((0, jC.k)(this, cP), new mD("specular_roughness_anisotropy", 0, "vSpecularAnisotropy", 3, 2)), XC.set(this, (0, jC.k)(this, hP, void 0)), this._specularRoughnessAnisotropyTexture = ((0, jC.k)(this, kP), new fD("specular_roughness_anisotropy", "specularRoughnessAnisotropy", "SPECULAR_ROUGHNESS_ANISOTROPY")), RC.set(this, (0, jC.k)(this, QP, void 0)), this._specularIor = ((0, jC.k)(this, rP), new mD("specular_ior", 1.5, "vReflectanceInfo", 4, 2)), EC.set(this, (0, jC.k)(this, yP, void 0)), this._transmissionWeight = ((0, jC.k)(this, iP), new mD("transmission_weight", 0, "vTransmissionWeight", 1)), xC.set(this, (0, jC.k)(this, XP, void 0)), this._transmissionWeightTexture = ((0, jC.k)(this, RP), new fD("transmission_weight", "transmissionWeight", "TRANSMISSION_WEIGHT")), nC.set(this, (0, jC.k)(this, EP, void 0)), this._transmissionColor = ((0, jC.k)(this, xP), new mD("transmission_color", mC.e.White(), "vTransmissionColor", 3, 0)), wC.set(this, (0, jC.k)(this, nP, void 0)), this._transmissionColorTexture = ((0, jC.k)(this, wP), new fD("transmission_color", "transmissionColor", "TRANSMISSION_COLOR")), uC.set(this, (0, jC.k)(this, uP, void 0)), this._transmissionDepth = ((0, jC.k)(this, jP), new mD("transmission_depth", 0, "vTransmissionDepth", 1, 0)), UC.set(this, (0, jC.k)(this, SP, void 0)), this._transmissionDepthTexture = ((0, jC.k)(this, BP), new fD("transmission_depth", "transmissionDepth", "TRANSMISSION_DEPTH")), TC.set(this, (0, jC.k)(this, sP, void 0)), this._transmissionScatter = ((0, jC.k)(this, ZP), new mD("transmission_scatter", mC.e.Black(), "vTransmissionScatter", 3, 0)), dC.set(this, (0, jC.k)(this, UP, void 0)), this._transmissionScatterTexture = ((0, jC.k)(this, TP), new fD("transmission_scatter", "transmissionScatter", "TRANSMISSION_SCATTER")), MC.set(this, (0, jC.k)(this, dP, void 0)), this._transmissionScatterAnisotropy = ((0, jC.k)(this, MP), new mD("transmission_scatter_anisotropy", 0, "vTransmissionScatterAnisotropy", 1, 0)), qC.set(this, (0, jC.k)(this, IP, void 0)), this._transmissionDispersionScale = ((0, jC.k)(this, eP), new mD("transmission_dispersion_scale", 0, "vTransmissionDispersionScale", 1, 0)), JC.set(this, (0, jC.k)(this, qP, void 0)), this._transmissionDispersionScaleTexture = ((0, jC.k)(this, tP), new fD("transmission_dispersion_scale", "transmissionDispersionScale", "TRANSMISSION_DISPERSION_SCALE")), OC.set(this, (0, jC.k)(this, FP, void 0)), this._transmissionDispersionAbbeNumber = ((0, jC.k)(this, JP), new mD("transmission_dispersion_abbe_number", 20, "vTransmissionDispersionAbbeNumber", 1, 0)), VC.set(this, (0, jC.k)(this, OP, void 0)), this._subsurfaceWeight = ((0, jC.k)(this, VP), new mD("subsurface_weight", 0, "vSubsurfaceWeight", 1, 0, "SUBSURFACE_SLAB")), HC.set(this, (0, jC.k)(this, HP, void 0)), this._subsurfaceWeightTexture = ((0, jC.k)(this, WP), new fD("subsurface_weight", "subsurfaceWeight", "SUBSURFACE_WEIGHT")), fC.set(this, (0, jC.k)(this, mP, void 0)), this._subsurfaceColor = ((0, jC.k)(this, fP), new mD("subsurface_color", new mC.e(.8, .8, .8), "vSubsurfaceColor", 3, 0, "SUBSURFACE_SLAB")), gC.set(this, (0, jC.k)(this, GP, void 0)), this._subsurfaceColorTexture = ((0, jC.k)(this, gP), new fD("subsurface_color", "subsurfaceColor", "SUBSURFACE_COLOR")), pC.set(this, (0, jC.k)(this, zP, void 0)), this._subsurfaceRadius = ((0, jC.k)(this, YP), new mD("subsurface_radius", .1, "vSubsurfaceRadius", 1, 0, "SUBSURFACE_SLAB")), CD.set(this, (0, jC.k)(this, NP, void 0)), this._subsurfaceRadiusScale = ((0, jC.k)(this, pP), new mD("subsurface_radius_scale", new mC.e(1, .5, .25), "vSubsurfaceRadiusScale", 3, 0, "SUBSURFACE_SLAB")), DD.set(this, (0, jC.k)(this, CA, void 0)), this._subsurfaceRadiusScaleTexture = ((0, jC.k)(this, DA), new fD("subsurface_radius_scale", "subsurfaceRadiusScale", "SUBSURFACE_RADIUS_SCALE")), lD.set(this, (0, jC.k)(this, lA, void 0)), this._subsurfaceScatterAnisotropy = ((0, jC.k)(this, oA), new mD("subsurface_scatter_anisotropy", 0, "vSubsurfaceScatterAnisotropy", 1, 0, "SUBSURFACE_SLAB")), oD.set(this, (0, jC.k)(this, aA, void 0)), this._coatWeight = ((0, jC.k)(this, PA), new mD("coat_weight", 0, "vCoatWeight", 1, 0)), aD.set(this, (0, jC.k)(this, AA, void 0)), this._coatWeightTexture = ((0, jC.k)(this, KA), new fD("coat_weight", "coatWeight", "COAT_WEIGHT")), PD.set(this, (0, jC.k)(this, LA, void 0)), this._coatColor = ((0, jC.k)(this, vA), new mD("coat_color", mC.e.White(), "vCoatColor", 3, 0)), AD.set(this, (0, jC.k)(this, bA, void 0)), this._coatColorTexture = ((0, jC.k)(this, cA), new fD("coat_color", "coatColor", "COAT_COLOR")), KD.set(this, (0, jC.k)(this, hA, void 0)), this._coatRoughness = ((0, jC.k)(this, kA), new mD("coat_roughness", 0, "vCoatRoughness", 1, 0)), LD.set(this, (0, jC.k)(this, QA, void 0)), this._coatRoughnessTexture = ((0, jC.k)(this, rA), new fD("coat_roughness", "coatRoughness", "COAT_ROUGHNESS")), vD.set(this, (0, jC.k)(this, yA, void 0)), this._coatRoughnessAnisotropy = ((0, jC.k)(this, iA), new mD("coat_roughness_anisotropy", 0, "vCoatRoughnessAnisotropy", 1)), QD.set(this, (0, jC.k)(this, XA, void 0)), this._coatRoughnessAnisotropyTexture = ((0, jC.k)(this, RA), new fD("coat_roughness_anisotropy", "coatRoughnessAnisotropy", "COAT_ROUGHNESS_ANISOTROPY")), rD.set(this, (0, jC.k)(this, EA, void 0)), this._coatIor = ((0, jC.k)(this, xA), new mD("coat_ior", 1.5, "vCoatIor", 1, 0)), yD.set(this, (0, jC.k)(this, nA, void 0)), this._coatDarkening = ((0, jC.k)(this, wA), new mD("coat_darkening", 1, "vCoatDarkening", 1, 0)), iD.set(this, (0, jC.k)(this, uA, void 0)), this._coatDarkeningTexture = ((0, jC.k)(this, jA), new fD("coat_darkening", "coatDarkening", "COAT_DARKENING")), this.useCoatRoughnessFromWeightTexture = !1, XD.set(this, (0, jC.k)(this, SA, void 0)), this._fuzzWeight = ((0, jC.k)(this, BA), new mD("fuzz_weight", 0, "vFuzzWeight", 1, 0)), RD.set(this, (0, jC.k)(this, sA, void 0)), this._fuzzWeightTexture = ((0, jC.k)(this, ZA), new fD("fuzz_weight", "fuzzWeight", "FUZZ_WEIGHT")), ED.set(this, (0, jC.k)(this, UA, void 0)), this._fuzzColor = ((0, jC.k)(this, TA), new mD("fuzz_color", mC.e.White(), "vFuzzColor", 3, 0)), xD.set(this, (0, jC.k)(this, dA, void 0)), this._fuzzColorTexture = ((0, jC.k)(this, MA), new fD("fuzz_color", "fuzzColor", "FUZZ_COLOR")), nD.set(this, (0, jC.k)(this, IA, void 0)), this._fuzzRoughness = ((0, jC.k)(this, eA), new mD("fuzz_roughness", .5, "vFuzzRoughness", 1, 0)), jD.set(this, (0, jC.k)(this, qA, void 0)), this._fuzzRoughnessTexture = ((0, jC.k)(this, tA), new fD("fuzz_roughness", "fuzzRoughness", "FUZZ_ROUGHNESS")), SD.set(this, (0, jC.k)(this, FA, void 0)), this._geometryThinWalled = ((0, jC.k)(this, JA), new mD("geometry_thin_walled", 0, "vGeometryThinWalled", 1, 0)), BD.set(this, (0, jC.k)(this, OA, void 0)), this._geometryNormalTexture = ((0, jC.k)(this, VA), new fD("geometry_normal", "geometryNormal", "GEOMETRY_NORMAL")), sD.set(this, (0, jC.k)(this, HA, void 0)), this._geometryTangent = ((0, jC.k)(this, WA), new mD("geometry_tangent", new tC.i(1, 0), "vSpecularAnisotropy", 3, 0)), ZD.set(this, (0, jC.k)(this, mA, void 0)), this._geometryTangentTexture = ((0, jC.k)(this, fA), new fD("geometry_tangent", "geometryTangent", "GEOMETRY_TANGENT")), UD.set(this, (0, jC.k)(this, GA, void 0)), this._geometryCoatNormalTexture = ((0, jC.k)(this, gA), new fD("geometry_coat_normal", "geometryCoatNormal", "GEOMETRY_COAT_NORMAL")), TD.set(this, (0, jC.k)(this, zA, void 0)), this._geometryCoatTangent = ((0, jC.k)(this, YA), new mD("geometry_coat_tangent", new tC.i(1, 0), "vGeometryCoatTangent", 2, 0)), dD.set(this, (0, jC.k)(this, NA, void 0)), this._geometryCoatTangentTexture = ((0, jC.k)(this, pA), new fD("geometry_coat_tangent", "geometryCoatTangent", "GEOMETRY_COAT_TANGENT")), MD.set(this, (0, jC.k)(this, CK, void 0)), this._geometryOpacity = ((0, jC.k)(this, DK), new mD("geometry_opacity", 1, "vBaseColor", 4, 3)), ID.set(this, (0, jC.k)(this, lK, void 0)), this._geometryOpacityTexture = ((0, jC.k)(this, oK), new fD("geometry_opacity", "geometryOpacity", "GEOMETRY_OPACITY")), eD.set(this, (0, jC.k)(this, aK, void 0)), this._geometryThickness = ((0, jC.k)(this, PK), new mD("geometry_thickness", 0, "vGeometryThickness", 1, 0)), qD.set(this, (0, jC.k)(this, AK, void 0)), this._geometryThicknessTexture = ((0, jC.k)(this, KK), new fD("geometry_thickness", "geometryThickness", "GEOMETRY_THICKNESS")), tD.set(this, (0, jC.k)(this, LK, void 0)), this._emissionLuminance = ((0, jC.k)(this, vK), new mD("emission_luminance", 1, "vLightingIntensity", 4, 1)), FD.set(this, (0, jC.k)(this, bK, void 0)), this._emissionColor = ((0, jC.k)(this, cK), new mD("emission_color", mC.e.Black(), "vEmissionColor", 3)), OD.set(this, (0, jC.k)(this, hK, void 0)), this._emissionColorTexture = ((0, jC.k)(this, kK), new fD("emission_color", "emissionColor", "EMISSION_COLOR")), HD.set(this, (0, jC.k)(this, QK, void 0)), this._thinFilmWeight = ((0, jC.k)(this, rK), new mD("thin_film_weight", 0, "vThinFilmWeight", 1, 0)), GD.set(this, (0, jC.k)(this, yK, void 0)), this._thinFilmWeightTexture = ((0, jC.k)(this, iK), new fD("thin_film_weight", "thinFilmWeight", "THIN_FILM_WEIGHT")), gD.set(this, (0, jC.k)(this, XK, void 0)), this._thinFilmThickness = ((0, jC.k)(this, RK), new mD("thin_film_thickness", .5, "vThinFilmThickness", 2, 0)), ND.set(this, (0, jC.k)(this, EK, void 0)), this._thinFilmThicknessMin = ((0, jC.k)(this, xK), new mD("thin_film_thickness_min", 0, "vThinFilmThickness", 2, 1)), pD.set(this, (0, jC.k)(this, nK, void 0)), this._thinFilmThicknessTexture = ((0, jC.k)(this, wK), new fD("thin_film_thickness", "thinFilmThickness", "THIN_FILM_THICKNESS")), Cl.set(this, (0, jC.k)(this, uK, void 0)), this._thinFilmIor = ((0, jC.k)(this, jK), new mD("thin_film_ior", 1.4, "vThinFilmIor", 1, 0)), Dl.set(this, (0, jC.k)(this, SK, void 0)), this._ambientOcclusionTexture = ((0, jC.k)(this, BK), new fD("ambient_occlusion", "ambientOcclusion", "AMBIENT_OCCLUSION")), this._sssQuality = CC.SSS_QUALITY_MEDIUM, this._sssIrradianceTexture = null, this._sssDepthTexture = null, this._uniformsList = {}, this._uniformsArray = [], this._samplersList = {}, this._samplerDefines = {}, ll.set(this, (0, jC.k)(this, sK, 1)), ol.set(this, ((0, jC.k)(this, ZK), (0, jC.k)(this, UK, 1))), al.set(this, ((0, jC.k)(this, TK), (0, jC.k)(this, dK, !1))), Pl.set(this, ((0, jC.k)(this, MK), (0, jC.k)(this, IK, !1))), Al.set(this, ((0, jC.k)(this, eK), (0, jC.k)(this, qK, .4))), Kl.set(this, ((0, jC.k)(this, tK), (0, jC.k)(this, FK, !1))), Ll.set(this, ((0, jC.k)(this, JK), (0, jC.k)(this, OK, !1))), vl.set(this, ((0, jC.k)(this, VK), (0, jC.k)(this, HK, !1))), bl.set(this, ((0, jC.k)(this, WK), (0, jC.k)(this, mK, !1))), cl.set(this, ((0, jC.k)(this, fK), (0, jC.k)(this, GK, !1))), hl.set(this, ((0, jC.k)(this, gK), (0, jC.k)(this, zK, .05))), kl.set(this, ((0, jC.k)(this, YK), (0, jC.k)(this, NK, !1))), Ql.set(this, ((0, jC.k)(this, pK), (0, jC.k)(this, CL, !1))), rl.set(this, ((0, jC.k)(this, DL), (0, jC.k)(this, lL, 4))), yl.set(this, ((0, jC.k)(this, oL), (0, jC.k)(this, aL, !1))), il.set(this, ((0, jC.k)(this, PL), (0, jC.k)(this, AL, !1))), Xl.set(this, ((0, jC.k)(this, KL), (0, jC.k)(this, LL, !1))), Rl.set(this, ((0, jC.k)(this, vL), (0, jC.k)(this, bL, !1))), El.set(this, ((0, jC.k)(this, cL), (0, jC.k)(this, hL, !1))), xl.set(this, ((0, jC.k)(this, kL), (0, jC.k)(this, QL, null))), nl.set(this, ((0, jC.k)(this, rL), (0, jC.k)(this, yL, !1))), wl.set(this, ((0, jC.k)(this, iL), (0, jC.k)(this, XL, !1))), ul.set(this, ((0, jC.k)(this, RL), (0, jC.k)(this, EL, !0))), jl.set(this, ((0, jC.k)(this, xL), (0, jC.k)(this, nL, !0))), Sl.set(this, ((0, jC.k)(this, wL), (0, jC.k)(this, uL, !1))), Bl.set(this, ((0, jC.k)(this, jL), (0, jC.k)(this, SL, !1))), this._lightingInfos = ((0, jC.k)(this, BL), new tC.l(this.directIntensity, 1, this.environmentIntensity, 1)), this._radianceTexture = null, this._useSpecularWeightFromAlpha = !1, this._useSpecularWeightFromSpecularColorTexture = !1, this._useSpecularRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessAnisotropyFromTangentTexture = !1, this._useCoatRoughnessFromGreenChannel = !1, this._useGltfStyleAnisotropy = !1, this._useFuzzRoughnessFromTextureAlpha = !1, this._useSubsurfaceWeightFromTextureAlpha = !1, this._useHorizonOcclusion = !0, this._useRadianceOcclusion = !0, this._useAlphaFromBaseColorTexture = !1, this._useAmbientOcclusionFromMetallicTextureRed = !1, this._useRoughnessFromMetallicTextureGreen = !1, this._useMetallicFromMetallicTextureBlue = !1, this._useThinFilmThicknessFromTextureGreen = !1, this._useGeometryThicknessFromGreenChannel = !1, this._lightFalloff = PC.b.LIGHTFALLOFF_PHYSICAL, this._useObjectSpaceNormalMap = !1, this._useParallax = !1, this._useParallaxOcclusion = !1, this._parallaxScaleBias = .05, this._disableLighting = !1, this._maxSimultaneousLights = 4, this._invertNormalMapX = !1, this._invertNormalMapY = !1, this._twoSidedLighting = !1, this._alphaCutOff = .4, this._useAlphaFresnel = !1, this._useLinearAlphaFresnel = !1, this._environmentBRDFTexture = null, this._environmentFuzzBRDFTexture = null, this._backgroundRefractionTexture = null, this._refractionHighQualityBlur = !0, this._forceIrradianceInFragment = !1, this._realTimeFiltering = !1, this._realTimeFilteringQuality = 8, this._fuzzSampleNumber = 4, this._forceNormalForward = !1, this._enableSpecularAntiAliasing = !1, this._renderTargets = new sC.f(16), this._unlit = !1, this._applyDecalMapAfterDetailMap = !1, this._debugMode = 0, this._breakShaderLoadedCheck = !1, this._vertexPullingMetadata = null, sl.set(this, (0, jC.k)(this, sL, 0)), this.debugLimit = ((0, jC.k)(this, ZL), -1), this.debugFactor = 1, this._cacheHasRenderTargetTextures = !1, this._transparencyMode = PC.b.MATERIAL_OPAQUE, this.YV() && !this.YV()?.eQ().isWebGPU && this.YV().eQ().hr < 2 && BC.c.Error("OpenPBRMaterial: WebGL 2.0 or above is required for this material."), CC._noiseTextures[this.YV().uniqueId] || (CC._noiseTextures[this.YV().uniqueId] = new ZC.c(uD.j.GetAssetUrl("https://assets.babylonjs.com/core/blue_noise/blue_noise_rgb.png"), this.YV(), !1, !0, 1), this.YV().DH.addOnce((() => {
              CC._noiseTextures[this.YV().uniqueId]?.dispose(), delete CC._noiseTextures[this.YV().uniqueId]
            }))), this._attachImageProcessingConfiguration(null), this.getRenderTargetTextures = () => (this._renderTargets.reset(), zC.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget && this._renderTargets.push(this._radianceTexture), zC.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget && this._renderTargets.push(this._backgroundRefractionTexture), this._eventInfo.renderTargets = this._renderTargets, this._callbackPluginEventFillRenderTargetTextures(this._eventInfo), this._renderTargets), this._environmentBRDFTexture = eC(this.YV()), this._environmentFuzzBRDFTexture = IC(this.YV()), this.prePassConfiguration = new WC.b, this._propertyList = {};
            for (const CC of Object.getOwnPropertyNames(this)) {
              const DC = this[CC];
              DC instanceof mD && (this._propertyList[CC] = DC)
            }
            Object.keys(this._propertyList).forEach((CC => {
              const DC = this._propertyList[CC];
              let lC = this._uniformsList[DC.targetUniformName];
              lC ? lC.numComponents !== DC.targetUniformComponentNum ? BC.c.Error(`Uniform ${DC.targetUniformName} already exists of size ${lC.numComponents}, but trying to set it to ${DC.targetUniformComponentNum}.`) : lC.requiredDefine !== DC.requiredDefine && (lC.requiredDefine = void 0) : (lC = new WD(DC.targetUniformName, DC.targetUniformComponentNum), lC.requiredDefine = DC.requiredDefine, this._uniformsList[DC.targetUniformName] = lC), "" === lC.firstLinkedKey && (lC.firstLinkedKey = DC.name), lC.linkedProperties[DC.name] = DC
            })), this._uniformsArray = Object.values(this._uniformsList), this._samplersList = {};
            for (const CC of Object.getOwnPropertyNames(this)) {
              const DC = this[CC];
              DC instanceof fD && (this._samplersList[CC] = DC)
            }
            for (const CC in this._samplersList) {
              const DC = this._samplersList[CC].textureDefine;
              this._samplerDefines[DC] = {
                type: "boolean",
                default: !1
              }, this._samplerDefines[DC + "DIRECTUV"] = {
                type: "number",
                default: 0
              }, this._samplerDefines[DC + "_GAMMA"] = {
                type: "boolean",
                default: !1
              }
            }
            this._baseWeight, this._baseWeightTexture, this._baseColor, this._baseColorTexture, this._baseDiffuseRoughness, this._baseDiffuseRoughnessTexture, this._baseMetalness, this._baseMetalnessTexture, this._specularWeight, this._specularWeightTexture, this._specularColor, this._specularColorTexture, this._specularRoughness, this._specularIor, this._specularRoughnessTexture, this._specularRoughnessAnisotropy, this._specularRoughnessAnisotropyTexture, this._transmissionWeight, this._transmissionWeightTexture, this._transmissionColor, this._transmissionColorTexture, this._transmissionDepth, this._transmissionDepthTexture, this._transmissionScatter, this._transmissionScatterTexture, this._transmissionScatterAnisotropy, this._transmissionDispersionScale, this._transmissionDispersionScaleTexture, this._transmissionDispersionAbbeNumber, this._subsurfaceWeight, this._subsurfaceWeightTexture, this._subsurfaceColor, this._subsurfaceColorTexture, this._subsurfaceRadius, this._subsurfaceRadiusScale, this._subsurfaceRadiusScaleTexture, this._subsurfaceScatterAnisotropy, this._coatWeight, this._coatWeightTexture, this._coatColor, this._coatColorTexture, this._coatRoughness, this._coatRoughnessTexture, this._coatRoughnessAnisotropy, this._coatRoughnessAnisotropyTexture, this._coatIor, this._coatDarkening, this._coatDarkeningTexture, this._fuzzWeight, this._fuzzWeightTexture, this._fuzzColor, this._fuzzColorTexture, this._fuzzRoughness, this._fuzzRoughnessTexture, this._geometryThinWalled, this._geometryNormalTexture, this._geometryTangent, this._geometryTangentTexture, this._geometryCoatNormalTexture, this._geometryCoatTangent, this._geometryCoatTangentTexture, this._geometryOpacity, this._geometryOpacityTexture, this._geometryThickness, this._geometryThicknessTexture, this._thinFilmWeight, this._thinFilmWeightTexture, this._thinFilmThickness, this._thinFilmThicknessMin, this._thinFilmThicknessTexture, this._thinFilmIor, this._emissionLuminance, this._emissionColor, this._emissionColorTexture, this._ambientOcclusionTexture
          }
          get hasRenderTargetTextures() {
            return !!(zC.d.ReflectionTextureEnabled && this._radianceTexture && this._radianceTexture.isRenderTarget) || (!!(zC.d.RefractionTextureEnabled && this._backgroundRefractionTexture && this._backgroundRefractionTexture.isRenderTarget) || this._cacheHasRenderTargetTextures)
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
          set transparencyMode(CC) {
            this._transparencyMode !== CC && (this._transparencyMode = CC, this._markAllSubMeshesAsTexturesAndMiscDirty())
          }
          _shouldUseAlphaFromBaseColorTexture() {
            return this._hasAlphaChannel() && this._transparencyMode !== PC.b.MATERIAL_OPAQUE && !this.geometryOpacityTexture
          }
          _hasAlphaChannel() {
            return null != this.baseColorTexture && this.baseColorTexture.hasAlpha && this._useAlphaFromBaseColorTexture || null != this.geometryOpacityTexture
          }
          needAlphaBlending() {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture
          }
          needAlphaBlendingForMesh(CC) {
            return this.geometryOpacity < 1 || null != this.geometryOpacityTexture || super.needAlphaBlendingForMesh(CC)
          }
          clone(DC) {
            let lC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
              oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            const aC = wD.e.Clone((() => new CC(DC, this.YV())), this, {
              cloneTexturesOnlyOnce: lC
            });
            return aC.id = DC, aC.name = DC, this.stencil.copyTo(aC.stencil), this._clonePlugins(aC, oC), aC
          }
          serialize() {
            const CC = super.serialize();
            return CC.customType = "BABYLON.OpenPBRMaterial", CC
          }
          static Parse(DC, lC, oC) {
            const aC = wD.e.Parse((() => new CC(DC.name, lC)), DC, lC, oC);
            return DC.stencil && aC.stencil.parse(DC.stencil, lC, oC), PC.b._ParsePlugins(DC, aC, lC, oC), aC
          }
          forceCompilation(CC, DC, lC) {
            const oC = {
              clipPlane: !1,
              useInstances: !1,
              ...lC
            };
            this._uniformBufferLayoutBuilt || this.buildUniformLayout(), this._callbackPluginEventGeneric(4, this._eventInfo);
            (() => {
              if (this._breakShaderLoadedCheck) return;
              const lC = new zD({
                  ...this._eventInfo.defineNames || {},
                  ...this._samplerDefines || {}
                }),
                aC = this._prepareEffect(CC, CC, lC, void 0, void 0, oC.useInstances, oC.clipPlane);
              this._onEffectCreatedObservable && (VD.effect = aC, VD.subMesh = null, this._onEffectCreatedObservable.notifyObservers(VD)), aC.isReady() ? DC && DC(this) : aC.onCompileObservable.add((() => {
                DC && DC(this)
              }))
            })()
          }
          isReadyForSubMesh(DC, lC, oC) {
            this._uniformBufferLayoutBuilt || this.buildUniformLayout();
            const aC = lC._drawWrapper;
            if (aC.effect && this.isFrozen && aC._wasPreviouslyReady && aC._wasPreviouslyUsingInstances === oC) return !0;
            lC.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), lC.materialDefines = new zD({
              ...this._eventInfo.defineNames || {},
              ...this._samplerDefines || {}
            }));
            const PC = lC.materialDefines;
            if (this._isReadyForSubMesh(lC)) return !0;
            const AC = this.YV(),
              KC = AC.eQ();
            if (PC._areTexturesDirty && (this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, AC.texturesEnabled)) {
              for (const CC in this._samplersList) {
                const DC = this._samplersList[CC];
                if (DC.value && !DC.value.isReadyOrNotBlocking()) return !1
              }
              const DC = this._getRadianceTexture();
              if (DC && zC.d.ReflectionTextureEnabled) {
                if (!DC.isReadyOrNotBlocking()) return !1;
                if (DC.irradianceTexture) {
                  if (!DC.irradianceTexture.isReadyOrNotBlocking()) return !1
                } else if (!DC.sphericalPolynomial && DC.getInternalTexture()?._sphericalPolynomialPromise) return !1
              }
              if (this._environmentBRDFTexture && zC.d.ReflectionTextureEnabled && !this._environmentBRDFTexture.isReady()) return !1;
              if (this._environmentFuzzBRDFTexture && zC.d.ReflectionTextureEnabled && !this._environmentFuzzBRDFTexture.isReady()) return !1;
              if (this._backgroundRefractionTexture && zC.d.RefractionTextureEnabled && !this._backgroundRefractionTexture.isReadyOrNotBlocking()) return !1;
              if (CC._noiseTextures[AC.uniqueId] && !CC._noiseTextures[AC.uniqueId].isReady()) return !1;
              if (this._sssIrradianceTexture && this._sssDepthTexture) {
                if (!this._sssIrradianceTexture.isReady()) return !1;
                if (!this._sssDepthTexture.isReady()) return !1
              }
            }
            if (this._eventInfo.isReadyForSubMesh = !0, this._eventInfo.defines = PC, this._eventInfo.subMesh = lC, this._callbackPluginEventIsReadyForSubMesh(this._eventInfo), !this._eventInfo.isReadyForSubMesh) return !1;
            if (PC._areImageProcessingDirty && this._imageProcessingConfiguration && !this._imageProcessingConfiguration.isReady()) return !1;
            if (PC.AREALIGHTUSED)
              for (let CC = 0; CC < DC.lightSources.length; CC++)
                if (!DC.lightSources[CC]._isReady()) return !1;
            if (KC.getCaps().standardDerivatives || DC.isVerticesDataPresent(FC.l.NormalKind) || (DC.createNormals(!0), BC.c.Warn("OpenPBRMaterial: Normals have been created for the mesh: " + DC.name)), !(0, NC.b)(AC, DC, this._maxSimultaneousLights, this._disableLighting)) return !1;
            const LC = lC.effect,
              vC = PC._areLightsDisposed,
              bC = this._prepareEffect(DC, lC.getRenderingMesh(), PC, this.onCompiled, this.onError, oC, null);
            let cC = !1;
            if (bC)
              if (this._onEffectCreatedObservable && (VD.effect = bC, VD.subMesh = lC, this._onEffectCreatedObservable.notifyObservers(VD)), this.allowShaderHotSwapping && LC && !bC.isReady()) {
                if (PC.markAsUnprocessed(), cC = this.isFrozen, vC) return PC._areLightsDisposed = !0, !1
              } else AC.resetCachedMaterial(), lC.setEffect(bC, PC, this._materialContext);
            return !(!lC.effect || !lC.effect.isReady()) && (PC._renderId = AC.getRenderId(), aC._wasPreviouslyReady = !cC, aC._wasPreviouslyUsingInstances = !!oC, this._checkScenePerformancePriority(), !0)
          }
          buildUniformLayout() {
            const CC = this._uniformBuffer;
            CC.addUniform("vTangentSpaceParams", 2), CC.addUniform("vLightingIntensity", 4), CC.addUniform("pointSize", 1), CC.addUniform("vDebugMode", 2), CC.addUniform("renderTargetSize", 2), CC.addUniform("cameraInfo", 4), CC.addUniform("vTextureRepetitionHexTilingParams", 4), CC.addUniform("backgroundRefractionMatrix", 16), CC.addUniform("vBackgroundRefractionInfos", 3), (0, NC.qb)(CC, !0, !0, !0, !0, !0), Object.values(this._uniformsList).forEach((DC => {
              CC.addUniform(DC.name, DC.numComponents)
            })), Object.values(this._samplersList).forEach((DC => {
              CC.addUniform(DC.samplerInfoName, 2), CC.addUniform(DC.samplerMatrixName, 16)
            })), super.buildUniformLayout()
          }
          bindPropertiesForSubMesh(CC, DC, lC, oC) {
            if (0 === this.geometryThickness) CC.updateFloat("vGeometryThickness", 0);
            else {
              oC.getRenderingMesh().getWorldMatrix().decompose(tC.g.tQ[0]);
              const DC = Math.max(Math.abs(tC.g.tQ[0].x), Math.abs(tC.g.tQ[0].y), Math.abs(tC.g.tQ[0].z));
              CC.updateFloat("vGeometryThickness", this.geometryThickness * DC)
            }
          }
          bindForSubMesh(DC, lC, oC) {
            const aC = this.YV(),
              PC = oC.materialDefines;
            if (!PC) return;
            const AC = oC.effect;
            if (!AC) return;
            this._activeEffect = AC, lC.getMeshUniformBuffer().bindToEffect(AC, "Mesh"), lC.transferToEffect(DC);
            const KC = aC.eQ();
            this._uniformBuffer.bindToEffect(AC, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, aC, lC, DC, this.isFrozen), kD.d.Bind(KC.currentRenderPassId, this._activeEffect, lC, DC, this);
            const LC = aC.activeCamera;
            LC ? this._uniformBuffer.updateFloat4("cameraInfo", LC.minZ, LC.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
            const vC = this.textureRepetitionHexTilingParams;
            this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", vC[0], vC[1], vC[2], vC[3]), this._eventInfo.subMesh = oC, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), PC.OBJECTSPACE_NORMALMAP && (DC.toNormalMatrix(this._normalMatrix), this.bindOnlyNormalMatrix(this._normalMatrix));
            const bC = this._mustRebind(aC, AC, oC, lC.visibility),
              cC = KC._features.needToAlwaysBindUniformBuffers;
            (0, NC.f)(lC, this._activeEffect, this.prePassConfiguration), this._vertexPullingMetadata && (0, cD.d)(this._activeEffect, this._vertexPullingMetadata);
            const hC = this._uniformBuffer;
            if (bC) {
              this.bindViewProjection(AC);
              const DC = this._getRadianceTexture();
              if (!hC.useUbo || !this.isFrozen || !hC.isSync || oC._drawWrapper._forceRebindOnNextCall) {
                if (aC.texturesEnabled) {
                  for (const CC in this._samplersList) {
                    const DC = this._samplersList[CC];
                    DC.value && (hC.updateFloat2(DC.samplerInfoName, DC.value.coordinatesIndex, DC.value.level), (0, NC.C)(DC.value, hC, DC.samplerPrefix))
                  }(this.geometryNormalTexture || this.geometryCoatNormalTexture) && (aC._mirroredCameraPosition ? hC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? 1 : -1, this._invertNormalMapY ? 1 : -1) : hC.updateFloat2("vTangentSpaceParams", this._invertNormalMapX ? -1 : 1, this._invertNormalMapY ? -1 : 1)), (0, NC.l)(aC, PC, hC, mC.e.White(), DC, this.realTimeFiltering, !0, !0, !0, !0, !0)
                }
                this.pointsCloud && hC.updateFloat("pointSize", this.pointSize);
                const CC = this._uniformsArray;
                for (let DC = 0, lC = CC.length; DC < lC; DC++) {
                  const lC = CC[DC];
                  (void 0 === lC.requiredDefine || PC[lC.requiredDefine]) && (4 === lC.numComponents ? (lC.populateVectorFromLinkedProperties(tC.g.Vector4[0]), hC.updateVector4(lC.name, tC.g.Vector4[0])) : 3 === lC.numComponents ? (lC.populateVectorFromLinkedProperties(tC.g.tQ[0]), hC.updateVector3(lC.name, tC.g.tQ[0])) : 2 === lC.numComponents ? (lC.populateVectorFromLinkedProperties(tC.g.Vector2[0]), hC.updateFloat2(lC.name, tC.g.Vector2[0].x, tC.g.Vector2[0].y)) : 1 === lC.numComponents && hC.updateFloat(lC.name, lC.linkedProperties[lC.firstLinkedKey].value))
                }
                this._lightingInfos.x = this.directIntensity, this._lightingInfos.y = this.emissionLuminance, this._lightingInfos.z = this.environmentIntensity * aC.environmentIntensity, this._lightingInfos.w = 1, hC.updateVector4("vLightingIntensity", this._lightingInfos), hC.updateFloat2("vDebugMode", this.debugLimit, this.debugFactor)
              }
              if (aC.texturesEnabled) {
                for (const CC in this._samplersList) {
                  const DC = this._samplersList[CC];
                  DC.value && hC.setTexture(DC.samplerName, DC.value)
                }
                if ((0, NC.p)(aC, PC, hC, DC, this.realTimeFiltering), PC.ENVIRONMENTBRDF && hC.setTexture("environmentBrdfSampler", this._environmentBRDFTexture), PC.FUZZENVIRONMENTBRDF && hC.setTexture("environmentFuzzBrdfSampler", this._environmentFuzzBRDFTexture), PC.REFRACTED_BACKGROUND && (hC.setTexture("backgroundRefractionSampler", this._backgroundRefractionTexture), hC.QDC("backgroundRefractionMatrix", this._backgroundRefractionTexture.getReflectionTextureMatrix()), tC.g.tQ[1].set(Math.log2(this._backgroundRefractionTexture.getSize().width), 0, 0), hC.updateVector3("vBackgroundRefractionInfos", tC.g.tQ[1])), (PC.ANISOTROPIC || PC.FUZZ || PC.REFRACTED_BACKGROUND || PC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && hC.setTexture("blueNoiseSampler", CC._noiseTextures[this.YV().uniqueId]), PC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && this.sssIrradianceTexture && this.sssDepthTexture) {
                  const CC = this.sssIrradianceTexture.getSize().width,
                    DC = this.sssIrradianceTexture.getSize().height;
                  hC.setTexture("sceneIrradianceSampler", this.sssIrradianceTexture), hC.setTexture("sceneDepthSampler", this.sssDepthTexture), hC.updateFloat2("renderTargetSize", CC, DC)
                }
              }
              this.YV().useOrderIndependentTransparency && this.needAlphaBlendingForMesh(lC) && this.YV().depthPeelingRenderer.bind(AC), this._eventInfo.subMesh = oC, this._callbackPluginEventBindForSubMesh(this._eventInfo), (0, bD.c)(this._activeEffect, this, aC), this.bindEyePosition(AC)
            } else cC && (this._needToBindSceneUbo = !0);
            this.bindPropertiesForSubMesh(this._uniformBuffer, aC, aC.eQ(), oC), !bC && this.isFrozen && !cC || !aC.lightsEnabled || this._disableLighting || (0, NC.r)(aC, lC, this._activeEffect, PC, this._maxSimultaneousLights), !bC && this.isFrozen || (this.bindView(AC), (0, NC.i)(aC, lC, this._activeEffect, !0), PC.NUM_MORPH_INFLUENCERS && (0, NC.v)(lC, this._activeEffect), PC.BAKED_VERTEX_ANIMATION_TEXTURE && lC.bakedVertexAnimationManager?.bind(AC, PC.INSTANCES), this._imageProcessingConfiguration.bind(this._activeEffect), (0, NC.u)(PC, this._activeEffect, aC)), this._afterBind(lC, this._activeEffect, oC), hC.update()
          }
          getAnimatables() {
            const CC = super.getAnimatables();
            for (const DC in this._samplersList) {
              const lC = this._samplersList[DC];
              lC.value && lC.value.animations && lC.value.animations.length > 0 && CC.push(lC.value)
            }
            return this._radianceTexture && this._radianceTexture.animations && this._radianceTexture.animations.length > 0 && CC.push(this._radianceTexture), CC
          }
          getActiveTextures() {
            const CC = super.getActiveTextures();
            for (const DC in this._samplersList) {
              const lC = this._samplersList[DC];
              lC.value && CC.push(lC.value)
            }
            return this._radianceTexture && CC.push(this._radianceTexture), CC
          }
          hasTexture(CC) {
            if (super.hasTexture(CC)) return !0;
            for (const DC in this._samplersList) {
              if (this._samplersList[DC].value === CC) return !0
            }
            return this._radianceTexture === CC
          }
          setPrePassRenderer() {
            return !1
          }
          dispose(CC, DC) {
            if (this._breakShaderLoadedCheck = !0, DC) {
              this._environmentBRDFTexture && this.YV().openPBREnvironmentBRDFTexture !== this._environmentBRDFTexture && this._environmentBRDFTexture.dispose(), this._environmentFuzzBRDFTexture && this.YV().environmentFuzzBRDFTexture !== this._environmentFuzzBRDFTexture && this._environmentFuzzBRDFTexture.dispose(), this._backgroundRefractionTexture = null;
              for (const CC in this._samplersList) {
                const DC = this._samplersList[CC];
                DC.value?.dispose()
              }
              this._radianceTexture?.dispose()
            }
            this._renderTargets.dispose(), this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), super.dispose(CC, DC)
          }
          _getRadianceTexture() {
            return this._radianceTexture ? this._radianceTexture : this.YV().environmentTexture
          }
          _prepareEffect(DC, lC, oC) {
            let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
            if (this._prepareDefines(DC, lC, oC, AC, KC), !oC.isDirty) return null;
            oC.markAsProcessed();
            const LC = this.YV().eQ(),
              vC = new YC.b;
            let bC = 0;
            oC.USESPHERICALINVERTEX && vC.addFallback(bC++, "USESPHERICALINVERTEX"), oC.FOG && vC.addFallback(bC, "FOG"), oC.SPECULARAA && vC.addFallback(bC, "SPECULARAA"), oC.POINTSIZE && vC.addFallback(bC, "POINTSIZE"), oC.LOGARITHMICDEPTH && vC.addFallback(bC, "LOGARITHMICDEPTH"), oC.PARALLAX && vC.addFallback(bC, "PARALLAX"), oC.PARALLAX_RHS && vC.addFallback(bC, "PARALLAX_RHS"), oC.PARALLAXOCCLUSION && vC.addFallback(bC++, "PARALLAXOCCLUSION"), oC.ENVIRONMENTBRDF && vC.addFallback(bC++, "ENVIRONMENTBRDF"), oC.TANGENT && vC.addFallback(bC++, "TANGENT"), bC = (0, NC.D)(oC, vC, this._maxSimultaneousLights, bC), oC.SPECULARTERM && vC.addFallback(bC++, "SPECULARTERM"), oC.USESPHERICALFROMREFLECTIONMAP && vC.addFallback(bC++, "USESPHERICALFROMREFLECTIONMAP"), oC.USEIRRADIANCEMAP && vC.addFallback(bC++, "USEIRRADIANCEMAP"), oC.NORMAL && vC.addFallback(bC++, "NORMAL"), oC.VERTEXCOLOR && vC.addFallback(bC++, "VERTEXCOLOR"), oC.MORPHTARGETS && vC.addFallback(bC++, "MORPHTARGETS"), oC.MULTIVIEW && vC.addFallback(0, "MULTIVIEW");
            const cC = [FC.l.PositionKind];
            oC.NORMAL && cC.push(FC.l.NormalKind), oC.TANGENT && cC.push(FC.l.TangentKind);
            for (let CC = 1; CC <= 6; ++CC) oC["UV" + CC] && cC.push(`uv${1===CC?"":CC}`);
            oC.VERTEXCOLOR && cC.push(FC.l.ColorKind), (0, NC.K)(cC, DC, oC, vC), (0, NC.O)(cC, oC), (0, NC.Q)(cC, DC, oC), (0, NC.G)(cC, DC, oC);
            let hC = "openpbr";
            const kC = ["world", "view", "viewProjection", "projection", "vEyePosition", "inverseProjection", "renderTargetSize", "vLightsType", "visibility", "vFogInfos", "vFogColor", "pointSize", "mBones", "normalMatrix", "vLightingIntensity", "logarithmicDepthConstant", "vTangentSpaceParams", "boneTextureInfo", "vDebugMode", "morphTargetTextureInfo", "morphTargetTextureIndices", "cameraInfo", "vTextureRepetitionHexTilingParams", "backgroundRefractionMatrix", "vBackgroundRefractionInfos"];
            for (const CC in this._uniformsList) kC.push(CC);
            const QC = ["environmentBrdfSampler", "boneSampler", "morphTargets", "oitDepthSampler", "oitFrontColorSampler", "areaLightsLTC1Sampler", "areaLightsLTC2Sampler"];
            oC.FUZZENVIRONMENTBRDF && QC.push("environmentFuzzBrdfSampler"), oC.REFRACTED_BACKGROUND && QC.push("backgroundRefractionSampler"), (oC.ANISOTROPIC || oC.FUZZ || oC.REFRACTED_BACKGROUND || oC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING) && QC.push("blueNoiseSampler"), oC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING && (QC.push("sceneIrradianceSampler"), QC.push("sceneDepthSampler"));
            for (const CC in this._samplersList) {
              const DC = this._samplersList[CC];
              QC.push(DC.samplerName), kC.push(DC.samplerInfoName), kC.push(DC.samplerMatrixName)
            }(0, NC.rb)(kC, QC, !0);
            const rC = ["Material", "Scene", "Mesh"],
              yC = {
                maxSimultaneousLights: this._maxSimultaneousLights,
                maxSimultaneousMorphTargets: oC.NUM_MORPH_INFLUENCERS
              };
            if (this._eventInfo.fallbacks = vC, this._eventInfo.fallbackRank = bC, this._eventInfo.defines = oC, this._eventInfo.uniforms = kC, this._eventInfo.attributes = cC, this._eventInfo.samplers = QC, this._eventInfo.uniformBuffersNames = rC, this._eventInfo.customCode = void 0, this._eventInfo.mesh = DC, this._eventInfo.indexParameters = yC, this._callbackPluginEventGeneric(128, this._eventInfo), kD.d.AddUniformsAndSamplers(kC, QC), WC.b.AddUniforms(kC), WC.b.AddSamplers(QC), (0, bD.b)(kC), this._useVertexPulling) {
              const CC = lC?.geometry;
              CC && (this._vertexPullingMetadata = (0, cD.h)(CC), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((CC, DC) => {
                kC.push(`vp_${DC}_info`)
              })))
            } else this._vertexPullingMetadata = null;
            GC.e && (GC.e.PrepareUniforms(kC, oC), GC.e.PrepareSamplers(QC, oC)), (0, NC.tb)({
              uniformsNames: kC,
              uniformBuffersNames: rC,
              samplers: QC,
              defines: oC,
              maxSimultaneousLights: this._maxSimultaneousLights,
              shaderLanguage: this._shaderLanguage
            });
            const iC = {};
            this.customShaderNameResolve && (hC = this.customShaderNameResolve(hC, kC, rC, QC, oC, cC, iC));
            const XC = oC.toString(),
              RC = LC.createEffect(hC, {
                attributes: cC,
                uniformsNames: kC,
                uniformBuffersNames: rC,
                samplers: QC,
                defines: XC,
                fallbacks: vC,
                onCompiled: aC,
                onError: PC,
                indexParameters: yC,
                processFinalCode: iC.processFinalCode,
                processCodeAfterIncludes: this._eventInfo.customCode,
                multiTarget: oC.PREPASS,
                shaderLanguage: this._shaderLanguage,
                extraInitializationsAsync: CC._ShaderLoader.getLoadCallback(this._shaderLanguage)
              }, LC);
            return this._eventInfo.customCode = void 0, RC
          }
          _prepareDefines(DC, lC, oC) {
            let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
              AC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
            const KC = lC.hasThinInstances,
              LC = this.YV(),
              vC = LC.eQ();
            (0, NC.cb)(LC, DC, oC, !0, this._maxSimultaneousLights, this._disableLighting), oC._needNormals = !0, (0, NC.ib)(LC, oC);
            const bC = this.needAlphaBlendingForMesh(DC) && this.YV().useOrderIndependentTransparency;
            if ((0, NC.ob)(LC, oC, this.canRenderToMRT && !bC), (0, NC.lb)(LC, oC, bC), kD.d.PrepareDefines(vC.currentRenderPassId, DC, oC), oC._areTexturesDirty) {
              oC._needUVs = !1;
              for (let CC = 1; CC <= 6; ++CC) oC["MAINUV" + CC] = !1;
              if (LC.texturesEnabled) {
                for (const lC in this._samplersList) {
                  const CC = this._samplersList[lC];
                  CC.value ? ((0, NC.fb)(CC.value, oC, CC.textureDefine), oC[CC.textureDefine + "_GAMMA"] = CC.value.gammaSpace) : oC[CC.textureDefine] = !1
                }
                const CC = this._getRadianceTexture(),
                  DC = this._forceIrradianceInFragment || this.realTimeFiltering || this._twoSidedLighting || vC.getCaps().maxVaryingVectors <= 8 || null != this._baseDiffuseRoughnessTexture;
                if ((0, NC._)(LC, CC, oC, this.realTimeFiltering, this.realTimeFilteringQuality, !DC), this._baseMetalnessTexture && (oC.AOSTOREINMETALMAPRED = this._useAmbientOcclusionFromMetallicTextureRed), oC.SPECULAR_WEIGHT_IN_ALPHA = this._useSpecularWeightFromAlpha, oC.SPECULAR_WEIGHT_FROM_SPECULAR_COLOR_TEXTURE = this._useSpecularWeightFromSpecularColorTexture, oC.SPECULAR_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useSpecularRoughnessAnisotropyFromTangentTexture, oC.COAT_ROUGHNESS_ANISOTROPY_FROM_TANGENT_TEXTURE = this._useCoatRoughnessAnisotropyFromTangentTexture, oC.COAT_ROUGHNESS_FROM_GREEN_CHANNEL = this._useCoatRoughnessFromGreenChannel, oC.SPECULAR_ROUGHNESS_FROM_METALNESS_TEXTURE_GREEN = this._useRoughnessFromMetallicTextureGreen, oC.FUZZ_ROUGHNESS_FROM_TEXTURE_ALPHA = this._useFuzzRoughnessFromTextureAlpha, oC.SUBSURFACE_WEIGHT_FROM_TEXTURE_ALPHA = this._useSubsurfaceWeightFromTextureAlpha, oC.BASE_METALNESS_FROM_METALNESS_TEXTURE_BLUE = this._useMetallicFromMetallicTextureBlue, oC.THIN_FILM_THICKNESS_FROM_THIN_FILM_TEXTURE = this._useThinFilmThicknessFromTextureGreen, oC.GEOMETRY_THICKNESS_FROM_GREEN_CHANNEL = this._useGeometryThicknessFromGreenChannel, this.geometryNormalTexture ? (this._useParallax && this.baseColorTexture && zC.d.DiffuseTextureEnabled ? (oC.PARALLAX = !0, oC.PARALLAX_RHS = LC.useRightHandedSystem, oC.PARALLAXOCCLUSION = !!this._useParallaxOcclusion) : oC.PARALLAX = !1, oC.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap) : (oC.PARALLAX = !1, oC.PARALLAX_RHS = !1, oC.PARALLAXOCCLUSION = !1, oC.OBJECTSPACE_NORMALMAP = !1), this._environmentBRDFTexture && zC.d.ReflectionTextureEnabled ? (oC.ENVIRONMENTBRDF = !0, oC.ENVIRONMENTBRDF_RGBD = this._environmentBRDFTexture.isRGBD) : (oC.ENVIRONMENTBRDF = !1, oC.ENVIRONMENTBRDF_RGBD = !1), this._environmentFuzzBRDFTexture ? oC.FUZZENVIRONMENTBRDF = !0 : oC.FUZZENVIRONMENTBRDF = !1, this.hasTransparency) {
                  oC.REFRACTED_BACKGROUND = !!this._backgroundRefractionTexture && zC.d.RefractionTextureEnabled, oC.REFRACTION_HIGH_QUALITY_BLUR = this._refractionHighQualityBlur, oC.REFRACTED_LIGHTS = !0;
                  const CC = this._getRadianceTexture();
                  CC ? (oC.REFRACTED_ENVIRONMENT = zC.d.RefractionTextureEnabled, oC.REFRACTED_ENVIRONMENT_OPPOSITEZ = this.YV().useRightHandedSystem ? !CC.invertZ : CC.invertZ, oC.REFRACTED_ENVIRONMENT_LOCAL_CUBE = CC.isCube && CC.boundingBoxSize) : oC.REFRACTED_ENVIRONMENT = !1
                } else oC.REFRACTED_BACKGROUND = !1, oC.REFRACTED_LIGHTS = !1, oC.REFRACTED_ENVIRONMENT = !1;
                this._shouldUseAlphaFromBaseColorTexture() ? oC.ALPHA_FROM_BASE_COLOR_TEXTURE = !0 : oC.ALPHA_FROM_BASE_COLOR_TEXTURE = !1
              }
              this._lightFalloff === PC.b.LIGHTFALLOFF_STANDARD ? (oC.USEPHYSICALLIGHTFALLOFF = !1, oC.USEGLTFLIGHTFALLOFF = !1) : this._lightFalloff === PC.b.LIGHTFALLOFF_GLTF ? (oC.USEPHYSICALLIGHTFALLOFF = !1, oC.USEGLTFLIGHTFALLOFF = !0) : (oC.USEPHYSICALLIGHTFALLOFF = !0, oC.USEGLTFLIGHTFALLOFF = !1), !this.backFaceCulling && this._twoSidedLighting ? oC.TWOSIDEDLIGHTING = !0 : oC.TWOSIDEDLIGHTING = !1, oC.MIRRORED = !!LC._mirroredCameraPosition, oC.SPECULARAA = vC.getCaps().standardDerivatives && this._enableSpecularAntiAliasing
            }(oC._areTexturesDirty || oC._areMiscDirty) && (oC.ALPHATESTVALUE = `${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`, oC.PREMULTIPLYALPHA = 7 === this.alphaMode || 8 === this.alphaMode, oC.ALPHABLEND = this.needAlphaBlendingForMesh(DC)), oC._areTexturesDirty && (oC.TEXTURE_REPETITION_MODE = vC.version > 1 || vC.isWebGPU ? this.textureRepetitionMode : 0), oC._areImageProcessingDirty && this._imageProcessingConfiguration && this._imageProcessingConfiguration.prepareDefines(oC), oC.FORCENORMALFORWARD = this._forceNormalForward, oC.RADIANCEOCCLUSION = this._useRadianceOcclusion, oC.HORIZONOCCLUSION = this._useHorizonOcclusion, (this.specularRoughnessAnisotropy > 0 || this.coatRoughnessAnisotropy > 0) && CC._noiseTextures[LC.uniqueId] && zC.d.ReflectionTextureEnabled ? (oC.ANISOTROPIC = !0, DC.isVerticesDataPresent(FC.l.TangentKind) || (oC._needUVs = !0, oC.MAINUV1 = !0), this._useGltfStyleAnisotropy && (oC.USE_GLTF_STYLE_ANISOTROPY = !0), oC.ANISOTROPIC_BASE = this.specularRoughnessAnisotropy > 0, oC.ANISOTROPIC_COAT = this.coatRoughnessAnisotropy > 0) : (oC.ANISOTROPIC = !1, oC.USE_GLTF_STYLE_ANISOTROPY = !1, oC.ANISOTROPIC_BASE = !1, oC.ANISOTROPIC_COAT = !1), oC.THIN_FILM = this.thinFilmWeight > 0, oC.IRIDESCENCE = this.thinFilmWeight > 0, oC.DISPERSION = this.transmissionDispersionScale > 0, oC.SCATTERING = this.hasScattering;
            if (oC.SSS_SAMPLE_COUNT = [8, 16, 32][this._sssQuality] ?? 16, oC.TRANSMISSION_SLAB = this.transmissionWeight > 0, oC.TRANSMISSION_SLAB_VOLUME = this.transmissionWeight > 0 && this.transmissionDepth > 0, oC.SUBSURFACE_SLAB = this.subsurfaceWeight > 0, !oC.PREPASS && (oC.SUBSURFACE_SLAB || oC.TRANSMISSION_SLAB_VOLUME)) {
              let CC = !1;
              if (!this.sssIrradianceTexture && LC.geometryBufferRenderer) {
                const DC = LC.geometryBufferRenderer.getTextureIndex(JD.IRRADIANCE_TEXTURE_TYPE);
                this.sssIrradianceTexture = LC.geometryBufferRenderer.getGBuffer().textures[DC], CC = !0
              }
              if (!this.sssDepthTexture && LC.geometryBufferRenderer) {
                const DC = LC.geometryBufferRenderer.getTextureIndex(JD.SCREENSPACE_DEPTH_TEXTURE_TYPE);
                this.sssDepthTexture = LC.geometryBufferRenderer.getGBuffer().textures[DC], CC = !0
              }
              this.sssIrradianceTexture && this.sssDepthTexture && (oC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING = !0, CC && (oC.USE_IRRADIANCE_TEXTURE_FOR_SCATTERING_GBUFFER = !0))
            }
            oC.FUZZ = this.fuzzWeight > 0 && zC.d.ReflectionTextureEnabled, oC.GEOMETRY_THIN_WALLED = 0 != this.geometryThinWalled, oC.FUZZ ? (DC.isVerticesDataPresent(FC.l.TangentKind) || (oC._needUVs = !0, oC.MAINUV1 = !0), this._environmentFuzzBRDFTexture = IC(this.YV()), oC.FUZZ_IBL_SAMPLES = this.fuzzSampleNumber) : (this._environmentFuzzBRDFTexture = null, oC.FUZZENVIRONMENTBRDF = !1, oC.FUZZ_IBL_SAMPLES = 0), oC._areMiscDirty && ((0, NC.gb)(DC, LC, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(DC), oC, this._applyDecalMapAfterDetailMap, this._useVertexPulling, lC, this._isVertexOutputInvariant), oC.UNLIT = this._unlit || (this.pointsCloud || this.wireframe) && !DC.isVerticesDataPresent(FC.l.NormalKind), oC.DEBUGMODE = this._debugMode), (0, NC.Y)(LC, vC, this, oC, !!aC, AC, KC), this._eventInfo.defines = oC, this._eventInfo.mesh = DC, this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo), (0, NC.W)(DC, oC, !0, !0, !0, this._transparencyMode !== PC.b.MATERIAL_OPAQUE), this._callbackPluginEventPrepareDefines(this._eventInfo)
          }
        }, DC = new WeakMap, oC = new WeakMap, aC = new WeakMap, AC = new WeakMap, KC = new WeakMap, LC = new WeakMap, vC = new WeakMap, bC = new WeakMap, cC = new WeakMap, hC = new WeakMap, kC = new WeakMap, QC = new WeakMap, rC = new WeakMap, yC = new WeakMap, iC = new WeakMap, XC = new WeakMap, RC = new WeakMap, EC = new WeakMap, xC = new WeakMap, nC = new WeakMap, wC = new WeakMap, uC = new WeakMap, UC = new WeakMap, TC = new WeakMap, dC = new WeakMap, MC = new WeakMap, qC = new WeakMap, JC = new WeakMap, OC = new WeakMap, VC = new WeakMap, HC = new WeakMap, fC = new WeakMap, gC = new WeakMap, pC = new WeakMap, CD = new WeakMap, DD = new WeakMap, lD = new WeakMap, oD = new WeakMap, aD = new WeakMap, PD = new WeakMap, AD = new WeakMap, KD = new WeakMap, LD = new WeakMap, vD = new WeakMap, QD = new WeakMap, rD = new WeakMap, yD = new WeakMap, iD = new WeakMap, XD = new WeakMap, RD = new WeakMap, ED = new WeakMap, xD = new WeakMap, nD = new WeakMap, jD = new WeakMap, SD = new WeakMap, BD = new WeakMap, sD = new WeakMap, ZD = new WeakMap, UD = new WeakMap, TD = new WeakMap, dD = new WeakMap, MD = new WeakMap, ID = new WeakMap, eD = new WeakMap, qD = new WeakMap, tD = new WeakMap, FD = new WeakMap, OD = new WeakMap, HD = new WeakMap, GD = new WeakMap, gD = new WeakMap, ND = new WeakMap, pD = new WeakMap, Cl = new WeakMap, Dl = new WeakMap, ll = new WeakMap, ol = new WeakMap, al = new WeakMap, Pl = new WeakMap, Al = new WeakMap, Kl = new WeakMap, Ll = new WeakMap, vl = new WeakMap, bl = new WeakMap, cl = new WeakMap, hl = new WeakMap, kl = new WeakMap, Ql = new WeakMap, rl = new WeakMap, yl = new WeakMap, il = new WeakMap, Xl = new WeakMap, Rl = new WeakMap, El = new WeakMap, xl = new WeakMap, nl = new WeakMap, wl = new WeakMap, ul = new WeakMap, jl = new WeakMap, Sl = new WeakMap, Bl = new WeakMap, sl = new WeakMap, (() => {
          const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(da[Symbol.metadata] ?? null) : void 0;
          Zl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ul = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Tl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], dl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ml = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Il = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], el = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ql = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], tl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Fl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Jl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ol = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Vl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Hl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Wl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ml = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], fl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Gl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], gl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], zl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Yl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Nl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], pl = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Co = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Do = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], oo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ao = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Po = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ao = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ko = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Lo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], vo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], bo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], co = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ho = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ko = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Qo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], ro = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], yo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], io = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Xo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ro = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Eo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], xo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], no = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], wo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], uo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], jo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], So = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Bo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], so = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Zo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Uo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], To = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Mo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Io = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], eo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], qo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], to = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Fo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Jo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Oo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Vo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ho = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Wo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], mo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], fo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Go = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], go = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], zo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Yo = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], No = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], po = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Ca = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], Da = [(0, SC.b)("_markAllSubMeshesAsTexturesDirty")], la = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], oa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], aa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Pa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Aa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ka = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], La = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], va = [(0, SC.J)()], ba = [(0, SC.J)()], ca = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ha = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ka = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Qa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ra = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsLightsDirty")], ya = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ia = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsLightsDirty")], Xa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ra = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ea = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], xa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], na = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], wa = [(0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ua = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ja = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Sa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ba = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], sa = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], Za = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], Ua = [(0, SC.e)("_markAllSubMeshesAsMiscDirty")], Ta = [(0, SC.J)()], (0, jC.g)(CC, null, Zl, {
            kind: "accessor",
            name: "baseWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseWeight" in CC,
              get: CC => CC.baseWeight,
              set: (CC, DC) => {
                CC.baseWeight = DC
              }
            },
            metadata: DC
          }, Ia, ea), (0, jC.g)(CC, null, Ul, {
            kind: "accessor",
            name: "baseWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseWeightTexture" in CC,
              get: CC => CC.baseWeightTexture,
              set: (CC, DC) => {
                CC.baseWeightTexture = DC
              }
            },
            metadata: DC
          }, qa, ta), (0, jC.g)(CC, null, Tl, {
            kind: "accessor",
            name: "baseColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseColor" in CC,
              get: CC => CC.baseColor,
              set: (CC, DC) => {
                CC.baseColor = DC
              }
            },
            metadata: DC
          }, Fa, Ja), (0, jC.g)(CC, null, dl, {
            kind: "accessor",
            name: "baseColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseColorTexture" in CC,
              get: CC => CC.baseColorTexture,
              set: (CC, DC) => {
                CC.baseColorTexture = DC
              }
            },
            metadata: DC
          }, Oa, Va), (0, jC.g)(CC, null, Ml, {
            kind: "accessor",
            name: "baseDiffuseRoughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseDiffuseRoughness" in CC,
              get: CC => CC.baseDiffuseRoughness,
              set: (CC, DC) => {
                CC.baseDiffuseRoughness = DC
              }
            },
            metadata: DC
          }, Ha, Wa), (0, jC.g)(CC, null, Il, {
            kind: "accessor",
            name: "baseDiffuseRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseDiffuseRoughnessTexture" in CC,
              get: CC => CC.baseDiffuseRoughnessTexture,
              set: (CC, DC) => {
                CC.baseDiffuseRoughnessTexture = DC
              }
            },
            metadata: DC
          }, ma, fa), (0, jC.g)(CC, null, el, {
            kind: "accessor",
            name: "baseMetalness",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseMetalness" in CC,
              get: CC => CC.baseMetalness,
              set: (CC, DC) => {
                CC.baseMetalness = DC
              }
            },
            metadata: DC
          }, Ga, ga), (0, jC.g)(CC, null, ql, {
            kind: "accessor",
            name: "baseMetalnessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "baseMetalnessTexture" in CC,
              get: CC => CC.baseMetalnessTexture,
              set: (CC, DC) => {
                CC.baseMetalnessTexture = DC
              }
            },
            metadata: DC
          }, za, Ya), (0, jC.g)(CC, null, tl, {
            kind: "accessor",
            name: "specularWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularWeight" in CC,
              get: CC => CC.specularWeight,
              set: (CC, DC) => {
                CC.specularWeight = DC
              }
            },
            metadata: DC
          }, Na, pa), (0, jC.g)(CC, null, Fl, {
            kind: "accessor",
            name: "specularWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularWeightTexture" in CC,
              get: CC => CC.specularWeightTexture,
              set: (CC, DC) => {
                CC.specularWeightTexture = DC
              }
            },
            metadata: DC
          }, CP, DP), (0, jC.g)(CC, null, Jl, {
            kind: "accessor",
            name: "specularColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularColor" in CC,
              get: CC => CC.specularColor,
              set: (CC, DC) => {
                CC.specularColor = DC
              }
            },
            metadata: DC
          }, lP, oP), (0, jC.g)(CC, null, Ol, {
            kind: "accessor",
            name: "specularColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularColorTexture" in CC,
              get: CC => CC.specularColorTexture,
              set: (CC, DC) => {
                CC.specularColorTexture = DC
              }
            },
            metadata: DC
          }, aP, PP), (0, jC.g)(CC, null, Vl, {
            kind: "accessor",
            name: "specularRoughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularRoughness" in CC,
              get: CC => CC.specularRoughness,
              set: (CC, DC) => {
                CC.specularRoughness = DC
              }
            },
            metadata: DC
          }, AP, KP), (0, jC.g)(CC, null, Hl, {
            kind: "accessor",
            name: "specularRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularRoughnessTexture" in CC,
              get: CC => CC.specularRoughnessTexture,
              set: (CC, DC) => {
                CC.specularRoughnessTexture = DC
              }
            },
            metadata: DC
          }, LP, vP), (0, jC.g)(CC, null, Wl, {
            kind: "accessor",
            name: "specularRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularRoughnessAnisotropy" in CC,
              get: CC => CC.specularRoughnessAnisotropy,
              set: (CC, DC) => {
                CC.specularRoughnessAnisotropy = DC
              }
            },
            metadata: DC
          }, bP, cP), (0, jC.g)(CC, null, ml, {
            kind: "accessor",
            name: "specularRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularRoughnessAnisotropyTexture" in CC,
              get: CC => CC.specularRoughnessAnisotropyTexture,
              set: (CC, DC) => {
                CC.specularRoughnessAnisotropyTexture = DC
              }
            },
            metadata: DC
          }, hP, kP), (0, jC.g)(CC, null, fl, {
            kind: "accessor",
            name: "specularIor",
            static: !1,
            private: !1,
            access: {
              has: CC => "specularIor" in CC,
              get: CC => CC.specularIor,
              set: (CC, DC) => {
                CC.specularIor = DC
              }
            },
            metadata: DC
          }, QP, rP), (0, jC.g)(CC, null, Gl, {
            kind: "accessor",
            name: "transmissionWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionWeight" in CC,
              get: CC => CC.transmissionWeight,
              set: (CC, DC) => {
                CC.transmissionWeight = DC
              }
            },
            metadata: DC
          }, yP, iP), (0, jC.g)(CC, null, gl, {
            kind: "accessor",
            name: "transmissionWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionWeightTexture" in CC,
              get: CC => CC.transmissionWeightTexture,
              set: (CC, DC) => {
                CC.transmissionWeightTexture = DC
              }
            },
            metadata: DC
          }, XP, RP), (0, jC.g)(CC, null, zl, {
            kind: "accessor",
            name: "transmissionColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionColor" in CC,
              get: CC => CC.transmissionColor,
              set: (CC, DC) => {
                CC.transmissionColor = DC
              }
            },
            metadata: DC
          }, EP, xP), (0, jC.g)(CC, null, Yl, {
            kind: "accessor",
            name: "transmissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionColorTexture" in CC,
              get: CC => CC.transmissionColorTexture,
              set: (CC, DC) => {
                CC.transmissionColorTexture = DC
              }
            },
            metadata: DC
          }, nP, wP), (0, jC.g)(CC, null, Nl, {
            kind: "accessor",
            name: "transmissionDepth",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionDepth" in CC,
              get: CC => CC.transmissionDepth,
              set: (CC, DC) => {
                CC.transmissionDepth = DC
              }
            },
            metadata: DC
          }, uP, jP), (0, jC.g)(CC, null, pl, {
            kind: "accessor",
            name: "transmissionDepthTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionDepthTexture" in CC,
              get: CC => CC.transmissionDepthTexture,
              set: (CC, DC) => {
                CC.transmissionDepthTexture = DC
              }
            },
            metadata: DC
          }, SP, BP), (0, jC.g)(CC, null, Co, {
            kind: "accessor",
            name: "transmissionScatter",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionScatter" in CC,
              get: CC => CC.transmissionScatter,
              set: (CC, DC) => {
                CC.transmissionScatter = DC
              }
            },
            metadata: DC
          }, sP, ZP), (0, jC.g)(CC, null, Do, {
            kind: "accessor",
            name: "transmissionScatterTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionScatterTexture" in CC,
              get: CC => CC.transmissionScatterTexture,
              set: (CC, DC) => {
                CC.transmissionScatterTexture = DC
              }
            },
            metadata: DC
          }, UP, TP), (0, jC.g)(CC, null, oo, {
            kind: "accessor",
            name: "transmissionScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionScatterAnisotropy" in CC,
              get: CC => CC.transmissionScatterAnisotropy,
              set: (CC, DC) => {
                CC.transmissionScatterAnisotropy = DC
              }
            },
            metadata: DC
          }, dP, MP), (0, jC.g)(CC, null, ao, {
            kind: "accessor",
            name: "transmissionDispersionScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionDispersionScale" in CC,
              get: CC => CC.transmissionDispersionScale,
              set: (CC, DC) => {
                CC.transmissionDispersionScale = DC
              }
            },
            metadata: DC
          }, IP, eP), (0, jC.g)(CC, null, Po, {
            kind: "accessor",
            name: "transmissionDispersionScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionDispersionScaleTexture" in CC,
              get: CC => CC.transmissionDispersionScaleTexture,
              set: (CC, DC) => {
                CC.transmissionDispersionScaleTexture = DC
              }
            },
            metadata: DC
          }, qP, tP), (0, jC.g)(CC, null, Ao, {
            kind: "accessor",
            name: "transmissionDispersionAbbeNumber",
            static: !1,
            private: !1,
            access: {
              has: CC => "transmissionDispersionAbbeNumber" in CC,
              get: CC => CC.transmissionDispersionAbbeNumber,
              set: (CC, DC) => {
                CC.transmissionDispersionAbbeNumber = DC
              }
            },
            metadata: DC
          }, FP, JP), (0, jC.g)(CC, null, Ko, {
            kind: "accessor",
            name: "subsurfaceWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceWeight" in CC,
              get: CC => CC.subsurfaceWeight,
              set: (CC, DC) => {
                CC.subsurfaceWeight = DC
              }
            },
            metadata: DC
          }, OP, VP), (0, jC.g)(CC, null, Lo, {
            kind: "accessor",
            name: "subsurfaceWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceWeightTexture" in CC,
              get: CC => CC.subsurfaceWeightTexture,
              set: (CC, DC) => {
                CC.subsurfaceWeightTexture = DC
              }
            },
            metadata: DC
          }, HP, WP), (0, jC.g)(CC, null, vo, {
            kind: "accessor",
            name: "subsurfaceColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceColor" in CC,
              get: CC => CC.subsurfaceColor,
              set: (CC, DC) => {
                CC.subsurfaceColor = DC
              }
            },
            metadata: DC
          }, mP, fP), (0, jC.g)(CC, null, bo, {
            kind: "accessor",
            name: "subsurfaceColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceColorTexture" in CC,
              get: CC => CC.subsurfaceColorTexture,
              set: (CC, DC) => {
                CC.subsurfaceColorTexture = DC
              }
            },
            metadata: DC
          }, GP, gP), (0, jC.g)(CC, null, co, {
            kind: "accessor",
            name: "subsurfaceRadius",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceRadius" in CC,
              get: CC => CC.subsurfaceRadius,
              set: (CC, DC) => {
                CC.subsurfaceRadius = DC
              }
            },
            metadata: DC
          }, zP, YP), (0, jC.g)(CC, null, ho, {
            kind: "accessor",
            name: "subsurfaceRadiusScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceRadiusScale" in CC,
              get: CC => CC.subsurfaceRadiusScale,
              set: (CC, DC) => {
                CC.subsurfaceRadiusScale = DC
              }
            },
            metadata: DC
          }, NP, pP), (0, jC.g)(CC, null, ko, {
            kind: "accessor",
            name: "subsurfaceRadiusScaleTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceRadiusScaleTexture" in CC,
              get: CC => CC.subsurfaceRadiusScaleTexture,
              set: (CC, DC) => {
                CC.subsurfaceRadiusScaleTexture = DC
              }
            },
            metadata: DC
          }, CA, DA), (0, jC.g)(CC, null, Qo, {
            kind: "accessor",
            name: "subsurfaceScatterAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: CC => "subsurfaceScatterAnisotropy" in CC,
              get: CC => CC.subsurfaceScatterAnisotropy,
              set: (CC, DC) => {
                CC.subsurfaceScatterAnisotropy = DC
              }
            },
            metadata: DC
          }, lA, oA), (0, jC.g)(CC, null, ro, {
            kind: "accessor",
            name: "coatWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatWeight" in CC,
              get: CC => CC.coatWeight,
              set: (CC, DC) => {
                CC.coatWeight = DC
              }
            },
            metadata: DC
          }, aA, PA), (0, jC.g)(CC, null, yo, {
            kind: "accessor",
            name: "coatWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatWeightTexture" in CC,
              get: CC => CC.coatWeightTexture,
              set: (CC, DC) => {
                CC.coatWeightTexture = DC
              }
            },
            metadata: DC
          }, AA, KA), (0, jC.g)(CC, null, io, {
            kind: "accessor",
            name: "coatColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatColor" in CC,
              get: CC => CC.coatColor,
              set: (CC, DC) => {
                CC.coatColor = DC
              }
            },
            metadata: DC
          }, LA, vA), (0, jC.g)(CC, null, Xo, {
            kind: "accessor",
            name: "coatColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatColorTexture" in CC,
              get: CC => CC.coatColorTexture,
              set: (CC, DC) => {
                CC.coatColorTexture = DC
              }
            },
            metadata: DC
          }, bA, cA), (0, jC.g)(CC, null, Ro, {
            kind: "accessor",
            name: "coatRoughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatRoughness" in CC,
              get: CC => CC.coatRoughness,
              set: (CC, DC) => {
                CC.coatRoughness = DC
              }
            },
            metadata: DC
          }, hA, kA), (0, jC.g)(CC, null, Eo, {
            kind: "accessor",
            name: "coatRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatRoughnessTexture" in CC,
              get: CC => CC.coatRoughnessTexture,
              set: (CC, DC) => {
                CC.coatRoughnessTexture = DC
              }
            },
            metadata: DC
          }, QA, rA), (0, jC.g)(CC, null, xo, {
            kind: "accessor",
            name: "coatRoughnessAnisotropy",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatRoughnessAnisotropy" in CC,
              get: CC => CC.coatRoughnessAnisotropy,
              set: (CC, DC) => {
                CC.coatRoughnessAnisotropy = DC
              }
            },
            metadata: DC
          }, yA, iA), (0, jC.g)(CC, null, no, {
            kind: "accessor",
            name: "coatRoughnessAnisotropyTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatRoughnessAnisotropyTexture" in CC,
              get: CC => CC.coatRoughnessAnisotropyTexture,
              set: (CC, DC) => {
                CC.coatRoughnessAnisotropyTexture = DC
              }
            },
            metadata: DC
          }, XA, RA), (0, jC.g)(CC, null, wo, {
            kind: "accessor",
            name: "coatIor",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatIor" in CC,
              get: CC => CC.coatIor,
              set: (CC, DC) => {
                CC.coatIor = DC
              }
            },
            metadata: DC
          }, EA, xA), (0, jC.g)(CC, null, uo, {
            kind: "accessor",
            name: "coatDarkening",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatDarkening" in CC,
              get: CC => CC.coatDarkening,
              set: (CC, DC) => {
                CC.coatDarkening = DC
              }
            },
            metadata: DC
          }, nA, wA), (0, jC.g)(CC, null, jo, {
            kind: "accessor",
            name: "coatDarkeningTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "coatDarkeningTexture" in CC,
              get: CC => CC.coatDarkeningTexture,
              set: (CC, DC) => {
                CC.coatDarkeningTexture = DC
              }
            },
            metadata: DC
          }, uA, jA), (0, jC.g)(CC, null, So, {
            kind: "accessor",
            name: "fuzzWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzWeight" in CC,
              get: CC => CC.fuzzWeight,
              set: (CC, DC) => {
                CC.fuzzWeight = DC
              }
            },
            metadata: DC
          }, SA, BA), (0, jC.g)(CC, null, Bo, {
            kind: "accessor",
            name: "fuzzWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzWeightTexture" in CC,
              get: CC => CC.fuzzWeightTexture,
              set: (CC, DC) => {
                CC.fuzzWeightTexture = DC
              }
            },
            metadata: DC
          }, sA, ZA), (0, jC.g)(CC, null, so, {
            kind: "accessor",
            name: "fuzzColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzColor" in CC,
              get: CC => CC.fuzzColor,
              set: (CC, DC) => {
                CC.fuzzColor = DC
              }
            },
            metadata: DC
          }, UA, TA), (0, jC.g)(CC, null, Zo, {
            kind: "accessor",
            name: "fuzzColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzColorTexture" in CC,
              get: CC => CC.fuzzColorTexture,
              set: (CC, DC) => {
                CC.fuzzColorTexture = DC
              }
            },
            metadata: DC
          }, dA, MA), (0, jC.g)(CC, null, Uo, {
            kind: "accessor",
            name: "fuzzRoughness",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzRoughness" in CC,
              get: CC => CC.fuzzRoughness,
              set: (CC, DC) => {
                CC.fuzzRoughness = DC
              }
            },
            metadata: DC
          }, IA, eA), (0, jC.g)(CC, null, To, {
            kind: "accessor",
            name: "fuzzRoughnessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "fuzzRoughnessTexture" in CC,
              get: CC => CC.fuzzRoughnessTexture,
              set: (CC, DC) => {
                CC.fuzzRoughnessTexture = DC
              }
            },
            metadata: DC
          }, qA, tA), (0, jC.g)(CC, null, Mo, {
            kind: "accessor",
            name: "geometryThinWalled",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryThinWalled" in CC,
              get: CC => CC.geometryThinWalled,
              set: (CC, DC) => {
                CC.geometryThinWalled = DC
              }
            },
            metadata: DC
          }, FA, JA), (0, jC.g)(CC, null, Io, {
            kind: "accessor",
            name: "geometryNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryNormalTexture" in CC,
              get: CC => CC.geometryNormalTexture,
              set: (CC, DC) => {
                CC.geometryNormalTexture = DC
              }
            },
            metadata: DC
          }, OA, VA), (0, jC.g)(CC, null, eo, {
            kind: "accessor",
            name: "geometryTangent",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryTangent" in CC,
              get: CC => CC.geometryTangent,
              set: (CC, DC) => {
                CC.geometryTangent = DC
              }
            },
            metadata: DC
          }, HA, WA), (0, jC.g)(CC, null, qo, {
            kind: "accessor",
            name: "geometryTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryTangentTexture" in CC,
              get: CC => CC.geometryTangentTexture,
              set: (CC, DC) => {
                CC.geometryTangentTexture = DC
              }
            },
            metadata: DC
          }, mA, fA), (0, jC.g)(CC, null, to, {
            kind: "accessor",
            name: "geometryCoatNormalTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryCoatNormalTexture" in CC,
              get: CC => CC.geometryCoatNormalTexture,
              set: (CC, DC) => {
                CC.geometryCoatNormalTexture = DC
              }
            },
            metadata: DC
          }, GA, gA), (0, jC.g)(CC, null, Fo, {
            kind: "accessor",
            name: "geometryCoatTangent",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryCoatTangent" in CC,
              get: CC => CC.geometryCoatTangent,
              set: (CC, DC) => {
                CC.geometryCoatTangent = DC
              }
            },
            metadata: DC
          }, zA, YA), (0, jC.g)(CC, null, Jo, {
            kind: "accessor",
            name: "geometryCoatTangentTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryCoatTangentTexture" in CC,
              get: CC => CC.geometryCoatTangentTexture,
              set: (CC, DC) => {
                CC.geometryCoatTangentTexture = DC
              }
            },
            metadata: DC
          }, NA, pA), (0, jC.g)(CC, null, Oo, {
            kind: "accessor",
            name: "geometryOpacity",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryOpacity" in CC,
              get: CC => CC.geometryOpacity,
              set: (CC, DC) => {
                CC.geometryOpacity = DC
              }
            },
            metadata: DC
          }, CK, DK), (0, jC.g)(CC, null, Vo, {
            kind: "accessor",
            name: "geometryOpacityTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryOpacityTexture" in CC,
              get: CC => CC.geometryOpacityTexture,
              set: (CC, DC) => {
                CC.geometryOpacityTexture = DC
              }
            },
            metadata: DC
          }, lK, oK), (0, jC.g)(CC, null, Ho, {
            kind: "accessor",
            name: "geometryThickness",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryThickness" in CC,
              get: CC => CC.geometryThickness,
              set: (CC, DC) => {
                CC.geometryThickness = DC
              }
            },
            metadata: DC
          }, aK, PK), (0, jC.g)(CC, null, Wo, {
            kind: "accessor",
            name: "geometryThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "geometryThicknessTexture" in CC,
              get: CC => CC.geometryThicknessTexture,
              set: (CC, DC) => {
                CC.geometryThicknessTexture = DC
              }
            },
            metadata: DC
          }, AK, KK), (0, jC.g)(CC, null, mo, {
            kind: "accessor",
            name: "emissionLuminance",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissionLuminance" in CC,
              get: CC => CC.emissionLuminance,
              set: (CC, DC) => {
                CC.emissionLuminance = DC
              }
            },
            metadata: DC
          }, LK, vK), (0, jC.g)(CC, null, fo, {
            kind: "accessor",
            name: "emissionColor",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissionColor" in CC,
              get: CC => CC.emissionColor,
              set: (CC, DC) => {
                CC.emissionColor = DC
              }
            },
            metadata: DC
          }, bK, cK), (0, jC.g)(CC, null, Go, {
            kind: "accessor",
            name: "emissionColorTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "emissionColorTexture" in CC,
              get: CC => CC.emissionColorTexture,
              set: (CC, DC) => {
                CC.emissionColorTexture = DC
              }
            },
            metadata: DC
          }, hK, kK), (0, jC.g)(CC, null, go, {
            kind: "accessor",
            name: "thinFilmWeight",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmWeight" in CC,
              get: CC => CC.thinFilmWeight,
              set: (CC, DC) => {
                CC.thinFilmWeight = DC
              }
            },
            metadata: DC
          }, QK, rK), (0, jC.g)(CC, null, zo, {
            kind: "accessor",
            name: "thinFilmWeightTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmWeightTexture" in CC,
              get: CC => CC.thinFilmWeightTexture,
              set: (CC, DC) => {
                CC.thinFilmWeightTexture = DC
              }
            },
            metadata: DC
          }, yK, iK), (0, jC.g)(CC, null, Yo, {
            kind: "accessor",
            name: "thinFilmThickness",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmThickness" in CC,
              get: CC => CC.thinFilmThickness,
              set: (CC, DC) => {
                CC.thinFilmThickness = DC
              }
            },
            metadata: DC
          }, XK, RK), (0, jC.g)(CC, null, No, {
            kind: "accessor",
            name: "thinFilmThicknessMin",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmThicknessMin" in CC,
              get: CC => CC.thinFilmThicknessMin,
              set: (CC, DC) => {
                CC.thinFilmThicknessMin = DC
              }
            },
            metadata: DC
          }, EK, xK), (0, jC.g)(CC, null, po, {
            kind: "accessor",
            name: "thinFilmThicknessTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmThicknessTexture" in CC,
              get: CC => CC.thinFilmThicknessTexture,
              set: (CC, DC) => {
                CC.thinFilmThicknessTexture = DC
              }
            },
            metadata: DC
          }, nK, wK), (0, jC.g)(CC, null, Ca, {
            kind: "accessor",
            name: "thinFilmIor",
            static: !1,
            private: !1,
            access: {
              has: CC => "thinFilmIor" in CC,
              get: CC => CC.thinFilmIor,
              set: (CC, DC) => {
                CC.thinFilmIor = DC
              }
            },
            metadata: DC
          }, uK, jK), (0, jC.g)(CC, null, Da, {
            kind: "accessor",
            name: "ambientOcclusionTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "ambientOcclusionTexture" in CC,
              get: CC => CC.ambientOcclusionTexture,
              set: (CC, DC) => {
                CC.ambientOcclusionTexture = DC
              }
            },
            metadata: DC
          }, SK, BK), (0, jC.g)(CC, null, la, {
            kind: "accessor",
            name: "directIntensity",
            static: !1,
            private: !1,
            access: {
              has: CC => "directIntensity" in CC,
              get: CC => CC.directIntensity,
              set: (CC, DC) => {
                CC.directIntensity = DC
              }
            },
            metadata: DC
          }, sK, ZK), (0, jC.g)(CC, null, oa, {
            kind: "accessor",
            name: "environmentIntensity",
            static: !1,
            private: !1,
            access: {
              has: CC => "environmentIntensity" in CC,
              get: CC => CC.environmentIntensity,
              set: (CC, DC) => {
                CC.environmentIntensity = DC
              }
            },
            metadata: DC
          }, UK, TK), (0, jC.g)(CC, null, aa, {
            kind: "accessor",
            name: "useSpecularWeightFromTextureAlpha",
            static: !1,
            private: !1,
            access: {
              has: CC => "useSpecularWeightFromTextureAlpha" in CC,
              get: CC => CC.useSpecularWeightFromTextureAlpha,
              set: (CC, DC) => {
                CC.useSpecularWeightFromTextureAlpha = DC
              }
            },
            metadata: DC
          }, dK, MK), (0, jC.g)(CC, null, Pa, {
            kind: "accessor",
            name: "forceAlphaTest",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceAlphaTest" in CC,
              get: CC => CC.forceAlphaTest,
              set: (CC, DC) => {
                CC.forceAlphaTest = DC
              }
            },
            metadata: DC
          }, IK, eK), (0, jC.g)(CC, null, Aa, {
            kind: "accessor",
            name: "alphaCutOff",
            static: !1,
            private: !1,
            access: {
              has: CC => "alphaCutOff" in CC,
              get: CC => CC.alphaCutOff,
              set: (CC, DC) => {
                CC.alphaCutOff = DC
              }
            },
            metadata: DC
          }, qK, tK), (0, jC.g)(CC, null, Ka, {
            kind: "accessor",
            name: "useAmbientOcclusionFromMetallicTextureRed",
            static: !1,
            private: !1,
            access: {
              has: CC => "useAmbientOcclusionFromMetallicTextureRed" in CC,
              get: CC => CC.useAmbientOcclusionFromMetallicTextureRed,
              set: (CC, DC) => {
                CC.useAmbientOcclusionFromMetallicTextureRed = DC
              }
            },
            metadata: DC
          }, FK, JK), (0, jC.g)(CC, null, La, {
            kind: "accessor",
            name: "useAmbientInGrayScale",
            static: !1,
            private: !1,
            access: {
              has: CC => "useAmbientInGrayScale" in CC,
              get: CC => CC.useAmbientInGrayScale,
              set: (CC, DC) => {
                CC.useAmbientInGrayScale = DC
              }
            },
            metadata: DC
          }, OK, VK), (0, jC.g)(CC, null, va, {
            kind: "getter",
            name: "usePhysicalLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: CC => "usePhysicalLightFalloff" in CC,
              get: CC => CC.usePhysicalLightFalloff
            },
            metadata: DC
          }, null, Ma), (0, jC.g)(CC, null, ba, {
            kind: "getter",
            name: "useGLTFLightFalloff",
            static: !1,
            private: !1,
            access: {
              has: CC => "useGLTFLightFalloff" in CC,
              get: CC => CC.useGLTFLightFalloff
            },
            metadata: DC
          }, null, Ma), (0, jC.g)(CC, null, ca, {
            kind: "accessor",
            name: "useObjectSpaceNormalMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "useObjectSpaceNormalMap" in CC,
              get: CC => CC.useObjectSpaceNormalMap,
              set: (CC, DC) => {
                CC.useObjectSpaceNormalMap = DC
              }
            },
            metadata: DC
          }, HK, WK), (0, jC.g)(CC, null, ha, {
            kind: "accessor",
            name: "useParallax",
            static: !1,
            private: !1,
            access: {
              has: CC => "useParallax" in CC,
              get: CC => CC.useParallax,
              set: (CC, DC) => {
                CC.useParallax = DC
              }
            },
            metadata: DC
          }, mK, fK), (0, jC.g)(CC, null, ka, {
            kind: "accessor",
            name: "useParallaxOcclusion",
            static: !1,
            private: !1,
            access: {
              has: CC => "useParallaxOcclusion" in CC,
              get: CC => CC.useParallaxOcclusion,
              set: (CC, DC) => {
                CC.useParallaxOcclusion = DC
              }
            },
            metadata: DC
          }, GK, gK), (0, jC.g)(CC, null, Qa, {
            kind: "accessor",
            name: "parallaxScaleBias",
            static: !1,
            private: !1,
            access: {
              has: CC => "parallaxScaleBias" in CC,
              get: CC => CC.parallaxScaleBias,
              set: (CC, DC) => {
                CC.parallaxScaleBias = DC
              }
            },
            metadata: DC
          }, zK, YK), (0, jC.g)(CC, null, ra, {
            kind: "accessor",
            name: "disableLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "disableLighting" in CC,
              get: CC => CC.disableLighting,
              set: (CC, DC) => {
                CC.disableLighting = DC
              }
            },
            metadata: DC
          }, NK, pK), (0, jC.g)(CC, null, ya, {
            kind: "accessor",
            name: "forceIrradianceInFragment",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceIrradianceInFragment" in CC,
              get: CC => CC.forceIrradianceInFragment,
              set: (CC, DC) => {
                CC.forceIrradianceInFragment = DC
              }
            },
            metadata: DC
          }, CL, DL), (0, jC.g)(CC, null, ia, {
            kind: "accessor",
            name: "maxSimultaneousLights",
            static: !1,
            private: !1,
            access: {
              has: CC => "maxSimultaneousLights" in CC,
              get: CC => CC.maxSimultaneousLights,
              set: (CC, DC) => {
                CC.maxSimultaneousLights = DC
              }
            },
            metadata: DC
          }, lL, oL), (0, jC.g)(CC, null, Xa, {
            kind: "accessor",
            name: "invertNormalMapX",
            static: !1,
            private: !1,
            access: {
              has: CC => "invertNormalMapX" in CC,
              get: CC => CC.invertNormalMapX,
              set: (CC, DC) => {
                CC.invertNormalMapX = DC
              }
            },
            metadata: DC
          }, aL, PL), (0, jC.g)(CC, null, Ra, {
            kind: "accessor",
            name: "invertNormalMapY",
            static: !1,
            private: !1,
            access: {
              has: CC => "invertNormalMapY" in CC,
              get: CC => CC.invertNormalMapY,
              set: (CC, DC) => {
                CC.invertNormalMapY = DC
              }
            },
            metadata: DC
          }, AL, KL), (0, jC.g)(CC, null, Ea, {
            kind: "accessor",
            name: "twoSidedLighting",
            static: !1,
            private: !1,
            access: {
              has: CC => "twoSidedLighting" in CC,
              get: CC => CC.twoSidedLighting,
              set: (CC, DC) => {
                CC.twoSidedLighting = DC
              }
            },
            metadata: DC
          }, LL, vL), (0, jC.g)(CC, null, xa, {
            kind: "accessor",
            name: "useAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: CC => "useAlphaFresnel" in CC,
              get: CC => CC.useAlphaFresnel,
              set: (CC, DC) => {
                CC.useAlphaFresnel = DC
              }
            },
            metadata: DC
          }, bL, cL), (0, jC.g)(CC, null, na, {
            kind: "accessor",
            name: "useLinearAlphaFresnel",
            static: !1,
            private: !1,
            access: {
              has: CC => "useLinearAlphaFresnel" in CC,
              get: CC => CC.useLinearAlphaFresnel,
              set: (CC, DC) => {
                CC.useLinearAlphaFresnel = DC
              }
            },
            metadata: DC
          }, hL, kL), (0, jC.g)(CC, null, wa, {
            kind: "accessor",
            name: "environmentBRDFTexture",
            static: !1,
            private: !1,
            access: {
              has: CC => "environmentBRDFTexture" in CC,
              get: CC => CC.environmentBRDFTexture,
              set: (CC, DC) => {
                CC.environmentBRDFTexture = DC
              }
            },
            metadata: DC
          }, QL, rL), (0, jC.g)(CC, null, ua, {
            kind: "accessor",
            name: "forceNormalForward",
            static: !1,
            private: !1,
            access: {
              has: CC => "forceNormalForward" in CC,
              get: CC => CC.forceNormalForward,
              set: (CC, DC) => {
                CC.forceNormalForward = DC
              }
            },
            metadata: DC
          }, yL, iL), (0, jC.g)(CC, null, ja, {
            kind: "accessor",
            name: "enableSpecularAntiAliasing",
            static: !1,
            private: !1,
            access: {
              has: CC => "enableSpecularAntiAliasing" in CC,
              get: CC => CC.enableSpecularAntiAliasing,
              set: (CC, DC) => {
                CC.enableSpecularAntiAliasing = DC
              }
            },
            metadata: DC
          }, XL, RL), (0, jC.g)(CC, null, Sa, {
            kind: "accessor",
            name: "useHorizonOcclusion",
            static: !1,
            private: !1,
            access: {
              has: CC => "useHorizonOcclusion" in CC,
              get: CC => CC.useHorizonOcclusion,
              set: (CC, DC) => {
                CC.useHorizonOcclusion = DC
              }
            },
            metadata: DC
          }, EL, xL), (0, jC.g)(CC, null, Ba, {
            kind: "accessor",
            name: "useRadianceOcclusion",
            static: !1,
            private: !1,
            access: {
              has: CC => "useRadianceOcclusion" in CC,
              get: CC => CC.useRadianceOcclusion,
              set: (CC, DC) => {
                CC.useRadianceOcclusion = DC
              }
            },
            metadata: DC
          }, nL, wL), (0, jC.g)(CC, null, sa, {
            kind: "accessor",
            name: "unlit",
            static: !1,
            private: !1,
            access: {
              has: CC => "unlit" in CC,
              get: CC => CC.unlit,
              set: (CC, DC) => {
                CC.unlit = DC
              }
            },
            metadata: DC
          }, uL, jL), (0, jC.g)(CC, null, Za, {
            kind: "accessor",
            name: "applyDecalMapAfterDetailMap",
            static: !1,
            private: !1,
            access: {
              has: CC => "applyDecalMapAfterDetailMap" in CC,
              get: CC => CC.applyDecalMapAfterDetailMap,
              set: (CC, DC) => {
                CC.applyDecalMapAfterDetailMap = DC
              }
            },
            metadata: DC
          }, SL, BL), (0, jC.g)(CC, null, Ua, {
            kind: "accessor",
            name: "debugMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "debugMode" in CC,
              get: CC => CC.debugMode,
              set: (CC, DC) => {
                CC.debugMode = DC
              }
            },
            metadata: DC
          }, sL, ZL), (0, jC.g)(CC, null, Ta, {
            kind: "getter",
            name: "transparencyMode",
            static: !1,
            private: !1,
            access: {
              has: CC => "transparencyMode" in CC,
              get: CC => CC.transparencyMode
            },
            metadata: DC
          }, null, Ma), DC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: DC
          })
        })(), CC.SSS_QUALITY_LOW = 0, CC.SSS_QUALITY_MEDIUM = 1, CC.SSS_QUALITY_HIGH = 2, CC._noiseTextures = {}, CC.ForceGLSL = !1, CC._ShaderLoader = new hD.d((() => [Promise.all([lC.e(641), lC.e(704)]).then((() => lC(65515))), Promise.all([lC.e(646), lC.e(642), lC.e(703), lC.e(708)]).then((() => lC(65527)))]), (() => [Promise.all([lC.e(660), lC.e(662), lC.e(707)]).then((() => lC(65576))), Promise.all([lC.e(660), lC.e(663), lC.e(706), lC.e(709)]).then((() => lC(65585)))])), CC
      })(),
      pD = !1;
    pD || (pD = !0, (0, GC.f)(), (0, OD.f)("BABYLON.OpenPBRMaterial", ND));
    var Cl = lC(39174);
    class Dl {
      constructor(CC) {
        this.name = MD.d.NAME_PROCEDURALTEXTURE, this.mr = CC
      }
      register() {
        this.mr._beforeClearStage.registerStep(MD.d.STEP_BEFORECLEAR_PROCEDURALTEXTURE, this, this._beforeClear)
      }
      rebuild() {}
      dispose() {}
      _beforeClear() {
        if (this.mr.proceduralTexturesEnabled) {
          uD.j.StartPerformanceCounter("Procedural textures", this.mr.proceduralTextures.length > 0);
          for (let CC = 0; CC < this.mr.proceduralTextures.length; CC++) {
            const DC = this.mr.proceduralTextures[CC];
            DC._shouldRender() && DC.render()
          }
          uD.j.EndPerformanceCounter("Procedural textures", this.mr.proceduralTextures.length > 0)
        }
      }
    }
    var ll = lC(42871);
    let ol = (() => {
      var CC;
      let DC, oC, aC, AC, KC, LC = ZC.c,
        vC = [],
        bC = [],
        cC = [],
        hC = [],
        kC = [],
        QC = [],
        yC = [],
        iC = [],
        XC = [];
      return CC = class extends LC {
        get shaderLanguage() {
          return this._shaderLanguage
        }
        constructor(CC, DC, lC, oC) {
          let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
            PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
            AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
            KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          super(null, oC, !PC), this.isEnabled = ((0, jC.k)(this, vC), (0, jC.k)(this, bC, !0)), this.autoClear = ((0, jC.k)(this, cC), (0, jC.k)(this, hC, !0)), this.onGenerated = (0, jC.k)(this, kC), this.onGeneratedObservable = new Cl.c, this.onBeforeGenerationObservable = new Cl.c, this.nodeMaterialSource = null, this.defines = "", this._generateMipMaps = (0, jC.k)(this, QC, void 0), this._drawWrapper = (0, jC.k)(this, yC), this._textures = {}, this._size = (0, jC.k)(this, iC, void 0), this._textureType = (0, jC.k)(this, XC), this._currentRefreshId = -1, this._frameId = -1, this._refreshRate = 1, this._vertexBuffers = {}, this._uniforms = new Array, this._samplers = new Array, this._floats = {}, this._ints = {}, this._floatsArrays = {}, this._colors3 = {}, this._colors4 = {}, this._vectors2 = {}, this._vectors3 = {}, this._vectors4 = {}, this._matrices = {}, this._fallbackTextureUsed = !1, this._cachedDefines = null, this._contentUpdateId = -1, this._rtWrapper = null, null === aC || aC instanceof ZC.c ? (this._options = {}, this._fallbackTexture = aC) : (this._options = aC, this._fallbackTexture = aC.fallbackTexture ?? null), this._shaderLanguage = this._options.shaderLanguage ?? 0;
          let LC = (oC = this.YV() || rC.b.LastCreatedScene)._getComponent(MD.d.NAME_PROCEDURALTEXTURE);
          LC || (LC = new Dl(oC), oC.saC(LC)), this._options.skipSceneRegistration || oC.proceduralTextures.push(this), this._fullEngine = oC.eQ(), this.name = CC, this.isRenderTarget = !0, this._size = DC, this._textureType = KC, this._generateMipMaps = PC, this._drawWrapper = new ll.b(this._fullEngine), this.setFragment(lC);
          const RC = this._createRtWrapper(AC, DC, PC, KC);
          this._texture = RC.texture;
          const EC = [];
          EC.push(1, 1), EC.push(-1, 1), EC.push(-1, -1), EC.push(1, -1), this._vertexBuffers[FC.l.PositionKind] = new FC.l(this._fullEngine, EC, FC.l.PositionKind, !1, !1, 2), this._createIndexBuffer()
        }
        _createRtWrapper(CC, DC, lC, oC) {
          return CC ? (this._rtWrapper = this._fullEngine.createRenderTargetCubeTexture(DC, {
            generateMipMaps: lC,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: oC,
            ...this._options
          }), this.setFloat("face", 0)) : (this._rtWrapper = this._fullEngine.createRenderTargetTexture(DC, {
            generateMipMaps: lC,
            generateDepthBuffer: !1,
            generateStencilBuffer: !1,
            type: oC,
            ...this._options
          }), this._rtWrapper.is3D && (this.setFloat("layer", 0), this.setInt("layerNum", 0))), this._rtWrapper
        }
        getEffect() {
          return this._drawWrapper.effect
        }
        _setEffect(CC) {
          this._drawWrapper.effect = CC
        }
        getContent() {
          return this._contentData && this._frameId === this._contentUpdateId || (this._contentData ? this._contentData.then((CC => {
            this._contentData = this.readPixels(0, 0, CC), this._contentUpdateId = this._frameId
          })) : (this._contentData = this.readPixels(0, 0), this._contentUpdateId = this._frameId)), this._contentData
        }
        _createIndexBuffer() {
          const CC = this._fullEngine,
            DC = [];
          DC.push(0), DC.push(1), DC.push(2), DC.push(0), DC.push(2), DC.push(3), this._indexBuffer = CC.createIndexBuffer(DC)
        }
        _rebuild() {
          const CC = this._vertexBuffers[FC.l.PositionKind];
          CC && CC._rebuild(), this._createIndexBuffer(), this.refreshRate === jD.c.REFRESHRATE_RENDER_ONCE && (this.refreshRate = jD.c.REFRESHRATE_RENDER_ONCE)
        }
        reset() {
          this._drawWrapper.effect?.dispose(), this._drawWrapper.effect = null, this._cachedDefines = null
        }
        _getDefines() {
          return this.defines
        }
        executeWhenReady(CC) {
          if (this.isReady()) return void CC(this);
          const DC = this.getEffect();
          DC && DC.executeWhenCompiled((() => {
            CC(this)
          }))
        }
        isReady() {
          const CC = this._fullEngine;
          if (this.nodeMaterialSource) return this._drawWrapper.effect?.isReady() ?? !1;
          if (!this._fragment) return !1;
          if (this._fallbackTextureUsed) return !0;
          if (!this._texture) return !1;
          const DC = this._getDefines();
          if (this._drawWrapper.effect && DC === this._cachedDefines && this._drawWrapper.effect.isReady()) return !0;
          const oC = {
            vertex: "procedural",
            fragmentElement: this._fragment.fragmentElement,
            fragmentSource: this._fragment.fragmentSource,
            fragment: "string" === typeof this._fragment ? this._fragment : void 0
          };
          return this._cachedDefines !== DC && (this._cachedDefines = DC, this._drawWrapper.effect = CC.createEffect(oC, [FC.l.PositionKind], this._uniforms, this._samplers, DC, void 0, void 0, (() => {
            this._rtWrapper?.dispose(), this._rtWrapper = this._texture = null, this._fallbackTexture && (this._texture = this._fallbackTexture._texture, this._texture && this._texture.incrementReferences()), this._fallbackTextureUsed = !0
          }), void 0, this._shaderLanguage, (async () => {
            this._options.extraInitializationsAsync ? 1 === this.shaderLanguage ? await Promise.all([lC.e(712).then((() => lC(65640))), this._options.extraInitializationsAsync()]) : await Promise.all([lC.e(713).then((() => lC(65644))), this._options.extraInitializationsAsync()]) : 1 === this.shaderLanguage ? await lC.e(712).then((() => lC(65640))) : await lC.e(713).then((() => lC(65644)))
          }))), this._drawWrapper.effect.isReady()
        }
        resetRefreshCounter() {
          this._currentRefreshId = -1
        }
        setFragment(CC) {
          this._fragment = CC
        }
        get refreshRate() {
          return this._refreshRate
        }
        set refreshRate(CC) {
          this._refreshRate = CC, this.resetRefreshCounter()
        }
        _shouldRender() {
          return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture && (this._texture.isReady = !1), !1)
        }
        getRenderSize() {
          return this._size
        }
        resize(CC, DC) {
          if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
          const lC = this._texture.isCube;
          this._rtWrapper.dispose();
          const oC = this._createRtWrapper(lC, CC, DC, this._textureType);
          this._texture = oC.texture, this._size = CC, this._generateMipMaps = DC
        }
        _checkUniform(CC) {
          -1 === this._uniforms.indexOf(CC) && this._uniforms.push(CC)
        }
        setTexture(CC, DC) {
          return -1 === this._samplers.indexOf(CC) && this._samplers.push(CC), this._textures[CC] = DC, this
        }
        setFloat(CC, DC) {
          return this._checkUniform(CC), this._floats[CC] = DC, this
        }
        setInt(CC, DC) {
          return this._checkUniform(CC), this._ints[CC] = DC, this
        }
        setFloats(CC, DC) {
          return this._checkUniform(CC), this._floatsArrays[CC] = DC, this
        }
        setColor3(CC, DC) {
          return this._checkUniform(CC), this._colors3[CC] = DC, this
        }
        setColor4(CC, DC) {
          return this._checkUniform(CC), this._colors4[CC] = DC, this
        }
        setVector2(CC, DC) {
          return this._checkUniform(CC), this._vectors2[CC] = DC, this
        }
        setVector3(CC, DC) {
          return this._checkUniform(CC), this._vectors3[CC] = DC, this
        }
        setVector4(CC, DC) {
          return this._checkUniform(CC), this._vectors4[CC] = DC, this
        }
        setMatrix(CC, DC) {
          return this._checkUniform(CC), this._matrices[CC] = DC, this
        }
        render(CC) {
          const DC = this.YV();
          if (!DC) return;
          const lC = this._fullEngine;
          if (lC.enableEffect(this._drawWrapper), this.onBeforeGenerationObservable.notifyObservers(this), lC.setState(!1), !this.nodeMaterialSource) {
            for (const CC in this._textures) this._drawWrapper.effect.setTexture(CC, this._textures[CC]);
            for (const CC in this._ints) this._drawWrapper.effect.setInt(CC, this._ints[CC]);
            for (const CC in this._floats) this._drawWrapper.effect.setFloat(CC, this._floats[CC]);
            for (const CC in this._floatsArrays) this._drawWrapper.effect.setArray(CC, this._floatsArrays[CC]);
            for (const CC in this._colors3) this._drawWrapper.effect.setColor3(CC, this._colors3[CC]);
            for (const CC in this._colors4) {
              const DC = this._colors4[CC];
              this._drawWrapper.effect.setFloat4(CC, DC.r, DC.g, DC.b, DC.a)
            }
            for (const CC in this._vectors2) this._drawWrapper.effect.setVector2(CC, this._vectors2[CC]);
            for (const CC in this._vectors3) this._drawWrapper.effect.setVector3(CC, this._vectors3[CC]);
            for (const CC in this._vectors4) this._drawWrapper.effect.setVector4(CC, this._vectors4[CC]);
            for (const CC in this._matrices) this._drawWrapper.effect.setMatrix(CC, this._matrices[CC])
          }
          if (!this._texture || !this._rtWrapper) return;
          lC._enableGPUDebugMarkers && lC._debugPushGroup?.(`procedural texture generation for ${this.name}`);
          const oC = lC.currentViewport;
          if (this.isCube)
            for (let aC = 0; aC < 6; aC++) lC.bindFramebuffer(this._rtWrapper, aC, void 0, void 0, !0), lC.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", aC), this.autoClear && lC.clear(DC.clearColor, !0, !1, !1), lC.drawElementsType(PC.b.TriangleFillMode, 0, 6), lC.unBindFramebuffer(this._rtWrapper, !0);
          else {
            let CC = 1;
            this._rtWrapper.is3D ? CC = this._rtWrapper.depth : this._rtWrapper.is2DArray && (CC = this._rtWrapper.layers);
            for (let oC = 0; oC < CC; oC++) {
              if (lC.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, oC), lC.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
                this._drawWrapper.effect?.setFloat("layer", 1 !== CC ? oC / (CC - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", oC);
                for (const CC in this._textures) this._drawWrapper.effect.setTexture(CC, this._textures[CC])
              }
              this.autoClear && lC.clear(DC.clearColor, !0, !1, !1), lC.drawElementsType(PC.b.TriangleFillMode, 0, 6), lC.unBindFramebuffer(this._rtWrapper, !this._generateMipMaps)
            }
          }
          oC && lC.setViewport(oC), this.isCube && lC.generateMipMapsForCubemap(this._texture, !0), lC._enableGPUDebugMarkers && lC._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
        }
        clone() {
          const DC = this.getSize(),
            lC = new CC(this.name, DC.width, this._fragment, this.YV(), this._fallbackTexture, this._generateMipMaps);
          return lC.hasAlpha = this.hasAlpha, lC.level = this.level, lC.coordinatesMode = this.coordinatesMode, lC
        }
        dispose() {
          const CC = this.YV();
          if (!CC) return;
          const DC = CC.proceduralTextures.indexOf(this);
          DC >= 0 && CC.proceduralTextures.splice(DC, 1);
          const lC = this._vertexBuffers[FC.l.PositionKind];
          lC && (lC.dispose(), this._vertexBuffers[FC.l.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
        }
      }, (() => {
        const lC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
        DC = [(0, SC.J)()], oC = [(0, SC.J)()], aC = [(0, SC.J)()], AC = [(0, SC.J)()], KC = [(0, SC.J)()], (0, jC.g)(CC, null, KC, {
          kind: "getter",
          name: "refreshRate",
          static: !1,
          private: !1,
          access: {
            has: CC => "refreshRate" in CC,
            get: CC => CC.refreshRate
          },
          metadata: lC
        }, null, vC), (0, jC.g)(null, null, DC, {
          kind: "field",
          name: "isEnabled",
          static: !1,
          private: !1,
          access: {
            has: CC => "isEnabled" in CC,
            get: CC => CC.isEnabled,
            set: (CC, DC) => {
              CC.isEnabled = DC
            }
          },
          metadata: lC
        }, bC, cC), (0, jC.g)(null, null, oC, {
          kind: "field",
          name: "autoClear",
          static: !1,
          private: !1,
          access: {
            has: CC => "autoClear" in CC,
            get: CC => CC.autoClear,
            set: (CC, DC) => {
              CC.autoClear = DC
            }
          },
          metadata: lC
        }, hC, kC), (0, jC.g)(null, null, aC, {
          kind: "field",
          name: "_generateMipMaps",
          static: !1,
          private: !1,
          access: {
            has: CC => "_generateMipMaps" in CC,
            get: CC => CC._generateMipMaps,
            set: (CC, DC) => {
              CC._generateMipMaps = DC
            }
          },
          metadata: lC
        }, QC, yC), (0, jC.g)(null, null, AC, {
          kind: "field",
          name: "_size",
          static: !1,
          private: !1,
          access: {
            has: CC => "_size" in CC,
            get: CC => CC._size,
            set: (CC, DC) => {
              CC._size = DC
            }
          },
          metadata: lC
        }, iC, XC), lC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: lC
        })
      })(), CC
    })();

    function al(CC) {
      return "texture" in CC
    }

    function Pl(CC) {
      return "value" in CC
    }
    async function Al(CC, DC, oC) {
      const aC = [DC.red, DC.green, DC.blue, DC.alpha],
        PC = [],
        AC = [];
      for (let lC = 0; lC < 4; lC++) {
        const CC = aC[lC];
        if (CC)
          if (al(CC)) {
            if (CC.sourceChannel < 0 || CC.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
            let DC = PC.indexOf(CC.texture); - 1 === DC && (DC = PC.length, PC.push(CC.texture)), AC[lC] = DC
          } else {
            if (!Pl(CC)) throw new Error("Invalid channel input configuration");
            if (CC.value < 0 || CC.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
            AC[lC] = -1
          }
        else AC[lC] = -1
      }
      let KC = DC.outputSize;
      if (!KC && PC.length > 0) {
        let CC = 0;
        for (const DC of PC) {
          const lC = DC.getSize(),
            oC = Math.max(lC.width, lC.height);
          oC > CC && (CC = oC, KC = lC.width === lC.height ? CC : lC)
        }
      }
      KC = KC || 512;
      const LC = [],
        vC = new Set;
      for (let lC = 0; lC < 4; lC++) {
        const CC = aC[lC],
          DC = ["RED", "GREEN", "BLUE", "ALPHA"][lC];
        if (CC && al(CC)) {
          LC.push(`${DC}_FROM_TEXTURE`);
          const CC = AC[lC];
          vC.add(CC)
        }
      }
      vC.forEach((CC => {
        LC.push(`USE_TEXTURE${CC}`)
      }));
      const bC = {
          type: 2,
          format: 5,
          samplingMode: 1,
          generateDepthBuffer: !1,
          generateMipMaps: !1,
          shaderLanguage: oC.eQ().isWebGPU ? 1 : 0,
          extraInitializationsAsync: async () => {
            oC.eQ().isWebGPU ? await Promise.all([lC.e(710).then((() => lC(65631)))]) : await Promise.all([lC.e(711).then((() => lC(65638)))])
          },
          skipSceneRegistration: !0
        },
        cC = new ol(CC, KC, "textureMerger", oC, bC);
      cC.refreshRate = -1, cC.defines = LC.length > 0 ? "#define " + LC.join("\n#define ") + "\n" : "";
      for (let lC = 0; lC < PC.length; lC++) hC = PC[lC], (kC = cC).uOffset = hC.uOffset, kC.vOffset = hC.vOffset, kC.uScale = hC.uScale, kC.vScale = hC.vScale, kC.uAng = hC.uAng, kC.vAng = hC.vAng, kC.wAng = hC.wAng, kC.uRotationCenter = hC.uRotationCenter, kC.vRotationCenter = hC.vRotationCenter, cC.setTexture(`inputTexture${lC}`, PC[lC]);
      var hC, kC;
      for (let lC = 0; lC < 4; lC++) {
        const CC = aC[lC],
          DC = ["red", "green", "blue", "alpha"][lC];
        if (CC && al(CC)) {
          const oC = AC[lC];
          cC.setInt(`${DC}TextureIndex`, oC), cC.setInt(`${DC}SourceChannel`, CC.sourceChannel)
        } else {
          let oC;
          oC = CC && Pl(CC) ? CC.value : 3 === lC ? 1 : 0, cC.setFloat(`${DC}ConstantValue`, oC)
        }
      }
      return await new Promise(((CC, DC) => {
        cC.executeWhenReady((() => {
          try {
            cC.render(), CC(cC)
          } catch (lC) {
            DC(lC instanceof Error ? lC : new Error(String(lC)))
          }
        }))
      }))
    }

    function Kl(CC, DC) {
      return {
        texture: CC,
        sourceChannel: DC
      }
    }

    function Ll(CC) {
      return {
        value: CC
      }
    }

    function vl(CC, DC, lC, oC) {
      return {
        red: CC,
        green: DC,
        blue: lC,
        alpha: oC
      }
    }
    var bl = lC(42357),
      cl = lC(42452),
      hl = lC(39157),
      kl = lC(42513),
      Ql = lC(42438);
    class rl {
      constructor() {
        this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
      }
    }
    class yl extends bl.c {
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
        return !!this._options?.enableMultiview || this.hr > 1 && !this.disableUniformBuffers
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new rl;
        super(null), void 0 === CC.deterministicLockstep && (CC.deterministicLockstep = !1), void 0 !== CC.timeStep && (this._timeStep = CC.timeStep), void 0 === CC.lockstepMaxSteps && (CC.lockstepMaxSteps = 4), this._options = CC, hl.d.SetMatrixPrecision(!!CC.useHighPrecisionMatrix), this._caps = {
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
        }, CC.enableMultiview && (this._caps.multiview = {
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
        }, CC.renderingCanvas && (this._renderingCanvas = CC.renderingCanvas), BC.c.Log(`Babylon.js v${bl.c.Version} - Null engine`);
        const DC = "undefined" !== typeof self ? self : "undefined" !== typeof global ? global : window;
        "undefined" === typeof URL && (DC.URL = {
          createObjectURL: function() {},
          revokeObjectURL: function() {}
        }), "undefined" === typeof Blob && (DC.Blob = function() {})
      }
      createVertexBuffer(CC) {
        const DC = new cl.d;
        return DC.references = 1, DC
      }
      createIndexBuffer(CC) {
        const DC = new cl.d;
        return DC.references = 1, DC
      }
      clear(CC, DC, lC) {}
      getRenderWidth() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._options.renderWidth
      }
      getRenderHeight() {
        return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._options.renderHeight
      }
      setViewport(CC, DC, lC) {
        this._cachedViewport = CC
      }
      createUniformBuffer(CC) {
        const DC = new cl.d;
        return DC.references = 1, DC.mc = CC instanceof Array ? CC.length * Float32Array.BYTES_PER_ELEMENT : CC.byteLength, DC
      }
      createDynamicUniformBuffer(CC) {
        return this.createUniformBuffer(CC)
      }
      updateUniformBuffer(CC, DC, lC, oC) {}
      bindUniformBufferBase(CC, DC, lC) {}
      bindUniformBlock(CC, DC, lC) {}
      createShaderProgram(CC, DC, lC, oC, aC) {
        return {
          __SPECTOR_rebuildProgram: null
        }
      }
      getUniforms(CC, DC) {
        return []
      }
      getAttributes(CC, DC) {
        return []
      }
      bindSamplers(CC) {
        this._currentEffect = null
      }
      enableEffect(CC) {
        CC = null !== CC && (0, Ql.c)(CC) ? CC.effect : CC, this._currentEffect = CC, CC && (CC.onBind && CC.onBind(CC), CC._onBindObservable && CC._onBindObservable.notifyObservers(CC))
      }
      setStateCullFaceType(CC, DC) {}
      setState(CC) {}
      setIntArray(CC, DC) {
        return !0
      }
      setIntArray2(CC, DC) {
        return !0
      }
      setIntArray3(CC, DC) {
        return !0
      }
      setIntArray4(CC, DC) {
        return !0
      }
      setFloatArray(CC, DC) {
        return !0
      }
      setFloatArray2(CC, DC) {
        return !0
      }
      setFloatArray3(CC, DC) {
        return !0
      }
      setFloatArray4(CC, DC) {
        return !0
      }
      setArray(CC, DC) {
        return !0
      }
      setArray2(CC, DC) {
        return !0
      }
      setArray3(CC, DC) {
        return !0
      }
      setArray4(CC, DC) {
        return !0
      }
      setMatrices(CC, DC) {
        return !0
      }
      setMatrix3x3(CC, DC) {
        return !0
      }
      setMatrix2x2(CC, DC) {
        return !0
      }
      setFloat(CC, DC) {
        return !0
      }
      setFloat2(CC, DC, lC) {
        return !0
      }
      setFloat3(CC, DC, lC, oC) {
        return !0
      }
      setBool(CC, DC) {
        return !0
      }
      setFloat4(CC, DC, lC, oC, aC) {
        return !0
      }
      setAlphaMode(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._alphaMode[lC] !== CC && (this.alphaState.setAlphaBlend(0 !== CC, 0), DC || this.setDepthWrite(0 === CC), this._alphaMode[lC] = CC)
      }
      bindBuffers(CC, DC, lC) {}
      wipeCaches(CC) {
        this.preventCacheWipeBetweenFrames || (this.resetTextureCache(), this._currentEffect = null, CC && (this._currentProgram = null, this._stencilStateComposer.reset(), this.depthCullingState.reset(), this.alphaState.reset()), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._cachedEffectForVertexBuffers = null)
      }
      draw(CC, DC, lC, oC) {}
      drawElementsType(CC, DC, lC, oC) {}
      drawArraysType(CC, DC, lC, oC) {}
      _createTexture() {
        return {}
      }
      _releaseTexture(CC) {}
      createTexture(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
          AC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          KC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null;
        const LC = new SD.c(this, 1),
          vC = String(CC);
        return LC.url = vC, LC.generateMipMaps = !DC, LC.samplingMode = aC, LC.invertY = lC, LC.baseWidth = this._options.textureSize, LC.baseHeight = this._options.textureSize, LC.width = this._options.textureSize, LC.height = this._options.textureSize, KC && (LC.format = KC), AC && (LC._buffer = AC), LC.isReady = !0, PC && setTimeout((() => {
          PC(LC)
        })), this._internalTexturesCache.push(LC), LC
      }
      _createHardwareRenderTargetWrapper(CC, DC, lC) {
        const oC = new kl.c(CC, DC, lC, this);
        return this._renderTargetWrapperCache.push(oC), oC
      }
      createRenderTargetTexture(CC, DC) {
        const lC = this._createHardwareRenderTargetWrapper(!1, !1, CC),
          oC = {};
        void 0 !== DC && "object" === typeof DC ? (oC.generateMipMaps = DC.generateMipMaps, oC.generateDepthBuffer = void 0 === DC.generateDepthBuffer || DC.generateDepthBuffer, oC.generateStencilBuffer = oC.generateDepthBuffer && DC.generateStencilBuffer, oC.type = void 0 === DC.type ? 0 : DC.type, oC.samplingMode = void 0 === DC.samplingMode ? 3 : DC.samplingMode) : (oC.generateMipMaps = DC, oC.generateDepthBuffer = !0, oC.generateStencilBuffer = !1, oC.type = 0, oC.samplingMode = 3);
        const aC = new SD.c(this, 5);
        lC.setTexture(aC);
        const PC = CC.width || CC,
          AC = CC.height || CC;
        return lC._generateDepthBuffer = oC.generateDepthBuffer, lC._generateStencilBuffer = !!oC.generateStencilBuffer, aC.baseWidth = PC, aC.baseHeight = AC, aC.width = PC, aC.height = AC, aC.isReady = !0, aC.samples = 1, aC.generateMipMaps = !!oC.generateMipMaps, aC.samplingMode = oC.samplingMode, aC.type = oC.type, this._internalTexturesCache.push(aC), lC
      }
      createMultiviewRenderTargetTexture(CC, DC) {
        if (!this.getCaps().multiview) throw new Error("Multiview is not supported");
        const lC = this._createHardwareRenderTargetWrapper(!1, !1, {
            width: CC,
            height: DC
          }),
          oC = new SD.c(this, 5, !0);
        return oC.baseWidth = CC, oC.baseHeight = DC, oC.width = CC, oC.height = DC, oC.isMultiview = !0, oC.isReady = !0, oC.format = 5, oC.samples = 1, lC.setTextures(oC), lC
      }
      bindMultiviewFramebuffer(CC) {
        this.bindFramebuffer(CC, void 0, void 0, void 0, !0)
      }
      createRenderTargetCubeTexture(CC, DC) {
        const lC = this._createHardwareRenderTargetWrapper(!1, !0, CC),
          oC = {
            generateMipMaps: !0,
            generateDepthBuffer: !0,
            generateStencilBuffer: !1,
            type: 0,
            samplingMode: 3,
            format: 5,
            ...DC
          };
        oC.generateStencilBuffer = oC.generateDepthBuffer && oC.generateStencilBuffer, (1 !== oC.type || this._caps.textureFloatLinearFiltering) && (2 !== oC.type || this._caps.textureHalfFloatLinearFiltering) || (oC.samplingMode = 1), lC._generateDepthBuffer = oC.generateDepthBuffer, lC._generateStencilBuffer = !!oC.generateStencilBuffer;
        const aC = new SD.c(this, 5);
        return aC.baseWidth = CC, aC.baseHeight = CC, aC.width = CC, aC.height = CC, aC.isReady = !0, aC.isCube = !0, aC.samples = 1, aC.generateMipMaps = !!oC.generateMipMaps, aC.samplingMode = oC.samplingMode, aC.type = oC.type, this._internalTexturesCache.push(aC), lC
      }
      updateTextureSamplingMode(CC, DC) {
        DC.samplingMode = CC
      }
      createRawTexture(CC, DC, lC, oC, aC, PC, AC) {
        let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
          LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          vC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
        const bC = new SD.c(this, 3);
        return bC.baseWidth = DC, bC.baseHeight = lC, bC.width = DC, bC.height = lC, bC.format = oC, bC.generateMipMaps = aC, bC.samplingMode = AC, bC.invertY = PC, bC._compression = KC, bC.type = LC, bC._useSRGBBuffer = vC, this._doNotHandleContextLost || (bC._bufferView = CC), bC
      }
      updateRawTexture(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        CC && (CC._bufferView = DC, CC.format = lC, CC.invertY = oC, CC._compression = aC, CC.type = PC, CC._useSRGBBuffer = AC)
      }
      bindFramebuffer(CC, DC, lC, oC, aC) {
        this._currentRenderTarget && this.unBindFramebuffer(this._currentRenderTarget), this._currentRenderTarget = CC, this._currentFramebuffer = null, this._cachedViewport && !aC && this.setViewport(this._cachedViewport, lC, oC)
      }
      unBindFramebuffer(CC) {
        let DC = arguments.length > 2 ? arguments[2] : void 0;
        this._currentRenderTarget = null, DC && DC(), this._currentFramebuffer = null
      }
      createDynamicVertexBuffer(CC) {
        const DC = new cl.d;
        return DC.references = 1, DC.mc = 1, DC
      }
      updateDynamicTexture(CC, DC, lC) {}
      areAllEffectsReady() {
        return !0
      }
      getError() {
        return 0
      }
      _getUnpackAlignement() {
        return 1
      }
      _unpackFlipY(CC) {}
      updateDynamicIndexBuffer(CC, DC) {}
      updateDynamicVertexBuffer(CC, DC, lC, oC) {}
      _bindTextureDirectly(CC, DC) {
        return this._boundTexturesCache[this._activeChannel] !== DC && (this._boundTexturesCache[this._activeChannel] = DC, !0)
      }
      _bindTexture(CC, DC) {
        CC < 0 || this._bindTextureDirectly(0, DC)
      }
      _deleteBuffer(CC) {}
      releaseEffects() {}
      displayLoadingUI() {}
      hideLoadingUI() {}
      set loadingUIText(CC) {}
      flushFramebuffer() {}
      _uploadCompressedDataToTextureDirectly(CC, DC, lC, oC, aC) {}
      _uploadDataToTextureDirectly(CC, DC) {}
      _uploadArrayBufferViewToTexture(CC, DC) {}
      _uploadImageToTexture(CC, DC) {}
    }
    lC(42576), lC(42625), lC(42568);
    async function il(CC) {
      const DC = CC.getInternalTexture();
      if (!DC || 1 !== DC.source) return null;
      if (DC.invertY) {
        const DC = CC.YV()?.eQ();
        if (!(DC instanceof yl)) return null
      }
      const lC = DC._buffer;
      let oC, PC = CC.mimeType;
      try {
        lC ? ArrayBuffer.isView(lC) ? oC = lC.buffer.slice(lC.byteOffset, lC.byteOffset + lC.byteLength) : lC instanceof ArrayBuffer ? oC = lC : lC instanceof Blob ? (oC = await lC.arrayBuffer(), PC = lC.type || PC) : "string" === typeof lC ? (oC = await aC.Tools.LoadFileAsync(lC), PC = (0, LC.c)(lC) || PC) : "undefined" !== typeof HTMLImageElement && lC instanceof HTMLImageElement && (oC = await aC.Tools.LoadFileAsync(lC.src), PC = (0, LC.c)(lC.src) || PC) : (oC = await aC.Tools.LoadFileAsync(DC.url), PC = (0, LC.c)(DC.url) || PC)
      } catch {
        return null
      }
      if (oC && !PC && DC.url) {
        const CC = DC.url.match(/^data:([^;,]+)/);
        PC = CC ? CC[1] : (0, LC.c)(DC.url)
      }
      return oC && PC ? {
        data: oC,
        mimeType: PC
      } : null
    }
    const Xl = 1e-6,
      Rl = new yC.Color3(.04, .04, .04),
      El = 1024,
      xl = yC.Color3.White(),
      nl = yC.Color3.BlackReadOnly;

    function wl(CC) {
      switch (CC) {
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

    function ul(CC, DC, lC) {
      if (DC < Rl.r) return 0;
      const oC = Rl.r,
        aC = CC * lC / (1 - Rl.r) + DC - 2 * Rl.r,
        PC = aC * aC - 4 * oC * (Rl.r - DC);
      return RC.Clamp((-aC + Math.sqrt(PC)) / (2 * oC), 0, 1)
    }

    function jl(CC) {
      const DC = CC.diffuseColor.toLinearSpace(CC.YV().eQ().useExactSrgbConversions).scale(.5),
        lC = CC.alpha,
        oC = function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new tC.i(0, 1),
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new tC.i(0, .1),
            oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tC.i(0, .1),
            aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tC.i(1300, .1);
          return function(CC, DC, lC, oC, aC) {
            return (1 - CC) * (1 - CC) * (1 - CC) * DC + 3 * (1 - CC) * (1 - CC) * CC * lC + 3 * (1 - CC) * CC * CC * oC + CC * CC * CC * aC
          }(Math.pow(CC / aC.x, .333333), DC.y, lC.y, oC.y, aC.y)
        }(RC.Clamp(CC.specularPower, 0, El));
      return {
        baseColorFactor: [DC.r, DC.g, DC.b, lC],
        metallicFactor: 0,
        roughnessFactor: oC
      }
    }

    function Sl(CC, DC) {
      DC.needAlphaBlending() ? CC.alphaMode = "BLEND" : DC.needAlphaTesting() && (CC.alphaMode = "MASK", CC.alphaCutoff = DC.alphaCutOff)
    }

    function Bl(CC, DC, lC) {
      const oC = new Uint8Array(CC * DC * 4);
      for (let aC = 0; aC < oC.length; aC += 4) oC[aC] = oC[aC + 1] = oC[aC + 2] = oC[aC + 3] = 255;
      return nC.b.CreateRGBATexture(oC, CC, DC, lC)
    }

    function sl(CC) {
      if (CC instanceof Uint8Array) {
        const DC = CC.length,
          lC = new Float32Array(CC.length);
        for (let oC = 0; oC < DC; ++oC) lC[oC] = CC[oC] / 255;
        return lC
      }
      if (CC instanceof Float32Array) return CC;
      throw new Error("Unsupported pixel format!")
    }
    class Zl {
      constructor(CC) {
        this._exporter = CC, this._textureMap = new Map, this._internalTextureToImage = {}
      }
      getTextureInfo(CC) {
        return CC ? this._textureMap.get(CC.uniqueId) ?? null : null
      }
      async exportStandardMaterialAsync(CC, DC) {
        const lC = jl(CC),
          oC = {
            name: CC.name
          };
        if (null == CC.backFaceCulling || CC.backFaceCulling || (CC.twoSidedLighting || aC.Tools.Warn(CC.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), oC.doubleSided = !0), DC) {
          const DC = [],
            aC = CC.diffuseTexture;
          aC && DC.push(this.exportTextureAsync(aC).then((CC => {
            CC && (lC.baseColorTexture = CC)
          })));
          const PC = CC.bumpTexture;
          PC && DC.push(this.exportTextureAsync(PC).then((CC => {
            CC && (oC.normalTexture = CC, 1 !== PC.level && (oC.normalTexture.scale = PC.level))
          })));
          const AC = CC.emissiveTexture;
          AC && (oC.emissiveFactor = [1, 1, 1], DC.push(this.exportTextureAsync(AC).then((CC => {
            CC && (oC.emissiveTexture = CC)
          }))));
          const KC = CC.ambientTexture;
          KC && DC.push(this.exportTextureAsync(KC).then((CC => {
            if (CC) {
              const DC = {
                index: CC.index
              };
              oC.occlusionTexture = DC
            }
          }))), DC.length > 0 && (this._exporter._materialNeedsUVsSet.add(CC), await Promise.all(DC))
        }(CC.alpha < 1 || CC.opacityTexture) && (CC.alphaMode === wC.b.ALPHA_COMBINE ? oC.alphaMode = "BLEND" : aC.Tools.Warn(CC.name + ": glTF 2.0 does not support alpha mode: " + CC.alphaMode.toString())), CC.emissiveColor && !CC.emissiveColor.equalsWithEpsilon(nl, Xl) && (oC.emissiveFactor = CC.emissiveColor.OaC()), oC.pbrMetallicRoughness = lC, Sl(oC, CC), await this._finishMaterialAsync(oC, CC);
        const PC = this._exporter._materials;
        return PC.push(oC), PC.length - 1
      }
      async _finishMaterialAsync(CC, DC) {
        const lC = await this._exporter._extensionsPostExportMaterialAdditionalTexturesAsync("exportMaterial", CC, DC),
          oC = [];
        for (const aC of lC) oC.push(this.exportTextureAsync(aC));
        await Promise.all(oC), await this._exporter._extensionsPostExportMaterialAsync("exportMaterial", CC, DC)
      }
      _resizeTexturesToSameDimensions(CC, DC, lC) {
        const oC = CC ? CC.getSize() : {
            width: 0,
            height: 0
          },
          aC = DC ? DC.getSize() : {
            width: 0,
            height: 0
          };
        let PC, AC;
        return oC.width < aC.width ? (PC = CC && CC instanceof xC.d ? EC.k.CreateResizedCopy(CC, aC.width, aC.height, !0) : Bl(aC.width, aC.height, lC), AC = DC) : oC.width > aC.width ? (AC = DC && DC instanceof xC.d ? EC.k.CreateResizedCopy(DC, oC.width, oC.height, !0) : Bl(oC.width, oC.height, lC), PC = CC) : (PC = CC, AC = DC), {
          texture1: PC,
          texture2: AC
        }
      }
      async _convertSpecularGlossinessTexturesToMetallicRoughnessAsync(CC, DC, lC) {
        const oC = new Array;
        if (!CC && !DC) return await Promise.reject("diffuse and specular glossiness textures are not defined!");
        const aC = CC ? CC.YV() : DC ? DC.YV() : null;
        if (aC) {
          const PC = this._resizeTexturesToSameDimensions(CC, DC, aC),
            AC = PC.texture1?.getSize();
          let KC, LC;
          const vC = AC.width,
            bC = AC.height,
            cC = await PC.texture1.readPixels(),
            hC = await PC.texture2.readPixels();
          if (!cC) return await Promise.reject("Failed to retrieve pixels from diffuse texture!");
          if (KC = sl(cC), !hC) return await Promise.reject("Failed to retrieve pixels from specular glossiness texture!");
          LC = sl(hC);
          const kC = LC.byteLength,
            QC = new Uint8Array(kC),
            rC = new Uint8Array(kC),
            iC = 4,
            XC = new yC.Color3(0, 0, 0);
          let RC = 0,
            EC = 0;
          for (let CC = 0; CC < bC; ++CC)
            for (let DC = 0; DC < vC; ++DC) {
              const oC = (vC * CC + DC) * iC,
                AC = {
                  diffuseColor: new yC.Color3(KC[oC], KC[oC + 1], KC[oC + 2]).toLinearSpace(aC.eQ().useExactSrgbConversions).multiply(lC.diffuseColor),
                  specularColor: new yC.Color3(LC[oC], LC[oC + 1], LC[oC + 2]).toLinearSpace(aC.eQ().useExactSrgbConversions).multiply(lC.specularColor),
                  glossiness: LC[oC + 3] * lC.glossiness
                },
                bC = this._convertSpecularGlossinessToMetallicRoughness(AC);
              XC.r = Math.max(XC.r, bC.baseColor.r), XC.g = Math.max(XC.g, bC.baseColor.g), XC.b = Math.max(XC.b, bC.baseColor.b), RC = Math.max(RC, bC.metallic), EC = Math.max(EC, bC.roughness), rC[oC] = 255 * bC.baseColor.r, rC[oC + 1] = 255 * bC.baseColor.g, rC[oC + 2] = 255 * bC.baseColor.b, rC[oC + 3] = PC.texture1.hasAlpha ? 255 * KC[oC + 3] : 255, QC[oC] = 0, QC[oC + 1] = 255 * bC.roughness, QC[oC + 2] = 255 * bC.metallic, QC[oC + 3] = 255
            }
          const xC = {
            baseColor: XC,
            metallic: RC,
            roughness: EC
          };
          let nC = !1,
            wC = !1;
          for (let CC = 0; CC < bC; ++CC)
            for (let DC = 0; DC < vC; ++DC) {
              const lC = (vC * CC + DC) * iC;
              rC[lC] /= xC.baseColor.r > Xl ? xC.baseColor.r : 1, rC[lC + 1] /= xC.baseColor.g > Xl ? xC.baseColor.g : 1, rC[lC + 2] /= xC.baseColor.b > Xl ? xC.baseColor.b : 1;
              const oC = yC.Color3.FromInts(rC[lC], rC[lC + 1], rC[lC + 2]).toGammaSpace(aC.eQ().useExactSrgbConversions);
              rC[lC] = 255 * oC.r, rC[lC + 1] = 255 * oC.g, rC[lC + 2] = 255 * oC.b, oC.equalsWithEpsilon(xl, Xl) || (wC = !0), QC[lC + 1] /= xC.roughness > Xl ? xC.roughness : 1, QC[lC + 2] /= xC.metallic > Xl ? xC.metallic : 1;
              yC.Color3.FromInts(255, QC[lC + 1], QC[lC + 2]).equalsWithEpsilon(xl, Xl) || (nC = !0)
            }
          return nC && oC.push((0, uC.EncodeImageAsync)(QC, vC, bC).then((CC => {
            xC.metallicRoughnessTextureData = CC
          }))), wC && oC.push((0, uC.EncodeImageAsync)(rC, vC, bC).then((CC => {
            xC.baseColorTextureData = CC
          }))), await Promise.all(oC).then((() => xC))
        }
        return await Promise.reject("_ConvertSpecularGlossinessTexturesToMetallicRoughness: Scene from textures is missing!")
      }
      _convertSpecularGlossinessToMetallicRoughness(CC) {
        const DC = this._getPerceivedBrightness(CC.diffuseColor),
          lC = this._getPerceivedBrightness(CC.specularColor),
          oC = 1 - this._getMaxComponent(CC.specularColor),
          aC = ul(DC, lC, oC),
          PC = CC.diffuseColor.scale(oC / (1 - Rl.r) / Math.max(1 - aC, Xl)),
          AC = CC.specularColor.subtract(Rl.scale(1 - aC)).scale(1 / Math.max(aC, Xl));
        let KC = yC.Color3.Lerp(PC, AC, aC * aC);
        KC = KC.clampToRef(0, 1, KC);
        return {
          baseColor: KC,
          metallic: aC,
          roughness: 1 - CC.glossiness
        }
      }
      _getPerceivedBrightness(CC) {
        return Math.sqrt(.299 * CC.r * CC.r + .587 * CC.g * CC.g + .114 * CC.b * CC.b)
      }
      _getMaxComponent(CC) {
        return Math.max(CC.r, Math.max(CC.g, CC.b))
      }
      async _convertMetalRoughFactorsToMetallicRoughnessAsync(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        const vC = [],
          bC = {
            baseColor: CC,
            metallic: DC,
            roughness: lC
          };
        if (LC)
          if (AC instanceof ND) {
            if (AC.geometryOpacityTexture) {
              const CC = oC && oC.getInternalTexture() ? oC.getInternalTexture().uniqueId : 0,
                DC = AC.geometryOpacityTexture && AC.geometryOpacityTexture.getInternalTexture() ? AC.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
                lC = Number(`${CC}${DC}`),
                aC = this._textureMap.get(lC);
              aC ? KC.baseColorTexture = aC : vC.push(Al("baseColorOpacityTexture", vl(oC ? Kl(oC, 0) : Ll(1), oC ? Kl(oC, 1) : Ll(1), oC ? Kl(oC, 2) : Ll(1), Kl(AC.geometryOpacityTexture, 0)), AC.YV()).then((async CC => {
                const DC = await this.exportTextureAsync(CC, lC);
                DC && (KC.baseColorTexture = DC)
              })))
            } else oC && vC.push(this.exportTextureAsync(oC).then((CC => {
              CC && (KC.baseColorTexture = CC)
            })));
            if (AC._useMetallicFromMetallicTextureBlue && aC) vC.push(this.exportTextureAsync(aC).then((CC => {
              CC && (KC.metallicRoughnessTexture = CC)
            })));
            else if (PC || aC) {
              const CC = aC && aC.getInternalTexture() ? aC.getInternalTexture().uniqueId : 0,
                DC = PC && PC.getInternalTexture() ? PC.getInternalTexture().uniqueId : 0,
                lC = Number(`${CC}${DC}`),
                oC = this._textureMap.get(lC);
              oC ? KC.metallicRoughnessTexture = oC : vC.push(Al("MetalRoughTexture", vl(AC.ambientOcclusionTexture ? Kl(AC.ambientOcclusionTexture, 0) : Ll(1), PC ? Kl(PC, 0) : Ll(1), aC ? Kl(aC, 0) : Ll(1)), AC.YV()).then((async CC => {
                const DC = await this.exportTextureAsync(CC, lC);
                DC && (KC.metallicRoughnessTexture = DC)
              })))
            }
          } else oC && vC.push(this.exportTextureAsync(oC).then((CC => {
            CC && (KC.baseColorTexture = CC)
          }))), aC && vC.push(this.exportTextureAsync(aC).then((CC => {
            CC && (KC.metallicRoughnessTexture = CC)
          })));
        return vC.length > 0 && (this._exporter._materialNeedsUVsSet.add(AC), await Promise.all(vC)), bC
      }
      _getTextureSampler(CC) {
        const DC = {};
        if (!CC || !(CC instanceof xC.d)) return DC;
        const lC = this._getGLTFTextureWrapMode(CC.wrapU);
        10497 !== lC && (DC.wrapS = lC);
        const oC = this._getGLTFTextureWrapMode(CC.wrapV);
        switch (10497 !== oC && (DC.wrapT = oC), CC.samplingMode) {
          case xC.d.LINEAR_LINEAR:
            DC.magFilter = 9729, DC.minFilter = 9729;
            break;
          case xC.d.LINEAR_NEAREST:
            DC.magFilter = 9729, DC.minFilter = 9728;
            break;
          case xC.d.NEAREST_LINEAR:
            DC.magFilter = 9728, DC.minFilter = 9729;
            break;
          case xC.d.NEAREST_LINEAR_MIPLINEAR:
            DC.magFilter = 9728, DC.minFilter = 9987;
            break;
          case xC.d.NEAREST_NEAREST:
            DC.magFilter = 9728, DC.minFilter = 9728;
            break;
          case xC.d.NEAREST_LINEAR_MIPNEAREST:
            DC.magFilter = 9728, DC.minFilter = 9985;
            break;
          case xC.d.LINEAR_NEAREST_MIPNEAREST:
            DC.magFilter = 9729, DC.minFilter = 9984;
            break;
          case xC.d.LINEAR_NEAREST_MIPLINEAR:
            DC.magFilter = 9729, DC.minFilter = 9986;
            break;
          case xC.d.NEAREST_NEAREST_MIPLINEAR:
            DC.magFilter = 9728, DC.minFilter = 9986;
            break;
          case xC.d.LINEAR_LINEAR_MIPLINEAR:
            DC.magFilter = 9729, DC.minFilter = 9987;
            break;
          case xC.d.LINEAR_LINEAR_MIPNEAREST:
            DC.magFilter = 9729, DC.minFilter = 9985;
            break;
          case xC.d.NEAREST_NEAREST_MIPNEAREST:
            DC.magFilter = 9728, DC.minFilter = 9984
        }
        return DC
      }
      _getGLTFTextureWrapMode(CC) {
        switch (CC) {
          case xC.d.WRAP_ADDRESSMODE:
            return 10497;
          case xC.d.CLAMP_ADDRESSMODE:
            return 33071;
          case xC.d.MIRROR_ADDRESSMODE:
            return 33648;
          default:
            return aC.Tools.Error(`Unsupported Texture Wrap Mode ${CC}!`), 10497
        }
      }
      async _convertSpecGlossFactorsToMetallicRoughnessAsync(CC, DC, lC) {
        const oC = {
            diffuseColor: CC._albedoColor,
            specularColor: CC._reflectivityColor,
            glossiness: CC._microSurface
          },
          aC = CC._albedoTexture,
          PC = CC._reflectivityTexture,
          AC = CC._useMicroSurfaceFromReflectivityMapAlpha;
        if (PC && !AC) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
        if ((aC || PC) && lC) {
          this._exporter._materialNeedsUVsSet.add(CC);
          const lC = this._exportTextureSampler(aC || PC),
            AC = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(aC, PC, oC),
            KC = this._exporter._textures;
          if (AC.baseColorTextureData) {
            const CC = await this._exportImageAsync(`baseColor${KC.length}`, AC.baseColorTextureData);
            DC.baseColorTexture = this._exportTextureInfo(CC, lC, aC?.coordinatesIndex)
          }
          if (AC.metallicRoughnessTextureData) {
            const CC = await this._exportImageAsync(`metallicRoughness${KC.length}`, AC.metallicRoughnessTextureData);
            DC.metallicRoughnessTexture = this._exportTextureInfo(CC, lC, PC?.coordinatesIndex)
          }
          return AC
        }
        return this._convertSpecularGlossinessToMetallicRoughness(oC)
      }
      async exportPBRMaterialAsync(CC, DC) {
        const lC = {},
          oC = {
            name: CC.name
          },
          aC = CC.isMetallicWorkflow();
        if (aC) {
          const DC = CC._albedoColor,
            oC = CC.alpha;
          DC && (lC.baseColorFactor = [DC.r, DC.g, DC.b, oC])
        }
        const PC = aC ? await this._convertMetalRoughFactorsToMetallicRoughnessAsync(CC._albedoColor, CC._metallic, CC._roughness, CC._albedoTexture, CC._metallicTexture, CC._metallicTexture, CC, lC, DC) : await this._convertSpecGlossFactorsToMetallicRoughnessAsync(CC, lC, DC);
        await this._setMetallicRoughnessPbrMaterialAsync(PC, CC, oC, lC, DC), await this._finishMaterialAsync(oC, CC);
        const AC = this._exporter._materials;
        return AC.push(oC), AC.length - 1
      }
      async _setMetallicRoughnessPbrMaterialAsync(CC, DC, lC, oC, PC) {
        if (Sl(lC, DC), CC.baseColor.equalsWithEpsilon(xl, Xl) && RC.WithinEpsilon(DC.alpha, 1, Xl) || (oC.baseColorFactor = [CC.baseColor.r, CC.baseColor.g, CC.baseColor.b, DC.alpha]), null != CC.metallic && 1 !== CC.metallic && (oC.metallicFactor = CC.metallic), null != CC.roughness && 1 !== CC.roughness && (oC.roughnessFactor = CC.roughness), null == DC.backFaceCulling || DC.backFaceCulling || (DC._twoSidedLighting || aC.Tools.Warn(DC.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), lC.doubleSided = !0), PC) {
          const CC = [],
            aC = DC instanceof nD ? DC._bumpTexture : DC.geometryNormalTexture;
          aC && CC.push(this.exportTextureAsync(aC).then((CC => {
            CC && (lC.normalTexture = CC, 1 !== aC.level && (lC.normalTexture.scale = aC.level))
          })));
          const PC = DC instanceof nD ? DC._ambientTexture : DC.ambientOcclusionTexture;
          PC && CC.push(new Promise((async CC => {
            if (DC instanceof ND && oC.metallicRoughnessTexture) {
              const DC = this._exportTextureSampler(PC),
                lC = this._exporter._textures[oC.metallicRoughnessTexture.index].source,
                aC = this._exportTextureInfo(lC, DC, PC.coordinatesIndex);
              return this._textureMap.set(PC.uniqueId, aC), this._exporter._extensionsPostExportTextures("exporter", aC, PC), CC(aC)
            }
            return CC(await this.exportTextureAsync(PC))
          })).then((async CC => {
            if (CC) {
              const oC = {
                index: CC.index,
                texCoord: CC.texCoord,
                extensions: CC.extensions
              };
              lC.occlusionTexture = oC, oC.strength = DC instanceof nD ? DC._ambientTextureStrength : DC.ambientOcclusionTexture.level
            }
          })));
          const AC = DC instanceof nD ? DC._emissiveTexture : DC.emissionColorTexture;
          AC && CC.push(this.exportTextureAsync(AC).then((CC => {
            CC && (lC.emissiveTexture = CC)
          }))), CC.length > 0 && (this._exporter._materialNeedsUVsSet.add(DC), await Promise.all(CC))
        }
        const AC = DC instanceof nD ? DC._emissiveColor : DC.emissionColor;
        AC.equalsWithEpsilon(nl, Xl) || (lC.emissiveFactor = AC.OaC()), lC.pbrMetallicRoughness = oC
      }
      async exportOpenPBRMaterialAsync(CC, DC) {
        const lC = {},
          oC = {
            name: CC.name
          },
          aC = CC.baseColor,
          PC = CC.geometryOpacity;
        aC && (lC.baseColorFactor = [aC.r, aC.g, aC.b, PC]);
        const AC = await this._convertMetalRoughFactorsToMetallicRoughnessAsync(CC.baseColor, CC.baseMetalness, CC.specularRoughness, CC.baseColorTexture, CC.baseMetalnessTexture, CC.specularRoughnessTexture, CC, lC, DC);
        await this._setMetallicRoughnessPbrMaterialAsync(AC, CC, oC, lC, DC), await this._finishMaterialAsync(oC, CC);
        const KC = this._exporter._materials;
        return KC.push(oC), KC.length - 1
      }
      async exportTextureAsync(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = this._textureMap.get(DC ?? CC.uniqueId);
        if (lC) return lC;
        const oC = this._exportTextureSampler(CC),
          aC = await this._exportTextureImageAsync(CC);
        return lC = this._exportTextureInfo(aC, oC, CC.coordinatesIndex), this._textureMap.set(DC ?? CC.uniqueId, lC), this._exporter._extensionsPostExportTextures("exporter", lC, CC), lC
      }
      async _exportTextureImageAsync(CC) {
        const DC = CC.mimeType ?? "none",
          lC = this._internalTextureToImage,
          oC = CC.getInternalTexture().uniqueId;
        lC[oC] = lC[oC] || {};
        let PC = lC[oC][DC];
        return void 0 === PC && (PC = (async () => {
          const lC = await il(CC);
          if (lC && wl(lC.mimeType) && ("none" === DC || lC.mimeType === DC)) return await this._exportImageAsync(CC.name, new Blob([lC.data], {
            type: lC.mimeType
          }));
          let oC = "image/png";
          "none" !== DC && (wl(DC) ? oC = DC : (oC = "image/png", aC.Tools.Warn(`Unsupported media type: ${DC}. Exporting texture as PNG.`)));
          const PC = CC.getSize(),
            AC = await (0, EC.h)(CC),
            KC = await (0, uC.EncodeImageAsync)(AC, PC.width, PC.height, oC);
          return await this._exportImageAsync(CC.name, KC)
        })(), lC[oC][DC] = PC), await PC
      }
      async _exportImageAsync(CC, DC) {
        const lC = this._exporter._images;
        let oC;
        if (this._exporter._shouldUseGlb) {
          oC = {
            name: CC,
            mimeType: DC.type,
            bufferView: void 0
          };
          const lC = await DC.arrayBuffer(),
            aC = this._exporter._bufferManager.createBufferView(new Uint8Array(lC));
          this._exporter._bufferManager.setBufferView(oC, aC)
        } else {
          const PC = CC.replace(/\.\/|\/|\.\\|\\/g, "_"),
            AC = function(CC) {
              switch (CC) {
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
            }(DC.type);
          let KC = PC + AC;
          lC.some((CC => CC.uri === KC)) && (KC = `${PC}_${aC.Tools.RandomId()}${AC}`), oC = {
            name: CC,
            uri: KC
          }, this._exporter._imageData[KC] = DC
        }
        return lC.push(oC), lC.length - 1
      }
      _exportTextureInfo(CC, DC, lC) {
        const oC = this._exporter._textures;
        let aC = oC.findIndex((lC => lC.sampler == DC && lC.source === CC)); - 1 === aC && (aC = oC.length, oC.push({
          source: CC,
          sampler: DC
        }));
        const PC = {
          index: aC
        };
        return lC && (PC.texCoord = lC), PC
      }
      _exportTextureSampler(CC) {
        const DC = this._getTextureSampler(CC),
          lC = this._exporter._samplers,
          oC = lC.findIndex((CC => CC.minFilter === DC.minFilter && CC.magFilter === DC.magFilter && CC.wrapS === DC.wrapS && CC.wrapT === DC.wrapT));
        return -1 !== oC ? oC : (lC.push(DC), lC.length - 1)
      }
    }
    var Ul = lC(42614),
      Tl = lC(42752);
    (0, Tl.d)();
    var dl = lC(39147);
    const Ml = oC.Matrix.Compose(new oC.tQ(-1, 1, 1), oC.Quaternion.Identity(), oC.tQ.Zero());

    function Il(CC, DC) {
      if (!(CC instanceof cC.d)) return !1;
      if (DC) {
        if (!CC.getWorldMatrix().equalsWithEpsilon(oC.Matrix.IdentityReadOnly, dl.c)) return !1
      } else {
        if (!CC.getWorldMatrix().multiplyToRef(Ml, oC.TmpVectors.Matrix[0]).equalsWithEpsilon(oC.Matrix.IdentityReadOnly, dl.c)) return !1
      }
      return !(CC instanceof hC.d && CC.geometry)
    }
    const el = oC.tQ.ZeroReadOnly,
      ql = oC.Quaternion.Identity(),
      tl = oC.tQ.OneReadOnly,
      Fl = new oC.tQ(-1, 1, 1);

    function Jl(CC, DC) {
      const {
        byteOffset: lC,
        byteStride: oC,
        type: aC,
        normalized: PC
      } = CC, AC = CC.getSize(), KC = DC.reduce(((CC, DC) => DC.getTotalVertices() > CC ? DC.getTotalVertices() : CC), -Number.MAX_VALUE);
      return {
        byteOffset: lC,
        byteStride: oC,
        componentCount: AC,
        type: aC,
        count: KC * AC,
        normalized: PC,
        totalVertices: KC,
        kind: CC.getKind()
      }
    }

    function Ol(CC) {
      switch (CC) {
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

    function Vl(CC) {
      switch (CC) {
        case bC.d.PositionKind:
        case bC.d.NormalKind:
        case bC.d.TangentKind:
        case bC.d.ColorKind:
        case bC.d.MatricesIndicesKind:
        case bC.d.MatricesIndicesExtraKind:
        case bC.d.MatricesWeightsKind:
        case bC.d.MatricesWeightsExtraKind:
        case bC.d.UVKind:
        case bC.d.UV2Kind:
        case bC.d.UV3Kind:
        case bC.d.UV4Kind:
        case bC.d.UV5Kind:
        case bC.d.UV6Kind:
          return !0
      }
      return !1
    }

    function Hl(CC) {
      const DC = Math.sqrt(CC.x * CC.x + CC.y * CC.y + CC.z * CC.z);
      DC > 0 && (CC.x /= DC, CC.y /= DC, CC.z /= DC)
    }

    function Wl(CC) {
      return CC.x *= -1, CC
    }

    function ml(CC) {
      if (CC.x * CC.x + CC.y * CC.y > .5) {
        const DC = Math.abs(CC.x),
          lC = Math.abs(CC.y);
        if (DC > lC) {
          const lC = Math.sign(CC.x);
          CC.x = DC, CC.y *= -lC, CC.z *= -lC, CC.w *= lC
        } else {
          const DC = Math.sign(CC.y);
          CC.x *= -DC, CC.y = lC, CC.z *= DC, CC.w *= -DC
        }
      } else {
        const DC = Math.abs(CC.z),
          lC = Math.abs(CC.w);
        if (DC > lC) {
          const lC = Math.sign(CC.z);
          CC.x *= -lC, CC.y *= lC, CC.z = DC, CC.w *= -lC
        } else {
          const DC = Math.sign(CC.w);
          CC.x *= DC, CC.y *= -DC, CC.z *= -DC, CC.w = lC
        }
      }
      return CC
    }

    function fl(CC) {
      CC.ZDC(-CC.z, CC.w, CC.x, -CC.y)
    }

    function Gl(CC, DC) {
      const lC = oC.tQ.FromArrayToRef(DC.translation || [0, 0, 0], 0, oC.TmpVectors.tQ[0]),
        aC = oC.Quaternion.FromArrayToRef(DC.rotation || [0, 0, 0, 1], 0, oC.TmpVectors.Quaternion[0]),
        PC = oC.Matrix.ComposeToRef(tl, aC, lC, oC.TmpVectors.Matrix[0]),
        AC = oC.tQ.FromArrayToRef(CC.translation || [0, 0, 0], 0, oC.TmpVectors.tQ[2]),
        KC = oC.Quaternion.FromArrayToRef(CC.rotation || [0, 0, 0, 1], 0, oC.TmpVectors.Quaternion[1]),
        LC = oC.Matrix.ComposeToRef(tl, KC, AC, oC.TmpVectors.Matrix[1]);
      PC.multiplyToRef(LC, LC), LC.decompose(void 0, aC, lC), lC.equalsWithEpsilon(el, dl.c) ? delete DC.translation : DC.translation = lC.OaC(), aC.equalsWithEpsilon(ql, dl.c) ? delete DC.rotation : DC.rotation = aC.OaC(), DC.scale && delete DC.scale
    }

    function gl(CC, DC) {
      if (!(DC instanceof cC.d)) return !1;
      if (!(1 === DC.getChildren().length && 0 === CC.getChildren().length && CC.parent === DC)) return !1;
      const lC = CC.YV(),
        oC = CC instanceof Tl.f && !lC.useRightHandedSystem ? Fl : tl;
      return !!DC.xc.equalsWithEpsilon(oC, dl.c) || (BC.c.Warn(`Cannot collapse node ${CC.name} into parent node ${DC.name} with modified scaling.`), !1)
    }

    function zl(CC) {
      if (CC instanceof Array) {
        const DC = new Float32Array(CC);
        return new Uint8Array(DC.buffer, DC.byteOffset, DC.byteLength)
      }
      return ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC)
    }

    function Yl(CC, DC) {
      for (const [lC, oC] of Object.entries(CC)) {
        const aC = DC[lC];
        (Array.isArray(oC) && Array.isArray(aC) && Nl(oC, aC) || oC === aC) && delete CC[lC]
      }
      return CC
    }

    function Nl(CC, DC) {
      return CC.length === DC.length && CC.every(((CC, lC) => CC === DC[lC]))
    }
    const pl = new Map([
      [Int8Array, (CC, DC, lC) => CC.setInt8(DC, lC)],
      [Uint8Array, (CC, DC, lC) => CC.setUint8(DC, lC)],
      [Uint8ClampedArray, (CC, DC, lC) => CC.setUint8(DC, lC)],
      [Int16Array, (CC, DC, lC) => CC.setInt16(DC, lC, !0)],
      [Uint16Array, (CC, DC, lC) => CC.setUint16(DC, lC, !0)],
      [Int32Array, (CC, DC, lC) => CC.setInt32(DC, lC, !0)],
      [Uint32Array, (CC, DC, lC) => CC.setUint32(DC, lC, !0)],
      [Float32Array, (CC, DC, lC) => CC.setFloat32(DC, lC, !0)],
      [Float64Array, (CC, DC, lC) => CC.setFloat64(DC, lC, !0)]
    ]);
    class Co {
      writeTypedArray(CC) {
        this._checkGrowBuffer(CC.byteLength);
        const DC = pl.get(CC.constructor);
        for (let lC = 0; lC < CC.length; lC++) DC(this._dataView, this._byteOffset, CC[lC]), this._byteOffset += CC.BYTES_PER_ELEMENT
      }
      constructor(CC) {
        this._data = new Uint8Array(CC), this._dataView = new DataView(this._data.buffer), this._byteOffset = 0
      }
      get byteOffset() {
        return this._byteOffset
      }
      getOutputData() {
        return new Uint8Array(this._data.buffer, 0, this._byteOffset)
      }
      writeUInt8(CC) {
        this._checkGrowBuffer(1), this._dataView.setUint8(this._byteOffset, CC), this._byteOffset++
      }
      writeInt8(CC) {
        this._checkGrowBuffer(1), this._dataView.setInt8(this._byteOffset, CC), this._byteOffset++
      }
      writeInt16(CC) {
        this._checkGrowBuffer(2), this._dataView.setInt16(this._byteOffset, CC, !0), this._byteOffset += 2
      }
      writeUInt16(CC) {
        this._checkGrowBuffer(2), this._dataView.setUint16(this._byteOffset, CC, !0), this._byteOffset += 2
      }
      writeInt32(CC) {
        this._checkGrowBuffer(4), this._dataView.setInt32(this._byteOffset, CC, !0), this._byteOffset += 4
      }
      writeUInt32(CC) {
        this._checkGrowBuffer(4), this._dataView.setUint32(this._byteOffset, CC, !0), this._byteOffset += 4
      }
      writeFloat32(CC) {
        this._checkGrowBuffer(4), this._dataView.setFloat32(this._byteOffset, CC, !0), this._byteOffset += 4
      }
      writeFloat64(CC) {
        this._checkGrowBuffer(8), this._dataView.setFloat64(this._byteOffset, CC, !0), this._byteOffset += 8
      }
      _checkGrowBuffer(CC) {
        const DC = this.byteOffset + CC;
        if (DC > this._data.byteLength) {
          const CC = new Uint8Array(2 * DC);
          CC.set(this._data), this._data = CC, this._dataView = new DataView(this._data.buffer)
        }
      }
    }

    function Do(CC) {
      return CC % 4 === 0 ? 4 : CC % 2 === 0 ? 2 : 1
    }
    class oo {
      constructor() {
        this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
      }
      generateBinary(CC) {
        let DC = 0;
        this._bufferViewToData.forEach((CC => {
          DC += CC.byteLength
        }));
        const lC = new Co(DC),
          oC = Array.from(this._bufferViewToData.keys()).sort(((CC, DC) => Do(DC.byteLength) - Do(CC.byteLength)));
        for (const aC of oC) {
          aC.byteOffset = lC.byteOffset, CC.push(aC);
          const DC = CC.length - 1,
            oC = this.getPropertiesWithBufferView(aC);
          for (const CC of oC) CC.bufferView = DC;
          lC.writeTypedArray(this._bufferViewToData.get(aC)), this._bufferViewToData.delete(aC)
        }
        return lC.getOutputData()
      }
      createBufferView(CC, DC) {
        const lC = {
          buffer: 0,
          byteOffset: void 0,
          byteLength: CC.byteLength,
          byteStride: DC
        };
        return this._bufferViewToData.set(lC, CC), lC
      }
      createAccessor(CC, DC, lC, oC, aC, PC, AC) {
        this._verifyBufferView(CC);
        const KC = {
          bufferView: void 0,
          componentType: lC,
          count: oC,
          type: DC,
          min: PC?.min,
          max: PC?.max,
          normalized: AC,
          byteOffset: aC
        };
        return this.setBufferView(KC, CC), this._accessorToBufferView.set(KC, CC), KC
      }
      setBufferView(CC, DC) {
        this._verifyBufferView(DC);
        this.getPropertiesWithBufferView(DC).push(CC)
      }
      removeBufferView(CC) {
        const DC = this.getPropertiesWithBufferView(CC);
        for (const lC of DC) void 0 !== lC.bufferView && delete lC.bufferView;
        this._bufferViewToData.delete(CC), this._bufferViewToProperties.delete(CC), this._accessorToBufferView.forEach(((DC, lC) => {
          DC === CC && (void 0 !== lC.byteOffset && delete lC.byteOffset, this._accessorToBufferView.delete(lC))
        }))
      }
      getBufferView(CC) {
        const DC = this._accessorToBufferView.get(CC);
        return this._verifyBufferView(DC), DC
      }
      getPropertiesWithBufferView(CC) {
        return this._verifyBufferView(CC), this._bufferViewToProperties.set(CC, this._bufferViewToProperties.get(CC) ?? []), this._bufferViewToProperties.get(CC)
      }
      getData(CC) {
        return this._verifyBufferView(CC), this._bufferViewToData.get(CC)
      }
      _verifyBufferView(CC) {
        if (void 0 === CC || !this._bufferViewToData.has(CC)) throw new Error(`BufferView ${CC} not found in BufferManager.`)
      }
    }
    var ao = lC(42756);
    (0, ao.g)();
    var Po = lC(42979);
    (0, Po.d)();
    var Ao = lC(42810),
      Ko = lC(43433);
    (0, Ko.g)();
    let Lo = (() => {
      var CC;
      let DC, lC, oC = [],
        aC = [],
        PC = [],
        AC = [];
      return CC = class {
        get influence() {
          return this._influence
        }
        set influence(CC) {
          if (this._influence === CC) return;
          const DC = this._influence;
          this._influence = CC, this.onInfluenceChanged.hasObservers() && this.onInfluenceChanged.notifyObservers(0 === DC || 0 === CC)
        }
        get animationPropertiesOverride() {
          return !this._animationPropertiesOverride && this._scene ? this._scene.animationPropertiesOverride : this._animationPropertiesOverride
        }
        set animationPropertiesOverride(CC) {
          this._animationPropertiesOverride = CC
        }
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
          this.name = CC, this.animations = [], this._positions = null, this._normals = null, this._tangents = null, this._uvs = null, this._uv2s = null, this._colors = null, this._uniqueId = 0, this.onInfluenceChanged = new Cl.c, this._onDataLayoutChanged = new Cl.c, this.id = (0, jC.k)(this, oC, void 0), this.morphTargetManager = ((0, jC.k)(this, aC), (0, jC.k)(this, PC, null)), this._animationPropertiesOverride = ((0, jC.k)(this, AC), null), this.id = CC, this.morphTargetManager = KC, this._scene = lC || rC.b.LastCreatedScene, this.influence = DC, this._scene && (this._uniqueId = this._scene.getUniqueId())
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
        MLC(CC) {
          const DC = this.hasPositions;
          this._positions = CC, DC !== this.hasPositions && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getPositions() {
          return this._positions
        }
        setNormals(CC) {
          const DC = this.hasNormals;
          this._normals = CC, DC !== this.hasNormals && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getNormals() {
          return this._normals
        }
        setTangents(CC) {
          const DC = this.hasTangents;
          this._tangents = CC, DC !== this.hasTangents && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getTangents() {
          return this._tangents
        }
        setUVs(CC) {
          const DC = this.hasUVs;
          this._uvs = CC, DC !== this.hasUVs && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUVs() {
          return this._uvs
        }
        setUV2s(CC) {
          const DC = this.hasUV2s;
          this._uv2s = CC, DC !== this.hasUV2s && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getUV2s() {
          return this._uv2s
        }
        setColors(CC) {
          const DC = this.hasColors;
          this._colors = CC, DC !== this.hasColors && this._onDataLayoutChanged.notifyObservers(void 0)
        }
        getColors() {
          return this._colors
        }
        clone() {
          const DC = wD.e.Clone((() => new CC(this.name, this.influence, this._scene, this.morphTargetManager)), this);
          return DC._positions = this._positions, DC._normals = this._normals, DC._tangents = this._tangents, DC._uvs = this._uvs, DC._uv2s = this._uv2s, DC._colors = this._colors, DC
        }
        serialize() {
          const CC = {};
          return CC.name = this.name, CC.influence = this.influence, null != this.id && (CC.id = this.id), CC.uniqueId = this.uniqueId, CC.positions = Array.prototype.slice.call(this.getPositions()), this.hasNormals && (CC.normals = Array.prototype.slice.call(this.getNormals())), this.hasTangents && (CC.tangents = Array.prototype.slice.call(this.getTangents())), this.hasUVs && (CC.uvs = Array.prototype.slice.call(this.getUVs())), this.hasUV2s && (CC.uv2s = Array.prototype.slice.call(this.getUV2s())), this.hasColors && (CC.colors = Array.prototype.slice.call(this.getColors())), wD.e.AppendSerializedAnimations(this, CC), CC
        }
        getClassName() {
          return "MorphTarget"
        }
        static Parse(DC, lC) {
          let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
          const aC = new CC(DC.name, DC.influence, lC, oC);
          if (aC.MLC(DC.positions), null != DC.id && (aC.id = DC.id), DC.normals && aC.setNormals(DC.normals), DC.tangents && aC.setTangents(DC.tangents), DC.uvs && aC.setUVs(DC.uvs), DC.uv2s && aC.setUV2s(DC.uv2s), DC.colors && aC.setColors(DC.colors), DC.animations) {
            for (let CC = 0; CC < DC.animations.length; CC++) {
              const lC = DC.animations[CC],
                oC = (0, OD.e)("BABYLON.Animation");
              oC && aC.animations.push(oC.Parse(lC))
            }
            DC.autoAnimate && lC && lC.beginAnimation(aC, DC.autoAnimateFrom, DC.autoAnimateTo, DC.autoAnimateLoop, DC.autoAnimateSpeed || 1)
          }
          return aC
        }
        static FromMesh(DC, lC, oC) {
          lC || (lC = DC.name);
          const aC = new CC(lC, oC, DC.YV(), DC.morphTargetManager);
          return aC.MLC(DC.getVerticesData(FC.l.PositionKind)), DC.isVerticesDataPresent(FC.l.NormalKind) && aC.setNormals(DC.getVerticesData(FC.l.NormalKind)), DC.isVerticesDataPresent(FC.l.TangentKind) && aC.setTangents(DC.getVerticesData(FC.l.TangentKind)), DC.isVerticesDataPresent(FC.l.UVKind) && aC.setUVs(DC.getVerticesData(FC.l.UVKind)), DC.isVerticesDataPresent(FC.l.UV2Kind) && aC.setUV2s(DC.getVerticesData(FC.l.UV2Kind)), DC.isVerticesDataPresent(FC.l.ColorKind) && aC.setColors(DC.getVerticesData(FC.l.ColorKind)), aC
        }
      }, (() => {
        const KC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
        DC = [(0, SC.J)()], lC = [(0, SC.J)()], (0, jC.g)(null, null, DC, {
          kind: "field",
          name: "id",
          static: !1,
          private: !1,
          access: {
            has: CC => "id" in CC,
            get: CC => CC.id,
            set: (CC, DC) => {
              CC.id = DC
            }
          },
          metadata: KC
        }, oC, aC), (0, jC.g)(null, null, lC, {
          kind: "field",
          name: "morphTargetManager",
          static: !1,
          private: !1,
          access: {
            has: CC => "morphTargetManager" in CC,
            get: CC => CC.morphTargetManager,
            set: (CC, DC) => {
              CC.morphTargetManager = DC
            }
          },
          metadata: KC
        }, PC, AC), KC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: KC
        })
      })(), CC
    })();
    var vo, bo = lC(43504),
      co = lC(42801);
    ! function(CC) {
      CC[CC.INTANGENT = 0] = "INTANGENT", CC[CC.OUTTANGENT = 1] = "OUTTANGENT"
    }(vo || (vo = {}));
    class ho {
      static _IsTransformable(CC) {
        return CC && (CC instanceof cC.d || CC instanceof ao.d || CC instanceof co.e)
      }
      static _CreateNodeAnimation(CC, DC, lC, oC, PC) {
        if (this._IsTransformable(CC)) {
          const AC = [],
            KC = [],
            LC = DC.getKeys(),
            vC = ho._CalculateMinMaxKeyFrames(LC),
            bC = ho._DeduceInterpolation(LC, lC, oC),
            cC = bC.interpolationType,
            hC = bC.shouldBakeAnimation;
          if (hC ? ho._CreateBakedAnimation(CC, DC, lC, vC.min, vC.max, DC.framePerSecond, PC, AC, KC, vC, oC) : "LINEAR" === cC || "STEP" === cC ? ho._CreateLinearOrStepAnimation(CC, DC, lC, AC, KC, oC) : "CUBICSPLINE" === cC ? ho._CreateCubicSplineAnimation(CC, DC, lC, AC, KC, oC) : ho._CreateBakedAnimation(CC, DC, lC, vC.min, vC.max, DC.framePerSecond, PC, AC, KC, vC, oC), AC.length && KC.length) {
            return {
              inputs: AC,
              outputs: KC,
              samplerInterpolation: cC,
              inputsMin: hC ? vC.min : aC.Tools.FloatRound(vC.min / DC.framePerSecond),
              inputsMax: hC ? vC.max : aC.Tools.FloatRound(vC.max / DC.framePerSecond)
            }
          }
        }
        return null
      }
      static _DeduceAnimationInfo(CC) {
        let DC = null,
          lC = "VEC3",
          oC = !1;
        const PC = CC.targetProperty.split(".");
        switch (PC[0]) {
          case "xc":
            DC = "scale";
            break;
          case "position":
            DC = "translation";
            break;
          case "rotation":
            lC = "VEC4", DC = "rotation";
            break;
          case "rotationQuaternion":
            lC = "VEC4", oC = !0, DC = "rotation";
            break;
          case "influence":
            lC = "SCALAR", DC = "weights";
            break;
          default:
            aC.Tools.Error(`Unsupported animatable property ${PC[0]}`)
        }
        return DC ? {
          animationChannelTargetPath: DC,
          dataAccessorType: lC,
          useQuaternion: oC
        } : (aC.Tools.Error("animation channel target path and data accessor type could be deduced"), null)
      }
      static _CreateNodeAnimationFromNodeAnimations(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        let cC;
        if (ho._IsTransformable(CC) && CC.animations)
          for (const hC of CC.animations) {
            if (bC && !bC(hC)) continue;
            const aC = ho._DeduceAnimationInfo(hC);
            aC && (cC = {
              name: hC.name,
              samplers: [],
              channels: []
            }, ho._AddAnimation(`${hC.name}`, hC.hasRunningRuntimeAnimations ? DC : cC, CC, hC, aC.dataAccessorType, aC.animationChannelTargetPath, oC, PC, AC, KC, aC.useQuaternion, LC, vC), cC.samplers.length && cC.channels.length && lC.push(cC))
          }
      }
      static _CreateMorphTargetAnimationFromMorphTargetAnimations(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
        let cC;
        if (CC instanceof bo.c) {
          const aC = CC.morphTargetManager;
          if (aC)
            for (let hC = 0; hC < aC.numTargets; ++hC) {
              const kC = aC.getTarget(hC);
              for (const QC of kC.animations) {
                if (bC && !bC(QC)) continue;
                const kC = new Ko.c(`${QC.name}`, "influence", QC.framePerSecond, QC.dataType, QC.EP, QC.enableBlending),
                  rC = [],
                  yC = QC.getKeys();
                for (let CC = 0; CC < yC.length; ++CC) {
                  const DC = yC[CC];
                  for (let CC = 0; CC < aC.numTargets; ++CC) CC == hC ? rC.push(DC) : rC.push({
                    frame: DC.frame,
                    value: 0
                  })
                }
                kC.setKeys(rC, !0);
                const iC = ho._DeduceAnimationInfo(kC);
                iC && (cC = {
                  name: kC.name,
                  samplers: [],
                  channels: []
                }, ho._AddAnimation(QC.name, QC.hasRunningRuntimeAnimations ? DC : cC, CC, kC, iC.dataAccessorType, iC.animationChannelTargetPath, oC, PC, AC, KC, iC.useQuaternion, LC, vC, aC.numTargets), cC.samplers.length && cC.channels.length && lC.push(cC))
              }
            }
        }
      }
      static _CreateNodeAndMorphAnimationFromAnimationGroups(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        let bC;
        if (CC.animationGroups) {
          const cC = CC.animationGroups;
          for (const hC of cC) {
            const cC = new Map,
              kC = new Map,
              QC = new Set,
              rC = hC.to - hC.from;
            bC = {
              name: hC.name,
              channels: [],
              samplers: []
            };
            for (let DC = 0; DC < hC.targetedAnimations.length; ++DC) {
              const vC = hC.targetedAnimations[DC],
                rC = vC.target,
                yC = vC.animation;
              if (LC && !LC(yC)) continue;
              const iC = KC.has(rC);
              if (this._IsTransformable(rC) || 1 === rC.length && this._IsTransformable(rC[0])) {
                const CC = ho._DeduceAnimationInfo(vC.animation);
                if (CC) {
                  const DC = this._IsTransformable(rC) ? rC : this._IsTransformable(rC[0]) ? rC[0] : null;
                  DC && ho._AddAnimation(`${yC.name}`, bC, DC, yC, CC.dataAccessorType, CC.animationChannelTargetPath, lC, oC, aC, PC, CC.useQuaternion, AC, iC)
                }
              } else if (rC instanceof Lo || 1 === rC.length && rC[0] instanceof Lo) {
                if (ho._DeduceAnimationInfo(vC.animation)) {
                  const DC = rC instanceof Lo ? rC : rC[0];
                  if (DC) {
                    const lC = CC.morphTargetManagers.find((CC => {
                      for (let lC = 0; lC < CC.numTargets; ++lC)
                        if (CC.getTarget(lC) === DC) return !0;
                      return !1
                    }));
                    if (lC) {
                      const oC = CC.meshes.find((CC => CC.morphTargetManager === lC));
                      oC && (cC.has(oC) || cC.set(oC, new Map), cC.get(oC)?.set(DC, yC), QC.add(oC), kC.set(oC, yC))
                    }
                  }
                }
              }
            }
            QC.forEach((CC => {
              const DC = CC.morphTargetManager;
              let KC = null;
              const LC = [],
                vC = kC.get(CC).getKeys(),
                QC = vC.length;
              for (let lC = 0; lC < QC; ++lC)
                for (let oC = 0; oC < DC.numTargets; ++oC) {
                  const aC = DC.getTarget(oC),
                    PC = cC.get(CC);
                  if (PC) {
                    const DC = PC.get(aC);
                    DC ? (KC || (KC = new Ko.c(`${hC.name}_${CC.name}_MorphWeightAnimation`, "influence", DC.framePerSecond, Ko.c.ANIMATIONTYPE_FLOAT, DC.EP, DC.enableBlending)), LC.push(DC.getKeys()[lC])) : LC.push({
                      frame: hC.from + rC / QC * lC,
                      value: aC.influence,
                      inTangent: vC[0].inTangent ? 0 : void 0,
                      outTangent: vC[0].outTangent ? 0 : void 0
                    })
                  }
                }
              KC.setKeys(LC, !0);
              const yC = ho._DeduceAnimationInfo(KC);
              yC && ho._AddAnimation(`${hC.name}_${CC.name}_MorphWeightAnimation`, bC, CC, KC, yC.dataAccessorType, yC.animationChannelTargetPath, lC, oC, aC, PC, yC.useQuaternion, AC, !1, DC?.numTargets)
            })), bC.channels.length && bC.samplers.length && (vC?.set(hC, DC.length), DC.push(bC))
          }
        }
      }
      static _AddAnimation(CC, DC, lC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC) {
        const rC = ho._CreateNodeAnimation(lC, aC, AC, cC, hC);
        let yC, iC, XC, RC, EC, xC;
        if (rC) {
          if (QC) {
            let CC, DC = 0;
            const lC = [];
            for (; rC.inputs.length > 0;) CC = rC.inputs.shift(), DC % QC == 0 && lC.push(CC), DC++;
            rC.inputs = lC
          }
          const CC = KC.get(lC),
            aC = new Float32Array(rC.inputs);
          yC = LC.createBufferView(aC), iC = LC.createAccessor(yC, "SCALAR", 5126, rC.inputs.length, void 0, {
            min: [rC.inputsMin],
            max: [rC.inputsMax]
          }), bC.push(iC), XC = bC.length - 1;
          const vC = new oC.Quaternion,
            cC = new oC.tQ,
            hC = new oC.tQ,
            nC = lC instanceof ao.d,
            wC = Ol(PC),
            uC = new Float32Array(rC.outputs.length * wC);
          rC.outputs.forEach((function(CC, DC) {
            let lC = CC;
            switch (AC) {
              case "translation":
                kC && (oC.tQ.FromArrayToRef(CC, 0, hC), Wl(hC), hC.toArray(lC));
                break;
              case "rotation":
                4 === CC.length ? oC.Quaternion.FromArrayToRef(CC, 0, vC) : (lC = new Array(4), oC.tQ.FromArrayToRef(CC, 0, cC), oC.Quaternion.FromEulerVectorToRef(cC, vC)), kC && (ml(vC), nC && fl(vC)), vC.toArray(lC)
            }
            uC.set(lC, DC * wC)
          })), yC = LC.createBufferView(uC), iC = LC.createAccessor(yC, PC, 5126, rC.outputs.length), bC.push(iC), RC = bC.length - 1, EC = {
            interpolation: rC.samplerInterpolation,
            input: XC,
            output: RC
          }, DC.samplers.push(EC), xC = {
            sampler: DC.samplers.length - 1,
            target: {
              node: CC,
              path: AC
            }
          }, DC.channels.push(xC)
        }
      }
      static _CreateBakedAnimation(CC, DC, lC, PC, AC, KC, LC, vC, bC, cC, hC) {
        let kC;
        const QC = oC.Quaternion.Identity();
        let rC, yC, iC, XC, RC, EC = null,
          xC = null;
        cC.min = aC.Tools.FloatRound(PC / KC);
        const nC = DC.getKeys();
        for (let oC = 0, wC = nC.length; oC < wC; ++oC) {
          if (yC = nC[oC], oC + 1 < wC)
            if (iC = nC[oC + 1], yC.value.equals && yC.value.equals(iC.value) || yC.value === iC.value) {
              if (0 !== oC) continue;
              RC = yC.frame
            } else RC = iC.frame;
          else {
            if (XC = nC[oC - 1], yC.value.equals && yC.value.equals(XC.value) || yC.value === XC.value) continue;
            RC = AC
          }
          if (RC)
            for (let oC = yC.frame; oC <= RC; oC += LC) {
              if (rC = aC.Tools.FloatRound(oC / KC), rC === EC) continue;
              EC = rC, xC = rC;
              const PC = {
                key: 0,
                repeatCount: 0,
                EP: DC.EP
              };
              kC = DC._interpolate(oC, PC), ho._SetInterpolatedValue(CC, kC, rC, DC, lC, QC, vC, bC, hC)
            }
        }
        xC && (cC.max = xC)
      }
      static _ConvertFactorToVector3OrQuaternion(CC, DC, lC, PC, AC) {
        const KC = ho._GetBasePositionRotationOrScale(DC, PC, AC),
          LC = lC.targetProperty.split("."),
          vC = LC ? LC[1] : "",
          bC = AC ? oC.Quaternion.FromArray(KC).normalize() : oC.tQ.FromArray(KC);
        switch (vC) {
          case "x":
          case "y":
          case "z":
            bC[vC] = CC;
            break;
          case "w":
            bC.w = CC;
            break;
          default:
            aC.Tools.Error(`glTFAnimation: Unsupported component name "${vC}"!`)
        }
        return bC
      }
      static _SetInterpolatedValue(CC, DC, lC, aC, PC, AC, KC, LC, vC) {
        let bC;
        KC.push(lC), "weights" !== PC ? (aC.dataType === Ko.c.ANIMATIONTYPE_FLOAT && (DC = this._ConvertFactorToVector3OrQuaternion(DC, CC, aC, PC, vC)), "rotation" === PC ? (vC ? AC = DC : (bC = DC, oC.Quaternion.RotationYawPitchRollToRef(bC.y, bC.x, bC.z, AC)), LC.push(AC.OaC())) : (bC = DC, LC.push(bC.OaC()))) : LC.push([DC])
      }
      static _CreateLinearOrStepAnimation(CC, DC, lC, oC, aC, PC) {
        for (const AC of DC.getKeys()) oC.push(AC.frame / DC.framePerSecond), ho._AddKeyframeValue(AC, DC, aC, lC, CC, PC)
      }
      static _CreateCubicSplineAnimation(CC, DC, lC, oC, aC, PC) {
        DC.getKeys().forEach((function(AC) {
          oC.push(AC.frame / DC.framePerSecond), ho._AddSplineTangent(vo.INTANGENT, aC, lC, "CUBICSPLINE", AC, PC), ho._AddKeyframeValue(AC, DC, aC, lC, CC, PC), ho._AddSplineTangent(vo.OUTTANGENT, aC, lC, "CUBICSPLINE", AC, PC)
        }))
      }
      static _GetBasePositionRotationOrScale(CC, DC, lC) {
        let aC;
        if ("rotation" === DC)
          if (lC) {
            aC = (CC.rotationQuaternion ?? oC.Quaternion.Identity()).OaC()
          } else {
            aC = (CC.rotation ?? oC.tQ.Zero()).OaC()
          }
        else if ("translation" === DC) {
          aC = (CC.position ?? oC.tQ.Zero()).OaC()
        } else {
          aC = (CC.xc ?? oC.tQ.One()).OaC()
        }
        return aC
      }
      static _AddKeyframeValue(CC, DC, lC, PC, AC, KC) {
        let LC;
        const vC = DC.dataType;
        if (vC === Ko.c.ANIMATIONTYPE_VECTOR3) {
          let DC = CC.value.OaC();
          if ("rotation" === PC) {
            const CC = oC.tQ.FromArray(DC);
            DC = oC.Quaternion.RotationYawPitchRoll(CC.y, CC.x, CC.z).OaC()
          }
          lC.push(DC)
        } else if (vC === Ko.c.ANIMATIONTYPE_FLOAT) {
          if ("weights" === PC) lC.push([CC.value]);
          else if (LC = this._ConvertFactorToVector3OrQuaternion(CC.value, AC, DC, PC, KC), LC) {
            if ("rotation" === PC) {
              const CC = KC ? LC : oC.Quaternion.RotationYawPitchRoll(LC.y, LC.x, LC.z).normalize();
              lC.push(CC.OaC())
            }
            lC.push(LC.OaC())
          }
        } else vC === Ko.c.ANIMATIONTYPE_QUATERNION ? lC.push(CC.value.normalize().OaC()) : aC.Tools.Error("glTFAnimation: Unsupported key frame values for animation!")
      }
      static _DeduceInterpolation(CC, DC, lC) {
        let oC, aC, PC = !1;
        if ("rotation" === DC && !lC) return {
          interpolationType: "LINEAR",
          shouldBakeAnimation: !0
        };
        for (let AC = 0, KC = CC.length; AC < KC; ++AC)
          if (aC = CC[AC], aC.inTangent || aC.outTangent)
            if (oC) {
              if ("CUBICSPLINE" !== oC) {
                oC = "LINEAR", PC = !0;
                break
              }
            } else oC = "CUBICSPLINE";
        else if (oC) {
          if ("CUBICSPLINE" === oC || aC.interpolation && 1 === aC.interpolation && "STEP" !== oC) {
            oC = "LINEAR", PC = !0;
            break
          }
        } else oC = aC.interpolation && 1 === aC.interpolation ? "STEP" : "LINEAR";
        return oC || (oC = "LINEAR"), {
          interpolationType: oC,
          shouldBakeAnimation: PC
        }
      }
      static _AddSplineTangent(CC, DC, lC, aC, PC, AC) {
        let KC;
        const LC = CC === vo.INTANGENT ? PC.inTangent : PC.outTangent;
        if ("CUBICSPLINE" === aC) {
          if ("rotation" === lC)
            if (LC)
              if (AC) KC = LC.OaC();
              else {
                const CC = LC;
                KC = oC.Quaternion.RotationYawPitchRoll(CC.y, CC.x, CC.z).OaC()
              }
          else KC = [0, 0, 0, 0];
          else KC = "weights" === lC ? LC ? [LC] : [0] : LC ? LC.OaC() : [0, 0, 0];
          DC.push(KC)
        }
      }
      static _CalculateMinMaxKeyFrames(CC) {
        let DC = 1 / 0,
          lC = -1 / 0;
        return CC.forEach((function(CC) {
          DC = Math.min(DC, CC.frame), lC = Math.max(lC, CC.frame)
        })), {
          min: DC,
          max: lC
        }
      }
    }

    function ko(CC, DC, lC, PC, AC, KC) {
      const LC = {
          attributes: {},
          influence: CC.influence,
          name: CC.name
        },
        vC = DC.geometry;
      if (!vC) return aC.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), LC;
      const cC = KC ? -1 : 1,
        hC = oC.tQ.Zero();
      let kC, QC;
      if (CC.hasPositions) {
        const PC = CC.getPositions(),
          KC = vC.getVerticesData(bC.d.PositionKind);
        if (KC) {
          const CC = new Float32Array(KC.length),
            DC = [1 / 0, 1 / 0, 1 / 0],
            aC = [-1 / 0, -1 / 0, -1 / 0];
          QC = KC.length / 3, kC = 0;
          for (let lC = kC; lC < QC; ++lC) {
            const AC = oC.tQ.FromArray(KC, 3 * lC);
            oC.tQ.FromArray(PC, 3 * lC).subtractToRef(AC, hC), hC.x *= cC, DC[0] = Math.min(DC[0], hC.x), aC[0] = Math.max(aC[0], hC.x), DC[1] = Math.min(DC[1], hC.y), aC[1] = Math.max(aC[1], hC.y), DC[2] = Math.min(DC[2], hC.z), aC[2] = Math.max(aC[2], hC.z), CC[3 * lC] = hC.x, CC[3 * lC + 1] = hC.y, CC[3 * lC + 2] = hC.z
          }
          const vC = lC.createBufferView(CC, 12),
            bC = lC.createAccessor(vC, "VEC3", 5126, PC.length / 3, 0, {
              min: DC,
              max: aC
            });
          AC.push(bC), LC.attributes.POSITION = AC.length - 1
        } else aC.Tools.Warn(`Morph target positions for mesh ${DC.name} were not exported. Mesh does not have position vertex data`)
      }
      if (CC.hasNormals) {
        const PC = CC.getNormals(),
          KC = vC.getVerticesData(bC.d.NormalKind);
        if (KC) {
          const CC = new Float32Array(KC.length);
          QC = KC.length / 3, kC = 0;
          for (let lC = kC; lC < QC; ++lC) {
            const DC = oC.tQ.FromArray(KC, 3 * lC).normalize();
            oC.tQ.FromArray(PC, 3 * lC).normalize().subtractToRef(DC, hC), CC[3 * lC] = hC.x * cC, CC[3 * lC + 1] = hC.y, CC[3 * lC + 2] = hC.z
          }
          const DC = lC.createBufferView(CC, 12),
            aC = lC.createAccessor(DC, "VEC3", 5126, PC.length / 3, 0);
          AC.push(aC), LC.attributes.NORMAL = AC.length - 1
        } else aC.Tools.Warn(`Morph target normals for mesh ${DC.name} were not exported. Mesh does not have normals vertex data`)
      }
      if (CC.hasTangents) {
        const PC = CC.getTangents(),
          KC = vC.getVerticesData(bC.d.TangentKind);
        if (KC) {
          QC = KC.length / 4;
          const CC = new Float32Array(3 * QC);
          kC = 0;
          for (let lC = kC; lC < QC; ++lC) {
            const DC = oC.tQ.FromArray(KC, 4 * lC);
            Hl(DC);
            const aC = oC.tQ.FromArray(PC, 3 * lC);
            Hl(aC), aC.subtractToRef(DC, hC), CC[3 * lC] = hC.x * cC, CC[3 * lC + 1] = hC.y, CC[3 * lC + 2] = hC.z
          }
          const DC = lC.createBufferView(CC, 12),
            aC = lC.createAccessor(DC, "VEC3", 5126, QC, 0);
          AC.push(aC), LC.attributes.TANGENT = AC.length - 1
        } else aC.Tools.Warn(`Morph target tangents for mesh ${DC.name} were not exported. Mesh does not have tangents vertex data`)
      }
      if (CC.hasColors) {
        const PC = CC.getColors(),
          KC = vC.getVerticesData(bC.d.ColorKind),
          cC = vC.getVertexBuffer(bC.d.ColorKind);
        if (KC && cC) {
          const CC = cC.getSize();
          QC = KC.length / CC;
          const DC = new Float32Array(QC * CC);
          kC = 0;
          for (let lC = kC; lC < QC; ++lC)
            if (3 === CC) {
              const aC = oC.tQ.FromArray(KC, lC * CC);
              oC.tQ.FromArray(PC, lC * CC).subtractToRef(aC, hC), DC[3 * lC] = hC.x, DC[3 * lC + 1] = hC.y, DC[3 * lC + 2] = hC.z
            } else if (4 === CC) {
            const aC = new oC.Vector4,
              AC = oC.Vector4.FromArray(KC, lC * CC);
            oC.Vector4.FromArray(PC, lC * CC).subtractToRef(AC, aC), DC[4 * lC] = aC.x, DC[4 * lC + 1] = aC.y, DC[4 * lC + 2] = aC.z, DC[4 * lC + 3] = aC.w
          } else aC.Tools.Warn(`Unsupported number of components for color attribute: ${CC}`);
          const vC = lC.createBufferView(DC, 4 * CC),
            bC = lC.createAccessor(vC, 3 === CC ? "VEC3" : "VEC4", 5126, QC, 0);
          AC.push(bC), LC.attributes.COLOR_0 = AC.length - 1
        } else aC.Tools.Warn(`Morph target colors for mesh ${DC.name} were not exported. Mesh does not have colors vertex data`)
      }
      return LC
    }
    var Qo = lC(54419);
    class ro {}
    ro.DEFAULT_COLOR = mC.e.White(), ro.DEFAULT_WIDTH_ATTENUATED = 1, ro.DEFAULT_WIDTH = .1;
    var yo = lC(43431);
    class io {
      constructor(CC) {
        this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = CC
      }
      moveTo(CC, DC) {
        this._currentPath = new yo.g(CC, DC), this._tempPaths.push(this._currentPath)
      }
      lineTo(CC, DC) {
        this._currentPath.addLineTo(CC, DC)
      }
      quadraticCurveTo(CC, DC, lC, oC) {
        this._currentPath.addQuadraticCurveTo(CC, DC, lC, oC, this._resolution)
      }
      bezierCurveTo(CC, DC, lC, oC, aC, PC) {
        this._currentPath.addBezierCurveTo(CC, DC, lC, oC, aC, PC, this._resolution)
      }
      extractHoles() {
        for (const CC of this._tempPaths) CC.area() > 0 ? this._holes.push(CC) : this._paths.push(CC);
        if (!this._paths.length && this._holes.length) {
          const CC = this._holes;
          this._holes = this._paths, this._paths = CC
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

    function Xo(CC, DC, lC, oC, aC, PC) {
      const AC = PC.glyphs[CC] || PC.glyphs["?"];
      if (!AC) return null;
      const KC = new io(aC);
      if (AC.o) {
        const CC = AC.o.split(" ");
        for (let aC = 0, PC = CC.length; aC < PC;) {
          switch (CC[aC++]) {
            case "m": {
              const PC = parseInt(CC[aC++]) * DC + lC,
                AC = parseInt(CC[aC++]) * DC + oC;
              KC.moveTo(PC, AC);
              break
            }
            case "l": {
              const PC = parseInt(CC[aC++]) * DC + lC,
                AC = parseInt(CC[aC++]) * DC + oC;
              KC.lineTo(PC, AC);
              break
            }
            case "q": {
              const PC = parseInt(CC[aC++]) * DC + lC,
                AC = parseInt(CC[aC++]) * DC + oC,
                LC = parseInt(CC[aC++]) * DC + lC,
                vC = parseInt(CC[aC++]) * DC + oC;
              KC.quadraticCurveTo(LC, vC, PC, AC);
              break
            }
            case "b": {
              const PC = parseInt(CC[aC++]) * DC + lC,
                AC = parseInt(CC[aC++]) * DC + oC,
                LC = parseInt(CC[aC++]) * DC + lC,
                vC = parseInt(CC[aC++]) * DC + oC,
                bC = parseInt(CC[aC++]) * DC + lC,
                cC = parseInt(CC[aC++]) * DC + oC;
              KC.bezierCurveTo(LC, vC, bC, cC, PC, AC);
              break
            }
          }
        }
      }
      return KC.extractHoles(), {
        offsetX: AC.ha * DC,
        shapePath: KC
      }
    }

    function Ro(CC, DC, lC, oC) {
      const aC = Array.from(CC),
        PC = DC / oC.resolution,
        AC = (oC.boundingBox.yMax - oC.boundingBox.yMin + oC.underlineThickness) * PC,
        KC = [];
      let LC = 0,
        vC = 0;
      for (let bC = 0; bC < aC.length; bC++) {
        const CC = aC[bC];
        if ("\n" === CC) LC = 0, vC -= AC;
        else {
          const DC = Xo(CC, PC, LC, vC, lC, oC);
          DC && (LC += DC.offsetX, KC.push(DC.shapePath))
        }
      }
      return KC
    }
    class Eo {
      static ConvertPoints(CC, DC) {
        if (CC.length && Array.isArray(CC) && "number" === typeof CC[0]) return [CC];
        if (CC.length && Array.isArray(CC[0]) && "number" === typeof CC[0][0]) return CC;
        if (CC.length && !Array.isArray(CC[0]) && CC[0] instanceof tC.k) {
          const DC = [];
          for (let lC = 0; lC < CC.length; lC++) {
            const oC = CC[lC];
            DC.push(oC.x, oC.y, oC.z)
          }
          return [DC]
        }
        if (CC.length > 0 && Array.isArray(CC[0]) && CC[0].length > 0 && CC[0][0] instanceof tC.k) {
          const DC = [],
            lC = CC;
          for (const CC of lC) DC.push(CC.flatMap((CC => [CC.x, CC.y, CC.z])));
          return DC
        }
        if (CC instanceof Float32Array) {
          if (DC?.floatArrayStride) {
            const lC = [],
              oC = 3 * DC.floatArrayStride;
            for (let DC = 0; DC < CC.length; DC += oC) {
              const aC = new Array(oC);
              for (let lC = 0; lC < oC; lC++) aC[lC] = CC[DC + lC];
              lC.push(aC)
            }
            return lC
          }
          return [Array.from(CC)]
        }
        if (CC.length && CC[0] instanceof Float32Array) {
          const DC = [];
          for (const lC of CC) DC.push(Array.from(lC));
          return DC
        }
        return []
      }
      static OmitZeroLengthPredicate(CC, DC, lC) {
        const oC = [];
        return DC.subtract(CC).lengthSquared() > 0 && oC.push([CC, DC]), lC.subtract(DC).lengthSquared() > 0 && oC.push([DC, lC]), CC.subtract(lC).lengthSquared() > 0 && oC.push([lC, CC]), 0 === oC.length ? null : oC
      }
      static OmitDuplicatesPredicate(CC, DC, lC, oC) {
        const aC = [];
        return Eo._SearchInPoints(CC, DC, oC) || aC.push([CC, DC]), Eo._SearchInPoints(DC, lC, oC) || aC.push([DC, lC]), Eo._SearchInPoints(lC, CC, oC) || aC.push([lC, CC]), 0 === aC.length ? null : aC
      }
      static _SearchInPoints(CC, DC, lC) {
        for (const oC of lC)
          for (let lC = 0; lC < oC.length; lC++)
            if (oC[lC]?.equals(CC) && (oC[lC + 1]?.equals(DC) || oC[lC - 1]?.equals(DC))) return !0;
        return !1
      }
      static MeshesToLines(CC, DC) {
        const lC = [];
        for (let oC = 0; oC < CC.length; oC++) {
          const aC = CC[oC],
            PC = aC.getVerticesData(FC.l.PositionKind),
            AC = aC.VaC();
          if (PC && AC)
            for (let CC = 0, KC = 0; CC < AC.length; CC++) {
              const LC = 3 * AC[KC++],
                vC = 3 * AC[KC++],
                bC = 3 * AC[KC++],
                cC = new tC.k(PC[LC], PC[LC + 1], PC[LC + 2]),
                hC = new tC.k(PC[vC], PC[vC + 1], PC[vC + 2]),
                kC = new tC.k(PC[bC], PC[bC + 1], PC[bC + 2]);
              if (DC) {
                const KC = DC(cC, hC, kC, lC, CC, LC, aC, oC, PC, AC);
                if (KC)
                  for (const CC of KC) lC.push(CC)
              } else lC.push([cC, hC], [hC, kC], [kC, cC])
            }
        }
        return lC
      }
      static ToVector3Array(CC) {
        if (Array.isArray(CC[0])) {
          const DC = [],
            lC = CC;
          for (const CC of lC) {
            const lC = [];
            for (let DC = 0; DC < CC.length; DC += 3) lC.push(new tC.k(CC[DC], CC[DC + 1], CC[DC + 2]));
            DC.push(lC)
          }
          return DC
        }
        const DC = CC,
          lC = [];
        for (let oC = 0; oC < DC.length; oC += 3) lC.push(new tC.k(DC[oC], DC[oC + 1], DC[oC + 2]));
        return lC
      }
      static ToNumberArray(CC) {
        return CC.flatMap((CC => [CC.x, CC.y, CC.z]))
      }
      static GetPointsCountInfo(CC) {
        const DC = new Array(CC.length);
        let lC = 0;
        for (let oC = CC.length; oC--;) DC[oC] = CC[oC].length / 3, lC += DC[oC];
        return {
          total: lC,
          counts: DC
        }
      }
      static GetLineLength(CC) {
        if (0 === CC.length) return 0;
        let DC;
        DC = "number" === typeof CC[0] ? Eo.ToVector3Array(CC) : CC;
        const lC = tC.g.tQ[0];
        let oC = 0;
        for (let aC = 0; aC < DC.length - 1; aC++) {
          const CC = DC[aC];
          oC += DC[aC + 1].subtractToRef(CC, lC).length()
        }
        return oC
      }
      static GetLineLengthArray(CC, DC) {
        const lC = DC ? new Float32Array(DC, 0, CC.length / 3) : new Float32Array(CC.length / 3);
        let oC = 0;
        for (let aC = 0, PC = CC.length / 3 - 1; aC < PC; aC++) {
          let DC = CC[3 * aC + 0],
            PC = CC[3 * aC + 1],
            AC = CC[3 * aC + 2];
          DC -= CC[3 * aC + 3], PC -= CC[3 * aC + 4], AC -= CC[3 * aC + 5];
          oC += Math.sqrt(DC * DC + PC * PC + AC * AC), lC[aC + 1] = oC
        }
        return lC
      }
      static SegmentizeSegmentByCount(CC, DC, lC) {
        const oC = [],
          aC = DC.subtract(CC),
          PC = tC.g.tQ[0];
        PC.pCC(lC);
        const AC = tC.g.tQ[1];
        aC.divideToRef(PC, AC);
        let KC = CC.clone();
        oC.push(KC);
        for (let LC = 0; LC < lC; LC++) KC = KC.clone(), oC.push(KC.addInPlace(AC));
        return oC
      }
      static SegmentizeLineBySegmentLength(CC, DC) {
        const lC = CC[0] instanceof tC.k ? Eo.GetLineSegments(CC) : "number" === typeof CC[0] ? Eo.GetLineSegments(Eo.ToVector3Array(CC)) : CC,
          oC = [];
        for (const aC of lC)
          if (aC.length > DC) {
            const CC = Eo.SegmentizeSegmentByCount(aC.point1, aC.point2, Math.ceil(aC.length / DC));
            for (const DC of CC) oC.push(DC)
          } else oC.push(aC.point1), oC.push(aC.point2);
        return oC
      }
      static SegmentizeLineBySegmentCount(CC, DC) {
        const lC = "number" === typeof CC[0] ? Eo.ToVector3Array(CC) : CC,
          oC = Eo.GetLineLength(lC) / DC;
        return Eo.SegmentizeLineBySegmentLength(lC, oC)
      }
      static GetLineSegments(CC) {
        const DC = [];
        for (let lC = 0; lC < CC.length - 1; lC++) {
          const oC = CC[lC],
            aC = CC[lC + 1],
            PC = aC.subtract(oC).length();
          DC.push({
            point1: oC,
            point2: aC,
            length: PC
          })
        }
        return DC
      }
      static GetMinMaxSegmentLength(CC) {
        const DC = Eo.GetLineSegments(CC).sort((CC => CC.length));
        return {
          min: DC[0].length,
          max: DC[DC.length - 1].length
        }
      }
      static GetPositionOnLineByVisibility(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const aC = DC * lC;
        let PC = 0,
          AC = 0;
        const KC = CC.length;
        for (let vC = 0; vC < KC; vC++) {
          if (aC <= PC + CC[vC].length) {
            AC = vC;
            break
          }
          PC += CC[vC].length
        }
        const LC = (aC - PC) / CC[AC].length;
        return CC[AC].point2.subtractToRef(CC[AC].point1, tC.g.tQ[0]), tC.g.tQ[0].scaleToRef(LC, tC.g.tQ[1]), oC || tC.g.tQ[1].addInPlace(CC[AC].point1), tC.g.tQ[1].clone()
      }
      static GetCircleLinePoints(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC,
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2 * Math.PI / DC;
        const PC = [];
        for (let AC = 0; AC <= DC; AC++) PC.push(new tC.k(Math.cos(AC * aC) * CC, Math.sin(AC * aC) * oC, lC));
        return PC
      }
      static GetBezierLinePoints(CC, DC, lC, oC) {
        return yo.d.CreateQuadraticBezier(CC, DC, lC, oC).getPoints().flatMap((CC => [CC.x, CC.y, CC.z]))
      }
      static GetArrowCap(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
        return {
          points: [CC.clone(), CC.add(DC.multiplyByFloats(lC, lC, lC))],
          widths: [oC, aC, PC, AC]
        }
      }
      static GetPointsFromText(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
          PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
        const AC = [],
          KC = Ro(CC, DC, lC, oC);
        for (const LC of KC) {
          for (const CC of LC.paths) {
            const DC = [],
              lC = CC.getPoints();
            for (const CC of lC) DC.push(CC.x, CC.y, aC);
            AC.push(DC)
          }
          if (PC)
            for (const CC of LC.holes) {
              const DC = [],
                lC = CC.getPoints();
              for (const CC of lC) DC.push(CC.x, CC.y, aC);
              AC.push(DC)
            }
        }
        return AC
      }
      static Color3toRGBAUint8(CC) {
        const DC = new Uint8Array(4 * CC.length);
        for (let lC = 0, oC = 0; lC < CC.length; lC++) DC[oC++] = 255 * CC[lC].r, DC[oC++] = 255 * CC[lC].g, DC[oC++] = 255 * CC[lC].b, DC[oC++] = 255;
        return DC
      }
      static CreateColorsTexture(CC, DC, lC, oC) {
        const aC = oC.eQ().getCaps().maxTextureSize ?? 1,
          PC = DC.length > aC ? aC : DC.length,
          AC = Math.ceil(DC.length / aC);
        AC > 1 && (DC = [...DC, ...Array(PC * AC - DC.length).fill(DC[0])]);
        const KC = Eo.Color3toRGBAUint8(DC),
          LC = new nC.b(KC, PC, AC, bl.c.TEXTUREFORMAT_RGBA, oC, !1, !0, lC);
        return LC.name = CC, LC
      }
      static PrepareEmptyColorsTexture(CC) {
        if (!ro.EmptyColorsTexture) {
          const DC = new Uint8Array(4);
          ro.EmptyColorsTexture = new nC.b(DC, 1, 1, bl.c.TEXTUREFORMAT_RGBA, CC, !1, !1, nC.b.NEAREST_NEAREST), ro.EmptyColorsTexture.name = "grlEmptyColorsTexture", ro.EmptyColorsTexture.DH.addOnce((() => {
            ro.EmptyColorsTexture = null
          }))
        }
        return ro.EmptyColorsTexture
      }
      static DisposeEmptyColorsTexture() {
        ro.EmptyColorsTexture?.dispose(), ro.EmptyColorsTexture = null
      }
      static BooleanToNumber(CC) {
        return CC ? 1 : 0
      }
    }
    class xo extends JC.c {
      constructor() {
        super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS = !1
      }
    }
    class no extends OC.e {
      isCompatible(CC) {
        return !0
      }
      constructor(CC, DC, lC) {
        lC = lC || {
          color: ro.DEFAULT_COLOR
        };
        const oC = new xo;
        oC.GREASED_LINE_HAS_COLOR = !!lC.color && !lC.useColors, oC.GREASED_LINE_SIZE_ATTENUATION = lC.sizeAttenuation ?? !1, oC.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === lC.colorDistributionType, oC.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (DC ?? CC.YV()).useRightHandedSystem, oC.GREASED_LINE_CAMERA_FACING = lC.cameraFacing ?? !0, super(CC, no.GREASED_LINE_MATERIAL_NAME, 200, oC, !0, !0), this.colorsTexture = null, this._forceGLSL = !1, this._forceGLSL = lC?.forceGLSL || no.ForceGLSL, this._scene = DC ?? CC.YV(), this._engine = this._scene.eQ(), this._cameraFacing = lC.cameraFacing ?? !0, this.visibility = lC.visibility ?? 1, this.useDash = lC.useDash ?? !1, this.dashRatio = lC.dashRatio ?? .5, this.dashOffset = lC.dashOffset ?? 0, this.width = lC.width ? lC.width : lC.sizeAttenuation ? ro.DEFAULT_WIDTH_ATTENUATED : ro.DEFAULT_WIDTH, this._sizeAttenuation = lC.sizeAttenuation ?? !1, this.colorMode = lC.colorMode ?? 0, this._color = lC.color ?? null, this.useColors = lC.useColors ?? !1, this._colorsDistributionType = lC.colorDistributionType ?? 0, this.colorsSampling = lC.colorsSampling ?? nC.b.NEAREST_NEAREST, this._colors = lC.colors ?? null, this.dashCount = lC.dashCount ?? 1, this.resolution = lC.resolution ?? new tC.i(this._engine.getRenderWidth(), this._engine.getRenderHeight()), lC.colorsTexture ? this.colorsTexture = lC.colorsTexture : this._colors ? this.colorsTexture = Eo.CreateColorsTexture(`${CC.name}-colors-texture`, this._colors, this.colorsSampling, this._scene) : (this._color = this._color ?? ro.DEFAULT_COLOR, Eo.PrepareEmptyColorsTexture(this._scene)), this._engine.DH.add((() => {
          Eo.DisposeEmptyColorsTexture()
        }))
      }
      getAttributes(CC) {
        CC.push("grl_offsets"), CC.push("grl_widths"), CC.push("grl_colorPointers"), CC.push("grl_counters"), this._cameraFacing ? (CC.push("grl_previousAndSide"), CC.push("grl_nextAndCounters")) : CC.push("grl_slopes")
      }
      getSamplers(CC) {
        CC.push("grl_colors")
      }
      getActiveTextures(CC) {
        this.colorsTexture && CC.push(this.colorsTexture)
      }
      getUniforms() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        const DC = [{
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
        return this._cameraFacing && DC.push({
          name: "grl_projection",
          size: 16,
          type: "mat4"
        }, {
          name: "grl_aspect_resolution_lineWidth",
          size: 4,
          type: "vec4"
        }), 1 === CC && DC.push({
          name: "viewProjection",
          size: 16,
          type: "mat4"
        }), {
          ubo: DC,
          vertex: this._cameraFacing && this._isGLSL(CC) ? "\n                    uniform vec4 grl_aspect_resolution_lineWidth;\n                    uniform mat4 grl_projection;\n    " : "",
          fragment: this._isGLSL(CC) ? "\n                    uniform vec4 grl_dashOptions;\n                    uniform vec2 grl_textureSize;\n                    uniform vec4 grl_colorMode_visibility_colorsWidth_useColors;\n                    uniform vec3 grl_singleColor;\n    " : ""
        }
      }
      get isEnabled() {
        return !0
      }
      bindForSubMesh(CC) {
        if (this._cameraFacing) {
          CC.QDC("grl_projection", this._scene.getProjectionMatrix()), this._isGLSL(this._material.shaderLanguage) || CC.QDC("viewProjection", this._scene.getTransformMatrix());
          const DC = tC.g.Vector4[0];
          DC.x = this._aspect, DC.y = this._resolution.x, DC.z = this._resolution.y, DC.w = this.width, CC.updateVector4("grl_aspect_resolution_lineWidth", DC)
        }
        const DC = tC.g.Vector4[0];
        DC.x = Eo.BooleanToNumber(this.useDash), DC.y = this._dashArray, DC.z = this.dashOffset, DC.w = this.dashRatio, CC.updateVector4("grl_dashOptions", DC);
        const lC = tC.g.Vector4[1];
        lC.x = this.colorMode, lC.y = this.visibility, lC.z = this.colorsTexture ? this.colorsTexture.getSize().width : 0, lC.w = Eo.BooleanToNumber(this.useColors), CC.updateVector4("grl_colorMode_visibility_colorsWidth_useColors", lC), this._color && CC.updateColor3("grl_singleColor", this._color);
        const oC = this.colorsTexture ?? ro.EmptyColorsTexture;
        CC.setTexture("grl_colors", oC), CC.updateFloat2("grl_textureSize", oC?.getSize().width ?? 1, oC?.getSize().height ?? 1)
      }
      prepareDefines(CC, DC, lC) {
        CC.GREASED_LINE_HAS_COLOR = !!this.color && !this.useColors, CC.GREASED_LINE_SIZE_ATTENUATION = this._sizeAttenuation, CC.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === this._colorsDistributionType, CC.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = DC.useRightHandedSystem, CC.GREASED_LINE_CAMERA_FACING = this._cameraFacing, CC.GREASED_LINE_USE_OFFSETS = !!lC.offsets
      }
      getClassName() {
        return no.GREASED_LINE_MATERIAL_NAME
      }
      getCustomCode(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._isGLSL(DC) ? function(CC, DC) {
          if ("vertex" === CC) {
            const CC = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute float grl_widths;\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute vec3 grl_offsets;\n                #endif\n                attribute float grl_colorPointers;\n                varying float grlCounters;\n                varying float grlColorPointer;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute vec4 grl_previousAndSide;\n                    attribute vec4 grl_nextAndCounters;\n\n                    vec2 grlFix( vec4 i, float aspect ) {\n                        vec2 res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute vec3 grl_slopes;\n                    attribute float grl_counters;\n                #endif\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    vec3 grlPositionOffset = grl_offsets;\n                #else\n                    vec3 grlPositionOffset = vec3(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (grl_slopes * grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                grlColorPointer = grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    float grlAspect = grl_aspect_resolution_lineWidth.x;\n                    float grlBaseWidth = grl_aspect_resolution_lineWidth.w;\n\n                    vec3 grlPrevious = grl_previousAndSide.xyz;\n                    float grlSide = grl_previousAndSide.w;\n\n                    vec3 grlNext = grl_nextAndCounters.xyz;\n                    grlCounters = grl_nextAndCounters.w;\n                    float grlWidth = grlBaseWidth * grl_widths;\n                    \n                    vec3 worldDir = normalize(grlNext - grlPrevious);\n                    vec3 nearPosition = positionUpdated + (worldDir * 0.01);\n                    mat4 grlMatrix = viewProjection * finalWorld;\n                    vec4 grlFinalPosition = grlMatrix * vec4(positionUpdated , 1.0);\n                    vec4 screenNearPos = grlMatrix * vec4(nearPosition, 1.0);\n                    vec2 grlLinePosition = grlFix(grlFinalPosition, grlAspect);\n                    vec2 grlLineNearPosition = grlFix(screenNearPos, grlAspect);\n                    vec2 grlDir = normalize(grlLineNearPosition - grlLinePosition);\n\n                    vec4 grlNormal = vec4(-grlDir.y, grlDir.x, 0., 1.);\n\n                    #ifdef GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM\n                        grlNormal.xy *= -.5 * grlWidth;\n                    #else\n                        grlNormal.xy *= .5 * grlWidth;\n                    #endif\n\n                    grlNormal *= grl_projection;\n\n                    #ifdef GREASED_LINE_SIZE_ATTENUATION\n                        grlNormal.xy *= grlFinalPosition.w;\n                        grlNormal.xy /= (vec4(grl_aspect_resolution_lineWidth.yz, 0., 1.) * grl_projection).xy;\n                    #endif\n\n                    grlFinalPosition.xy += grlNormal.xy * grlSide;\n                    gl_Position = grlFinalPosition;\n\n                    vPositionW = vec3(grlFinalPosition);\n                #else\n                    grlCounters = grl_counters;\n                #endif\n                "
            };
            return DC && (CC["!gl_Position\\=viewProjection\\*worldPos;"] = "//"), CC
          }
          return "fragment" === CC ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying float grlCounters;\n                    varying float grlColorPointer;\n                    uniform sampler2D grl_colors;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    float grlColorMode = grl_colorMode_visibility_colorsWidth_useColors.x;\n                    float grlVisibility = grl_colorMode_visibility_colorsWidth_useColors.y;\n                    float grlColorsWidth = grl_colorMode_visibility_colorsWidth_useColors.z;\n                    float grlUseColors = grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    float grlUseDash = grl_dashOptions.x;\n                    float grlDashArray = grl_dashOptions.y;\n                    float grlDashOffset = grl_dashOptions.z;\n                    float grlDashRatio = grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(grlCounters, grlVisibility);\n                    if(grlFinalColor.a == 0.) discard;\n\n                    if(grlUseDash == 1.){\n                        grlFinalColor.a *= ceil(mod(grlCounters + grlDashOffset, grlDashArray) - (grlDashArray * grlDashRatio));\n                        if (grlFinalColor.a == 0.) discard;\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor.rgb = grl_singleColor;\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor.rgb += grl_singleColor;\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor.rgb *= grl_singleColor;\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                vec4 grlColor = texture2D(grl_colors, vec2(grlCounters, 0.), 0.);\n                            #else\n                                vec2 lookup = vec2(fract(grlColorPointer / grl_textureSize.x), 1.0 - floor(grlColorPointer / grl_textureSize.x) / max(grl_textureSize.y - 1.0, 1.0));\n                                vec4 grlColor = texture2D(grl_colors, lookup, 0.0);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n                "
          } : null
        }(CC, this._cameraFacing) : function(CC, DC) {
          if ("vertex" === CC) {
            const CC = {
              CUSTOM_VERTEX_DEFINITIONS: "\n                attribute grl_widths: f32;\n                attribute grl_colorPointers: f32;\n                varying grlCounters: f32;\n                varying grlColorPointer: f32;\n\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    attribute grl_offsets: vec3f;   \n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    attribute grl_previousAndSide : vec4f;\n                    attribute grl_nextAndCounters : vec4f;\n\n                    fn grlFix(i: vec4f, aspect: f32) -> vec2f {\n                        var res = i.xy / i.w;\n                        res.x *= aspect;\n                        return res;\n                    }\n                #else\n                    attribute grl_slopes: f32;\n                    attribute grl_counters: f32;\n                #endif\n\n\n                ",
              CUSTOM_VERTEX_UPDATE_POSITION: "\n                #ifdef GREASED_LINE_USE_OFFSETS\n                    var grlPositionOffset: vec3f = input.grl_offsets;\n                #else\n                    var grlPositionOffset = vec3f(0.);\n                #endif\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n                    positionUpdated += grlPositionOffset;\n                #else\n                    positionUpdated = (positionUpdated + grlPositionOffset) + (input.grl_slopes * input.grl_widths);\n                #endif\n                ",
              CUSTOM_VERTEX_MAIN_END: "\n                vertexOutputs.grlColorPointer = input.grl_colorPointers;\n\n                #ifdef GREASED_LINE_CAMERA_FACING\n\n                    let grlAspect: f32 = uniforms.grl_aspect_resolution_lineWidth.x;\n                    let grlBaseWidth: f32 = uniforms.grl_aspect_resolution_lineWidth.w;\n\n                    let grlPrevious: vec3f = input.grl_previousAndSide.xyz;\n                    let grlSide: f32 = input.grl_previousAndSide.w;\n\n                    let grlNext: vec3f = input.grl_nextAndCounters.xyz;\n                    vertexOutputs.grlCounters = input.grl_nextAndCounters.w;\n\n                    let grlWidth: f32 = grlBaseWidth * input.grl_widths;\n\n                    let worldDir: vec3f = normalize(grlNext - grlPrevious);\n                    let nearPosition: vec3f = positionUpdated + (worldDir * 0.01);\n                    let grlMatrix: mat4x4f = uniforms.viewProjection * finalWorld;\n                    let grlFinalPosition: vec4f = grlMatrix * vec4f(positionUpdated, 1.0); \n                    let screenNearPos: vec4f = grlMatrix * vec4(nearPosition, 1.0);\n                    let grlLinePosition: vec2f = grlFix(grlFinalPosition, grlAspect);\n                    let grlLineNearPosition: vec2f = grlFix(screenNearPos, grlAspect);\n                    let grlDir: vec2f = normalize(grlLineNearPosition - grlLinePosition);\n\n                    var grlNormal: vec4f = vec4f(-grlDir.y, grlDir.x, 0.0, 1.0);\n\n                    let grlHalfWidth: f32 = 0.5 * grlWidth;\n                    #if defined(GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM)\n                        grlNormal.x *= -grlHalfWidth;\n                        grlNormal.y *= -grlHalfWidth;\n                    #else\n                        grlNormal.x *= grlHalfWidth;\n                        grlNormal.y *= grlHalfWidth;\n                    #endif\n\n                    grlNormal *= uniforms.grl_projection;\n\n                    #if defined(GREASED_LINE_SIZE_ATTENUATION)\n                        grlNormal.x *= grlFinalPosition.w;\n                        grlNormal.y *= grlFinalPosition.w;\n\n                        let pr = vec4f(uniforms.grl_aspect_resolution_lineWidth.yz, 0.0, 1.0) * uniforms.grl_projection;\n                        grlNormal.x /= pr.x;\n                        grlNormal.y /= pr.y;\n                    #endif\n\n                    vertexOutputs.position = vec4f(grlFinalPosition.xy + grlNormal.xy * grlSide, grlFinalPosition.z, grlFinalPosition.w);\n                    vertexOutputs.vPositionW = vertexOutputs.position.xyz;\n                \n                #else\n                    vertexOutputs.grlCounters = input.grl_counters;\n                #endif\n                "
            };
            return DC && (CC["!vertexOutputs\\.position\\s=\\sscene\\.viewProjection\\s\\*\\sworldPos;"] = "//"), CC
          }
          return "fragment" === CC ? {
            CUSTOM_FRAGMENT_DEFINITIONS: "\n                    #ifdef PBR\n                         #define grlFinalColor finalColor\n                    #else\n                         #define grlFinalColor color\n                    #endif\n\n                    varying grlCounters: f32;\n                    varying grlColorPointer: 32;\n\n                    var grl_colors: texture_2d<f32>;\n                    var grl_colorsSampler: sampler;\n                ",
            CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR: "\n                    let grlColorMode: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.x;\n                    let grlVisibility: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.y;\n                    let grlColorsWidth: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.z;\n                    let grlUseColors: f32 = uniforms.grl_colorMode_visibility_colorsWidth_useColors.w;\n\n                    let grlUseDash: f32 = uniforms.grl_dashOptions.x;\n                    let grlDashArray: f32 = uniforms.grl_dashOptions.y;\n                    let grlDashOffset: f32 = uniforms.grl_dashOptions.z;\n                    let grlDashRatio: f32 = uniforms.grl_dashOptions.w;\n\n                    grlFinalColor.a *= step(fragmentInputs.grlCounters, grlVisibility);\n                    if (grlFinalColor.a == 0.0) {\n                        discard;\n                    }\n\n                    if (grlUseDash == 1.0) {\n                        let dashPosition = (fragmentInputs.grlCounters + grlDashOffset) % grlDashArray;\n                        grlFinalColor.a *= ceil(dashPosition - (grlDashArray * grlDashRatio));\n\n                        if (grlFinalColor.a == 0.0) {\n                            discard;\n                        }\n                    }\n\n                    #ifdef GREASED_LINE_HAS_COLOR\n                        if (grlColorMode == 0.) {\n                            grlFinalColor = vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 1.) {\n                            grlFinalColor += vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        } else if (grlColorMode == 2.) {\n                            grlFinalColor *= vec4f(uniforms.grl_singleColor, grlFinalColor.a);\n                        }\n                    #else\n                        if (grlUseColors == 1.) {\n                            #ifdef GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, vec2f(fragmentInputs.grlCounters, 0.));\n                            #else\n                                let lookup: vec2f = vec2(fract(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x), 1.0 - floor(fragmentInputs.grlColorPointer / uniforms.grl_textureSize.x) / max(uniforms.grl_textureSize.y - 1.0, 1.0));\n                                let grlColor: vec4f = textureSample(grl_colors, grl_colorsSampler, lookup);\n                            #endif\n                            if (grlColorMode == 0.) {\n                                grlFinalColor = grlColor;\n                            } else if (grlColorMode == 1.) {\n                                grlFinalColor += grlColor;\n                            } else if (grlColorMode == 2.) {\n                                grlFinalColor *= grlColor;\n                            }\n                        }\n                    #endif\n\n\n                "
          } : null
        }(CC, this._cameraFacing)
      }
      dispose() {
        this.colorsTexture?.dispose(), super.dispose()
      }
      get colors() {
        return this._colors
      }
      set colors(CC) {
        this.setColors(CC)
      }
      setColors(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this._colors?.length ?? 0;
        if (this._colors = CC, null !== CC && 0 !== CC.length) {
          if (!DC || lC)
            if (this.colorsTexture && oC === CC.length && !lC) {
              const DC = Eo.Color3toRGBAUint8(CC);
              this.colorsTexture.update(DC)
            } else this.colorsTexture?.dispose(), this.colorsTexture = Eo.CreateColorsTexture(`${this._material.name}-colors-texture`, CC, this.colorsSampling, this._scene)
        } else this.colorsTexture?.dispose()
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(CC) {
        this._dashCount = CC, this._dashArray = 1 / CC
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(CC) {
        this._sizeAttenuation = CC, this.markAllDefinesAsDirty()
      }
      get color() {
        return this._color
      }
      set color(CC) {
        this.setColor(CC)
      }
      setColor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        null === this._color && null !== CC || null !== this._color && null === CC ? (this._color = CC, DC || this.markAllDefinesAsDirty()) : this._color = CC
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(CC) {
        this._colorsDistributionType = CC, this.markAllDefinesAsDirty()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(CC) {
        this._aspect = CC.x / CC.y, this._resolution = CC
      }
      serialize() {
        const CC = super.serialize(),
          DC = {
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
        return this._colors && (DC.colors = this._colors), this._color && (DC.color = this._color), CC.greasedLineMaterialOptions = DC, CC
      }
      parse(CC, DC, lC) {
        super.parse(CC, DC, lC);
        const oC = CC.greasedLineMaterialOptions;
        this.colorsTexture?.dispose(), oC.color && this.setColor(oC.color, !0), oC.colorDistributionType && (this.colorsDistributionType = oC.colorDistributionType), oC.colors && (this.colors = oC.colors), oC.colorsSampling && (this.colorsSampling = oC.colorsSampling), oC.colorMode && (this.colorMode = oC.colorMode), oC.useColors && (this.useColors = oC.useColors), oC.visibility && (this.visibility = oC.visibility), oC.useDash && (this.useDash = oC.useDash), oC.dashCount && (this.dashCount = oC.dashCount), oC.dashRatio && (this.dashRatio = oC.dashRatio), oC.dashOffset && (this.dashOffset = oC.dashOffset), oC.width && (this.width = oC.width), oC.sizeAttenuation && (this.sizeAttenuation = oC.sizeAttenuation), oC.resolution && (this.resolution = oC.resolution), this.colors ? this.colorsTexture = Eo.CreateColorsTexture(`${this._material.name}-colors-texture`, this.colors, this.colorsSampling, DC) : Eo.PrepareEmptyColorsTexture(DC), this.markAllDefinesAsDirty()
      }
      copyTo(CC) {
        const DC = CC;
        DC.colorsTexture?.dispose(), this._colors && (DC.colorsTexture = Eo.CreateColorsTexture(`${DC._material.name}-colors-texture`, this._colors, DC.colorsSampling, this._scene)), DC.setColor(this.color, !0), DC.colorsDistributionType = this.colorsDistributionType, DC.colorsSampling = this.colorsSampling, DC.colorMode = this.colorMode, DC.useColors = this.useColors, DC.visibility = this.visibility, DC.useDash = this.useDash, DC.dashCount = this.dashCount, DC.dashRatio = this.dashRatio, DC.dashOffset = this.dashOffset, DC.width = this.width, DC.sizeAttenuation = this.sizeAttenuation, DC.resolution = this.resolution, DC.markAllDefinesAsDirty()
      }
      _isGLSL(CC) {
        return 0 === CC || this._forceGLSL
      }
    }
    no.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", no.ForceGLSL = !1;
    var wo = lC(42942),
      uo = lC(42951),
      jo = lC(40806),
      So = lC(43001),
      Bo = lC(42364);
    class so extends So.o {
      constructor(CC, DC, oC) {
        const aC = DC.eQ(),
          PC = aC.isWebGPU && !(oC.forceGLSL || so.ForceGLSL),
          AC = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
        DC.useRightHandedSystem && AC.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
        const KC = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
        oC.cameraFacing ? (AC.push("GREASED_LINE_CAMERA_FACING"), KC.push("grl_previousAndSide", "grl_nextAndCounters")) : (KC.push("grl_slopes"), KC.push("grl_counters"));
        const LC = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
        if (PC || LC.push("world", "viewProjection", "view", "projection"), super(CC, DC, {
            vertex: "greasedLine",
            fragment: "greasedLine"
          }, {
            uniformBuffers: PC ? ["Scene", "Mesh"] : void 0,
            attributes: KC,
            uniforms: LC,
            samplers: PC ? [] : ["grlColors"],
            defines: AC,
            extraInitializationsAsync: async () => {
              PC ? await Promise.all([lC.e(658).then((() => lC(65652))), lC.e(714).then((() => lC(65657)))]) : await Promise.all([lC.e(651).then((() => lC(65660))), lC.e(715).then((() => lC(65667)))])
            },
            shaderLanguage: PC ? 1 : 0
          }), this._color = mC.e.White(), this._colorsDistributionType = 0, this._colorsTexture = null, oC = oC || {
            color: ro.DEFAULT_COLOR
          }, this.visibility = oC.visibility ?? 1, this.useDash = oC.useDash ?? !1, this.dashRatio = oC.dashRatio ?? .5, this.dashOffset = oC.dashOffset ?? 0, this.dashCount = oC.dashCount ?? 1, this.width = oC.width ? oC.width : oC.sizeAttenuation && oC.cameraFacing ? ro.DEFAULT_WIDTH_ATTENUATED : ro.DEFAULT_WIDTH, this.sizeAttenuation = oC.sizeAttenuation ?? !1, this.color = oC.color ?? mC.e.White(), this.useColors = oC.useColors ?? !1, this.colorsDistributionType = oC.colorDistributionType ?? 0, this.colorsSampling = oC.colorsSampling ?? nC.b.NEAREST_NEAREST, this.colorMode = oC.colorMode ?? 0, this._colors = oC.colors ?? null, this._cameraFacing = oC.cameraFacing ?? !0, this.resolution = oC.resolution ?? new tC.i(aC.getRenderWidth(), aC.getRenderHeight()), oC.colorsTexture ? this.colorsTexture = oC.colorsTexture : this._colors ? this.colorsTexture = Eo.CreateColorsTexture(`${this.name}-colors-texture`, this._colors, this.colorsSampling, DC) : (this._color = this._color ?? ro.DEFAULT_COLOR, this.colorsTexture = Eo.PrepareEmptyColorsTexture(DC)), PC) {
          const CC = new Bo.c;
          CC.setParameters(), CC.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", CC)
        }
        aC.DH.add((() => {
          Eo.DisposeEmptyColorsTexture()
        }))
      }
      dispose() {
        this._colorsTexture && this._colorsTexture !== ro.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
      }
      _setColorModeAndColorDistributionType() {
        this.setVector2("grl_colorModeAndColorDistributionType", new tC.i(this._colorMode, this._colorsDistributionType))
      }
      updateLazy() {
        this._colors && this.setColors(this._colors, !1, !0)
      }
      get colors() {
        return this._colors
      }
      set colors(CC) {
        this.setColors(CC)
      }
      setColors(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = this._colors?.length ?? 0;
        if (this._colors = CC, null !== CC && 0 !== CC.length) {
          if (!DC || lC)
            if (this._colorsTexture && oC === CC.length && !lC) {
              const DC = Eo.Color3toRGBAUint8(CC);
              this._colorsTexture.update(DC)
            } else this._colorsTexture && this._colorsTexture !== ro.EmptyColorsTexture && this._colorsTexture.dispose(), this.colorsTexture = Eo.CreateColorsTexture(`${this.name}-colors-texture`, CC, this.colorsSampling, this.YV())
        } else {
          this._colorsTexture && this._colorsTexture !== ro.EmptyColorsTexture && this._colorsTexture.dispose();
          const CC = this.YV();
          CC && (this.colorsTexture = Eo.PrepareEmptyColorsTexture(CC))
        }
      }
      get colorsTexture() {
        return this._colorsTexture ?? null
      }
      set colorsTexture(CC) {
        this._colorsTexture = CC, this.setFloat("grlColorsWidth", this._colorsTexture.getSize().width), this.setTexture("grlColors", this._colorsTexture)
      }
      get width() {
        return this._width
      }
      set width(CC) {
        this._width = CC, this.setFloat("grlWidth", CC)
      }
      get useColors() {
        return this._useColors
      }
      set useColors(CC) {
        this._useColors = CC, this.setFloat("grlUseColors", Eo.BooleanToNumber(CC))
      }
      get colorsSampling() {
        return this._colorsSampling
      }
      set colorsSampling(CC) {
        this._colorsSampling = CC
      }
      get visibility() {
        return this._visibility
      }
      set visibility(CC) {
        this._visibility = CC, this.setFloat("grlVisibility", CC)
      }
      get useDash() {
        return this._useDash
      }
      set useDash(CC) {
        this._useDash = CC, this.setFloat("grlUseDash", Eo.BooleanToNumber(CC))
      }
      get dashOffset() {
        return this._dashOffset
      }
      set dashOffset(CC) {
        this._dashOffset = CC, this.setFloat("grlDashOffset", CC)
      }
      get dashRatio() {
        return this._dashRatio
      }
      set dashRatio(CC) {
        this._dashRatio = CC, this.setFloat("grlDashRatio", CC)
      }
      get dashCount() {
        return this._dashCount
      }
      set dashCount(CC) {
        this._dashCount = CC, this._dashArray = 1 / CC, this.setFloat("grlDashArray", this._dashArray)
      }
      get sizeAttenuation() {
        return this._sizeAttenuation
      }
      set sizeAttenuation(CC) {
        this._sizeAttenuation = CC, this.setFloat("grlSizeAttenuation", Eo.BooleanToNumber(CC))
      }
      get color() {
        return this._color
      }
      set color(CC) {
        this.setColor(CC)
      }
      setColor(CC) {
        CC = CC ?? ro.DEFAULT_COLOR, this._color = CC, this.setColor3("grlColor", CC)
      }
      get colorsDistributionType() {
        return this._colorsDistributionType
      }
      set colorsDistributionType(CC) {
        this._colorsDistributionType = CC, this._setColorModeAndColorDistributionType()
      }
      get colorMode() {
        return this._colorMode
      }
      set colorMode(CC) {
        this._colorMode = CC, this._setColorModeAndColorDistributionType()
      }
      get resolution() {
        return this._resolution
      }
      set resolution(CC) {
        this._resolution = CC, this.setVector2("grlResolution", CC), this.setFloat("grlAspect", CC.x / CC.y)
      }
      serialize() {
        const CC = super.serialize(),
          DC = {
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
        return this._colors && (DC.colors = this._colors), CC.greasedLineMaterialOptions = DC, CC
      }
      parse(CC, DC, lC) {
        const oC = CC.greasedLineMaterialOptions;
        this._colorsTexture?.dispose(), oC.color && (this.color = oC.color), oC.colorDistributionType && (this.colorsDistributionType = oC.colorDistributionType), oC.colorsSampling && (this.colorsSampling = oC.colorsSampling), oC.colorMode && (this.colorMode = oC.colorMode), oC.useColors && (this.useColors = oC.useColors), oC.visibility && (this.visibility = oC.visibility), oC.useDash && (this.useDash = oC.useDash), oC.dashCount && (this.dashCount = oC.dashCount), oC.dashRatio && (this.dashRatio = oC.dashRatio), oC.dashOffset && (this.dashOffset = oC.dashOffset), oC.width && (this.width = oC.width), oC.sizeAttenuation && (this.sizeAttenuation = oC.sizeAttenuation), oC.resolution && (this.resolution = oC.resolution), oC.colors ? this.colorsTexture = Eo.CreateColorsTexture(`${this.name}-colors-texture`, oC.colors, this.colorsSampling, this.YV()) : this.colorsTexture = Eo.PrepareEmptyColorsTexture(DC), this._cameraFacing = oC.cameraFacing ?? !0, this.setDefine("GREASED_LINE_CAMERA_FACING", this._cameraFacing)
      }
    }
    var Zo, Uo, To;
    so.ForceGLSL = !1,
      function(CC) {
        CC[CC.POINTS_MODE_POINTS = 0] = "POINTS_MODE_POINTS", CC[CC.POINTS_MODE_PATHS = 1] = "POINTS_MODE_PATHS"
      }(Zo || (Zo = {})),
      function(CC) {
        CC[CC.FACES_MODE_SINGLE_SIDED = 0] = "FACES_MODE_SINGLE_SIDED", CC[CC.FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING = 1] = "FACES_MODE_SINGLE_SIDED_NO_BACKFACE_CULLING", CC[CC.FACES_MODE_DOUBLE_SIDED = 2] = "FACES_MODE_DOUBLE_SIDED"
      }(Uo || (Uo = {})),
      function(CC) {
        CC[CC.AUTO_DIRECTIONS_FROM_FIRST_SEGMENT = 0] = "AUTO_DIRECTIONS_FROM_FIRST_SEGMENT", CC[CC.AUTO_DIRECTIONS_FROM_ALL_SEGMENTS = 1] = "AUTO_DIRECTIONS_FROM_ALL_SEGMENTS", CC[CC.AUTO_DIRECTIONS_ENHANCED = 2] = "AUTO_DIRECTIONS_ENHANCED", CC[CC.AUTO_DIRECTIONS_FACE_TO = 3] = "AUTO_DIRECTIONS_FACE_TO", CC[CC.AUTO_DIRECTIONS_NONE = 99] = "AUTO_DIRECTIONS_NONE"
      }(To || (To = {}));
    class Mo extends wo.b {
      constructor(CC, DC, lC) {
        super(CC, DC, null, null, !1, !1), this.name = CC, this._options = lC, this._lazy = !1, this._updatable = !1, this._engine = DC.eQ(), this._lazy = lC.lazy ?? !1, this._updatable = lC.updatable ?? !1, this._vertexPositions = [], this._indices = [], this._uvs = [], this._points = [], this._colorPointers = lC.colorPointers ?? [], this._widths = lC.widths ?? new Array(lC.points.length).fill(1)
      }
      getClassName() {
        return "GreasedLineMesh"
      }
      _updateWidthsWithValue(CC) {
        let DC = 0;
        for (const oC of this._points) DC += oC.length;
        const lC = DC / 3 * 2 - this._widths.length;
        for (let oC = 0; oC < lC; oC++) this._widths.push(CC)
      }
      updateLazy() {
        this._setPoints(this._points), this._options.colorPointers || this._updateColorPointers(), this._createVertexBuffers(this._options.ribbonOptions?.smoothShading), !this.JQ && this.refreshBoundingInfo(), this.greasedLineMaterial?.updateLazy()
      }
      addPoints(CC, DC) {
        for (const lC of CC) this._points.push(lC);
        this._lazy || this.setPoints(this._points, DC)
      }
      dispose(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super.dispose(CC, DC)
      }
      isLazy() {
        return this._lazy
      }
      get uvs() {
        return this._uvs
      }
      set uvs(CC) {
        this._uvs = CC instanceof Float32Array ? CC : new Float32Array(CC), this._createVertexBuffers()
      }
      get offsets() {
        return this._offsets
      }
      set offsets(CC) {
        this.material instanceof so && this.material.setDefine("GREASED_LINE_USE_OFFSETS", CC?.length > 0), this._offsets = CC, this._offsetsBuffer ? this._offsetsBuffer.update(CC) : this._createOffsetsBuffer(CC)
      }
      get widths() {
        return this._widths
      }
      set widths(CC) {
        this._widths = CC, this._lazy || this._widthsBuffer && this._widthsBuffer.update(CC)
      }
      get colorPointers() {
        return this._colorPointers
      }
      set colorPointers(CC) {
        this._colorPointers = CC, this._lazy || this._colorPointersBuffer && this._colorPointersBuffer.update(CC)
      }
      get greasedLineMaterial() {
        if (this.material && this.material instanceof so) return this.material;
        const CC = this.material?.pluginManager?.getPlugin(no.GREASED_LINE_MATERIAL_NAME);
        return CC || void 0
      }
      get points() {
        const CC = [];
        return jo.c.DeepCopy(this._points, CC), CC
      }
      setPoints(CC, DC) {
        this._points = Eo.ConvertPoints(CC, DC?.pointsOptions ?? this._options.pointsOptions), this._updateWidths(), DC?.colorPointers || this._updateColorPointers(), this._setPoints(this._points, DC)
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
      serialize(CC) {
        super.serialize(CC), CC.type = this.getClassName(), CC.lineOptions = this._createLineOptions()
      }
      _createVertexBuffers() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new uo.e;
        return DC.positions = this._vertexPositions, DC.indices = this._indices, DC.uvs = this._uvs, CC && (DC.normals = [], uo.e.ComputeNormals(this._vertexPositions, this._indices, DC.normals)), DC.applyToMesh(this, this._options.updatable), DC
      }
      _createOffsetsBuffer(CC) {
        const DC = this._scene.eQ(),
          lC = new FC.b(DC, CC, this._updatable, 3);
        this.setVerticesBuffer(lC.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = lC
      }
    }
    class Io {
      constructor(CC, DC) {
        this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, this.convertedToRightHandedBuffers = new Map, this.convertToRightHanded = CC, this.wasAddedByNoopNode = DC
      }
      getIndicesAccessor(CC, DC, lC, oC, aC) {
        return this._indicesAccessorMap.get(CC)?.get(DC)?.get(lC)?.get(oC)?.get(aC)
      }
      setIndicesAccessor(CC, DC, lC, oC, aC, PC) {
        let AC = this._indicesAccessorMap.get(CC);
        AC || (AC = new Map, this._indicesAccessorMap.set(CC, AC));
        let KC = AC.get(DC);
        KC || (KC = new Map, AC.set(DC, KC));
        let LC = KC.get(lC);
        LC || (LC = new Map, KC.set(lC, LC));
        let vC = LC.get(oC);
        vC || (vC = new Map, LC.set(oC, vC)), vC.set(aC, PC)
      }
      pushExportedNode(CC) {
        this._exportedNodes.has(CC) || this._exportedNodes.add(CC)
      }
      getNodesSet() {
        return this._exportedNodes
      }
      getVertexBufferView(CC) {
        return this._vertexBufferViewMap.get(CC)
      }
      setVertexBufferView(CC, DC) {
        this._vertexBufferViewMap.set(CC, DC)
      }
      setRemappedBufferView(CC, DC, lC) {
        this._remappedBufferView.set(CC, new Map), this._remappedBufferView.get(CC).set(DC, lC)
      }
      getRemappedBufferView(CC, DC) {
        return this._remappedBufferView.get(CC)?.get(DC)
      }
      getVertexAccessor(CC, DC, lC) {
        return this._vertexAccessorMap.get(CC)?.get(DC)?.get(lC)
      }
      setVertexAccessor(CC, DC, lC, oC) {
        let aC = this._vertexAccessorMap.get(CC);
        aC || (aC = new Map, this._vertexAccessorMap.set(CC, aC));
        let PC = aC.get(DC);
        PC || (PC = new Map, aC.set(DC, PC)), PC.set(lC, oC)
      }
      hasVertexColorAlpha(CC) {
        return this._vertexMapColorAlpha.get(CC) || !1
      }
      setHasVertexColorAlpha(CC, DC) {
        return this._vertexMapColorAlpha.set(CC, DC)
      }
      getMesh(CC) {
        return this._meshMap.get(CC)
      }
      setMesh(CC, DC) {
        this._meshMap.set(CC, DC)
      }
      bindMorphDataToMesh(CC, DC) {
        const lC = this._meshMorphTargetMap.get(CC) || [];
        this._meshMorphTargetMap.set(CC, lC), -1 === lC.indexOf(DC) && lC.push(DC)
      }
      getMorphTargetsFromMesh(CC) {
        return this._meshMorphTargetMap.get(CC)
      }
    }
    class eo {
      _ApplyExtension(CC, DC, lC, oC) {
        if (lC >= DC.length) return Promise.resolve(CC);
        const aC = oC(DC[lC], CC);
        return aC ? aC.then((async CC => CC ? await this._ApplyExtension(CC, DC, lC + 1, oC) : null)) : this._ApplyExtension(CC, DC, lC + 1, oC)
      }
      _ApplyExtensions(CC, DC) {
        const lC = [];
        for (const oC of eo._ExtensionNames) lC.push(this._extensions[oC]);
        return this._ApplyExtension(CC, lC, 0, DC)
      }
      _extensionsPostExportNodeAsync(CC, DC, lC, oC, aC) {
        return this._ApplyExtensions(DC, ((DC, PC) => DC.postExportNodeAsync && DC.postExportNodeAsync(CC, PC, lC, oC, aC, this._bufferManager)))
      }
      _extensionsPostExportMaterialAsync(CC, DC, lC) {
        return this._ApplyExtensions(DC, ((DC, oC) => DC.postExportMaterialAsync && DC.postExportMaterialAsync(CC, oC, lC)))
      }
      async _extensionsPostExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        return await Promise.all(eo._ExtensionNames.map((async aC => {
          const PC = this._extensions[aC];
          if (PC.postExportMaterialAdditionalTexturesAsync) {
            const aC = await PC.postExportMaterialAdditionalTexturesAsync(CC, DC, lC);
            oC.push(...aC)
          }
        }))), oC
      }
      _extensionsPostExportTextures(CC, DC, lC) {
        for (const oC of eo._ExtensionNames) {
          const aC = this._extensions[oC];
          aC.postExportTexture && aC.postExportTexture(CC, DC, lC)
        }
      }
      _extensionsPostExportMeshPrimitive(CC) {
        for (const DC of eo._ExtensionNames) {
          const lC = this._extensions[DC];
          lC.postExportMeshPrimitive && lC.postExportMeshPrimitive(CC, this._bufferManager, this._accessors)
        }
      }
      async _extensionsPreGenerateBinaryAsync() {
        for (const CC of eo._ExtensionNames) {
          const DC = this._extensions[CC];
          DC.preGenerateBinaryAsync && await DC.preGenerateBinaryAsync(this._bufferManager)
        }
      }
      _forEachExtensions(CC) {
        for (const DC of eo._ExtensionNames) {
          const lC = this._extensions[DC];
          lC.enabled && CC(lC)
        }
      }
      _extensionsOnExporting() {
        this._forEachExtensions((CC => {
          var DC, lC, oC;
          CC.wasUsed && ((DC = this._glTF).extensionsUsed || (DC.extensionsUsed = []), -1 === this._glTF.extensionsUsed.indexOf(CC.name) && this._glTF.extensionsUsed.push(CC.name), CC.required && ((lC = this._glTF).extensionsRequired || (lC.extensionsRequired = []), -1 === this._glTF.extensionsRequired.indexOf(CC.name) && this._glTF.extensionsRequired.push(CC.name)), (oC = this._glTF).extensions || (oC.extensions = {}), CC.onExporting && CC.onExporting())
        }))
      }
      _loadExtensions() {
        for (const CC of eo._ExtensionNames) {
          const DC = eo._ExtensionFactories[CC](this);
          this._extensions[CC] = DC
        }
      }
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rC.b.LastCreatedScene,
          DC = arguments.length > 1 ? arguments[1] : void 0;
        if (this._glTF = {
            asset: {
              generator: `Babylon.js v${QC.b.Version}`,
              version: "2.0"
            }
          }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, this._shouldUseGlb = !1, this._materialExporter = new Zl(this), this._extensions = {}, this._bufferManager = new oo, this._shouldExportNodeMap = new Map, this._nodeMap = new Map, this._animationGroupMap = new Map, this._materialMap = new Map, this._camerasMap = new Map, this._nodesCameraMap = new Map, this._skinMap = new Map, this._nodesSkinMap = new Map, this._materialNeedsUVsSet = new Set, !CC) throw new Error("No scene available to export");
        this._babylonScene = CC, this._options = {
          shouldExportNode: () => !0,
          shouldExportAnimation: () => !0,
          metadataSelector: CC => CC?.KV?.extras,
          animationSampleRate: 1 / 60,
          exportWithoutWaitingForScene: !1,
          exportUnusedUVs: !1,
          removeNoopRootNodes: !0,
          includeCoordinateSystemConversionNodes: !1,
          meshCompressionMethod: "None",
          khrInteractivity: void 0,
          ...DC
        }, this._loadExtensions()
      }
      dispose() {
        for (const CC in this._extensions) {
          this._extensions[CC].dispose()
        }
      }
      get options() {
        return this._options
      }
      static RegisterExtension(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        eo.UnregisterExtension(CC) && aC.Tools.Warn(`Extension with the name ${CC} already exists`), eo._ExtensionFactories[CC] = DC;
        const oC = lC ?? 0;
        eo._ExtensionOrders[CC] = oC;
        let PC = eo._ExtensionNames.length;
        for (let aC = 0; aC < eo._ExtensionNames.length; aC++) {
          const CC = eo._ExtensionNames[aC];
          if (oC < eo._ExtensionOrders[CC]) {
            PC = aC;
            break
          }
        }
        eo._ExtensionNames.splice(PC, 0, CC)
      }
      static UnregisterExtension(CC) {
        if (!eo._ExtensionFactories[CC]) return !1;
        delete eo._ExtensionFactories[CC], delete eo._ExtensionOrders[CC];
        const DC = eo._ExtensionNames.indexOf(CC);
        return -1 !== DC && eo._ExtensionNames.splice(DC, 1), !0
      }
      _generateJSON(CC, DC, lC) {
        const oC = {
          byteLength: CC
        };
        return oC.byteLength && (this._glTF.buffers = [oC]), this._nodes && this._nodes.length && (this._glTF.nodes = this._nodes), this._meshes && this._meshes.length && (this._glTF.meshes = this._meshes), this._scenes && this._scenes.length && (this._glTF.scenes = this._scenes, this._glTF.mr = 0), this._cameras && this._cameras.length && (this._glTF.cameras = this._cameras), this._bufferViews && this._bufferViews.length && (this._glTF.bufferViews = this._bufferViews), this._accessors && this._accessors.length && (this._glTF.accessors = this._accessors), this._animations && this._animations.length && (this._glTF.animations = this._animations), this._materials && this._materials.length && (this._glTF.materials = this._materials), this._textures && this._textures.length && (this._glTF.textures = this._textures), this._samplers && this._samplers.length && (this._glTF.samplers = this._samplers), this._skins && this._skins.length && (this._glTF.skins = this._skins), this._images && this._images.length && (this._glTF.images = this._images), this._shouldUseGlb || (oC.uri = DC + ".bin"), lC ? JSON.stringify(this._glTF, null, 2) : JSON.stringify(this._glTF)
      }
      async generateGLTFAsync(CC) {
        const DC = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const lC = this._generateJSON(DC.byteLength, CC, !0),
          oC = new Blob([DC], {
            type: "application/octet-stream"
          }),
          aC = CC + ".gltf",
          PC = CC + ".bin",
          AC = new vC;
        if (AC.files[aC] = lC, AC.files[PC] = oC, this._imageData)
          for (const KC in this._imageData) AC.files[KC] = this._imageData[KC];
        return AC
      }
      async _generateBinaryAsync() {
        return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
      }
      _getPadding(CC) {
        const DC = CC % 4;
        return 0 === DC ? DC : 4 - DC
      }
      async generateGLBAsync(CC) {
        this._shouldUseGlb = !0;
        const DC = await this._generateBinaryAsync();
        this._extensionsOnExporting();
        const lC = this._generateJSON(DC.byteLength),
          oC = CC + ".glb";
        let aC, PC = lC.length;
        if ("undefined" !== typeof TextEncoder) {
          aC = (new TextEncoder).encode(lC), PC = aC.length
        }
        const AC = this._getPadding(PC),
          KC = this._getPadding(DC.byteLength),
          LC = 28 + PC + AC + DC.byteLength + KC,
          bC = new Co(LC);
        if (bC.writeUInt32(1179937895), bC.writeUInt32(2), bC.writeUInt32(LC), bC.writeUInt32(PC + AC), bC.writeUInt32(1313821514), aC) bC.writeTypedArray(aC);
        else {
          const CC = "_".charCodeAt(0);
          for (let DC = 0; DC < PC; ++DC) {
            const oC = lC.charCodeAt(DC);
            oC != lC.codePointAt(DC) ? bC.writeUInt8(CC) : bC.writeUInt8(oC)
          }
        }
        for (let vC = 0; vC < AC; ++vC) bC.writeUInt8(32);
        bC.writeUInt32(DC.byteLength + KC), bC.writeUInt32(5130562), bC.writeTypedArray(DC);
        for (let vC = 0; vC < KC; ++vC) bC.writeUInt8(0);
        const cC = new vC;
        return cC.files[oC] = new Blob([bC.getOutputData()], {
          type: "application/octet-stream"
        }), cC
      }
      _setNodeTransformation(CC, DC, lC) {
        if (DC.getPivotPoint().equalsWithEpsilon(el, dl.c) || aC.Tools.Warn("Pivot points are not supported in the glTF serializer"), !DC.position.equalsWithEpsilon(el, dl.c)) {
          const aC = oC.TmpVectors.tQ[0].mF(DC.position);
          lC && Wl(aC), CC.translation = aC.OaC()
        }
        DC.xc.equalsWithEpsilon(tl, dl.c) || (CC.scale = DC.xc.OaC());
        const PC = DC.rotationQuaternion?.clone() || oC.Quaternion.FromEulerAngles(DC.rotation.x, DC.rotation.y, DC.rotation.z);
        PC.equalsWithEpsilon(ql, dl.c) || (lC && ml(PC), CC.rotation = PC.normalize().OaC())
      }
      _setCameraTransformation(CC, DC, lC) {
        const aC = oC.TmpVectors.tQ[0],
          PC = oC.TmpVectors.Quaternion[0],
          AC = DC.getWorldMatrix();
        if (DC.parent) {
          const CC = DC.parent.getWorldMatrix().invertToRef(oC.TmpVectors.Matrix[0]);
          AC.multiplyToRef(CC, oC.TmpVectors.Matrix[1]).decompose(void 0, PC, aC)
        } else AC.decompose(void 0, PC, aC);
        aC.equalsWithEpsilon(el, dl.c) || (lC && Wl(aC), CC.translation = aC.OaC()), lC && ml(PC), this._babylonScene.useRightHandedSystem || fl(PC), PC.equalsWithEpsilon(ql, dl.c) || (CC.rotation = PC.OaC())
      }
      _listAvailableCameras() {
        for (const CC of this._babylonScene.cameras) {
          const DC = {
            type: CC.mode === ao.d.PERSPECTIVE_CAMERA ? "perspective" : "orthographic"
          };
          if (CC.name && (DC.name = CC.name), "perspective" === DC.type) DC.perspective = {
            aspectRatio: CC.eQ().getAspectRatio(CC),
            yfov: CC.fovMode === ao.d.FOVMODE_VERTICAL_FIXED ? CC.fov : CC.fov * CC.eQ().getAspectRatio(CC),
            znear: CC.minZ,
            zfar: CC.maxZ
          };
          else if ("orthographic" === DC.type) {
            const lC = CC.orthoLeft && CC.orthoRight ? .5 * (CC.orthoRight - CC.orthoLeft) : .5 * CC.eQ().getRenderWidth(),
              oC = CC.orthoBottom && CC.orthoTop ? .5 * (CC.orthoTop - CC.orthoBottom) : .5 * CC.eQ().getRenderHeight();
            DC.orthographic = {
              xmag: lC,
              ymag: oC,
              znear: CC.minZ,
              zfar: CC.maxZ
            }
          }
          this._camerasMap.set(CC, DC)
        }
      }
      _exportAndAssignCameras() {
        const CC = Array.from(this._camerasMap.values());
        for (const DC of CC) {
          const CC = this._nodesCameraMap.get(DC);
          if (void 0 !== CC) {
            this._cameras.push(DC);
            for (const DC of CC) DC.camera = this._cameras.length - 1
          }
        }
      }
      _listAvailableSkeletons() {
        for (const CC of this._babylonScene.skeletons) {
          if (CC.bones.length <= 0) continue;
          const DC = {
            joints: []
          };
          this._skinMap.set(CC, DC)
        }
      }
      _exportAndAssignSkeletons(CC) {
        for (const lC of this._babylonScene.skeletons) {
          if (lC.bones.length <= 0) continue;
          const PC = this._skinMap.get(lC);
          if (void 0 == PC) continue;
          const AC = {};
          let KC = -1;
          for (let CC = 0; CC < lC.bones.length; ++CC) {
            const DC = lC.bones[CC],
              oC = DC.getIndex() ?? CC; - 1 !== oC && (AC[oC] = DC, oC > KC && (KC = oC))
          }
          const LC = [];
          for (let lC = 0; lC <= KC; ++lC) {
            const KC = AC[lC],
              vC = KC.getTransformNode(),
              bC = vC ? this._nodeMap.get(vC) : void 0;
            if (void 0 === bC) {
              aC.Tools.Warn("Exporting a bone without a linked transform node is currently unsupported.");
              continue
            }
            PC.joints.push(bC);
            const cC = KC.getAbsoluteInverseBindMatrix().clone();
            CC.has(vC) && (DC = cC, Ml.invertToRef(oC.TmpVectors.Matrix[0]).multiplyToRef(DC, DC).multiplyToRef(Ml, DC)), LC.push(cC)
          }
          const vC = this._nodesSkinMap.get(PC);
          if (PC.joints.length > 0 && void 0 !== vC) {
            const CC = new Float32Array(16 * LC.length);
            LC.forEach(((DC, lC) => {
              CC.set(DC.m, 16 * lC)
            }));
            const DC = this._bufferManager.createBufferView(CC);
            this._accessors.push(this._bufferManager.createAccessor(DC, "MAT4", 5126, LC.length)), PC.inverseBindMatrices = this._accessors.length - 1, this._skins.push(PC);
            const lC = this._skins.length - 1;
            for (const oC of vC) oC.skin = lC
          }
        }
        var DC
      }
      async _exportSceneAsync() {
        const CC = {
          nodes: []
        };
        if (this._babylonScene.metadata) {
          const DC = this._options.metadataSelector(this._babylonScene.metadata);
          DC && (CC.extras = DC)
        }
        const DC = new Array,
          lC = new Array,
          oC = new Array,
          aC = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
        let PC;
        if (aC && !this._options.includeCoordinateSystemConversionNodes)
          for (const vC of this._babylonScene.animationGroups)
            for (const CC of vC.targetedAnimations) {
              const DC = CC.target;
              DC instanceof cC.d && !DC.parent && (PC ?? (PC = new Set)).add(DC)
            }
        for (const vC of this._babylonScene.rootNodes) {
          const CC = vC.animations,
            AC = !!CC && CC.length > 0 || PC?.has(vC);
          aC && !this._options.includeCoordinateSystemConversionNodes && Il(vC, this._babylonScene.useRightHandedSystem) && !AC ? oC.push(...vC.getChildren()) : this._babylonScene.useRightHandedSystem ? DC.push(vC) : lC.push(vC)
        }
        this._listAvailableCameras(), this._listAvailableSkeletons();
        const AC = new Io(!0, !1);
        CC.nodes.push(...await this._exportNodesAsync(lC, AC));
        const KC = new Io(!1, !1);
        CC.nodes.push(...await this._exportNodesAsync(DC, KC));
        const LC = new Io(!1, !0);
        CC.nodes.push(...await this._exportNodesAsync(oC, LC)), CC.nodes.length && this._scenes.push(CC), this._exportAndAssignCameras(), this._exportAndAssignSkeletons(AC.getNodesSet()), this._babylonScene.animationGroups.length && ho._CreateNodeAndMorphAnimationFromAnimationGroups(this._babylonScene, this._animations, this._nodeMap, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, AC.getNodesSet(), this._options.shouldExportAnimation, this._animationGroupMap)
      }
      _getNodeIndex(CC) {
        return this._nodeMap.get(CC)
      }
      _getAnimationIndex(CC) {
        return this._animationGroupMap.get(CC)
      }
      _getCameraIndex(CC) {
        const DC = this._camerasMap.get(CC);
        if (!DC) return;
        const lC = this._cameras.indexOf(DC);
        return lC >= 0 ? lC : void 0
      }
      _getMaterialIndex(CC) {
        return this._materialMap.get(CC)
      }
      _getRootIndex(CC, DC) {
        switch (CC) {
          case "nodes":
            return this._getNodeIndex(DC);
          case "animations":
            return this._getAnimationIndex(DC);
          case "cameras":
            return this._getCameraIndex(DC);
          case "materials":
            return this._getMaterialIndex(DC);
          case "meshes": {
            const CC = this._getNodeIndex(DC);
            return void 0 === CC ? void 0 : this._nodes[CC]?.mesh
          }
          case "textures":
            return this._materialExporter.getTextureInfo(DC)?.index;
          case "images": {
            const CC = this._materialExporter.getTextureInfo(DC)?.index;
            if (void 0 === CC) return;
            const lC = this._textures[CC];
            for (const DC of ["KHR_texture_basisu", "EXT_texture_webp", "EXT_texture_avif"]) {
              const CC = lC?.extensions?.[DC]?.source;
              if ("number" === typeof CC) return CC
            }
            return lC?.source
          }
          case "samplers": {
            const CC = this._materialExporter.getTextureInfo(DC)?.index;
            return void 0 === CC ? void 0 : this._textures[CC]?.sampler
          }
          case "skins": {
            const CC = this._skinMap.get(DC),
              lC = CC ? this._skins.indexOf(CC) : -1;
            return lC >= 0 ? lC : void 0
          }
          case "scenes":
            return DC === this._babylonScene && this._scenes.length > 0 ? 0 : void 0
        }
      }
      _setNodeExtension(CC, DC, lC) {
        const oC = this._nodes[CC];
        if (!oC) throw new Error(`Cannot write ${DC}: glTF node ${CC} does not exist.`);
        oC.extensions || (oC.extensions = {}), oC.extensions[DC] = lC
      }
      _shouldExportNode(CC) {
        let DC = this._shouldExportNodeMap.get(CC);
        return void 0 === DC && (DC = this._options.shouldExportNode(CC), this._shouldExportNodeMap.set(CC, DC)), DC
      }
      async _exportNodesAsync(CC, DC) {
        const lC = new Array;
        this._exportBuffers(CC, DC);
        for (const oC of CC) await this._exportNodeAsync(oC, lC, DC);
        return lC
      }
      _collectBuffers(CC, DC, lC, oC, aC) {
        if (this._shouldExportNode(CC) && CC instanceof hC.d && CC.geometry) {
          const PC = CC.geometry.getVertexBuffers();
          if (PC)
            for (const oC in PC) {
              if (!Vl(oC)) continue;
              const AC = PC[oC];
              aC.setHasVertexColorAlpha(AC, CC.hasVertexAlpha);
              const KC = AC._buffer,
                LC = DC.get(KC) || [];
              DC.set(KC, LC), -1 === LC.indexOf(AC) && LC.push(AC);
              const vC = lC.get(AC) || [];
              lC.set(AC, vC), -1 === vC.indexOf(CC) && vC.push(CC)
            }
          const AC = CC.morphTargetManager;
          if (AC)
            for (let DC = 0; DC < AC.numTargets; DC++) {
              const lC = AC.getTarget(DC),
                aC = oC.get(lC) || [];
              oC.set(lC, aC), -1 === aC.indexOf(CC) && aC.push(CC)
            }
        }
        for (const PC of CC.getChildren()) this._collectBuffers(PC, DC, lC, oC, aC)
      }
      _exportBuffers(CC, DC) {
        const lC = new Map,
          oC = new Map,
          aC = new Map;
        for (const KC of CC) this._collectBuffers(KC, lC, oC, aC, DC);
        const PC = Array.from(lC.keys());
        for (const KC of PC) {
          const CC = KC.getData();
          if (!CC) throw new Error("Buffer data is not available");
          const aC = lC.get(KC);
          if (!aC) continue;
          const PC = aC[0].byteStride;
          if (aC.some((CC => CC.byteStride !== PC))) throw new Error("Vertex buffers pointing to the same buffer must have the same byte stride");
          const AC = zl(CC).slice();
          for (const DC of aC) {
            const CC = oC.get(DC),
              {
                byteOffset: lC,
                byteStride: aC,
                componentCount: PC,
                type: KC,
                count: LC,
                normalized: vC,
                kind: cC
              } = Jl(DC, CC);
            switch (cC) {
              case bC.d.NormalKind:
              case bC.d.TangentKind:
                (0, Ul.f)(AC, lC, aC, PC, KC, LC, vC, (CC => {
                  const DC = Math.sqrt(CC[0] * CC[0] + CC[1] * CC[1] + CC[2] * CC[2]);
                  if (DC > 0) {
                    const lC = 1 / DC;
                    CC[0] *= lC, CC[1] *= lC, CC[2] *= lC
                  }
                }));
                break;
              case bC.d.ColorKind: {
                const DC = CC.filter((CC => CC.material instanceof Ao.StandardMaterial || null == CC.material)).length;
                if (0 == DC) break;
                if (DC != CC.length) {
                  BC.c.Warn("Not converting vertex color space, as buffer is shared by StandardMaterials and other material types. Results may look incorrect.");
                  break
                }
                KC == bC.d.UNSIGNED_BYTE && BC.c.Warn("Converting uint8 vertex colors to linear space. Results may look incorrect.");
                const oC = new yC.Color3,
                  cC = new yC.e,
                  hC = this._babylonScene.eQ().useExactSrgbConversions;
                (0, Ul.f)(AC, lC, aC, PC, KC, LC, vC, (CC => {
                  3 === CC.length ? (oC.Nb(CC, 0), oC.toLinearSpaceToRef(oC, hC), oC.toArray(CC, 0)) : (cC.Nb(CC, 0), cC.toLinearSpaceToRef(cC, hC), cC.toArray(CC, 0))
                }))
              }
            }
          }
          if (DC.convertToRightHanded) {
            for (const CC of aC) {
              const DC = oC.get(CC),
                {
                  byteOffset: lC,
                  byteStride: aC,
                  componentCount: PC,
                  type: KC,
                  count: LC,
                  normalized: vC,
                  kind: cC
                } = Jl(CC, DC);
              switch (cC) {
                case bC.d.PositionKind:
                case bC.d.NormalKind:
                case bC.d.TangentKind:
                  (0, Ul.f)(AC, lC, aC, PC, KC, LC, vC, (CC => {
                    CC[0] = -CC[0]
                  }))
              }
            }
            DC.convertedToRightHandedBuffers.set(KC, AC)
          }
          const LC = this._bufferManager.createBufferView(AC, PC);
          DC.setVertexBufferView(KC, LC);
          const vC = new Map;
          for (const DC of aC) {
            const CC = oC.get(DC),
              {
                kind: lC,
                totalVertices: aC
              } = Jl(DC, CC);
            switch (lC) {
              case bC.d.MatricesIndicesKind:
              case bC.d.MatricesIndicesExtraKind:
                if (DC.type == bC.d.FLOAT) {
                  const CC = DC.getFloatData(aC);
                  null !== CC && vC.set(DC, CC)
                }
            }
          }
          0 !== vC.size && BC.c.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
          const cC = Array.from(vC.keys());
          for (const lC of cC) {
            const CC = vC.get(lC);
            if (!CC) continue;
            const oC = CC.some((CC => CC >= 256)),
              aC = new(oC ? Uint16Array : Uint8Array)(CC.length);
            for (let DC = 0; DC < CC.length; DC++) aC[DC] = CC[DC];
            const PC = this._bufferManager.createBufferView(aC, 4 * (oC ? 2 : 1));
            DC.setRemappedBufferView(KC, lC, PC)
          }
        }
        const AC = Array.from(aC.keys());
        for (const KC of AC) {
          const CC = aC.get(KC);
          if (!CC) continue;
          const lC = ko(KC, CC[0], this._bufferManager, this._bufferViews, this._accessors, DC.convertToRightHanded);
          for (const oC of CC) DC.bindMorphDataToMesh(oC, lC)
        }
      }
      async _exportNodeAsync(CC, DC, lC) {
        let oC = this._nodeMap.get(CC);
        if (void 0 !== oC) return void(DC.includes(oC) || DC.push(oC));
        const aC = await this._createNodeAsync(CC, lC);
        if (aC) {
          oC = this._nodes.length, this._nodes.push(aC), this._nodeMap.set(CC, oC), lC.pushExportedNode(CC), DC.push(oC);
          const PC = {
              name: "runtime animations",
              channels: [],
              samplers: []
            },
            AC = [];
          this._babylonScene.animationGroups.length || (ho._CreateMorphTargetAnimationFromMorphTargetAnimations(CC, PC, AC, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, lC.convertToRightHanded, this._options.shouldExportAnimation), CC.animations.length && ho._CreateNodeAnimationFromNodeAnimations(CC, PC, AC, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, lC.convertToRightHanded, this._options.shouldExportAnimation)), PC.channels.length && PC.samplers.length && this._animations.push(PC), AC.forEach((CC => {
            CC.channels.length && CC.samplers.length && this._animations.push(CC)
          }))
        }
        const PC = aC ? [] : DC;
        for (const AC of CC.getChildren()) await this._exportNodeAsync(AC, PC, lC);
        aC && PC.length && (aC.children = PC)
      }
      async _createNodeAsync(CC, DC) {
        if (!this._shouldExportNode(CC)) return null;
        const lC = {};
        if (CC.name && (lC.name = CC.name), CC.metadata) {
          const DC = this._options.metadataSelector(CC.metadata);
          DC && (lC.extras = DC)
        }
        if (CC instanceof cC.d && (this._setNodeTransformation(lC, CC, DC.convertToRightHanded), CC instanceof hC.d)) {
          const oC = CC instanceof kC.b ? CC.xLC : CC;
          if (oC.PU && oC.PU.length > 0 && (lC.mesh = await this._exportMeshAsync(oC, DC)), CC.skeleton) {
            const DC = this._skinMap.get(CC.skeleton);
            void 0 !== DC && (void 0 === this._nodesSkinMap.get(DC) && this._nodesSkinMap.set(DC, []), this._nodesSkinMap.get(DC)?.push(lC))
          }
        }
        if (CC instanceof Tl.f) {
          const oC = this._camerasMap.get(CC);
          if (oC) {
            void 0 === this._nodesCameraMap.get(oC) && this._nodesCameraMap.set(oC, []), this._setCameraTransformation(lC, CC, DC.convertToRightHanded);
            const aC = CC.parent;
            if (null !== aC && gl(CC, aC)) {
              const CC = this._nodeMap.get(aC);
              if (void 0 !== CC) {
                const DC = this._nodes[CC];
                return Gl(lC, DC), this._nodesCameraMap.get(oC)?.push(DC), null
              }
            }
            this._nodesCameraMap.get(oC)?.push(lC)
          }
        }
        return await this._extensionsPostExportNodeAsync("exportNodeAsync", lC, CC, this._nodeMap, DC.convertToRightHanded) ? lC : (BC.c.Warn(`Not exporting node ${CC.name}`), null)
      }
      _exportIndices(CC, DC, lC, oC, aC, AC, KC, LC, vC) {
        let bC = null;
        vC.mode = function(CC) {
          switch (CC) {
            case PC.b.TriangleFillMode:
              return 4;
            case PC.b.TriangleStripDrawMode:
              return 5;
            case PC.b.TriangleFanDrawMode:
              return 6;
            case PC.b.PointListDrawMode:
            case PC.b.PointFillMode:
              return 0;
            case PC.b.LineLoopDrawMode:
              return 2;
            case PC.b.LineListDrawMode:
              return 1;
            case PC.b.LineStripDrawMode:
              return 3
          }
          throw new Error(`Unknown fill mode: ${CC}`)
        }(AC);
        const cC = KC !== PC.b.CounterClockWiseSideOrientation && function(CC) {
          switch (CC) {
            case PC.b.TriangleFillMode:
            case PC.b.TriangleStripDrawMode:
            case PC.b.TriangleFanDrawMode:
              return !0
          }
          return !1
        }(AC);
        if (cC) {
          if (AC === PC.b.TriangleStripDrawMode || AC === PC.b.TriangleFanDrawMode) throw new Error("Triangle strip/fan fill mode is not implemented");
          const KC = DC ? new Uint32Array(oC) : new Uint16Array(oC);
          if (CC)
            for (let DC = 0; DC + 2 < oC; DC += 3) KC[DC] = CC[lC + DC] + aC, KC[DC + 1] = CC[lC + DC + 2] + aC, KC[DC + 2] = CC[lC + DC + 1] + aC;
          else
            for (let CC = 0; CC + 2 < oC; CC += 3) KC[CC] = CC, KC[CC + 1] = CC + 2, KC[CC + 2] = CC + 1;
          bC = KC
        } else if (CC && 0 !== aC) {
          const PC = DC ? new Uint32Array(oC) : new Uint16Array(oC);
          for (let DC = 0; DC < oC; DC++) PC[DC] = CC[lC + DC] + aC;
          bC = PC
        } else CC && (bC = function(CC, DC, lC, oC) {
          let aC = CC;
          return 0 === DC && lC === CC.length || (aC = Array.isArray(CC) ? CC.slice(DC, DC + lC) : CC.subarray(DC, DC + lC)), aC instanceof Int32Array ? new Uint32Array(aC.buffer, aC.byteOffset, aC.length) : Array.isArray(aC) ? oC ? new Uint32Array(aC) : new Uint16Array(aC) : aC
        }(CC, lC, oC, DC));
        if (bC) {
          let PC = LC.getIndicesAccessor(CC, lC, oC, aC, cC);
          if (void 0 === PC) {
            const AC = this._bufferManager.createBufferView(bC),
              KC = DC ? 5125 : 5123;
            this._accessors.push(this._bufferManager.createAccessor(AC, "SCALAR", KC, oC, 0)), PC = this._accessors.length - 1, LC.setIndicesAccessor(CC, lC, oC, aC, cC, PC)
          }
          vC.indices = PC
        }
      }
      _exportVertexBuffer(CC, DC, lC, oC, aC, PC) {
        const AC = CC.getKind();
        if (!Vl(AC)) return;
        if (AC.startsWith("uv") && !this._options.exportUnusedUVs && (!DC || !this._materialNeedsUVsSet.has(DC))) return;
        let KC = aC.getVertexAccessor(CC, lC, oC);
        if (void 0 === KC) {
          const DC = aC.convertedToRightHandedBuffers.get(CC._buffer) || CC._buffer.getData(),
            PC = AC === bC.d.PositionKind ? function(CC, DC, lC, oC) {
              const {
                byteOffset: aC,
                byteStride: PC,
                type: AC,
                normalized: KC
              } = DC, LC = DC.getSize(), vC = new Array(LC).fill(1 / 0), bC = new Array(LC).fill(-1 / 0);
              return (0, Ul.f)(CC, aC + lC * PC, PC, LC, AC, oC * LC, KC, (CC => {
                for (let DC = 0; DC < LC; DC++) vC[DC] = Math.min(vC[DC], CC[DC]), bC[DC] = Math.max(bC[DC], CC[DC])
              })), {
                min: vC,
                max: bC
              }
            }(DC, CC, lC, oC) : void 0,
            LC = (AC === bC.d.MatricesIndicesKind || AC === bC.d.MatricesIndicesExtraKind) && CC.type === bC.d.FLOAT,
            vC = LC ? bC.d.UNSIGNED_BYTE : CC.type,
            cC = LC ? void 0 : CC.normalized,
            hC = LC ? aC.getRemappedBufferView(CC._buffer, CC) : aC.getVertexBufferView(CC._buffer),
            kC = CC.byteOffset + lC * CC.byteStride;
          this._accessors.push(this._bufferManager.createAccessor(hC, function(CC, DC) {
            if (CC == bC.d.ColorKind) return DC ? "VEC4" : "VEC3";
            switch (CC) {
              case bC.d.PositionKind:
              case bC.d.NormalKind:
                return "VEC3";
              case bC.d.TangentKind:
              case bC.d.MatricesIndicesKind:
              case bC.d.MatricesIndicesExtraKind:
              case bC.d.MatricesWeightsKind:
              case bC.d.MatricesWeightsExtraKind:
                return "VEC4";
              case bC.d.UVKind:
              case bC.d.UV2Kind:
              case bC.d.UV3Kind:
              case bC.d.UV4Kind:
              case bC.d.UV5Kind:
              case bC.d.UV6Kind:
                return "VEC2"
            }
            throw new Error(`Unknown kind ${CC}`)
          }(AC, aC.hasVertexColorAlpha(CC)), vC, oC, kC, PC, cC)), KC = this._accessors.length - 1, aC.setVertexAccessor(CC, lC, oC, KC)
        }
        PC.attributes[function(CC) {
          switch (CC) {
            case bC.d.PositionKind:
              return "POSITION";
            case bC.d.NormalKind:
              return "NORMAL";
            case bC.d.TangentKind:
              return "TANGENT";
            case bC.d.ColorKind:
              return "COLOR_0";
            case bC.d.UVKind:
              return "TEXCOORD_0";
            case bC.d.UV2Kind:
              return "TEXCOORD_1";
            case bC.d.UV3Kind:
              return "TEXCOORD_2";
            case bC.d.UV4Kind:
              return "TEXCOORD_3";
            case bC.d.UV5Kind:
              return "TEXCOORD_4";
            case bC.d.UV6Kind:
              return "TEXCOORD_5";
            case bC.d.MatricesIndicesKind:
              return "JOINTS_0";
            case bC.d.MatricesIndicesExtraKind:
              return "JOINTS_1";
            case bC.d.MatricesWeightsKind:
              return "WEIGHTS_0";
            case bC.d.MatricesWeightsExtraKind:
              return "WEIGHTS_1"
          }
          throw new Error(`Unknown kind: ${CC}`)
        }(AC)] = KC
      }
      async _exportMaterialAsync(CC, DC, lC, oC) {
        let aC = this._materialMap.get(CC);
        if (void 0 === aC) {
          const oC = DC && Object.keys(DC).some((CC => CC.startsWith("uv")));
          if ((CC = CC instanceof Po.c ? CC.jDC[lC.materialIndex] : CC) instanceof nD) aC = await this._materialExporter.exportPBRMaterialAsync(CC, oC);
          else if (CC instanceof Ao.StandardMaterial) aC = await this._materialExporter.exportStandardMaterialAsync(CC, oC);
          else {
            if (!(CC instanceof ND)) return void BC.c.Warn(`Unsupported material '${CC.name}' with type ${CC.getClassName()}`);
            aC = await this._materialExporter.exportOpenPBRMaterialAsync(CC, oC)
          }
          this._materialMap.set(CC, aC)
        }
        oC.material = aC
      }
      async _exportMeshAsync(CC, DC) {
        let lC = DC.getMesh(CC);
        if (void 0 !== lC) return lC;
        const oC = {
          primitives: []
        };
        lC = this._meshes.length, this._meshes.push(oC), DC.setMesh(CC, lC);
        const aC = CC.isUnIndexed ? null : CC.VaC(),
          AC = CC.geometry?.getVertexBuffers(),
          KC = DC.getMorphTargetsFromMesh(CC),
          LC = CC instanceof Qo.e,
          vC = CC instanceof Mo,
          bC = CC.PU;
        if (AC && bC && bC.length > 0)
          for (const cC of bC) {
            const lC = {
                attributes: {}
              },
              bC = cC.OQ() || this._babylonScene.defaultMaterial;
            if (vC) {
              const DC = {
                  name: bC.name
                },
                oC = CC,
                aC = yC.Color3.White(),
                PC = oC.material?.alpha ?? 1,
                AC = oC.greasedLineMaterial?.color ?? aC;
              (!AC.equalsWithEpsilon(aC, dl.c) || PC < 1) && (DC.pbrMetallicRoughness = {
                baseColorFactor: [...AC.OaC(), PC]
              }), this._materials.push(DC), lC.material = this._materials.length - 1
            } else if (LC) {
              const DC = {
                  name: bC.name
                },
                oC = CC;
              (!oC.color.equalsWithEpsilon(yC.Color3.White(), dl.c) || oC.alpha < 1) && (DC.pbrMetallicRoughness = {
                baseColorFactor: [...oC.color.OaC(), oC.alpha]
              }), this._materials.push(DC), lC.material = this._materials.length - 1
            } else await this._exportMaterialAsync(bC, AC, cC, lC);
            const hC = LC || vC ? PC.b.LineListDrawMode : CC.overrideRenderingFillMode ?? bC.fillMode;
            let kC = bC._getEffectiveOrientation(CC);
            DC.wasAddedByNoopNode && !CC.YV().useRightHandedSystem && (kC = kC === PC.b.ClockWiseSideOrientation ? PC.b.CounterClockWiseSideOrientation : PC.b.ClockWiseSideOrientation), this._exportIndices(aC, aC ? (0, Ul.b)(aC, cC.indexCount, cC.indexStart, cC.verticesStart) : cC.verticesCount > 65535, aC ? cC.indexStart : cC.verticesStart, aC ? cC.indexCount : cC.verticesCount, -cC.verticesStart, hC, kC, DC, lC);
            for (const CC of Object.values(AC)) this._exportVertexBuffer(CC, bC, cC.verticesStart, cC.verticesCount, DC, lC);
            if (KC) {
              lC.targets = [];
              for (const CC of KC) lC.targets.push(CC.attributes)
            }
            oC.primitives.push(lC), this._extensionsPostExportMeshPrimitive(lC)
          }
        if (KC) {
          oC.weights = [], oC.extras || (oC.extras = {}), oC.extras.targetNames = [];
          for (const CC of KC) oC.weights.push(CC.influence), oC.extras.targetNames.push(CC.name)
        }
        return lC
      }
    }
    eo._ExtensionNames = new Array, eo._ExtensionFactories = {}, eo._ExtensionOrders = {};
    class qo {
      static async GLTFAsync(CC, DC, lC) {
        lC && lC.exportWithoutWaitingForScene || await CC.whenReadyAsync();
        const oC = new eo(CC, lC),
          aC = await oC.generateGLTFAsync(DC.replace(/\.[^/.]+$/, ""));
        return oC.dispose(), aC
      }
      static async GLBAsync(CC, DC, lC) {
        lC && lC.exportWithoutWaitingForScene || await CC.whenReadyAsync();
        const oC = new eo(CC, lC),
          aC = await oC.generateGLBAsync(DC.replace(/\.[^/.]+$/, ""));
        return oC.dispose(), aC
      }
    }
    const to = "EXT_mesh_gpu_instancing";

    function Fo(CC, DC) {
      const lC = new Float32Array(3 * DC);
      for (let oC = 0; oC < DC; oC++) lC[3 * oC + 0] = CC[4 * oC + 0], lC[3 * oC + 1] = CC[4 * oC + 1], lC[3 * oC + 2] = CC[4 * oC + 2];
      return lC
    }
    class Jo {
      constructor(CC) {
        this.name = to, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportNodeAsync(CC, DC, lC, oC, aC, PC) {
        return await new Promise((CC => {
          if (DC && lC instanceof wo.b && lC.hasThinInstances && this._exporter) {
            this._wasUsed = !0;
            const CC = tC.k.Zero(),
              oC = tC.e.Identity(),
              AC = tC.k.One(),
              KC = lC.thinInstanceGetWorldMatrices(),
              LC = tC.g.tQ[2],
              vC = tC.g.Quaternion[1],
              bC = tC.g.tQ[3];
            let cC = !1,
              hC = !1,
              kC = !1;
            const QC = new Float32Array(3 * lC.ADC),
              rC = new Float32Array(4 * lC.ADC),
              yC = new Float32Array(3 * lC.ADC);
            let iC = 0;
            for (const DC of KC) DC.decompose(bC, vC, LC), aC && (Wl(LC), ml(vC)), QC.set(LC.OaC(), 3 * iC), rC.set(vC.normalize().OaC(), 4 * iC), yC.set(bC.OaC(), 3 * iC), cC = cC || !LC.equalsWithEpsilon(CC), hC = hC || !vC.equalsWithEpsilon(oC), kC = kC || !bC.equalsWithEpsilon(AC), iC++;
            const XC = {
              attributes: {}
            };
            cC && (XC.attributes.TRANSLATION = this._buildAccessor(QC, "VEC3", lC.ADC, PC)), hC && (XC.attributes.ROTATION = this._buildAccessor(rC, "VEC4", lC.ADC, PC)), kC && (XC.attributes.SCALE = this._buildAccessor(yC, "VEC3", lC.ADC, PC));
            let RC = lC._userThinInstanceBuffersStorage?.data?.instanceColor;
            if (RC) {
              const CC = lC.ADC,
                DC = "VEC3";
              lC.hasVertexAlpha && RC.length === 4 * CC ? (this._instanceColorWarned || (BC.c.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), RC = Fo(RC, CC)) : RC.length === 4 * CC && (RC = Fo(RC, CC)), RC.length === 3 * CC && (XC.attributes._COLOR_0 = this._buildAccessor(RC, DC, CC, PC))
            }
            DC.extensions = DC.extensions || {}, DC.extensions[to] = XC
          }
          CC(DC)
        }))
      }
      _buildAccessor(CC, DC, lC, oC) {
        const aC = oC.createBufferView(CC),
          PC = oC.createAccessor(aC, DC, 5126, lC);
        return this._exporter._accessors.push(PC), this._exporter._accessors.length - 1
      }
    }
    let Oo = !1;

    function Vo() {
      Oo || (Oo = !0, eo.RegisterExtension(to, (CC => new Jo(CC))))
    }
    lC(43008);
    Vo();
    var Ho = lC(54730);

    function Wo(CC, DC, lC, oC) {
      const aC = CC;
      let PC = null,
        AC = null,
        KC = null,
        LC = null;
      const vC = {},
        bC = DC.find((CC => "POSITION" === CC.dracoName));
      if (!bC) throw new Error("Draco: Missing position attribute for encoding.");
      if (!lC) {
        const CC = bC.data.length / bC.size;
        lC = new(CC > 65535 ? Uint32Array : Uint16Array)(CC);
        for (let DC = 0; DC < CC; DC++) lC[DC] = DC
      }
      try {
        PC = new aC.Encoder, AC = new aC.MeshBuilder, KC = new aC.Mesh, AC.AddFacesToMesh(KC, lC.length / 3, lC);
        const CC = new Map([
          [Float32Array, (CC, DC, lC, oC, aC, PC) => CC.AddFloatAttribute(DC, lC, oC, aC, PC)],
          [Uint32Array, (CC, DC, lC, oC, aC, PC) => CC.AddUInt32Attribute(DC, lC, oC, aC, PC)],
          [Uint16Array, (CC, DC, lC, oC, aC, PC) => CC.AddUInt16Attribute(DC, lC, oC, aC, PC)],
          [Uint8Array, (CC, DC, lC, oC, aC, PC) => CC.AddUInt8Attribute(DC, lC, oC, aC, PC)],
          [Int32Array, (CC, DC, lC, oC, aC, PC) => CC.AddInt32Attribute(DC, lC, oC, aC, PC)],
          [Int16Array, (CC, DC, lC, oC, aC, PC) => CC.AddInt16Attribute(DC, lC, oC, aC, PC)],
          [Int8Array, (CC, DC, lC, oC, aC, PC) => CC.AddInt8Attribute(DC, lC, oC, aC, PC)]
        ]);
        for (const lC of DC) {
          lC.data instanceof Uint8ClampedArray && (lC.data = new Uint8Array(lC.data));
          const DC = CC.get(lC.data.constructor),
            LC = lC.data.length / lC.size;
          vC[lC.kind] = DC(AC, KC, aC[lC.dracoName], LC, lC.size, lC.data), oC.quantizationBits && oC.quantizationBits[lC.dracoName] && PC.SetAttributeQuantization(aC[lC.dracoName], oC.quantizationBits[lC.dracoName])
        }
        oC.method && PC.SetEncodingMethod(aC[oC.method]), void 0 !== oC.encodeSpeed && void 0 !== oC.decodeSpeed && PC.SetSpeedOptions(oC.encodeSpeed, oC.decodeSpeed), LC = new aC.DracoInt8Array;
        const bC = PC.EncodeMeshToDracoBuffer(KC, LC);
        if (bC <= 0) throw new Error("Draco: Failed to encode.");
        const cC = new Int8Array(bC);
        for (let DC = 0; DC < bC; DC++) cC[DC] = LC.GetValue(DC);
        return {
          data: cC,
          attributeIds: vC
        }
      } finally {
        KC && aC.destroy(KC), AC && aC.destroy(AC), PC && aC.destroy(PC), LC && aC.destroy(LC)
      }
    }

    function mo() {
      let CC;
      onmessage = DC => {
        const lC = DC.data;
        switch (lC.id) {
          case "init": {
            lC.url && importScripts(lC.url);
            const DC = lC.wasmBinary ? {
              wasmBinary: lC.wasmBinary
            } : {};
            CC = DracoEncoderModule(DC), postMessage({
              id: "initDone"
            });
            break
          }
          case "encodeMesh":
            if (!CC) throw new Error("Draco: Encoder module is not available.");
            CC.then((CC => {
              const DC = Wo(CC, lC.attributes, lC.indices, lC.options);
              postMessage({
                id: "encodeMeshSuccess",
                encodedMeshData: DC
              }, DC ? [DC.data.buffer] : void 0)
            })).catch((CC => {
              postMessage({
                id: "encodeMeshError",
                errorMessage: CC.message
              })
            }))
        }
      }
    }
    class fo {
      constructor(CC) {
        if (CC.workerPool) return void(this._workerPoolPromise = Promise.resolve(CC.workerPool));
        const DC = CC.wasmBinary,
          lC = CC.numWorkers ?? ("object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1),
          oC = lC && "function" === typeof Worker && "function" === typeof URL,
          aC = oC || !CC.jsModule,
          PC = CC.wasmUrl && CC.wasmBinaryUrl && "object" === typeof WebAssembly ? {
            url: aC ? uD.j.GetBabylonScriptURL(CC.wasmUrl, !0) : "",
            wasmBinaryPromise: DC ? Promise.resolve(DC) : uD.j.LoadFileAsync(uD.j.GetBabylonScriptURL(CC.wasmBinaryUrl, !0))
          } : {
            url: aC ? uD.j.GetBabylonScriptURL(CC.fallbackUrl) : "",
            wasmBinaryPromise: Promise.resolve(void 0)
          };
        oC ? this._workerPoolPromise = PC.wasmBinaryPromise.then((CC => {
          const DC = this._getWorkerContent(),
            oC = URL.createObjectURL(new Blob([DC], {
              type: "application/javascript"
            }));
          return new Ho.d(lC, (() => async function(CC, DC, lC) {
            return await new Promise(((oC, aC) => {
              const PC = DC => {
                  CC.removeEventListener("error", PC), CC.removeEventListener("message", AC), aC(DC)
                },
                AC = DC => {
                  "initDone" === DC.data.id && (CC.removeEventListener("error", PC), CC.removeEventListener("message", AC), oC(CC))
                };
              if (CC.addEventListener("error", PC), CC.addEventListener("message", AC), DC) {
                const oC = DC.slice(0);
                CC.postMessage({
                  id: "init",
                  url: lC,
                  wasmBinary: oC
                }, [oC])
              } else CC.postMessage({
                id: "init",
                url: lC
              })
            }))
          }(new Worker(oC), CC, PC.url)))
        })) : this._modulePromise = PC.wasmBinaryPromise.then((async DC => {
          if (!this._isModuleAvailable() && !CC.jsModule) {
            if (!PC.url) throw new Error("Draco codec module is not available");
            await uD.j.LoadBabylonScriptAsync(PC.url)
          }
          return await this._createModuleAsync(DC, CC.jsModule)
        }))
      }
      async whenReadyAsync() {
        this._workerPoolPromise ? await this._workerPoolPromise : this._modulePromise && await this._modulePromise
      }
      dispose() {
        this._workerPoolPromise && this._workerPoolPromise.then((CC => {
          CC.dispose()
        })), delete this._workerPoolPromise, delete this._modulePromise
      }
    }

    function Go() {
      const CC = CC => !!CC && "object" === typeof CC;
      for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
      return lC.reduce(((DC, lC) => {
        const oC = Object.keys(lC);
        for (const aC of oC) {
          const oC = DC[aC],
            PC = lC[aC];
          Array.isArray(oC) && Array.isArray(PC) ? DC[aC] = oC.concat(PC) : CC(oC) && CC(PC) ? DC[aC] = Go(oC, PC) : DC[aC] = PC
        }
        return DC
      }), {})
    }

    function go(CC) {
      return CC === FC.l.PositionKind ? "POSITION" : CC === FC.l.NormalKind ? "NORMAL" : CC === FC.l.ColorKind ? "COLOR" : CC.startsWith(FC.l.UVKind) ? "TEX_COORD" : "GENERIC"
    }
    const zo = {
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
    class Yo extends fo {
      static get DefaultAvailable() {
        return !!((CC = Yo.DefaultConfiguration).wasmUrl && (CC.wasmBinary || CC.wasmBinaryUrl) && "object" === typeof WebAssembly || CC.fallbackUrl);
        var CC
      }
      static get Default() {
        return Yo._Default ?? (Yo._Default = new Yo), Yo._Default
      }
      static ResetDefault(CC) {
        Yo._Default && (CC || Yo._Default.dispose(), Yo._Default = null)
      }
      _isModuleAvailable() {
        return "undefined" !== typeof DracoEncoderModule
      }
      async _createModuleAsync(CC, DC) {
        return {
          module: await (DC || DracoEncoderModule)({
            wasmBinary: CC
          })
        }
      }
      _getWorkerContent() {
        return `${Wo}(${mo})()`
      }
      constructor() {
        super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yo.DefaultConfiguration)
      }
      async _encodeAsync(CC, DC, lC) {
        const oC = lC ? Go(zo, lC) : zo;
        if (this._workerPoolPromise) {
          const lC = await this._workerPoolPromise;
          return await new Promise(((aC, PC) => {
            lC.push(((lC, AC) => {
              const KC = CC => {
                  lC.removeEventListener("error", KC), lC.removeEventListener("message", LC), PC(CC), AC()
                },
                LC = CC => {
                  "encodeMeshSuccess" === CC.data.id ? (lC.removeEventListener("error", KC), lC.removeEventListener("message", LC), aC(CC.data.encodedMeshData), AC()) : "encodeMeshError" === CC.data.id && (lC.removeEventListener("error", KC), lC.removeEventListener("message", LC), PC(new Error(CC.data.errorMessage)), AC())
                };
              lC.addEventListener("error", KC), lC.addEventListener("message", LC);
              const vC = [];
              for (const DC of CC) vC.push(DC.data.buffer);
              DC && vC.push(DC.buffer), lC.postMessage({
                id: "encodeMesh",
                attributes: CC,
                indices: DC,
                options: oC
              }, vC)
            }))
          }))
        }
        if (this._modulePromise) {
          return Wo((await this._modulePromise).module, CC, DC, oC)
        }
        throw new Error("Draco: Encoder module is not available")
      }
      async encodeMeshAsync(CC, DC) {
        if (0 == CC.getTotalVertices()) throw new Error("Draco: Cannot encode geometry with no vertices.");
        CC instanceof wo.b && CC.morphTargetManager && "MESH_EDGEBREAKER_ENCODING" === DC?.method && (BC.c.Warn("Draco: Cannot use EDGEBREAKER encoding method with morph targets. Falling back to SEQUENTIAL method."), DC.method = "MESH_SEQUENTIAL_ENCODING");
        const lC = function(CC) {
            let DC = CC.VaC(void 0, !0);
            return !DC || DC instanceof Uint32Array || DC instanceof Uint16Array || (DC = ((0, Ul.b)(DC, DC.length) ? Uint32Array : Uint16Array).from(DC)), DC
          }(CC),
          oC = function(CC, DC) {
            const lC = [];
            for (const oC of CC.getVerticesDataKinds()) {
              if (DC?.includes(oC)) {
                if (oC === FC.l.PositionKind) throw new Error("Draco: Cannot exclude position attribute from encoding.");
                continue
              }
              const aC = CC.getVertexBuffer(oC),
                PC = aC.getSize(),
                AC = (0, Ul.p)(aC.getData(), PC, aC.type, aC.byteOffset, aC.byteStride, CC.getTotalVertices(), !0);
              lC.push({
                kind: oC,
                dracoName: go(oC),
                size: PC,
                data: AC
              })
            }
            return lC
          }(CC, DC?.excludedAttributes);
        return await this._encodeAsync(oC, lC, DC)
      }
    }
    Yo.DefaultConfiguration = {
      wasmUrl: `${uD.j._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
      wasmBinaryUrl: `${uD.j._DefaultCdnUrl}/draco_encoder.wasm`,
      fallbackUrl: `${uD.j._DefaultCdnUrl}/draco_encoder.js`
    }, Yo._Default = null;
    const No = "KHR_draco_mesh_compression";
    class po {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(CC) {
        this.name = No, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === CC.options.meshCompressionMethod && Yo.DefaultAvailable
      }
      dispose() {}
      postExportMeshPrimitive(CC, DC, lC) {
        if (!this.enabled) return;
        if (4 !== CC.mode && 5 !== CC.mode) return void BC.c.Warn("Cannot compress primitive with mode " + CC.mode + ".");
        const oC = [],
          aC = [];
        let PC = null;
        if (void 0 !== CC.indices) {
          const AC = lC[CC.indices],
            KC = DC.getBufferView(AC);
          PC = DC.getData(KC).slice(), oC.push(KC), aC.push(AC)
        }
        const AC = [];
        for (const [bC, cC] of Object.entries(CC.attributes)) {
          const CC = lC[cC],
            PC = DC.getBufferView(CC),
            LC = Ol(CC.type),
            vC = (0, Ul.p)(DC.getData(PC), LC, CC.componentType, CC.byteOffset || 0, PC.byteStride || (0, Ul.o)(CC.componentType) * LC, CC.count, !0);
          AC.push({
            kind: bC,
            dracoName: (KC = bC, "POSITION" === KC ? "POSITION" : "NORMAL" === KC ? "NORMAL" : KC.startsWith("COLOR") ? "COLOR" : KC.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
            size: Ol(CC.type),
            data: vC
          }), oC.push(PC), aC.push(CC)
        }
        var KC;
        const LC = {
            method: CC.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
          },
          vC = Yo.Default._encodeAsync(AC, PC, LC).then((lC => {
            const PC = {
                bufferView: -1,
                attributes: lC.attributeIds
              },
              AC = DC.createBufferView(lC.data);
            DC.setBufferView(PC, AC);
            for (const CC of oC) this._bufferViewsUsed.add(CC);
            for (const CC of aC) this._accessorsUsed.add(CC);
            CC.extensions || (CC.extensions = {}), CC.extensions[No] = PC
          })).catch((CC => {
            BC.c.Error("KHR_draco_mesh_compression: Failed to export Draco-encoded primitive. Resulting glTF may be invalid. " + CC.message)
          }));
        this._encodePromises.push(vC), this._wasUsed = !0
      }
      async preGenerateBinaryAsync(CC) {
        this.enabled && (await Promise.all(this._encodePromises), this._bufferViewsUsed.forEach((DC => {
          CC.getPropertiesWithBufferView(DC).every((CC => this._accessorsUsed.has(CC))) && CC.removeBufferView(DC)
        })), this._bufferViewsUsed.clear(), this._accessorsUsed.clear())
      }
    }
    let Ca = !1;

    function Da() {
      Ca || (Ca = !0, eo.RegisterExtension(No, (CC => new po(CC))))
    }
    Da();
    var la = lC(54413);
    const oa = "KHR_lights_punctual",
      aa = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        range: Number.MAX_VALUE
      },
      Pa = {
        innerConeAngle: 0,
        outerConeAngle: Math.PI / 4
      },
      Aa = tC.k.Backward();
    class Ka {
      constructor(CC) {
        this.name = oa, this.enabled = !0, this.required = !1, this._exporter = CC
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[oa] = this._lights
      }
      async postExportNodeAsync(CC, DC, lC, oC, aC) {
        return await new Promise((PC => {
          if (!(lC instanceof co.e)) return void PC(DC);
          const AC = lC.getTypeID() == co.e.LIGHTTYPEID_POINTLIGHT ? "point" : lC.getTypeID() == co.e.LIGHTTYPEID_DIRECTIONALLIGHT ? "directional" : lC.getTypeID() == co.e.LIGHTTYPEID_SPOTLIGHT ? "spot" : null;
          if (!AC || !(lC instanceof la.d)) return BC.c.Warn(`${CC}: Light ${lC.name} is not supported in ${oa}`), void PC(DC);
          if (lC.falloffType !== co.e.FALLOFF_GLTF && BC.c.Warn(`${CC}: Light falloff for ${lC.name} does not match the ${oa} specification!`), !lC.position.ILC(0, 0, 0)) {
            const CC = tC.g.tQ[0].mF(lC.position);
            aC && Wl(CC), DC.translation = CC.OaC()
          }
          if ("point" !== AC) {
            const CC = lC.direction.normalizeToRef(tC.g.tQ[0]);
            aC && Wl(CC);
            const oC = tC.e.FromUnitVectorsToRef(Aa, CC, tC.g.Quaternion[0]);
            tC.e.IsIdentity(oC) || (DC.rotation = oC.OaC())
          }
          const KC = {
            type: AC,
            name: lC.name,
            color: lC.diffuse.OaC(),
            intensity: lC.intensity,
            range: lC.range
          };
          if (Yl(KC, aa), "spot" === AC) {
            const CC = lC;
            KC.spot = {
              innerConeAngle: CC.innerAngle / 2,
              outerConeAngle: CC.angle / 2
            }, Yl(KC.spot, Pa)
          }
          this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(KC);
          const LC = {
              light: this._lights.lights.length - 1
            },
            vC = lC.parent;
          if (vC && gl(lC, vC)) {
            const CC = oC.get(vC);
            if (CC) {
              const lC = this._exporter._nodes[CC];
              return Gl(DC, lC), lC.extensions || (lC.extensions = {}), lC.extensions[oa] = LC, void PC(null)
            }
          }
          DC.extensions || (DC.extensions = {}), DC.extensions[oa] = LC, PC(DC)
        }))
      }
    }
    let La = !1;

    function va() {
      La || (La = !0, eo.RegisterExtension(oa, (CC => new Ka(CC))))
    }
    va();
    const ba = "KHR_interactivity";
    class ca {
      constructor(CC) {
        this._exporter = CC, this.name = ba, this.enabled = !!CC.options.khrInteractivity, this.required = CC.options.khrInteractivity?.required ?? !1
      }
      dispose() {
        this._exporter = null
      }
      get wasUsed() {
        return this.enabled
      }
      onExporting() {
        var CC, DC, lC;
        const oC = this._exporter.options.khrInteractivity;
        if (!oC) return;
        const aC = oC.build({
          getNodeCount: () => this._exporter._nodes.length,
          getNodeIndex: CC => this._exporter._getNodeIndex(CC),
          getAnimationIndex: CC => this._exporter._getAnimationIndex(CC),
          getCameraIndex: CC => this._exporter._getCameraIndex(CC),
          getMaterialIndex: CC => this._exporter._getMaterialIndex(CC),
          getRootIndex: (CC, DC) => this._exporter._getRootIndex(CC, DC),
          setNodeExtension: (CC, DC, lC) => this._exporter._setNodeExtension(CC, DC, lC)
        });
        this._exporter._glTF.extensions[ba] = aC;
        for (const PC of oC.additionalExtensionsUsed)(CC = this._exporter._glTF).extensionsUsed || (CC.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(PC) && this._exporter._glTF.extensionsUsed.push(PC);
        for (const PC of oC.additionalExtensionsRequired)(DC = this._exporter._glTF).extensionsUsed || (DC.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf(PC) && this._exporter._glTF.extensionsUsed.push(PC), (lC = this._exporter._glTF).extensionsRequired || (lC.extensionsRequired = []), -1 === this._exporter._glTF.extensionsRequired.indexOf(PC) && this._exporter._glTF.extensionsRequired.push(PC)
      }
    }
    let ha = !1;

    function ka() {
      ha || (ha = !0, eo.RegisterExtension(ba, (CC => new ca(CC)), 200))
    }
    ka();
    const Qa = "EXT_lights_area",
      ra = {
        name: "",
        color: [1, 1, 1],
        intensity: 1,
        size: 1
      },
      ya = {
        aspect: 1
      },
      ia = tC.k.Backward();
    class Xa {
      constructor(CC) {
        this.name = Qa, this.enabled = !0, this.required = !1, this._exporter = CC
      }
      dispose() {
        this._lights = null
      }
      get wasUsed() {
        return !!this._lights
      }
      onExporting() {
        this._exporter._glTF.extensions[Qa] = this._lights
      }
      async postExportNodeAsync(CC, DC, lC, oC, aC) {
        return await new Promise((PC => {
          if (!(lC instanceof co.e)) return void PC(DC);
          const AC = lC.getTypeID() == co.e.LIGHTTYPEID_RECT_AREALIGHT ? "rect" : null;
          if (!AC) return BC.c.Warn(`${CC}: Light ${lC.name} is not supported in ${Qa}`), void PC(DC);
          const KC = lC;
          if (KC.falloffType !== co.e.FALLOFF_GLTF && BC.c.Warn(`${CC}: Light falloff for ${lC.name} does not match the ${Qa} specification!`), !KC.position.ILC(0, 0, 0)) {
            const CC = tC.g.tQ[0].mF(KC.position);
            aC && Wl(CC), DC.translation = CC.OaC()
          }
          const LC = tC.k.Forward();
          aC && Wl(LC);
          const vC = tC.e.FromUnitVectorsToRef(ia, LC, tC.g.Quaternion[0]);
          tC.e.IsIdentity(vC) || (DC.rotation = vC.OaC());
          const bC = {
            type: AC,
            name: KC.name,
            color: KC.diffuse.OaC(),
            intensity: KC.intensity,
            size: KC.height,
            rect: {
              aspect: KC.width / KC.height
            }
          };
          Yl(bC, ra), bC.rect && Yl(bC.rect, ya), this._lights || (this._lights = {
            lights: []
          }), this._lights.lights.push(bC);
          const cC = {
              light: this._lights.lights.length - 1
            },
            hC = lC.parent;
          if (hC && gl(KC, hC)) {
            const CC = oC.get(hC);
            if (CC) {
              const lC = this._exporter._nodes[CC];
              return Gl(DC, lC), lC.extensions || (lC.extensions = {}), lC.extensions[Qa] = cC, void PC(null)
            }
          }
          DC.extensions || (DC.extensions = {}), DC.extensions[Qa] = cC, PC(DC)
        }))
      }
    }
    let Ra = !1;

    function Ea() {
      Ra || (Ra = !0, eo.RegisterExtension(Qa, (CC => new Xa(CC))))
    }
    Ea();
    const xa = "KHR_materials_anisotropy";
    class na {
      constructor(CC) {
        this.name = xa, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof nD) {
          if (lC.anisotropy.isEnabled && !lC.anisotropy.legacy) return lC.anisotropy.texture && oC.push(lC.anisotropy.texture), oC
        } else if (lC instanceof ND && lC.specularRoughnessAnisotropy > 0) {
          const CC = function(CC) {
            const DC = CC.specularRoughnessAnisotropyTexture,
              lC = CC.geometryTangentTexture;
            return `${DC&&DC.getInternalTexture()?DC.getInternalTexture().uniqueId:"NoStrength"}_${lC&&lC.getInternalTexture()?lC.getInternalTexture().uniqueId:"NoTangent"}`
          }(lC);
          if (this._anisoTexturesMap[CC]) oC.push(this._anisoTexturesMap[CC]);
          else {
            const DC = await async function(CC) {
              const DC = CC.YV(),
                lC = CC.specularRoughnessAnisotropyTexture,
                oC = CC.geometryTangentTexture;
              return lC || oC ? await Al("AnisotropyTexture", vl(oC ? Kl(oC, 0) : Ll(1), oC ? Kl(oC, 1) : Ll(0), lC ? Kl(lC, 0) : Ll(1)), DC) : null
            }(lC);
            DC && (oC.push(DC), this._anisoTexturesMap[CC] = DC)
          }
          return oC
        }
        return []
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          var oC;
          if (lC instanceof nD) {
            if (!lC.anisotropy.isEnabled || lC.anisotropy.legacy) return void CC(DC);
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const oC = this._exporter._materialExporter.getTextureInfo(lC.anisotropy.texture),
              aC = {
                anisotropyStrength: lC.anisotropy.intensity,
                anisotropyRotation: lC.anisotropy.angle,
                anisotropyTexture: oC ?? void 0
              };
            null !== aC.anisotropyTexture && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[xa] = aC
          } else if (lC instanceof ND && lC.specularRoughnessAnisotropy > 0) {
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            let aC = lC.specularRoughnessTexture;
            lC._useRoughnessFromMetallicTextureGreen && (aC = lC.baseMetalnessTexture);
            const PC = this._anisoTexturesMap[lC.id];
            if (!aC && !PC) {
              let oC = lC.specularRoughness,
                aC = lC.specularRoughnessAnisotropy;
              if (!lC._useGltfStyleAnisotropy) {
                const CC = function(CC, DC) {
                  const lC = CC * CC,
                    oC = lC * Math.sqrt(2 / (1 + (1 - DC) * (1 - DC))),
                    aC = (1 - DC) * oC;
                  return {
                    newBaseRoughness: Math.sqrt(aC),
                    newAnisotropyStrength: Math.min(Math.sqrt((oC - lC) / Math.max(1 - lC, 1e-4)), 1)
                  }
                }(lC.specularRoughness, lC.specularRoughnessAnisotropy);
                oC = CC.newBaseRoughness, aC = CC.newAnisotropyStrength
              }
              DC.pbrMetallicRoughness && (DC.pbrMetallicRoughness.roughnessFactor = oC);
              const PC = {
                anisotropyStrength: aC,
                anisotropyRotation: lC.geometryTangentAngle + .5 * Math.PI,
                anisotropyTexture: void 0
              };
              return DC.extensions[xa] = PC, CC(DC)
            }
            const AC = PC ? this._exporter._materialExporter.getTextureInfo(PC) : null,
              KC = {
                anisotropyStrength: lC.specularRoughnessAnisotropy,
                anisotropyRotation: lC.geometryTangentAngle,
                anisotropyTexture: AC || void 0,
                extensions: {}
              };
            lC._useGltfStyleAnisotropy || (DC.extensions.KHR_materials_openpbr = {}, (oC = this._exporter._glTF).extensionsUsed || (oC.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr")), this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[xa] = KC
          }
          CC(DC)
        }))
      }
    }
    let wa = !1;

    function ua() {
      wa || (wa = !0, eo.RegisterExtension(xa, (CC => new na(CC))))
    }
    ua();
    const ja = "KHR_materials_clearcoat";

    function Sa(CC, DC) {
      const lC = new ZC.c(DC.name, DC.YV());
      return lC._texture = CC, lC.coordinatesIndex = DC.coordinatesIndex, DC instanceof ZC.c && (lC.uOffset = DC.uOffset, lC.vOffset = DC.vOffset, lC.uScale = DC.uScale, lC.vScale = DC.vScale, lC.wAng = DC.wAng), lC.wrapU = DC.wrapU, lC.wrapV = DC.wrapV, lC
    }
    class Ba {
      constructor(CC) {
        this.name = ja, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = CC
      }
      dispose() {
        for (const CC of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[CC].dispose()
        }
        this._mergedTexturesMap = {};
        for (const CC of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[CC].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof nD) {
          if (lC.clearCoat.isEnabled) return lC.clearCoat.texture && oC.push(lC.clearCoat.texture), !lC.clearCoat.useRoughnessFromMainTexture && lC.clearCoat.textureRoughness && oC.push(lC.clearCoat.textureRoughness), lC.clearCoat.bumpTexture && oC.push(lC.clearCoat.bumpTexture), oC
        } else if (lC instanceof ND && lC.coatWeight > 0) {
          let CC = !1;
          if (lC.coatWeightTexture ? lC.coatRoughnessTexture ? lC._useCoatRoughnessFromGreenChannel && lC.coatWeightTexture.getInternalTexture() === lC.coatRoughnessTexture.getInternalTexture() ? (oC.push(lC.coatWeightTexture), oC.push(lC.coatRoughnessTexture)) : CC = !0 : oC.push(lC.coatWeightTexture) : lC.coatRoughnessTexture && (lC._useCoatRoughnessFromGreenChannel ? oC.push(lC.coatRoughnessTexture) : CC = !0), CC) {
            const CC = function(CC) {
              const DC = CC.coatWeightTexture,
                lC = DC && DC.getInternalTexture() ? DC.getInternalTexture().uniqueId : "NoCoat",
                oC = CC.coatRoughnessTexture;
              return `${lC}_${oC&&oC.getInternalTexture()?oC.getInternalTexture().uniqueId:"NoRoughness"}`
            }(lC);
            if (!this._cachedInternalTexturesMap[CC]) {
              const DC = await async function(CC) {
                const DC = CC.YV(),
                  lC = CC.coatWeightTexture,
                  oC = CC.coatRoughnessTexture;
                return lC || oC ? (await Al("CoatTexture", vl(lC ? Kl(lC, 0) : Ll(1), oC ? Kl(oC, CC._useCoatRoughnessFromGreenChannel ? 1 : 0) : Ll(1)), DC)).getInternalTexture() : null
              }(lC);
              DC && (this._cachedInternalTexturesMap[CC] = DC)
            }
            this._cachedInternalTexturesMap[CC] && (lC.coatWeightTexture && (this._mergedTexturesMap[lC.coatWeightTexture.uniqueId] = Sa(this._cachedInternalTexturesMap[CC], lC.coatWeightTexture), oC.push(this._mergedTexturesMap[lC.coatWeightTexture.uniqueId])), lC.coatRoughnessTexture && (this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId] = Sa(this._cachedInternalTexturesMap[CC], lC.coatRoughnessTexture), oC.push(this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId])))
          }
          return lC.geometryCoatNormalTexture && oC.push(lC.geometryCoatNormalTexture), oC
        }
        return []
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof nD) {
            if (!lC.clearCoat.isEnabled) return void CC(DC);
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const oC = this._exporter._materialExporter.getTextureInfo(lC.clearCoat.texture);
            let aC;
            aC = lC.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(lC.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(lC.clearCoat.textureRoughness), lC.clearCoat.isTintEnabled && uD.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${lC.name}`), lC.clearCoat.remapF0OnInterfaceChange && uD.j.Warn(`Clear Color F0 remapping is not supported for glTF export. Ignoring for: ${lC.name}`);
            const PC = this._exporter._materialExporter.getTextureInfo(lC.clearCoat.bumpTexture),
              AC = {
                clearcoatFactor: lC.clearCoat.intensity,
                clearcoatTexture: oC ?? void 0,
                clearcoatRoughnessFactor: lC.clearCoat.roughness,
                clearcoatRoughnessTexture: aC ?? void 0,
                clearcoatNormalTexture: PC ?? void 0
              };
            null === AC.clearcoatTexture && null === AC.clearcoatRoughnessTexture && null === AC.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[ja] = AC
          } else if (lC instanceof ND) {
            if (0 == lC.coatWeight) return void CC(DC);
            let oC, aC, PC, AC;
            this._wasUsed = !0, DC.extensions = DC.extensions || {}, lC.coatWeightTexture && (oC = this._mergedTexturesMap[lC.coatWeightTexture.uniqueId], aC = this._exporter._materialExporter.getTextureInfo(oC)), lC.coatRoughnessTexture && (PC = this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId], AC = this._exporter._materialExporter.getTextureInfo(PC)), lC.coatColorTexture && uD.j.Warn(`Clear Color tint is not supported for glTF export. Ignoring for: ${lC.name}`);
            const KC = this._exporter._materialExporter.getTextureInfo(lC.geometryCoatNormalTexture),
              LC = {
                clearcoatFactor: lC.coatWeight,
                clearcoatTexture: aC ?? void 0,
                clearcoatRoughnessFactor: lC.coatRoughness,
                clearcoatRoughnessTexture: AC ?? void 0,
                clearcoatNormalTexture: KC ?? void 0
              };
            null === LC.clearcoatTexture && null === LC.clearcoatRoughnessTexture && null === LC.clearcoatRoughnessTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[ja] = LC
          }
          CC(DC)
        }))
      }
    }
    let sa = !1;

    function Za() {
      sa || (sa = !0, eo.RegisterExtension(ja, (CC => new Ba(CC))))
    }
    Za();
    const Ua = "KHR_materials_coat";

    function Ta(CC) {
      const DC = CC.coatRoughnessAnisotropyTexture,
        lC = CC.geometryCoatTangentTexture;
      return `${DC&&DC.getInternalTexture()?DC.getInternalTexture().uniqueId:"NoStrength"}_${lC&&lC.getInternalTexture()?lC.getInternalTexture().uniqueId:"NoTangent"}`
    }

    function da(CC, DC) {
      const lC = new ZC.c(DC.name, DC.YV());
      return lC._texture = CC, lC.coordinatesIndex = DC.coordinatesIndex, DC instanceof ZC.c && (lC.uOffset = DC.uOffset, lC.vOffset = DC.vOffset, lC.uScale = DC.uScale, lC.vScale = DC.vScale, lC.wAng = DC.wAng), lC.wrapU = DC.wrapU, lC.wrapV = DC.wrapV, lC
    }
    class Ma {
      constructor(CC) {
        this.name = Ua, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = CC
      }
      dispose() {
        for (const CC of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[CC].dispose()
        }
        this._mergedTexturesMap = {};
        for (const CC of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[CC].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof nD) {
          if (lC.clearCoat.isEnabled) return lC.clearCoat.texture && oC.push(lC.clearCoat.texture), !lC.clearCoat.useRoughnessFromMainTexture && lC.clearCoat.textureRoughness && oC.push(lC.clearCoat.textureRoughness), lC.clearCoat.bumpTexture && oC.push(lC.clearCoat.bumpTexture), lC.clearCoat.tintTexture && oC.push(lC.clearCoat.tintTexture), oC
        } else if (lC instanceof ND && lC.coatWeight > 0) {
          let CC = !1;
          if (lC.coatWeightTexture ? lC.coatRoughnessTexture ? lC._useCoatRoughnessFromGreenChannel && lC.coatWeightTexture.getInternalTexture() === lC.coatRoughnessTexture.getInternalTexture() ? (oC.push(lC.coatWeightTexture), oC.push(lC.coatRoughnessTexture)) : CC = !0 : oC.push(lC.coatWeightTexture) : lC.coatRoughnessTexture && (lC._useCoatRoughnessFromGreenChannel ? oC.push(lC.coatRoughnessTexture) : CC = !0), CC) {
            const CC = function(CC) {
              const DC = CC.coatWeightTexture,
                lC = DC && DC.getInternalTexture() ? DC.getInternalTexture().uniqueId : "NoCoat",
                oC = CC.coatRoughnessTexture;
              return `${lC}_${oC&&oC.getInternalTexture()?oC.getInternalTexture().uniqueId:"NoRoughness"}`
            }(lC);
            if (!this._cachedInternalTexturesMap[CC]) {
              const DC = await async function(CC) {
                const DC = CC.YV(),
                  lC = CC.coatWeightTexture,
                  oC = CC.coatRoughnessTexture;
                return lC || oC ? (await Al("CoatTexture", vl(lC ? Kl(lC, 0) : Ll(1), oC ? Kl(oC, CC._useCoatRoughnessFromGreenChannel ? 1 : 0) : Ll(1)), DC)).getInternalTexture() : null
              }(lC);
              DC && (this._cachedInternalTexturesMap[CC] = DC)
            }
            this._cachedInternalTexturesMap[CC] && (lC.coatWeightTexture && (this._mergedTexturesMap[lC.coatWeightTexture.uniqueId] = da(this._cachedInternalTexturesMap[CC], lC.coatWeightTexture), oC.push(this._mergedTexturesMap[lC.coatWeightTexture.uniqueId])), lC.coatRoughnessTexture && (this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId] = da(this._cachedInternalTexturesMap[CC], lC.coatRoughnessTexture), oC.push(this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId])))
          }
          if (lC.geometryCoatNormalTexture && oC.push(lC.geometryCoatNormalTexture), lC.coatColorTexture && oC.push(lC.coatColorTexture), lC.coatRoughnessAnisotropy > 0) {
            const CC = Ta(lC);
            if (this._mergedTexturesMap[CC]) oC.push(this._mergedTexturesMap[CC]);
            else {
              const DC = await async function(CC) {
                const DC = CC.YV(),
                  lC = CC.coatRoughnessAnisotropyTexture,
                  oC = CC.geometryCoatTangentTexture;
                return lC || oC ? await Al("AnisotropyTexture", vl(oC ? Kl(oC, 0) : Ll(1), oC ? Kl(oC, 1) : Ll(0), lC ? Kl(lC, 0) : Ll(1)), DC) : null
              }(lC);
              DC && (oC.push(DC), this._mergedTexturesMap[CC] = DC)
            }
            return oC
          }
          return oC
        }
        return []
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          var oC;
          if (lC instanceof nD) {
            if (!lC.clearCoat.isEnabled) return void CC(DC);
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const oC = this._exporter._materialExporter.getTextureInfo(lC.clearCoat.texture);
            let aC, PC;
            aC = lC.clearCoat.useRoughnessFromMainTexture ? this._exporter._materialExporter.getTextureInfo(lC.clearCoat.texture) : this._exporter._materialExporter.getTextureInfo(lC.clearCoat.textureRoughness), lC.clearCoat.isTintEnabled && (PC = this._exporter._materialExporter.getTextureInfo(lC.clearCoat.tintTexture));
            const AC = this._exporter._materialExporter.getTextureInfo(lC.clearCoat.bumpTexture),
              KC = lC.clearCoat.indexOfRefraction,
              LC = {
                coatFactor: lC.clearCoat.intensity,
                coatTexture: oC ?? void 0,
                coatRoughnessFactor: lC.clearCoat.roughness,
                coatRoughnessTexture: aC ?? void 0,
                coatNormalTexture: AC ?? void 0,
                coatColorFactor: lC.clearCoat.tintColor.OaC(),
                coatColorTexture: PC ?? void 0,
                coatIor: 1.5 !== KC ? KC : void 0
              };
            null === LC.coatTexture && null === LC.coatRoughnessTexture && null === LC.coatRoughnessTexture && null === LC.coatColorTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[Ua] = LC
          } else if (lC instanceof ND) {
            if (0 == lC.coatWeight) return void CC(DC);
            let aC, PC, AC, KC;
            this._wasUsed = !0, DC.extensions = DC.extensions || {}, lC.coatWeightTexture && (aC = this._mergedTexturesMap[lC.coatWeightTexture.uniqueId] ? this._mergedTexturesMap[lC.coatWeightTexture.uniqueId] : lC.coatWeightTexture, PC = this._exporter._materialExporter.getTextureInfo(aC)), lC.coatRoughnessTexture && (AC = this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId] ? this._mergedTexturesMap[lC.coatRoughnessTexture.uniqueId] : lC.coatRoughnessTexture, KC = this._exporter._materialExporter.getTextureInfo(AC));
            const LC = this._exporter._materialExporter.getTextureInfo(lC.geometryCoatNormalTexture),
              vC = this._exporter._materialExporter.getTextureInfo(lC.coatColorTexture),
              bC = lC.coatIor,
              cC = lC.coatDarkening,
              hC = lC.coatRoughnessTexture,
              kC = Ta(lC),
              QC = this._mergedTexturesMap[kC];
            let rC, yC = 0,
              iC = 0;
            if (lC.coatRoughnessAnisotropy > 0) {
              if (hC || QC) {
                const CC = QC ? this._exporter._materialExporter.getTextureInfo(QC) : null;
                yC = lC.coatRoughnessAnisotropy, iC = lC.geometryCoatTangentAngle, rC = CC || void 0
              } else {
                let CC = lC.coatRoughness,
                  oC = lC.coatRoughnessAnisotropy;
                if (!lC._useGltfStyleAnisotropy) {
                  const DC = function(CC, DC) {
                    const lC = CC * CC,
                      oC = lC * Math.sqrt(2 / (1 + (1 - DC) * (1 - DC))),
                      aC = (1 - DC) * oC;
                    return {
                      newBaseRoughness: Math.sqrt(aC),
                      newAnisotropyStrength: Math.min(Math.sqrt((oC - lC) / Math.max(1 - lC, 1e-4)), 1)
                    }
                  }(lC.coatRoughness, lC.coatRoughnessAnisotropy);
                  CC = DC.newBaseRoughness, oC = DC.newAnisotropyStrength
                }
                DC.pbrMetallicRoughness && (DC.pbrMetallicRoughness.roughnessFactor = CC), yC = oC, iC = lC.geometryCoatTangentAngle + .5 * Math.PI, rC = void 0
              }
              lC._useGltfStyleAnisotropy || (DC.extensions.KHR_materials_openpbr = {}, (oC = this._exporter._glTF).extensionsUsed || (oC.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("KHR_materials_openpbr") && this._exporter._glTF.extensionsUsed.push("KHR_materials_openpbr"))
            }
            const XC = {
              coatFactor: lC.coatWeight,
              coatTexture: PC ?? void 0,
              coatRoughnessFactor: lC.coatRoughness,
              coatRoughnessTexture: KC ?? void 0,
              coatNormalTexture: LC ?? void 0,
              coatColorFactor: lC.coatColor.OaC(),
              coatColorTexture: vC ?? void 0,
              coatIor: 1.5 !== bC ? bC : void 0,
              coatDarkeningFactor: 1 !== cC ? cC : void 0,
              coatAnisotropyRotation: iC,
              coatAnisotropyStrength: yC,
              coatAnisotropyTexture: rC
            };
            null === XC.coatTexture && null === XC.coatRoughnessTexture && null === XC.coatRoughnessTexture && null === XC.coatAnisotropyTexture && null === XC.coatColorTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[Ua] = XC
          }
          CC(DC)
        }))
      }
    }
    let Ia = !1;

    function ea() {
      Ia || (Ia = !0, eo.RegisterExtension(Ua, (CC => new Ma(CC))))
    }
    ea();
    let qa = (() => {
      var CC, DC, lC, oC, aC, AC, KC, LC, vC, bC, cC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, BC, sC, ZC, UC, TC, dC, IC, eC, qC, tC, FC, JC, OC, VC, HC, WC, fC, GC, gC, zC, YC, NC, pC, CD, DD, lD, oD, aD, PD, AD, KD, LD, vD, bD, cD, hD, kD, QD, rD, yD, iD, XD, RD;
      let ED, xD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND, pD, Cl, Dl, ll, ol, al, Pl, Al, Kl, Ll, vl, bl, cl, hl, kl, Ql, rl, yl, il, Xl, Rl, El, xl, nl, wl, ul, jl, Sl, Bl, sl, Zl, Ul, Tl, dl, Ml, Il, el, ql, tl, Fl = nD,
        Jl = [],
        Ol = [],
        Vl = [],
        Hl = [],
        Wl = [],
        ml = [],
        fl = [],
        Gl = [],
        gl = [],
        zl = [],
        Yl = [],
        Nl = [],
        pl = [],
        Co = [],
        Do = [],
        oo = [],
        ao = [],
        Po = [],
        Ao = [],
        Ko = [],
        Lo = [],
        vo = [],
        bo = [],
        co = [],
        ho = [],
        ko = [],
        Qo = [],
        ro = [],
        yo = [],
        io = [],
        Xo = [],
        Ro = [],
        Eo = [],
        xo = [],
        no = [],
        wo = [],
        uo = [],
        jo = [],
        So = [],
        Bo = [],
        so = [],
        Zo = [],
        Uo = [],
        To = [],
        Mo = [],
        Io = [],
        eo = [],
        qo = [],
        to = [],
        Fo = [],
        Jo = [],
        Oo = [],
        Vo = [],
        Ho = [],
        Wo = [],
        mo = [],
        fo = [],
        Go = [],
        go = [],
        zo = [],
        Yo = [],
        No = [],
        po = [],
        Ca = [],
        Da = [],
        la = [],
        oa = [],
        aa = [],
        Pa = [],
        Aa = [],
        Ka = [],
        La = [],
        va = [],
        ba = [],
        ca = [],
        ha = [],
        ka = [],
        Qa = [],
        ra = [],
        ya = [],
        ia = [],
        Xa = [],
        Ra = [],
        Ea = [],
        xa = [],
        na = [],
        wa = [],
        ua = [],
        ja = [],
        Sa = [],
        Ba = [],
        sa = [],
        Za = [],
        Ua = [],
        Ta = [],
        da = [],
        Ma = [],
        Ia = [],
        ea = [],
        qa = [],
        ta = [],
        Fa = [],
        Ja = [],
        Oa = [],
        Va = [],
        Ha = [],
        Wa = [],
        ma = [],
        fa = [],
        Ga = [],
        ga = [],
        za = [],
        Ya = [],
        Na = [],
        pa = [],
        CP = [],
        DP = [],
        lP = [],
        oP = [],
        aP = [],
        PP = [],
        AP = [],
        KP = [],
        LP = [],
        vP = [],
        bP = [],
        cP = [],
        hP = [],
        kP = [],
        QP = [],
        rP = [],
        yP = [],
        iP = [];
      return CC = class extends Fl {
        get directIntensity() {
          return (0, jC.d)(this, DC, "f")
        }
        set directIntensity(CC) {
          (0, jC.f)(this, DC, CC, "f")
        }
        get emissiveIntensity() {
          return (0, jC.d)(this, lC, "f")
        }
        set emissiveIntensity(CC) {
          (0, jC.f)(this, lC, CC, "f")
        }
        get environmentIntensity() {
          return (0, jC.d)(this, oC, "f")
        }
        set environmentIntensity(CC) {
          (0, jC.f)(this, oC, CC, "f")
        }
        get specularIntensity() {
          return (0, jC.d)(this, aC, "f")
        }
        set specularIntensity(CC) {
          (0, jC.f)(this, aC, CC, "f")
        }
        get disableBumpMap() {
          return (0, jC.d)(this, AC, "f")
        }
        set disableBumpMap(CC) {
          (0, jC.f)(this, AC, CC, "f")
        }
        get albedoTexture() {
          return (0, jC.d)(this, KC, "f")
        }
        set albedoTexture(CC) {
          (0, jC.f)(this, KC, CC, "f")
        }
        get baseWeightTexture() {
          return (0, jC.d)(this, LC, "f")
        }
        set baseWeightTexture(CC) {
          (0, jC.f)(this, LC, CC, "f")
        }
        get baseDiffuseRoughnessTexture() {
          return (0, jC.d)(this, vC, "f")
        }
        set baseDiffuseRoughnessTexture(CC) {
          (0, jC.f)(this, vC, CC, "f")
        }
        get ambientTexture() {
          return (0, jC.d)(this, bC, "f")
        }
        set ambientTexture(CC) {
          (0, jC.f)(this, bC, CC, "f")
        }
        get ambientTextureStrength() {
          return (0, jC.d)(this, cC, "f")
        }
        set ambientTextureStrength(CC) {
          (0, jC.f)(this, cC, CC, "f")
        }
        get ambientTextureImpactOnAnalyticalLights() {
          return (0, jC.d)(this, hC, "f")
        }
        set ambientTextureImpactOnAnalyticalLights(CC) {
          (0, jC.f)(this, hC, CC, "f")
        }
        get opacityTexture() {
          return (0, jC.d)(this, kC, "f")
        }
        set opacityTexture(CC) {
          (0, jC.f)(this, kC, CC, "f")
        }
        get reflectionTexture() {
          return (0, jC.d)(this, QC, "f")
        }
        set reflectionTexture(CC) {
          (0, jC.f)(this, QC, CC, "f")
        }
        get emissiveTexture() {
          return (0, jC.d)(this, rC, "f")
        }
        set emissiveTexture(CC) {
          (0, jC.f)(this, rC, CC, "f")
        }
        get reflectivityTexture() {
          return (0, jC.d)(this, yC, "f")
        }
        set reflectivityTexture(CC) {
          (0, jC.f)(this, yC, CC, "f")
        }
        get metallicTexture() {
          return (0, jC.d)(this, iC, "f")
        }
        set metallicTexture(CC) {
          (0, jC.f)(this, iC, CC, "f")
        }
        get metallic() {
          return (0, jC.d)(this, XC, "f")
        }
        set metallic(CC) {
          (0, jC.f)(this, XC, CC, "f")
        }
        get roughness() {
          return (0, jC.d)(this, RC, "f")
        }
        set roughness(CC) {
          (0, jC.f)(this, RC, CC, "f")
        }
        get metallicF0Factor() {
          return (0, jC.d)(this, EC, "f")
        }
        set metallicF0Factor(CC) {
          (0, jC.f)(this, EC, CC, "f")
        }
        get metallicReflectanceColor() {
          return (0, jC.d)(this, xC, "f")
        }
        set metallicReflectanceColor(CC) {
          (0, jC.f)(this, xC, CC, "f")
        }
        get useOnlyMetallicFromMetallicReflectanceTexture() {
          return (0, jC.d)(this, nC, "f")
        }
        set useOnlyMetallicFromMetallicReflectanceTexture(CC) {
          (0, jC.f)(this, nC, CC, "f")
        }
        get metallicReflectanceTexture() {
          return (0, jC.d)(this, wC, "f")
        }
        set metallicReflectanceTexture(CC) {
          (0, jC.f)(this, wC, CC, "f")
        }
        get reflectanceTexture() {
          return (0, jC.d)(this, uC, "f")
        }
        set reflectanceTexture(CC) {
          (0, jC.f)(this, uC, CC, "f")
        }
        get microSurfaceTexture() {
          return (0, jC.d)(this, BC, "f")
        }
        set microSurfaceTexture(CC) {
          (0, jC.f)(this, BC, CC, "f")
        }
        get bumpTexture() {
          return (0, jC.d)(this, sC, "f")
        }
        set bumpTexture(CC) {
          (0, jC.f)(this, sC, CC, "f")
        }
        get lightmapTexture() {
          return (0, jC.d)(this, ZC, "f")
        }
        set lightmapTexture(CC) {
          (0, jC.f)(this, ZC, CC, "f")
        }
        get refractionTexture() {
          return this.subSurface.refractionTexture
        }
        set refractionTexture(CC) {
          this.subSurface.refractionTexture = CC, CC ? this.subSurface.isRefractionEnabled = !0 : this.subSurface.linkRefractionWithTransparency || (this.subSurface.isRefractionEnabled = !1)
        }
        get ambientColor() {
          return (0, jC.d)(this, UC, "f")
        }
        set ambientColor(CC) {
          (0, jC.f)(this, UC, CC, "f")
        }
        get albedoColor() {
          return (0, jC.d)(this, TC, "f")
        }
        set albedoColor(CC) {
          (0, jC.f)(this, TC, CC, "f")
        }
        get baseWeight() {
          return (0, jC.d)(this, dC, "f")
        }
        set baseWeight(CC) {
          (0, jC.f)(this, dC, CC, "f")
        }
        get baseDiffuseRoughness() {
          return (0, jC.d)(this, IC, "f")
        }
        set baseDiffuseRoughness(CC) {
          (0, jC.f)(this, IC, CC, "f")
        }
        get reflectivityColor() {
          return (0, jC.d)(this, eC, "f")
        }
        set reflectivityColor(CC) {
          (0, jC.f)(this, eC, CC, "f")
        }
        get reflectionColor() {
          return (0, jC.d)(this, qC, "f")
        }
        set reflectionColor(CC) {
          (0, jC.f)(this, qC, CC, "f")
        }
        get emissiveColor() {
          return (0, jC.d)(this, tC, "f")
        }
        set emissiveColor(CC) {
          (0, jC.f)(this, tC, CC, "f")
        }
        get microSurface() {
          return (0, jC.d)(this, FC, "f")
        }
        set microSurface(CC) {
          (0, jC.f)(this, FC, CC, "f")
        }
        get indexOfRefraction() {
          return this.subSurface.indexOfRefraction
        }
        set indexOfRefraction(CC) {
          this.subSurface.indexOfRefraction = CC
        }
        get invertRefractionY() {
          return this.subSurface.invertRefractionY
        }
        set invertRefractionY(CC) {
          this.subSurface.invertRefractionY = CC
        }
        get linkRefractionWithTransparency() {
          return this.subSurface.linkRefractionWithTransparency
        }
        set linkRefractionWithTransparency(CC) {
          this.subSurface.linkRefractionWithTransparency = CC, CC && (this.subSurface.isRefractionEnabled = !0)
        }
        get useLightmapAsShadowmap() {
          return (0, jC.d)(this, JC, "f")
        }
        set useLightmapAsShadowmap(CC) {
          (0, jC.f)(this, JC, CC, "f")
        }
        get useAlphaFromAlbedoTexture() {
          return (0, jC.d)(this, OC, "f")
        }
        set useAlphaFromAlbedoTexture(CC) {
          (0, jC.f)(this, OC, CC, "f")
        }
        get forceAlphaTest() {
          return (0, jC.d)(this, VC, "f")
        }
        set forceAlphaTest(CC) {
          (0, jC.f)(this, VC, CC, "f")
        }
        get alphaCutOff() {
          return (0, jC.d)(this, HC, "f")
        }
        set alphaCutOff(CC) {
          (0, jC.f)(this, HC, CC, "f")
        }
        get useSpecularOverAlpha() {
          return (0, jC.d)(this, WC, "f")
        }
        set useSpecularOverAlpha(CC) {
          (0, jC.f)(this, WC, CC, "f")
        }
        get useMicroSurfaceFromReflectivityMapAlpha() {
          return (0, jC.d)(this, fC, "f")
        }
        set useMicroSurfaceFromReflectivityMapAlpha(CC) {
          (0, jC.f)(this, fC, CC, "f")
        }
        get useRoughnessFromMetallicTextureAlpha() {
          return (0, jC.d)(this, GC, "f")
        }
        set useRoughnessFromMetallicTextureAlpha(CC) {
          (0, jC.f)(this, GC, CC, "f")
        }
        get useRoughnessFromMetallicTextureGreen() {
          return (0, jC.d)(this, gC, "f")
        }
        set useRoughnessFromMetallicTextureGreen(CC) {
          (0, jC.f)(this, gC, CC, "f")
        }
        get useMetallnessFromMetallicTextureBlue() {
          return (0, jC.d)(this, zC, "f")
        }
        set useMetallnessFromMetallicTextureBlue(CC) {
          (0, jC.f)(this, zC, CC, "f")
        }
        get useAmbientOcclusionFromMetallicTextureRed() {
          return (0, jC.d)(this, YC, "f")
        }
        set useAmbientOcclusionFromMetallicTextureRed(CC) {
          (0, jC.f)(this, YC, CC, "f")
        }
        get useAmbientInGrayScale() {
          return (0, jC.d)(this, NC, "f")
        }
        set useAmbientInGrayScale(CC) {
          (0, jC.f)(this, NC, CC, "f")
        }
        get useAutoMicroSurfaceFromReflectivityMap() {
          return (0, jC.d)(this, pC, "f")
        }
        set useAutoMicroSurfaceFromReflectivityMap(CC) {
          (0, jC.f)(this, pC, CC, "f")
        }
        get usePhysicalLightFalloff() {
          return this._lightFalloff === nD.LIGHTFALLOFF_PHYSICAL
        }
        set usePhysicalLightFalloff(CC) {
          CC !== this.usePhysicalLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = CC ? nD.LIGHTFALLOFF_PHYSICAL : nD.LIGHTFALLOFF_STANDARD)
        }
        get useGLTFLightFalloff() {
          return this._lightFalloff === nD.LIGHTFALLOFF_GLTF
        }
        set useGLTFLightFalloff(CC) {
          CC !== this.useGLTFLightFalloff && (this._markAllSubMeshesAsTexturesDirty(), this._lightFalloff = CC ? nD.LIGHTFALLOFF_GLTF : nD.LIGHTFALLOFF_STANDARD)
        }
        get useRadianceOverAlpha() {
          return (0, jC.d)(this, CD, "f")
        }
        set useRadianceOverAlpha(CC) {
          (0, jC.f)(this, CD, CC, "f")
        }
        get useObjectSpaceNormalMap() {
          return (0, jC.d)(this, DD, "f")
        }
        set useObjectSpaceNormalMap(CC) {
          (0, jC.f)(this, DD, CC, "f")
        }
        get useParallax() {
          return (0, jC.d)(this, lD, "f")
        }
        set useParallax(CC) {
          (0, jC.f)(this, lD, CC, "f")
        }
        get useParallaxOcclusion() {
          return (0, jC.d)(this, oD, "f")
        }
        set useParallaxOcclusion(CC) {
          (0, jC.f)(this, oD, CC, "f")
        }
        get parallaxScaleBias() {
          return (0, jC.d)(this, aD, "f")
        }
        set parallaxScaleBias(CC) {
          (0, jC.f)(this, aD, CC, "f")
        }
        get disableLighting() {
          return (0, jC.d)(this, PD, "f")
        }
        set disableLighting(CC) {
          (0, jC.f)(this, PD, CC, "f")
        }
        get forceIrradianceInFragment() {
          return (0, jC.d)(this, AD, "f")
        }
        set forceIrradianceInFragment(CC) {
          (0, jC.f)(this, AD, CC, "f")
        }
        get maxSimultaneousLights() {
          return (0, jC.d)(this, KD, "f")
        }
        set maxSimultaneousLights(CC) {
          (0, jC.f)(this, KD, CC, "f")
        }
        get invertNormalMapX() {
          return (0, jC.d)(this, LD, "f")
        }
        set invertNormalMapX(CC) {
          (0, jC.f)(this, LD, CC, "f")
        }
        get invertNormalMapY() {
          return (0, jC.d)(this, vD, "f")
        }
        set invertNormalMapY(CC) {
          (0, jC.f)(this, vD, CC, "f")
        }
        get twoSidedLighting() {
          return (0, jC.d)(this, bD, "f")
        }
        set twoSidedLighting(CC) {
          (0, jC.f)(this, bD, CC, "f")
        }
        get useAlphaFresnel() {
          return (0, jC.d)(this, cD, "f")
        }
        set useAlphaFresnel(CC) {
          (0, jC.f)(this, cD, CC, "f")
        }
        get useLinearAlphaFresnel() {
          return (0, jC.d)(this, hD, "f")
        }
        set useLinearAlphaFresnel(CC) {
          (0, jC.f)(this, hD, CC, "f")
        }
        get environmentBRDFTexture() {
          return (0, jC.d)(this, kD, "f")
        }
        set environmentBRDFTexture(CC) {
          (0, jC.f)(this, kD, CC, "f")
        }
        get forceNormalForward() {
          return (0, jC.d)(this, QD, "f")
        }
        set forceNormalForward(CC) {
          (0, jC.f)(this, QD, CC, "f")
        }
        get enableSpecularAntiAliasing() {
          return (0, jC.d)(this, rD, "f")
        }
        set enableSpecularAntiAliasing(CC) {
          (0, jC.f)(this, rD, CC, "f")
        }
        get useHorizonOcclusion() {
          return (0, jC.d)(this, yD, "f")
        }
        set useHorizonOcclusion(CC) {
          (0, jC.f)(this, yD, CC, "f")
        }
        get useRadianceOcclusion() {
          return (0, jC.d)(this, iD, "f")
        }
        set useRadianceOcclusion(CC) {
          (0, jC.f)(this, iD, CC, "f")
        }
        get unlit() {
          return (0, jC.d)(this, XD, "f")
        }
        set unlit(CC) {
          (0, jC.f)(this, XD, CC, "f")
        }
        get applyDecalMapAfterDetailMap() {
          return (0, jC.d)(this, RD, "f")
        }
        set applyDecalMapAfterDetailMap(CC) {
          (0, jC.f)(this, RD, CC, "f")
        }
        constructor(PC, SC) {
          super(PC, SC, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), DC.set(this, ((0, jC.k)(this, Jl), (0, jC.k)(this, Ol, 1))), lC.set(this, ((0, jC.k)(this, Vl), (0, jC.k)(this, Hl, 1))), oC.set(this, ((0, jC.k)(this, Wl), (0, jC.k)(this, ml, 1))), aC.set(this, ((0, jC.k)(this, fl), (0, jC.k)(this, Gl, 1))), AC.set(this, ((0, jC.k)(this, gl), (0, jC.k)(this, zl, !1))), KC.set(this, ((0, jC.k)(this, Yl), (0, jC.k)(this, Nl, void 0))), LC.set(this, ((0, jC.k)(this, pl), (0, jC.k)(this, Co, void 0))), vC.set(this, ((0, jC.k)(this, Do), (0, jC.k)(this, oo, void 0))), bC.set(this, ((0, jC.k)(this, ao), (0, jC.k)(this, Po, void 0))), cC.set(this, ((0, jC.k)(this, Ao), (0, jC.k)(this, Ko, 1))), hC.set(this, ((0, jC.k)(this, Lo), (0, jC.k)(this, vo, CC.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))), kC.set(this, ((0, jC.k)(this, bo), (0, jC.k)(this, co, void 0))), QC.set(this, ((0, jC.k)(this, ho), (0, jC.k)(this, ko, void 0))), rC.set(this, ((0, jC.k)(this, Qo), (0, jC.k)(this, ro, void 0))), yC.set(this, ((0, jC.k)(this, yo), (0, jC.k)(this, io, void 0))), iC.set(this, ((0, jC.k)(this, Xo), (0, jC.k)(this, Ro, void 0))), XC.set(this, ((0, jC.k)(this, Eo), (0, jC.k)(this, xo, void 0))), RC.set(this, ((0, jC.k)(this, no), (0, jC.k)(this, wo, void 0))), EC.set(this, ((0, jC.k)(this, uo), (0, jC.k)(this, jo, 1))), xC.set(this, ((0, jC.k)(this, So), (0, jC.k)(this, Bo, mC.e.White()))), nC.set(this, ((0, jC.k)(this, so), (0, jC.k)(this, Zo, !1))), wC.set(this, ((0, jC.k)(this, Uo), (0, jC.k)(this, To, void 0))), uC.set(this, ((0, jC.k)(this, Mo), (0, jC.k)(this, Io, void 0))), BC.set(this, ((0, jC.k)(this, eo), (0, jC.k)(this, qo, void 0))), sC.set(this, ((0, jC.k)(this, to), (0, jC.k)(this, Fo, void 0))), ZC.set(this, ((0, jC.k)(this, Jo), (0, jC.k)(this, Oo, void 0))), UC.set(this, ((0, jC.k)(this, Vo), (0, jC.k)(this, Ho, new mC.e(0, 0, 0)))), TC.set(this, ((0, jC.k)(this, Wo), (0, jC.k)(this, mo, new mC.e(1, 1, 1)))), dC.set(this, ((0, jC.k)(this, fo), (0, jC.k)(this, Go, 1))), IC.set(this, ((0, jC.k)(this, go), (0, jC.k)(this, zo, void 0))), eC.set(this, ((0, jC.k)(this, Yo), (0, jC.k)(this, No, new mC.e(1, 1, 1)))), qC.set(this, ((0, jC.k)(this, po), (0, jC.k)(this, Ca, new mC.e(1, 1, 1)))), tC.set(this, ((0, jC.k)(this, Da), (0, jC.k)(this, la, new mC.e(0, 0, 0)))), FC.set(this, ((0, jC.k)(this, oa), (0, jC.k)(this, aa, 1))), JC.set(this, ((0, jC.k)(this, Pa), (0, jC.k)(this, Aa, !1))), OC.set(this, ((0, jC.k)(this, Ka), (0, jC.k)(this, La, !1))), VC.set(this, ((0, jC.k)(this, va), (0, jC.k)(this, ba, !1))), HC.set(this, ((0, jC.k)(this, ca), (0, jC.k)(this, ha, .4))), WC.set(this, ((0, jC.k)(this, ka), (0, jC.k)(this, Qa, !0))), fC.set(this, ((0, jC.k)(this, ra), (0, jC.k)(this, ya, !1))), GC.set(this, ((0, jC.k)(this, ia), (0, jC.k)(this, Xa, !0))), gC.set(this, ((0, jC.k)(this, Ra), (0, jC.k)(this, Ea, !1))), zC.set(this, ((0, jC.k)(this, xa), (0, jC.k)(this, na, !1))), YC.set(this, ((0, jC.k)(this, wa), (0, jC.k)(this, ua, !1))), NC.set(this, ((0, jC.k)(this, ja), (0, jC.k)(this, Sa, !1))), pC.set(this, ((0, jC.k)(this, Ba), (0, jC.k)(this, sa, !1))), CD.set(this, ((0, jC.k)(this, Za), (0, jC.k)(this, Ua, !0))), DD.set(this, ((0, jC.k)(this, Ta), (0, jC.k)(this, da, !1))), lD.set(this, ((0, jC.k)(this, Ma), (0, jC.k)(this, Ia, !1))), oD.set(this, ((0, jC.k)(this, ea), (0, jC.k)(this, qa, !1))), aD.set(this, ((0, jC.k)(this, ta), (0, jC.k)(this, Fa, .05))), PD.set(this, ((0, jC.k)(this, Ja), (0, jC.k)(this, Oa, !1))), AD.set(this, ((0, jC.k)(this, Va), (0, jC.k)(this, Ha, !1))), KD.set(this, ((0, jC.k)(this, Wa), (0, jC.k)(this, ma, 4))), LD.set(this, ((0, jC.k)(this, fa), (0, jC.k)(this, Ga, !1))), vD.set(this, ((0, jC.k)(this, ga), (0, jC.k)(this, za, !1))), bD.set(this, ((0, jC.k)(this, Ya), (0, jC.k)(this, Na, !1))), cD.set(this, ((0, jC.k)(this, pa), (0, jC.k)(this, CP, !1))), hD.set(this, ((0, jC.k)(this, DP), (0, jC.k)(this, lP, !1))), kD.set(this, ((0, jC.k)(this, oP), (0, jC.k)(this, aP, null))), QD.set(this, ((0, jC.k)(this, PP), (0, jC.k)(this, AP, !1))), rD.set(this, ((0, jC.k)(this, KP), (0, jC.k)(this, LP, !1))), yD.set(this, ((0, jC.k)(this, vP), (0, jC.k)(this, bP, !0))), iD.set(this, ((0, jC.k)(this, cP), (0, jC.k)(this, hP, !0))), XD.set(this, ((0, jC.k)(this, kP), (0, jC.k)(this, QP, !1))), RD.set(this, ((0, jC.k)(this, rP), (0, jC.k)(this, yP, !1))), (0, jC.k)(this, iP), this._environmentBRDFTexture = MC(this.YV())
        }
        getClassName() {
          return "PBRMaterial"
        }
        clone(DC) {
          let lC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aC = wD.e.Clone((() => new CC(DC, this.YV())), this, {
            cloneTexturesOnlyOnce: lC
          });
          return aC.id = DC, aC.name = DC, this.stencil.copyTo(aC.stencil), this._clonePlugins(aC, oC), aC
        }
        serialize() {
          const CC = super.serialize();
          return CC.customType = "BABYLON.PBRMaterial", CC
        }
        static Parse(DC, lC, oC) {
          const aC = wD.e.Parse((() => new CC(DC.name, lC)), DC, lC, oC);
          return DC.stencil && aC.stencil.parse(DC.stencil, lC, oC), PC.b._ParsePlugins(DC, aC, lC, oC), DC.clearCoat && aC.clearCoat.parse(DC.clearCoat, lC, oC), DC.anisotropy && aC.anisotropy.parse(DC.anisotropy, lC, oC), DC.brdf && aC.brdf.parse(DC.brdf, lC, oC), DC.sheen && aC.sheen.parse(DC.sheen, lC, oC), DC.subSurface && aC.subSurface.parse(DC.subSurface, lC, oC), DC.iridescence && aC.iridescence.parse(DC.iridescence, lC, oC), aC
        }
      }, DC = new WeakMap, lC = new WeakMap, oC = new WeakMap, aC = new WeakMap, AC = new WeakMap, KC = new WeakMap, LC = new WeakMap, vC = new WeakMap, bC = new WeakMap, cC = new WeakMap, hC = new WeakMap, kC = new WeakMap, QC = new WeakMap, rC = new WeakMap, yC = new WeakMap, iC = new WeakMap, XC = new WeakMap, RC = new WeakMap, EC = new WeakMap, xC = new WeakMap, nC = new WeakMap, wC = new WeakMap, uC = new WeakMap, BC = new WeakMap, sC = new WeakMap, ZC = new WeakMap, UC = new WeakMap, TC = new WeakMap, dC = new WeakMap, IC = new WeakMap, eC = new WeakMap, qC = new WeakMap, tC = new WeakMap, FC = new WeakMap, JC = new WeakMap, OC = new WeakMap, VC = new WeakMap, HC = new WeakMap, WC = new WeakMap, fC = new WeakMap, GC = new WeakMap, gC = new WeakMap, zC = new WeakMap, YC = new WeakMap, NC = new WeakMap, pC = new WeakMap, CD = new WeakMap, DD = new WeakMap, lD = new WeakMap, oD = new WeakMap, aD = new WeakMap, PD = new WeakMap, AD = new WeakMap, KD = new WeakMap, LD = new WeakMap, vD = new WeakMap, bD = new WeakMap, cD = new WeakMap, hD = new WeakMap, kD = new WeakMap, QD = new WeakMap, rD = new WeakMap, yD = new WeakMap, iD = new WeakMap, XD = new WeakMap, RD = new WeakMap, (() => {
        const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fl[Symbol.metadata] ?? null) : void 0;
        ED = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], xD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], uD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], jD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], SD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], BD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], sD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ZD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], UD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], TD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], dD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], MD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], ID = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], eD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], qD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], tD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], FD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], JD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], OD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], VD = [(0, SC.l)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], HD = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], WD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], mD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], fD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], GD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], gD = [(0, SC.z)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty", null)], zD = [(0, SC.l)("ambient"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], YD = [(0, SC.l)("albedo"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ND = [(0, SC.J)("baseWeight"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], pD = [(0, SC.J)("baseDiffuseRoughness"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Cl = [(0, SC.l)("reflectivity"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Dl = [(0, SC.l)("reflection"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ll = [(0, SC.l)("emissive"), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ol = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], al = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Pl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Al = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Kl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Ll = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], vl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], bl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], cl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], hl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], kl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ql = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], rl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], yl = [(0, SC.J)()], il = [(0, SC.J)()], Xl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Rl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], El = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], xl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], nl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], wl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsLightsDirty")], ul = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], jl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsLightsDirty")], Sl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Bl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], sl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Zl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ul = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Tl = [(0, SC.e)("_markAllSubMeshesAsTexturesDirty")], dl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Ml = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], Il = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], el = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsTexturesDirty")], ql = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], tl = [(0, SC.J)(), (0, SC.e)("_markAllSubMeshesAsMiscDirty")], (0, jC.g)(CC, null, ED, {
          kind: "accessor",
          name: "directIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "directIntensity" in CC,
            get: CC => CC.directIntensity,
            set: (CC, DC) => {
              CC.directIntensity = DC
            }
          },
          metadata: DC
        }, Ol, Vl), (0, jC.g)(CC, null, xD, {
          kind: "accessor",
          name: "emissiveIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "emissiveIntensity" in CC,
            get: CC => CC.emissiveIntensity,
            set: (CC, DC) => {
              CC.emissiveIntensity = DC
            }
          },
          metadata: DC
        }, Hl, Wl), (0, jC.g)(CC, null, uD, {
          kind: "accessor",
          name: "environmentIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "environmentIntensity" in CC,
            get: CC => CC.environmentIntensity,
            set: (CC, DC) => {
              CC.environmentIntensity = DC
            }
          },
          metadata: DC
        }, ml, fl), (0, jC.g)(CC, null, jD, {
          kind: "accessor",
          name: "specularIntensity",
          static: !1,
          private: !1,
          access: {
            has: CC => "specularIntensity" in CC,
            get: CC => CC.specularIntensity,
            set: (CC, DC) => {
              CC.specularIntensity = DC
            }
          },
          metadata: DC
        }, Gl, gl), (0, jC.g)(CC, null, SD, {
          kind: "accessor",
          name: "disableBumpMap",
          static: !1,
          private: !1,
          access: {
            has: CC => "disableBumpMap" in CC,
            get: CC => CC.disableBumpMap,
            set: (CC, DC) => {
              CC.disableBumpMap = DC
            }
          },
          metadata: DC
        }, zl, Yl), (0, jC.g)(CC, null, BD, {
          kind: "accessor",
          name: "albedoTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "albedoTexture" in CC,
            get: CC => CC.albedoTexture,
            set: (CC, DC) => {
              CC.albedoTexture = DC
            }
          },
          metadata: DC
        }, Nl, pl), (0, jC.g)(CC, null, sD, {
          kind: "accessor",
          name: "baseWeightTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "baseWeightTexture" in CC,
            get: CC => CC.baseWeightTexture,
            set: (CC, DC) => {
              CC.baseWeightTexture = DC
            }
          },
          metadata: DC
        }, Co, Do), (0, jC.g)(CC, null, ZD, {
          kind: "accessor",
          name: "baseDiffuseRoughnessTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "baseDiffuseRoughnessTexture" in CC,
            get: CC => CC.baseDiffuseRoughnessTexture,
            set: (CC, DC) => {
              CC.baseDiffuseRoughnessTexture = DC
            }
          },
          metadata: DC
        }, oo, ao), (0, jC.g)(CC, null, UD, {
          kind: "accessor",
          name: "ambientTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "ambientTexture" in CC,
            get: CC => CC.ambientTexture,
            set: (CC, DC) => {
              CC.ambientTexture = DC
            }
          },
          metadata: DC
        }, Po, Ao), (0, jC.g)(CC, null, TD, {
          kind: "accessor",
          name: "ambientTextureStrength",
          static: !1,
          private: !1,
          access: {
            has: CC => "ambientTextureStrength" in CC,
            get: CC => CC.ambientTextureStrength,
            set: (CC, DC) => {
              CC.ambientTextureStrength = DC
            }
          },
          metadata: DC
        }, Ko, Lo), (0, jC.g)(CC, null, dD, {
          kind: "accessor",
          name: "ambientTextureImpactOnAnalyticalLights",
          static: !1,
          private: !1,
          access: {
            has: CC => "ambientTextureImpactOnAnalyticalLights" in CC,
            get: CC => CC.ambientTextureImpactOnAnalyticalLights,
            set: (CC, DC) => {
              CC.ambientTextureImpactOnAnalyticalLights = DC
            }
          },
          metadata: DC
        }, vo, bo), (0, jC.g)(CC, null, MD, {
          kind: "accessor",
          name: "opacityTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "opacityTexture" in CC,
            get: CC => CC.opacityTexture,
            set: (CC, DC) => {
              CC.opacityTexture = DC
            }
          },
          metadata: DC
        }, co, ho), (0, jC.g)(CC, null, ID, {
          kind: "accessor",
          name: "reflectionTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "reflectionTexture" in CC,
            get: CC => CC.reflectionTexture,
            set: (CC, DC) => {
              CC.reflectionTexture = DC
            }
          },
          metadata: DC
        }, ko, Qo), (0, jC.g)(CC, null, eD, {
          kind: "accessor",
          name: "emissiveTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "emissiveTexture" in CC,
            get: CC => CC.emissiveTexture,
            set: (CC, DC) => {
              CC.emissiveTexture = DC
            }
          },
          metadata: DC
        }, ro, yo), (0, jC.g)(CC, null, qD, {
          kind: "accessor",
          name: "reflectivityTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "reflectivityTexture" in CC,
            get: CC => CC.reflectivityTexture,
            set: (CC, DC) => {
              CC.reflectivityTexture = DC
            }
          },
          metadata: DC
        }, io, Xo), (0, jC.g)(CC, null, tD, {
          kind: "accessor",
          name: "metallicTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "metallicTexture" in CC,
            get: CC => CC.metallicTexture,
            set: (CC, DC) => {
              CC.metallicTexture = DC
            }
          },
          metadata: DC
        }, Ro, Eo), (0, jC.g)(CC, null, FD, {
          kind: "accessor",
          name: "metallic",
          static: !1,
          private: !1,
          access: {
            has: CC => "metallic" in CC,
            get: CC => CC.metallic,
            set: (CC, DC) => {
              CC.metallic = DC
            }
          },
          metadata: DC
        }, xo, no), (0, jC.g)(CC, null, JD, {
          kind: "accessor",
          name: "roughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "roughness" in CC,
            get: CC => CC.roughness,
            set: (CC, DC) => {
              CC.roughness = DC
            }
          },
          metadata: DC
        }, wo, uo), (0, jC.g)(CC, null, OD, {
          kind: "accessor",
          name: "metallicF0Factor",
          static: !1,
          private: !1,
          access: {
            has: CC => "metallicF0Factor" in CC,
            get: CC => CC.metallicF0Factor,
            set: (CC, DC) => {
              CC.metallicF0Factor = DC
            }
          },
          metadata: DC
        }, jo, So), (0, jC.g)(CC, null, VD, {
          kind: "accessor",
          name: "metallicReflectanceColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "metallicReflectanceColor" in CC,
            get: CC => CC.metallicReflectanceColor,
            set: (CC, DC) => {
              CC.metallicReflectanceColor = DC
            }
          },
          metadata: DC
        }, Bo, so), (0, jC.g)(CC, null, HD, {
          kind: "accessor",
          name: "useOnlyMetallicFromMetallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "useOnlyMetallicFromMetallicReflectanceTexture" in CC,
            get: CC => CC.useOnlyMetallicFromMetallicReflectanceTexture,
            set: (CC, DC) => {
              CC.useOnlyMetallicFromMetallicReflectanceTexture = DC
            }
          },
          metadata: DC
        }, Zo, Uo), (0, jC.g)(CC, null, WD, {
          kind: "accessor",
          name: "metallicReflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "metallicReflectanceTexture" in CC,
            get: CC => CC.metallicReflectanceTexture,
            set: (CC, DC) => {
              CC.metallicReflectanceTexture = DC
            }
          },
          metadata: DC
        }, To, Mo), (0, jC.g)(CC, null, mD, {
          kind: "accessor",
          name: "reflectanceTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "reflectanceTexture" in CC,
            get: CC => CC.reflectanceTexture,
            set: (CC, DC) => {
              CC.reflectanceTexture = DC
            }
          },
          metadata: DC
        }, Io, eo), (0, jC.g)(CC, null, fD, {
          kind: "accessor",
          name: "microSurfaceTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "microSurfaceTexture" in CC,
            get: CC => CC.microSurfaceTexture,
            set: (CC, DC) => {
              CC.microSurfaceTexture = DC
            }
          },
          metadata: DC
        }, qo, to), (0, jC.g)(CC, null, GD, {
          kind: "accessor",
          name: "bumpTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "bumpTexture" in CC,
            get: CC => CC.bumpTexture,
            set: (CC, DC) => {
              CC.bumpTexture = DC
            }
          },
          metadata: DC
        }, Fo, Jo), (0, jC.g)(CC, null, gD, {
          kind: "accessor",
          name: "lightmapTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "lightmapTexture" in CC,
            get: CC => CC.lightmapTexture,
            set: (CC, DC) => {
              CC.lightmapTexture = DC
            }
          },
          metadata: DC
        }, Oo, Vo), (0, jC.g)(CC, null, zD, {
          kind: "accessor",
          name: "ambientColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "ambientColor" in CC,
            get: CC => CC.ambientColor,
            set: (CC, DC) => {
              CC.ambientColor = DC
            }
          },
          metadata: DC
        }, Ho, Wo), (0, jC.g)(CC, null, YD, {
          kind: "accessor",
          name: "albedoColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "albedoColor" in CC,
            get: CC => CC.albedoColor,
            set: (CC, DC) => {
              CC.albedoColor = DC
            }
          },
          metadata: DC
        }, mo, fo), (0, jC.g)(CC, null, ND, {
          kind: "accessor",
          name: "baseWeight",
          static: !1,
          private: !1,
          access: {
            has: CC => "baseWeight" in CC,
            get: CC => CC.baseWeight,
            set: (CC, DC) => {
              CC.baseWeight = DC
            }
          },
          metadata: DC
        }, Go, go), (0, jC.g)(CC, null, pD, {
          kind: "accessor",
          name: "baseDiffuseRoughness",
          static: !1,
          private: !1,
          access: {
            has: CC => "baseDiffuseRoughness" in CC,
            get: CC => CC.baseDiffuseRoughness,
            set: (CC, DC) => {
              CC.baseDiffuseRoughness = DC
            }
          },
          metadata: DC
        }, zo, Yo), (0, jC.g)(CC, null, Cl, {
          kind: "accessor",
          name: "reflectivityColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "reflectivityColor" in CC,
            get: CC => CC.reflectivityColor,
            set: (CC, DC) => {
              CC.reflectivityColor = DC
            }
          },
          metadata: DC
        }, No, po), (0, jC.g)(CC, null, Dl, {
          kind: "accessor",
          name: "reflectionColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "reflectionColor" in CC,
            get: CC => CC.reflectionColor,
            set: (CC, DC) => {
              CC.reflectionColor = DC
            }
          },
          metadata: DC
        }, Ca, Da), (0, jC.g)(CC, null, ll, {
          kind: "accessor",
          name: "emissiveColor",
          static: !1,
          private: !1,
          access: {
            has: CC => "emissiveColor" in CC,
            get: CC => CC.emissiveColor,
            set: (CC, DC) => {
              CC.emissiveColor = DC
            }
          },
          metadata: DC
        }, la, oa), (0, jC.g)(CC, null, ol, {
          kind: "accessor",
          name: "microSurface",
          static: !1,
          private: !1,
          access: {
            has: CC => "microSurface" in CC,
            get: CC => CC.microSurface,
            set: (CC, DC) => {
              CC.microSurface = DC
            }
          },
          metadata: DC
        }, aa, Pa), (0, jC.g)(CC, null, al, {
          kind: "accessor",
          name: "useLightmapAsShadowmap",
          static: !1,
          private: !1,
          access: {
            has: CC => "useLightmapAsShadowmap" in CC,
            get: CC => CC.useLightmapAsShadowmap,
            set: (CC, DC) => {
              CC.useLightmapAsShadowmap = DC
            }
          },
          metadata: DC
        }, Aa, Ka), (0, jC.g)(CC, null, Pl, {
          kind: "accessor",
          name: "useAlphaFromAlbedoTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAlphaFromAlbedoTexture" in CC,
            get: CC => CC.useAlphaFromAlbedoTexture,
            set: (CC, DC) => {
              CC.useAlphaFromAlbedoTexture = DC
            }
          },
          metadata: DC
        }, La, va), (0, jC.g)(CC, null, Al, {
          kind: "accessor",
          name: "forceAlphaTest",
          static: !1,
          private: !1,
          access: {
            has: CC => "forceAlphaTest" in CC,
            get: CC => CC.forceAlphaTest,
            set: (CC, DC) => {
              CC.forceAlphaTest = DC
            }
          },
          metadata: DC
        }, ba, ca), (0, jC.g)(CC, null, Kl, {
          kind: "accessor",
          name: "alphaCutOff",
          static: !1,
          private: !1,
          access: {
            has: CC => "alphaCutOff" in CC,
            get: CC => CC.alphaCutOff,
            set: (CC, DC) => {
              CC.alphaCutOff = DC
            }
          },
          metadata: DC
        }, ha, ka), (0, jC.g)(CC, null, Ll, {
          kind: "accessor",
          name: "useSpecularOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "useSpecularOverAlpha" in CC,
            get: CC => CC.useSpecularOverAlpha,
            set: (CC, DC) => {
              CC.useSpecularOverAlpha = DC
            }
          },
          metadata: DC
        }, Qa, ra), (0, jC.g)(CC, null, vl, {
          kind: "accessor",
          name: "useMicroSurfaceFromReflectivityMapAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "useMicroSurfaceFromReflectivityMapAlpha" in CC,
            get: CC => CC.useMicroSurfaceFromReflectivityMapAlpha,
            set: (CC, DC) => {
              CC.useMicroSurfaceFromReflectivityMapAlpha = DC
            }
          },
          metadata: DC
        }, ya, ia), (0, jC.g)(CC, null, bl, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRoughnessFromMetallicTextureAlpha" in CC,
            get: CC => CC.useRoughnessFromMetallicTextureAlpha,
            set: (CC, DC) => {
              CC.useRoughnessFromMetallicTextureAlpha = DC
            }
          },
          metadata: DC
        }, Xa, Ra), (0, jC.g)(CC, null, cl, {
          kind: "accessor",
          name: "useRoughnessFromMetallicTextureGreen",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRoughnessFromMetallicTextureGreen" in CC,
            get: CC => CC.useRoughnessFromMetallicTextureGreen,
            set: (CC, DC) => {
              CC.useRoughnessFromMetallicTextureGreen = DC
            }
          },
          metadata: DC
        }, Ea, xa), (0, jC.g)(CC, null, hl, {
          kind: "accessor",
          name: "useMetallnessFromMetallicTextureBlue",
          static: !1,
          private: !1,
          access: {
            has: CC => "useMetallnessFromMetallicTextureBlue" in CC,
            get: CC => CC.useMetallnessFromMetallicTextureBlue,
            set: (CC, DC) => {
              CC.useMetallnessFromMetallicTextureBlue = DC
            }
          },
          metadata: DC
        }, na, wa), (0, jC.g)(CC, null, kl, {
          kind: "accessor",
          name: "useAmbientOcclusionFromMetallicTextureRed",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAmbientOcclusionFromMetallicTextureRed" in CC,
            get: CC => CC.useAmbientOcclusionFromMetallicTextureRed,
            set: (CC, DC) => {
              CC.useAmbientOcclusionFromMetallicTextureRed = DC
            }
          },
          metadata: DC
        }, ua, ja), (0, jC.g)(CC, null, Ql, {
          kind: "accessor",
          name: "useAmbientInGrayScale",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAmbientInGrayScale" in CC,
            get: CC => CC.useAmbientInGrayScale,
            set: (CC, DC) => {
              CC.useAmbientInGrayScale = DC
            }
          },
          metadata: DC
        }, Sa, Ba), (0, jC.g)(CC, null, rl, {
          kind: "accessor",
          name: "useAutoMicroSurfaceFromReflectivityMap",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAutoMicroSurfaceFromReflectivityMap" in CC,
            get: CC => CC.useAutoMicroSurfaceFromReflectivityMap,
            set: (CC, DC) => {
              CC.useAutoMicroSurfaceFromReflectivityMap = DC
            }
          },
          metadata: DC
        }, sa, Za), (0, jC.g)(CC, null, yl, {
          kind: "getter",
          name: "usePhysicalLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: CC => "usePhysicalLightFalloff" in CC,
            get: CC => CC.usePhysicalLightFalloff
          },
          metadata: DC
        }, null, Jl), (0, jC.g)(CC, null, il, {
          kind: "getter",
          name: "useGLTFLightFalloff",
          static: !1,
          private: !1,
          access: {
            has: CC => "useGLTFLightFalloff" in CC,
            get: CC => CC.useGLTFLightFalloff
          },
          metadata: DC
        }, null, Jl), (0, jC.g)(CC, null, Xl, {
          kind: "accessor",
          name: "useRadianceOverAlpha",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRadianceOverAlpha" in CC,
            get: CC => CC.useRadianceOverAlpha,
            set: (CC, DC) => {
              CC.useRadianceOverAlpha = DC
            }
          },
          metadata: DC
        }, Ua, Ta), (0, jC.g)(CC, null, Rl, {
          kind: "accessor",
          name: "useObjectSpaceNormalMap",
          static: !1,
          private: !1,
          access: {
            has: CC => "useObjectSpaceNormalMap" in CC,
            get: CC => CC.useObjectSpaceNormalMap,
            set: (CC, DC) => {
              CC.useObjectSpaceNormalMap = DC
            }
          },
          metadata: DC
        }, da, Ma), (0, jC.g)(CC, null, El, {
          kind: "accessor",
          name: "useParallax",
          static: !1,
          private: !1,
          access: {
            has: CC => "useParallax" in CC,
            get: CC => CC.useParallax,
            set: (CC, DC) => {
              CC.useParallax = DC
            }
          },
          metadata: DC
        }, Ia, ea), (0, jC.g)(CC, null, xl, {
          kind: "accessor",
          name: "useParallaxOcclusion",
          static: !1,
          private: !1,
          access: {
            has: CC => "useParallaxOcclusion" in CC,
            get: CC => CC.useParallaxOcclusion,
            set: (CC, DC) => {
              CC.useParallaxOcclusion = DC
            }
          },
          metadata: DC
        }, qa, ta), (0, jC.g)(CC, null, nl, {
          kind: "accessor",
          name: "parallaxScaleBias",
          static: !1,
          private: !1,
          access: {
            has: CC => "parallaxScaleBias" in CC,
            get: CC => CC.parallaxScaleBias,
            set: (CC, DC) => {
              CC.parallaxScaleBias = DC
            }
          },
          metadata: DC
        }, Fa, Ja), (0, jC.g)(CC, null, wl, {
          kind: "accessor",
          name: "disableLighting",
          static: !1,
          private: !1,
          access: {
            has: CC => "disableLighting" in CC,
            get: CC => CC.disableLighting,
            set: (CC, DC) => {
              CC.disableLighting = DC
            }
          },
          metadata: DC
        }, Oa, Va), (0, jC.g)(CC, null, ul, {
          kind: "accessor",
          name: "forceIrradianceInFragment",
          static: !1,
          private: !1,
          access: {
            has: CC => "forceIrradianceInFragment" in CC,
            get: CC => CC.forceIrradianceInFragment,
            set: (CC, DC) => {
              CC.forceIrradianceInFragment = DC
            }
          },
          metadata: DC
        }, Ha, Wa), (0, jC.g)(CC, null, jl, {
          kind: "accessor",
          name: "maxSimultaneousLights",
          static: !1,
          private: !1,
          access: {
            has: CC => "maxSimultaneousLights" in CC,
            get: CC => CC.maxSimultaneousLights,
            set: (CC, DC) => {
              CC.maxSimultaneousLights = DC
            }
          },
          metadata: DC
        }, ma, fa), (0, jC.g)(CC, null, Sl, {
          kind: "accessor",
          name: "invertNormalMapX",
          static: !1,
          private: !1,
          access: {
            has: CC => "invertNormalMapX" in CC,
            get: CC => CC.invertNormalMapX,
            set: (CC, DC) => {
              CC.invertNormalMapX = DC
            }
          },
          metadata: DC
        }, Ga, ga), (0, jC.g)(CC, null, Bl, {
          kind: "accessor",
          name: "invertNormalMapY",
          static: !1,
          private: !1,
          access: {
            has: CC => "invertNormalMapY" in CC,
            get: CC => CC.invertNormalMapY,
            set: (CC, DC) => {
              CC.invertNormalMapY = DC
            }
          },
          metadata: DC
        }, za, Ya), (0, jC.g)(CC, null, sl, {
          kind: "accessor",
          name: "twoSidedLighting",
          static: !1,
          private: !1,
          access: {
            has: CC => "twoSidedLighting" in CC,
            get: CC => CC.twoSidedLighting,
            set: (CC, DC) => {
              CC.twoSidedLighting = DC
            }
          },
          metadata: DC
        }, Na, pa), (0, jC.g)(CC, null, Zl, {
          kind: "accessor",
          name: "useAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: CC => "useAlphaFresnel" in CC,
            get: CC => CC.useAlphaFresnel,
            set: (CC, DC) => {
              CC.useAlphaFresnel = DC
            }
          },
          metadata: DC
        }, CP, DP), (0, jC.g)(CC, null, Ul, {
          kind: "accessor",
          name: "useLinearAlphaFresnel",
          static: !1,
          private: !1,
          access: {
            has: CC => "useLinearAlphaFresnel" in CC,
            get: CC => CC.useLinearAlphaFresnel,
            set: (CC, DC) => {
              CC.useLinearAlphaFresnel = DC
            }
          },
          metadata: DC
        }, lP, oP), (0, jC.g)(CC, null, Tl, {
          kind: "accessor",
          name: "environmentBRDFTexture",
          static: !1,
          private: !1,
          access: {
            has: CC => "environmentBRDFTexture" in CC,
            get: CC => CC.environmentBRDFTexture,
            set: (CC, DC) => {
              CC.environmentBRDFTexture = DC
            }
          },
          metadata: DC
        }, aP, PP), (0, jC.g)(CC, null, dl, {
          kind: "accessor",
          name: "forceNormalForward",
          static: !1,
          private: !1,
          access: {
            has: CC => "forceNormalForward" in CC,
            get: CC => CC.forceNormalForward,
            set: (CC, DC) => {
              CC.forceNormalForward = DC
            }
          },
          metadata: DC
        }, AP, KP), (0, jC.g)(CC, null, Ml, {
          kind: "accessor",
          name: "enableSpecularAntiAliasing",
          static: !1,
          private: !1,
          access: {
            has: CC => "enableSpecularAntiAliasing" in CC,
            get: CC => CC.enableSpecularAntiAliasing,
            set: (CC, DC) => {
              CC.enableSpecularAntiAliasing = DC
            }
          },
          metadata: DC
        }, LP, vP), (0, jC.g)(CC, null, Il, {
          kind: "accessor",
          name: "useHorizonOcclusion",
          static: !1,
          private: !1,
          access: {
            has: CC => "useHorizonOcclusion" in CC,
            get: CC => CC.useHorizonOcclusion,
            set: (CC, DC) => {
              CC.useHorizonOcclusion = DC
            }
          },
          metadata: DC
        }, bP, cP), (0, jC.g)(CC, null, el, {
          kind: "accessor",
          name: "useRadianceOcclusion",
          static: !1,
          private: !1,
          access: {
            has: CC => "useRadianceOcclusion" in CC,
            get: CC => CC.useRadianceOcclusion,
            set: (CC, DC) => {
              CC.useRadianceOcclusion = DC
            }
          },
          metadata: DC
        }, hP, kP), (0, jC.g)(CC, null, ql, {
          kind: "accessor",
          name: "unlit",
          static: !1,
          private: !1,
          access: {
            has: CC => "unlit" in CC,
            get: CC => CC.unlit,
            set: (CC, DC) => {
              CC.unlit = DC
            }
          },
          metadata: DC
        }, QP, rP), (0, jC.g)(CC, null, tl, {
          kind: "accessor",
          name: "applyDecalMapAfterDetailMap",
          static: !1,
          private: !1,
          access: {
            has: CC => "applyDecalMapAfterDetailMap" in CC,
            get: CC => CC.applyDecalMapAfterDetailMap,
            set: (CC, DC) => {
              CC.applyDecalMapAfterDetailMap = DC
            }
          },
          metadata: DC
        }, yP, iP), DC && Object.defineProperty(CC, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: DC
        })
      })(), CC.PBRMATERIAL_OPAQUE = nD.PBRMATERIAL_OPAQUE, CC.PBRMATERIAL_ALPHATEST = nD.PBRMATERIAL_ALPHATEST, CC.PBRMATERIAL_ALPHABLEND = nD.PBRMATERIAL_ALPHABLEND, CC.PBRMATERIAL_ALPHATESTANDBLEND = nD.PBRMATERIAL_ALPHATESTANDBLEND, CC.DEFAULT_AO_ON_ANALYTICAL_LIGHTS = nD.DEFAULT_AO_ON_ANALYTICAL_LIGHTS, CC
    })();
    const ta = "KHR_materials_diffuse_transmission";

    function Fa(CC, DC) {
      const lC = DC.subSurface;
      let oC = null;
      return lC.translucencyIntensityTexture ? oC = lC.translucencyIntensityTexture : lC.thicknessTexture && lC.useMaskFromThicknessTexture && (oC = lC.thicknessTexture), oC && !lC.useGltfStyleTextures ? (BC.c.Warn(`${CC}: Translucency intensity texture is not supported when useGltfStyleTextures = false. Ignoring for: ${DC.name}`, 1), null) : oC
    }
    class Ja {
      constructor(CC) {
        this.name = ta, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof qa && this._isExtensionEnabled(lC)) {
          const DC = Fa(CC, lC);
          return DC && oC.push(DC), lC.subSurface.translucencyColorTexture && oC.push(lC.subSurface.translucencyColorTexture), oC
        }
        return oC
      }
      _isExtensionEnabled(CC) {
        if (CC.unlit) return !1;
        const DC = CC.subSurface;
        return !!DC.isTranslucencyEnabled && (!CC.unlit && !DC.useAlbedoToTintTranslucency && DC.useGltfStyleTextures && 1 === DC.volumeIndexOfRefraction && 0 === DC.minimumThickness && 0 === DC.maximumThickness)
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((oC => {
          if (lC instanceof qa && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            const oC = lC.subSurface,
              aC = Fa(CC, lC),
              PC = 0 == oC.translucencyIntensity ? void 0 : oC.translucencyIntensity,
              AC = this._exporter._materialExporter.getTextureInfo(aC) ?? void 0,
              KC = !oC.translucencyColor || oC.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : oC.translucencyColor.OaC(),
              LC = this._exporter._materialExporter.getTextureInfo(oC.translucencyColorTexture) ?? void 0,
              vC = {
                diffuseTransmissionFactor: PC,
                diffuseTransmissionTexture: AC,
                diffuseTransmissionColorFactor: KC,
                diffuseTransmissionColorTexture: LC
              };
            (AC || LC) && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions = DC.extensions || {}, DC.extensions[ta] = vC
          }
          oC(DC)
        }))
      }
    }
    let Oa = !1;

    function Va() {
      Oa || (Oa = !0, eo.RegisterExtension(ta, (CC => new Ja(CC))))
    }
    Va();
    const Ha = "KHR_materials_dispersion";
    class Wa {
      constructor() {
        this.name = Ha, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(CC) {
        if (CC.unlit) return !1;
        const DC = CC.subSurface;
        return !(!DC.isRefractionEnabled && !DC.isDispersionEnabled)
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof qa && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            const CC = {
              dispersion: lC.subSurface.dispersion
            };
            DC.extensions = DC.extensions || {}, DC.extensions[Ha] = CC
          }
          CC(DC)
        }))
      }
    }
    let ma = !1;

    function fa() {
      ma || (ma = !0, eo.RegisterExtension(Ha, (() => new Wa)))
    }
    fa();
    const Ga = "KHR_materials_emissive_strength";
    class ga {
      constructor() {
        this.name = Ga, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAsync(CC, DC, lC) {
        return await new Promise((CC => {
          if (!(lC instanceof qa)) return CC(DC);
          const oC = lC.emissiveColor.scale(lC.emissiveIntensity),
            aC = Math.max(...oC.OaC());
          if (aC > 1) {
            DC.emissiveFactor = oC.scale(1 / aC).OaC(), this._wasUsed = !0;
            const CC = {
              emissiveStrength: aC
            };
            DC.extensions || (DC.extensions = {}), DC.extensions[Ga] = CC
          } else DC.emissiveFactor = oC.OaC();
          return CC(DC)
        }))
      }
    }
    let za = !1;

    function Ya() {
      za || (za = !0, eo.RegisterExtension(Ga, (() => new ga)))
    }
    Ya();
    const Na = "KHR_materials_ior";
    class pa {
      constructor() {
        this.name = Na, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      _isExtensionEnabled(CC) {
        return !CC.unlit && (CC instanceof ND ? 1.5 != CC.specularIor : CC instanceof qa && (void 0 != CC.indexOfRefraction && 1.5 != CC.indexOfRefraction))
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof qa && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            const CC = {
              ior: lC.indexOfRefraction
            };
            DC.extensions = DC.extensions || {}, DC.extensions[Na] = CC
          } else if (lC instanceof ND && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            const CC = {
              ior: lC.specularIor
            };
            DC.extensions = DC.extensions || {}, DC.extensions[Na] = CC
          }
          CC(DC)
        }))
      }
    }
    let CP = !1;

    function DP() {
      CP || (CP = !0, eo.RegisterExtension(Na, (() => new pa)))
    }
    DP();
    const lP = "KHR_materials_iridescence";
    class oP {
      constructor(CC) {
        this.name = lP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof nD) {
          if (lC.iridescence.isEnabled) return lC.iridescence.texture && oC.push(lC.iridescence.texture), lC.iridescence.thicknessTexture && lC.iridescence.thicknessTexture !== lC.iridescence.texture && oC.push(lC.iridescence.thicknessTexture), oC
        } else if (lC instanceof ND && lC.thinFilmWeight > 0) return lC.thinFilmWeightTexture && oC.push(lC.thinFilmWeightTexture), lC.thinFilmThicknessTexture && lC.thinFilmThicknessTexture !== lC.thinFilmWeightTexture && oC.push(lC.thinFilmThicknessTexture), oC;
        return []
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof nD) {
            if (!lC.iridescence.isEnabled) return void CC(DC);
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const oC = this._exporter._materialExporter.getTextureInfo(lC.iridescence.texture),
              aC = this._exporter._materialExporter.getTextureInfo(lC.iridescence.thicknessTexture),
              PC = {
                iridescenceFactor: lC.iridescence.intensity,
                iridescenceIor: lC.iridescence.indexOfRefraction,
                iridescenceThicknessMinimum: lC.iridescence.minimumThickness,
                iridescenceThicknessMaximum: lC.iridescence.maximumThickness,
                iridescenceTexture: oC ?? void 0,
                iridescenceThicknessTexture: aC ?? void 0
              };
            null === PC.iridescenceTexture && null === PC.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[lP] = PC
          } else if (lC instanceof ND) {
            if (lC.thinFilmWeight <= 0) return void CC(DC);
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const oC = this._exporter._materialExporter.getTextureInfo(lC.thinFilmWeightTexture),
              aC = this._exporter._materialExporter.getTextureInfo(lC.thinFilmThicknessTexture),
              PC = {
                iridescenceFactor: lC.thinFilmWeight,
                iridescenceIor: lC.thinFilmIor,
                iridescenceThicknessMinimum: 1e3 * lC.thinFilmThicknessMin,
                iridescenceThicknessMaximum: 1e3 * lC.thinFilmThickness,
                iridescenceTexture: oC ?? void 0,
                iridescenceThicknessTexture: aC ?? void 0
              };
            null === PC.iridescenceTexture && null === PC.iridescenceThicknessTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[lP] = PC
          }
          CC(DC)
        }))
      }
    }
    let aP = !1;

    function PP() {
      aP || (aP = !0, eo.RegisterExtension(lP, (CC => new oP(CC))))
    }
    PP();
    const AP = "KHR_materials_sheen";
    class KP {
      constructor(CC) {
        this.name = AP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        return lC instanceof qa && lC.sheen.isEnabled && lC.sheen.texture ? [lC.sheen.texture] : []
      }
      async postExportMaterialAsync(CC, DC, lC) {
        return await new Promise((CC => {
          if (lC instanceof qa) {
            if (!lC.sheen.isEnabled) return void CC(DC);
            this._wasUsed = !0, null == DC.extensions && (DC.extensions = {});
            const oC = {
              sheenColorFactor: lC.sheen.color.OaC(),
              sheenRoughnessFactor: lC.sheen.roughness ?? 0
            };
            null === oC.sheenColorTexture && null === oC.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(lC), lC.sheen.texture && (oC.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(lC.sheen.texture) ?? void 0), lC.sheen.textureRoughness && !lC.sheen.useRoughnessFromMainTexture ? oC.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(lC.sheen.textureRoughness) ?? void 0 : lC.sheen.texture && lC.sheen.useRoughnessFromMainTexture && (oC.sheenRoughnessTexture = this._exporter._materialExporter.getTextureInfo(lC.sheen.texture) ?? void 0), DC.extensions[AP] = oC
          }
          CC(DC)
        }))
      }
    }
    let LP = !1;

    function vP() {
      LP || (LP = !0, eo.RegisterExtension(AP, (CC => new KP(CC))))
    }
    vP();
    const bP = "KHR_materials_fuzz";

    function cP(CC, DC) {
      const lC = new ZC.c(DC.name, DC.YV());
      return lC._texture = CC, lC.coordinatesIndex = DC.coordinatesIndex, DC instanceof ZC.c && (lC.uOffset = DC.uOffset, lC.vOffset = DC.vOffset, lC.uScale = DC.uScale, lC.vScale = DC.vScale, lC.wAng = DC.wAng), lC.wrapU = DC.wrapU, lC.wrapV = DC.wrapV, lC
    }
    class hP {
      constructor(CC) {
        this.name = bP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = CC
      }
      dispose() {
        for (const CC of Object.keys(this._mergedTexturesMap)) {
          this._mergedTexturesMap[CC].dispose()
        }
        this._mergedTexturesMap = {};
        for (const CC of Object.keys(this._cachedInternalTexturesMap)) {
          this._cachedInternalTexturesMap[CC].dispose()
        }
        this._cachedInternalTexturesMap = {}
      }
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        if (lC instanceof ND) {
          const CC = [];
          if (lC.fuzzWeight > 0) {
            lC.fuzzWeightTexture && CC.push(lC.fuzzWeightTexture);
            let DC = !1;
            if (lC.fuzzRoughnessTexture && (lC._useFuzzRoughnessFromTextureAlpha ? CC.push(lC.fuzzRoughnessTexture) : DC = !0), lC.fuzzColorTexture && !DC && CC.push(lC.fuzzColorTexture), DC) {
              const DC = function(CC) {
                const DC = CC.fuzzColorTexture,
                  lC = DC && DC.getInternalTexture() ? DC.getInternalTexture().uniqueId : "NoFuzzColor",
                  oC = CC.fuzzRoughnessTexture;
                return `FuzzColor_${lC}_FuzzRoughness_${oC&&oC.getInternalTexture()?oC.getInternalTexture().uniqueId:"NoFuzzRoughness"}`
              }(lC);
              if (!this._cachedInternalTexturesMap[DC]) {
                const CC = await async function(CC) {
                  const DC = CC.YV(),
                    lC = CC.fuzzColorTexture,
                    oC = CC.fuzzRoughnessTexture;
                  return lC || oC ? (await Al("FuzzTexture", vl(lC ? Kl(lC, 0) : Ll(1), lC ? Kl(lC, 1) : Ll(1), lC ? Kl(lC, 2) : Ll(1), oC ? Kl(oC, CC._useFuzzRoughnessFromTextureAlpha ? 3 : 0) : Ll(1)), DC)).getInternalTexture() : null
                }(lC);
                CC && (this._cachedInternalTexturesMap[DC] = CC)
              }
              this._cachedInternalTexturesMap[DC] && (lC.fuzzColorTexture && (this._mergedTexturesMap[lC.fuzzColorTexture.uniqueId] = cP(this._cachedInternalTexturesMap[DC], lC.fuzzColorTexture), CC.push(this._mergedTexturesMap[lC.fuzzColorTexture.uniqueId])), lC.fuzzRoughnessTexture && (this._mergedTexturesMap[lC.fuzzRoughnessTexture.uniqueId] = cP(this._cachedInternalTexturesMap[DC], lC.fuzzRoughnessTexture), CC.push(this._mergedTexturesMap[lC.fuzzRoughnessTexture.uniqueId])))
            }
          }
          return CC
        }
        return []
      }
      async postExportMaterialAsync(CC, DC, lC) {
        return await new Promise((CC => {
          if (lC instanceof ND) {
            if (0 == lC.fuzzWeight) return void CC(DC);
            this._wasUsed = !0, null == DC.extensions && (DC.extensions = {});
            const oC = {
              fuzzFactor: lC.fuzzWeight,
              fuzzColorFactor: lC.fuzzColor.OaC(),
              fuzzRoughnessFactor: lC.fuzzRoughness
            };
            let aC, PC;
            lC.fuzzWeightTexture && (oC.fuzzTexture = this._exporter._materialExporter.getTextureInfo(lC.fuzzWeightTexture) ?? void 0), lC.fuzzColorTexture && (aC = this._mergedTexturesMap[lC.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[lC.fuzzColorTexture.uniqueId] : lC.fuzzColorTexture, oC.fuzzColorTexture = this._exporter._materialExporter.getTextureInfo(aC) ?? void 0), lC.fuzzRoughnessTexture && (PC = this._mergedTexturesMap[lC.fuzzRoughnessTexture.uniqueId] ? this._mergedTexturesMap[lC.fuzzRoughnessTexture.uniqueId] : lC.fuzzRoughnessTexture, oC.fuzzRoughnessTexture = this._exporter._materialExporter.getTextureInfo(PC) ?? void 0), null === oC.fuzzColorTexture && null === oC.fuzzRoughnessTexture || this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[bP] = oC
          }
          CC(DC)
        }))
      }
    }
    let kP = !1;

    function QP() {
      kP || (kP = !0, eo.RegisterExtension(bP, (CC => new hP(CC))))
    }
    QP();
    const rP = "KHR_materials_specular";
    class yP {
      constructor(CC) {
        this.name = rP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        return lC instanceof qa && this._isExtensionEnabled(lC) ? (lC.metallicReflectanceTexture && oC.push(lC.metallicReflectanceTexture), lC.reflectanceTexture && oC.push(lC.reflectanceTexture), oC) : oC
      }
      _isExtensionEnabled(CC) {
        return !CC.unlit && (void 0 != CC.metallicF0Factor && 1 != CC.metallicF0Factor || void 0 != CC.metallicReflectanceColor && !CC.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(CC))
      }
      _hasTexturesExtension(CC) {
        return null != CC.metallicReflectanceTexture || null != CC.reflectanceTexture
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          var oC;
          if (lC instanceof qa && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0, DC.extensions = DC.extensions || {};
            const CC = this._exporter._materialExporter.getTextureInfo(lC.metallicReflectanceTexture) ?? void 0,
              oC = this._exporter._materialExporter.getTextureInfo(lC.reflectanceTexture) ?? void 0,
              aC = {
                specularFactor: 1 == lC.metallicF0Factor ? void 0 : lC.metallicF0Factor,
                specularTexture: CC,
                specularColorFactor: lC.metallicReflectanceColor.equalsFloats(1, 1, 1) ? void 0 : lC.metallicReflectanceColor.OaC(),
                specularColorTexture: oC
              };
            this._hasTexturesExtension(lC) && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[rP] = aC
          } else if (lC instanceof ND) {
            DC.extensions = DC.extensions || {};
            const aC = this._exporter._materialExporter.getTextureInfo(lC.specularWeightTexture) ?? void 0,
              PC = this._exporter._materialExporter.getTextureInfo(lC.specularColorTexture) ?? void 0,
              AC = 1 == lC.specularWeight ? void 0 : lC.specularWeight,
              KC = lC.specularColor.equalsFloats(1, 1, 1) ? void 0 : lC.specularColor.OaC();
            if (!PC && !aC && void 0 === AC && void 0 === KC) return CC(DC);
            this._wasUsed = !0;
            const LC = {
                specularEdgeColorEnabled: !0
              },
              vC = {
                specularFactor: AC,
                specularTexture: aC,
                specularColorFactor: KC,
                specularColorTexture: PC,
                extensions: {}
              };
            vC.extensions.EXT_materials_specular_edge_color = LC, (oC = this._exporter._glTF).extensionsUsed || (oC.extensionsUsed = []), -1 === this._exporter._glTF.extensionsUsed.indexOf("EXT_materials_specular_edge_color") && this._exporter._glTF.extensionsUsed.push("EXT_materials_specular_edge_color"), (aC || PC) && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[rP] = vC
          }
          CC(DC)
        }))
      }
    }
    let iP = !1;

    function XP() {
      iP || (iP = !0, eo.RegisterExtension(rP, (CC => new yP(CC))))
    }
    XP();
    const RP = "KHR_materials_transmission";
    class EP {
      constructor(CC) {
        this.name = RP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof qa) {
          if (this._isExtensionEnabled(lC)) return lC.subSurface.refractionIntensityTexture && lC.subSurface.useGltfStyleTextures && oC.push(lC.subSurface.refractionIntensityTexture), oC
        } else lC instanceof ND && (lC.transmissionWeight > 0 && lC.transmissionWeightTexture && (oC.push(lC.transmissionWeightTexture), lC.transmissionColorTexture && oC.push(lC.transmissionColorTexture)), lC.subsurfaceWeight > 0 && lC.subsurfaceWeightTexture && oC.push(lC.subsurfaceWeightTexture));
        return oC
      }
      _isExtensionEnabled(CC) {
        if (CC instanceof ND && !CC.unlit) return CC.transmissionWeight > 0 || CC.subsurfaceWeight > 0;
        if (CC instanceof qa && !CC.unlit) {
          const DC = CC.subSurface;
          return DC.isRefractionEnabled && void 0 != DC.refractionIntensity && 0 != DC.refractionIntensity || null != DC.refractionIntensityTexture && DC.useGltfStyleTextures
        }
        return !1
      }
      async postExportMaterialAsync(CC, DC, lC) {
        if (!this._isExtensionEnabled(lC)) return DC;
        if (lC instanceof qa) {
          this._wasUsed = !0;
          const oC = lC.subSurface,
            aC = {
              transmissionFactor: 0 === oC.refractionIntensity ? void 0 : oC.refractionIntensity
            };
          if (oC.refractionIntensityTexture)
            if (oC.useGltfStyleTextures) {
              this._exporter._materialNeedsUVsSet.add(lC);
              const CC = this._exporter._materialExporter.getTextureInfo(oC.refractionIntensityTexture);
              CC && (aC.transmissionTexture = CC)
            } else BC.c.Warn(`${CC}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
          DC.extensions || (DC.extensions = {}), DC.extensions[RP] = aC
        } else if (lC instanceof ND) {
          this._wasUsed = !0;
          const CC = {
            transmissionFactor: (1 - lC.transmissionWeight) * lC.subsurfaceWeight + lC.transmissionWeight
          };
          if (lC.transmissionWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(lC);
            const DC = this._exporter._materialExporter.getTextureInfo(lC.transmissionWeightTexture);
            DC && (CC.transmissionTexture = DC)
          } else if (lC.subsurfaceWeightTexture) {
            this._exporter._materialNeedsUVsSet.add(lC);
            const DC = this._exporter._materialExporter.getTextureInfo(lC.subsurfaceWeightTexture);
            DC && (CC.transmissionTexture = DC)
          }
          if (0 == lC.transmissionDepth && (!lC.transmissionColor.equals(mC.e.White()) || lC.transmissionColorTexture) && DC.pbrMetallicRoughness && (DC.pbrMetallicRoughness.baseColorFactor || (DC.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), DC.pbrMetallicRoughness.baseColorFactor[0] *= lC.transmissionColor.r, DC.pbrMetallicRoughness.baseColorFactor[1] *= lC.transmissionColor.g, DC.pbrMetallicRoughness.baseColorFactor[2] *= lC.transmissionColor.b, lC.transmissionColorTexture && !DC.pbrMetallicRoughness.baseColorTexture)) {
            const CC = this._exporter._materialExporter.getTextureInfo(lC.transmissionColorTexture);
            CC && (DC.pbrMetallicRoughness.baseColorTexture = CC, this._exporter._materialNeedsUVsSet.add(lC))
          }
          DC.extensions || (DC.extensions = {}), DC.extensions[RP] = CC
        }
        return DC
      }
    }
    let xP = !1;

    function nP() {
      xP || (xP = !0, eo.RegisterExtension(RP, (CC => new EP(CC))))
    }
    nP();
    var wP = lC(42814);
    const uP = "KHR_materials_unlit";
    class jP {
      constructor() {
        this.name = uP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      get wasUsed() {
        return this._wasUsed
      }
      dispose() {}
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          let oC = !1;
          lC instanceof qa ? oC = lC.unlit : lC instanceof wP.f && (oC = lC.disableLighting), oC && (this._wasUsed = !0, null == DC.extensions && (DC.extensions = {}), DC.extensions[uP] = {}), CC(DC)
        }))
      }
    }
    let SP = !1;

    function BP() {
      SP || (SP = !0, eo.RegisterExtension(uP, (() => new jP)))
    }
    BP();
    const sP = "KHR_materials_volume";
    class ZP {
      constructor(CC) {
        this.name = sP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof qa) {
          if (this._isExtensionEnabled(lC)) return lC.subSurface.thicknessTexture && oC.push(lC.subSurface.thicknessTexture), oC
        } else lC instanceof ND && (lC.transmissionWeight > 0 || lC.subsurfaceWeight > 0) && lC.geometryThicknessTexture && oC.push(lC.geometryThicknessTexture);
        return oC
      }
      _isExtensionEnabled(CC) {
        if (CC.unlit) return !1;
        const DC = CC.subSurface;
        return !(!DC.isRefractionEnabled && !DC.isTranslucencyEnabled) && (void 0 != DC.maximumThickness && 0 != DC.maximumThickness || void 0 != DC.tintColorAtDistance && DC.tintColorAtDistance != Number.POSITIVE_INFINITY || void 0 != DC.tintColor && DC.tintColor != mC.e.White() || this._hasTexturesExtension(CC))
      }
      _hasTexturesExtension(CC) {
        return null != CC.subSurface.thicknessTexture
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof qa && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            const CC = lC.subSurface,
              oC = {
                thicknessFactor: 0 == CC.maximumThickness ? void 0 : CC.maximumThickness,
                thicknessTexture: this._exporter._materialExporter.getTextureInfo(CC.thicknessTexture) ?? void 0,
                attenuationDistance: CC.tintColorAtDistance == Number.POSITIVE_INFINITY ? void 0 : CC.tintColorAtDistance,
                attenuationColor: CC.tintColor.equalsFloats(1, 1, 1) ? void 0 : CC.tintColor.OaC()
              };
            this._hasTexturesExtension(lC) && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions = DC.extensions || {}, DC.extensions[sP] = oC
          } else if (lC instanceof ND) {
            const CC = lC.transmissionWeight > 0 && !lC.geometryThinWalled,
              oC = lC.subsurfaceWeight > 0 && !lC.geometryThinWalled;
            if (CC || oC) {
              this._wasUsed = !0;
              const aC = lC.geometryThickness,
                PC = this._exporter._materialExporter.getTextureInfo(lC.geometryThicknessTexture) ?? void 0;
              let AC;
              PC && this._exporter._materialNeedsUVsSet.add(lC);
              const KC = mC.e.White().OaC();
              if (CC && lC.transmissionDepth > 0) {
                const CC = 1 / lC.transmissionDepth;
                let DC = new tC.k(-Math.log(lC.transmissionColor.r) * CC, -Math.log(lC.transmissionColor.g) * CC, -Math.log(lC.transmissionColor.b) * CC);
                const oC = new tC.k(lC.transmissionScatter.r * CC, lC.transmissionScatter.g * CC, lC.transmissionScatter.b * CC),
                  aC = DC.subtract(oC),
                  PC = Math.min(aC.x, aC.y, aC.z);
                PC < 0 && (aC.x = aC.x - PC, aC.y = aC.y - PC, aC.z = aC.z - PC), DC = aC.add(oC);
                AC = 1 / Math.max(DC.x, DC.y, DC.z), KC[0] = Math.exp(-DC.x * AC), KC[1] = Math.exp(-DC.y * AC), KC[2] = Math.exp(-DC.z * AC)
              } else AC = Number.MAX_VALUE, KC[0] = 1, KC[1] = 1, KC[2] = 1;
              let LC = 1;
              const vC = mC.e.White().OaC();
              if (oC) {
                const CC = lC.subsurfaceRadius,
                  DC = lC.subsurfaceRadiusScale,
                  oC = new tC.k(DC.r, DC.g, DC.b).multiplyByFloats(CC, CC, CC),
                  aC = new tC.k(1 / Math.max(oC.x, 1e-6), 1 / Math.max(oC.y, 1e-6), 1 / Math.max(oC.z, 1e-6));
                LC = 1 / Math.max(aC.x, aC.y, aC.z), vC[0] = Math.exp(-aC.x * LC), vC[1] = Math.exp(-aC.y * LC), vC[2] = Math.exp(-aC.z * LC)
              }
              const bC = (1 - lC.transmissionWeight) * lC.subsurfaceWeight,
                cC = bC + lC.transmissionWeight,
                hC = 1 / Math.max(cC, 1e-6),
                kC = lC.transmissionWeight * hC,
                QC = bC * hC,
                rC = KC.map(((CC, DC) => CC * kC + vC[DC] * QC)),
                yC = {
                  thicknessFactor: aC,
                  thicknessTexture: PC,
                  attenuationDistance: AC * kC + LC * QC,
                  attenuationColor: rC
                };
              DC.extensions = DC.extensions || {}, DC.extensions[sP] = yC
            }
          }
          CC(DC)
        }))
      }
    }
    let UP = !1;

    function TP() {
      UP || (UP = !0, eo.RegisterExtension(sP, (CC => new ZP(CC))))
    }
    TP();
    const dP = "KHR_materials_volume_scatter";
    class MP {
      constructor(CC) {
        this.name = dP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        return lC instanceof ND && (lC.transmissionWeight > 0 && lC.transmissionScatterTexture && oC.push(lC.transmissionScatterTexture), lC.subsurfaceWeight > 0 && lC.subsurfaceColorTexture && oC.push(lC.subsurfaceColorTexture)), oC
      }
      _isExtensionEnabled(CC) {
        if (CC.unlit) return !1;
        const DC = CC.transmissionWeight > 0 && !CC.geometryThinWalled && CC.transmissionDepth > 0 && !CC.transmissionScatter.equals(mC.e.Black()),
          lC = CC.subsurfaceWeight > 0 && !CC.geometryThinWalled;
        return !(!DC && !lC)
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          if (lC instanceof ND && this._isExtensionEnabled(lC)) {
            this._wasUsed = !0;
            let CC = tC.k.Zero(),
              oC = 0;
            if (lC.transmissionWeight > 0) {
              CC = function(CC) {
                const DC = new tC.k(Math.sqrt(1 - CC.x), Math.sqrt(1 - CC.y), Math.sqrt(1 - CC.z)),
                  lC = new tC.k(1, 1, 1),
                  oC = lC.subtract(DC),
                  aC = lC.subtract(new tC.k(.139, .139, .139).multiplyInPlace(DC)),
                  PC = lC.add(new tC.k(1.17, 1.17, 1.17).multiplyInPlace(DC));
                return oC.multiplyInPlace(aC).divideInPlace(PC)
              }(new tC.k(lC.transmissionScatter.r, lC.transmissionScatter.g, lC.transmissionScatter.b)), oC = lC.transmissionScatterAnisotropy
            }
            const aC = tC.k.Zero();
            let PC = 0;
            lC.subsurfaceWeight > 0 && (aC.set(lC.subsurfaceColor.r, lC.subsurfaceColor.g, lC.subsurfaceColor.b), PC = lC.subsurfaceScatterAnisotropy);
            const AC = (1 - lC.transmissionWeight) * lC.subsurfaceWeight,
              KC = AC + lC.transmissionWeight,
              LC = 1 / Math.max(KC, 1e-6),
              vC = lC.transmissionWeight * LC,
              bC = AC * LC,
              cC = {
                multiscatterColorFactor: CC.multiplyByFloats(vC, vC, vC).addInPlace(aC.multiplyByFloats(bC, bC, bC)).OaC(),
                scatterAnisotropy: oC * vC + PC * bC
              };
            if (lC.subsurfaceWeight > 0 && lC.subsurfaceColorTexture) {
              this._exporter._materialNeedsUVsSet.add(lC);
              const CC = this._exporter._materialExporter.getTextureInfo(lC.subsurfaceColorTexture);
              CC && (cC.multiscatterColorTexture = CC)
            } else if (lC.transmissionWeight > 0 && lC.transmissionScatterTexture) {
              this._exporter._materialNeedsUVsSet.add(lC);
              const CC = this._exporter._materialExporter.getTextureInfo(lC.transmissionScatterTexture);
              CC && (cC.multiscatterColorTexture = CC)
            }
            DC.extensions = DC.extensions || {}, DC.extensions[dP] = cC
          }
          CC(DC)
        }))
      }
    }
    let IP = !1;

    function eP() {
      IP || (IP = !0, eo.RegisterExtension(dP, (CC => new MP(CC)), 101))
    }
    eP();
    const qP = "KHR_materials_diffuse_roughness";
    class tP {
      constructor(CC) {
        this.name = qP, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      async postExportMaterialAdditionalTexturesAsync(CC, DC, lC) {
        const oC = [];
        if (lC instanceof nD) {
          if (lC._baseDiffuseRoughness) return lC._baseDiffuseRoughnessTexture && oC.push(lC._baseDiffuseRoughnessTexture), oC
        } else if (lC instanceof ND && lC.baseDiffuseRoughness) return lC.baseDiffuseRoughnessTexture && oC.push(lC.baseDiffuseRoughnessTexture), oC;
        return []
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          let oC = null,
            aC = null;
          if (lC instanceof nD ? (oC = lC._baseDiffuseRoughness, aC = lC._baseDiffuseRoughnessTexture) : lC instanceof ND && (oC = lC.baseDiffuseRoughness, aC = lC.baseDiffuseRoughnessTexture), !oC) return void CC(DC);
          this._wasUsed = !0, DC.extensions = DC.extensions || {};
          const PC = {
            diffuseRoughnessFactor: oC,
            diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(aC) ?? void 0
          };
          null !== PC.diffuseRoughnessTexture && this._exporter._materialNeedsUVsSet.add(lC), DC.extensions[qP] = PC, CC(DC)
        }))
      }
    }
    let FP = !1;

    function JP() {
      FP || (FP = !0, eo.RegisterExtension(qP, (CC => new tP(CC))))
    }
    JP();
    const OP = "KHR_materials_openpbr";
    class VP {
      constructor() {
        this.name = OP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportMaterialAsync(CC, DC, lC) {
        return new Promise((CC => {
          lC instanceof ND && (this._wasUsed = !0, DC.extensions = DC.extensions || {}, DC.extensions[OP] = {}), CC(DC)
        }))
      }
    }
    let HP = !1;

    function WP() {
      HP || (HP = !0, eo.RegisterExtension(OP, (() => new VP)))
    }
    WP();
    const mP = "KHR_texture_transform";
    class fP {
      constructor() {
        this.name = mP, this.enabled = !0, this.required = !1, this._wasUsed = !1
      }
      dispose() {}
      get wasUsed() {
        return this._wasUsed
      }
      postExportTexture(CC, DC, lC) {
        if (lC.YV() || uD.j.Warn(`${CC}: "scene" is not defined for Babylon texture ${lC.name}!`), (0 !== lC.uAng || 0 !== lC.vAng) && (uD.j.Warn(`${CC}: Texture ${lC.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== lC.uRotationCenter || 0 !== lC.vRotationCenter)) return;
        const oC = {};
        let aC = !1;
        if (0 === lC.uOffset && 0 === lC.vOffset || (oC.offset = [lC.uOffset, lC.vOffset], aC = !0), 1 === lC.uScale && 1 === lC.vScale || (oC.scale = [lC.uScale, lC.vScale], aC = !0), 0 !== lC.wAng) {
          if (0 !== lC.uRotationCenter || 0 !== lC.vRotationCenter) {
            if (lC.homogeneousRotationInUVTransform && lC.uScale !== lC.vScale) return void uD.j.Warn(`${CC}: Texture ${lC.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${mP}.`);
            uD.j.Warn(`${CC}: Texture ${lC.name} with non-origin rotation center will be exported using an adjusted offset with ${mP}.`), oC.offset = function(CC) {
              const {
                uOffset: DC,
                vOffset: lC,
                uRotationCenter: oC,
                vRotationCenter: aC,
                uScale: PC,
                vScale: AC,
                wAng: KC
              } = CC, LC = Math.cos(KC), vC = Math.sin(KC), bC = oC * PC, cC = aC * AC;
              return [DC + (bC * (1 - LC) + cC * vC), lC + (cC * (1 - LC) - bC * vC)]
            }(lC)
          }
          oC.rotation = -lC.wAng, aC = !0
        }
        0 !== lC.coordinatesIndex && (oC.texCoord = lC.coordinatesIndex, aC = !0), aC && (this._wasUsed = !0, DC.extensions || (DC.extensions = {}), DC.extensions[mP] = oC)
      }
    }
    let GP = !1;

    function gP() {
      GP || (GP = !0, eo.RegisterExtension(mP, (() => new fP)))
    }
    gP();
    var zP = lC(42585);
    const YP = "KHR_texture_basisu";
    class NP {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(CC) {
        this.name = YP, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      postExportTexture(CC, DC) {
        const lC = this._exporter._textures[DC.index],
          oC = lC.source;
        if (void 0 === oC) return;
        const aC = this._exporter._images[oC];
        "image/ktx2" === (aC.mimeType || (0, zP.i)(aC.uri)) && (lC.source = void 0, lC.extensions || (lC.extensions = {}), lC.extensions[YP] = {
          source: oC
        }, this._wasUsed = !0)
      }
    }
    let pP = !1;

    function CA() {
      pP || (pP = !0, eo.RegisterExtension(YP, (CC => new NP(CC))))
    }
    CA();
    const DA = "EXT_texture_webp";
    class lA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(CC) {
        this.name = DA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      postExportTexture(CC, DC) {
        const lC = this._exporter._textures[DC.index],
          oC = lC.source;
        if (void 0 === oC) return;
        const aC = this._exporter._images[oC];
        "image/webp" === (aC.mimeType || (0, zP.i)(aC.uri)) && (lC.source = void 0, lC.extensions || (lC.extensions = {}), lC.extensions[DA] = {
          source: oC
        }, this._wasUsed = !0)
      }
    }
    let oA = !1;

    function aA() {
      oA || (oA = !0, eo.RegisterExtension(DA, (CC => new lA(CC))))
    }
    aA();
    const PA = "EXT_texture_avif";
    class AA {
      get wasUsed() {
        return this._wasUsed
      }
      constructor(CC) {
        this.name = PA, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = CC
      }
      dispose() {}
      postExportTexture(CC, DC) {
        const lC = this._exporter._textures[DC.index],
          oC = lC.source;
        if (void 0 === oC) return;
        const aC = this._exporter._images[oC];
        "image/avif" === (aC.mimeType || (0, zP.i)(aC.uri)) && (lC.source = void 0, lC.extensions || (lC.extensions = {}), lC.extensions[PA] = {
          source: oC
        }, this._wasUsed = !0)
      }
    }
    let KA = !1;

    function LA() {
      KA || (KA = !0, eo.RegisterExtension(PA, (CC => new AA(CC))))
    }
    LA();
    class vA {
      static CreateSTL(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
          aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          PC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        const vC = function(CC, DC, lC) {
            const aC = [3 * CC[lC], 3 * CC[lC + 1], 3 * CC[lC + 2]],
              PC = [new oC.tQ(DC[aC[0]], DC[aC[0] + 2], DC[aC[0] + 1]), new oC.tQ(DC[aC[1]], DC[aC[1] + 2], DC[aC[1] + 1]), new oC.tQ(DC[aC[2]], DC[aC[2] + 2], DC[aC[2] + 1])],
              AC = PC[0].subtract(PC[1]),
              KC = PC[2].subtract(PC[1]);
            return {
              v: PC,
              n: oC.tQ.Cross(KC, AC).normalize()
            }
          },
          cC = function(CC, DC, lC, oC) {
            return DC = hC(CC, DC, lC.x, oC), DC = hC(CC, DC, lC.y, oC), hC(CC, DC, lC.z, oC)
          },
          hC = function(CC, DC, lC, oC) {
            return CC.setFloat32(DC, lC, oC), DC + 4
          },
          QC = function(CC) {
            if (KC) {
              let DC = CC;
              CC instanceof kC.b && (DC = CC.xLC);
              const lC = DC.getVerticesData(bC.d.PositionKind, !0, !0);
              if (!lC) return [];
              const aC = oC.tQ.Zero();
              let PC;
              for (PC = 0; PC < lC.length; PC += 3) oC.tQ.TransformCoordinatesFromFloatsToRef(lC[PC], lC[PC + 1], lC[PC + 2], CC.computeWorldMatrix(!0), aC).toArray(lC, PC);
              return lC
            }
            return CC.getVerticesData(bC.d.PositionKind) || []
          };
        KC && (AC = !0);
        let rC = "",
          yC = 0,
          iC = 0;
        if (aC) {
          for (let lC = 0; lC < CC.length; lC++) {
            const DC = CC[lC].VaC();
            yC += DC ? DC.length / 3 : 0
          }
          const DC = new ArrayBuffer(84 + 50 * yC);
          rC = new DataView(DC), iC += 80, rC.setUint32(iC, yC, PC), iC += 4
        } else LC || (rC = "solid stlmesh\r\n");
        for (let oC = 0; oC < CC.length; oC++) {
          const DC = CC[oC];
          !aC && LC && (rC += "solid " + DC.name + "\r\n"), !AC && DC instanceof bo.c && DC.bakeCurrentTransformIntoVertices();
          const lC = QC(DC),
            KC = DC.VaC() || [];
          for (let CC = 0; CC < KC.length; CC += 3) {
            const DC = vC(KC, lC, CC);
            aC ? (iC = cC(rC, iC, DC.n, PC), iC = cC(rC, iC, DC.v[0], PC), iC = cC(rC, iC, DC.v[1], PC), iC = cC(rC, iC, DC.v[2], PC), iC += 2) : (rC += "\tfacet normal " + DC.n.x + " " + DC.n.y + " " + DC.n.z + "\r\n", rC += "\t\touter loop\r\n", rC += "\t\t\tvertex " + DC.v[0].x + " " + DC.v[0].y + " " + DC.v[0].z + "\r\n", rC += "\t\t\tvertex " + DC.v[1].x + " " + DC.v[1].y + " " + DC.v[1].z + "\r\n", rC += "\t\t\tvertex " + DC.v[2].x + " " + DC.v[2].y + " " + DC.v[2].z + "\r\n", rC += "\t\tendloop\r\n", rC += "\tendfacet\r\n")
          }!aC && LC && (rC += "endsolid " + name + "\r\n")
        }
        if (aC || LC || (rC += "endsolid stlmesh"), DC) {
          const CC = document.createElement("a"),
            DC = new Blob([rC], {
              type: "application/octet-stream"
            });
          CC.href = window.URL.createObjectURL(DC), CC.download = lC + ".stl", CC.click()
        }
        return rC
      }
    }

    function bA(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
        oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const aC = [];
      for (let PC = 0; PC < CC.length / lC; PC++) {
        const AC = CC[PC * lC] * (oC ? -1 : 1),
          KC = CC[PC * lC + 1],
          LC = CC[PC * lC + 2];
        aC.push(`(${AC.toPrecision(DC.precision)}, ${KC.toPrecision(DC.precision)}, ${LC.toPrecision(DC.precision)})`)
      }
      return aC.join(", ")
    }

    function cA(CC, DC) {
      const lC = [];
      for (let oC = 0; oC < CC.length / 2; oC++) {
        const aC = CC[2 * oC],
          PC = CC[2 * oC + 1];
        lC.push(`(${aC.toPrecision(DC.precision)}, ${(1-PC).toPrecision(DC.precision)})`)
      }
      return lC.join(", ")
    }

    function hA(CC, DC, lC, oC) {
      const aC = CC.getVerticesData(bC.d.PositionKind),
        PC = CC.getVerticesData(bC.d.NormalKind);
      if (aC && PC) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${lC}"\n\t\tint[] faceVertexCounts = [${function(CC){const DC=CC.VaC()?.length?CC.getTotalIndices():CC.getTotalVertices();return Array(DC/3).fill(3).join(", ")}(CC)}]\n\t\tint[] faceVertexIndices = [${function(CC){const DC=CC.VaC(),lC=DC?.length??CC.getTotalVertices(),oC=[];if(null!==DC)for(let aC=0;aC<lC;aC++)oC.push(DC[aC]);else for(let aC=0;aC<lC;aC++)oC.push(aC);return oC.join(", ")}(CC)}]\n\t\tnormal3f[] normals = [${bA(PC,DC,void 0,oC)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)\n\t\tpoint3f[] points = [${bA(aC,DC,void 0,oC)}]\n        ${function(CC,DC){let lC="";for(let aC=0;aC<4;aC++){const oC=aC>0?aC:"",PC=CC.getVerticesData(bC.d.UVKind+(oC?oC+1:""));PC&&(lC+=`\n\t\ttexCoord2f[] primvars:st${oC} = [${cA(PC,DC)}] (\n\t\t\tinterpolation = "vertex"\n\t\t)`)}const oC=CC.getVerticesData(bC.d.ColorKind);return oC&&(lC+=`\
      n\ tcolor3f[] primvars: displayColor = [$ {
        bA(oC, DC, oC.length / CC.getTotalVertices())
      }](\n\ t\ tinterpolation = "vertex"\
        n\ t\ t)`),lC}(CC,DC)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
    }

    function kA(CC, DC, lC, oC) {
      return `\n        def "Geometry"\n        {\n        ${hA(CC,DC,lC,oC)}\n        }\n        `
    }

    function QA(CC) {
      let DC = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      return DC += CC, fflate.strToU8(DC)
    }

    function rA(CC) {
      const DC = CC.m;
      return `( ${yA(DC,0)}, ${yA(DC,4)}, ${yA(DC,8)}, ${yA(DC,12)} )`
    }

    function yA(CC, DC) {
      return `(${CC[DC+0]}, ${CC[DC+1]}, ${CC[DC+2]}, ${CC[DC+3]})`
    }

    function iA(CC, DC) {
      const lC = "Object_" + CC.uniqueId,
        oC = rA(DC);
      return `def Xform "${lC}" (\n\tprepend references = @./geometries/Geometry_${CC.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${oC}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    rel material:binding = </Root/Materials/Material_${CC.material.uniqueId}>\n}\n\n`
    }

    function XA(CC) {
      switch (CC) {
        case wC.b.TEXTURE_CLAMP_ADDRESSMODE:
          return "clamp";
        case wC.b.TEXTURE_MIRROR_ADDRESSMODE:
          return "mirror";
        case wC.b.TEXTURE_WRAP_ADDRESSMODE:
        default:
          return "repeat"
      }
    }

    function RA(CC) {
      return `(${CC.x}, ${CC.y})`
    }

    function EA(CC) {
      return `(${CC.r}, ${CC.g}, ${CC.b})`
    }

    function xA(CC) {
      return "image/jpeg" === CC || "image/png" === CC
    }

    function nA(CC, DC, lC, aC, PC, AC) {
      const KC = CC.getInternalTexture().uniqueId + "_" + CC.invertY,
        vC = CC.mimeType || (0, LC.c)(CC.getInternalTexture()?.url ?? ""),
        bC = xA(vC) ? vC : "image/png",
        cC = "image/jpeg" === bC ? "jpg" : "png";
      PC[KC] = {
        texture: CC,
        mimeType: bC,
        ext: cC
      };
      const hC = CC.coordinatesIndex > 0 ? "st" + CC.coordinatesIndex : "st",
        kC = new oC.Vector2(CC.uScale, CC.vScale),
        QC = new oC.Vector2(CC.uOffset, CC.vOffset),
        rC = CC.wAng,
        yC = Math.sin(rC),
        iC = Math.cos(rC);
      return QC.y = 1 - QC.y - kC.y, QC.x += yC * kC.x, QC.y += (1 - iC) * kC.y, `\n    def Shader "PrimvarReader_${lC}"\n    {\n        uniform token info:id = "UsdPrimvarReader_float2"\n        float2 inputs:fallback = (0.0, 0.0)\n        token inputs:varname = "${hC}"\n        float2 outputs:result\n    }\n\n    def Shader "Transform2d_${lC}"\n    {\n        uniform token info:id = "UsdTransform2d"\n        token inputs:in.connect = </Root/Materials/Material_${DC.uniqueId}/PrimvarReader_${lC}.outputs:result>\n        float inputs:rotation = ${(rC*(180/Math.PI)).toFixed(AC.precision)}\n        float2 inputs:scale = ${RA(kC)}\n        float2 inputs:translation = ${RA(QC)}\n        float2 outputs:result\n    }\n\n    def Shader "Texture_${CC.uniqueId}_${lC}"\n    {\n        uniform token info:id = "UsdUVTexture"\n        asset inputs:file = @textures/Texture_${KC}.${cC}@\n        float2 inputs:st.connect = </Root/Materials/Material_${DC.uniqueId}/Transform2d_${lC}.outputs:result>\n        ${aC?"float4 inputs:scale = "+function(CC){return`(${CC.r}, ${CC.g}, ${CC.b}, 1.0)`}(aC):""}\n        token inputs:sourceColorSpace = "${CC.gammaSpace?"sRGB":"raw"}"\n        token inputs:wrapS = "${XA(CC.wrapU)}"\n        token inputs:wrapT = "${XA(CC.wrapV)}"\n        float outputs:r\n        float outputs:g\n        float outputs:b\n        float3 outputs:rgb\n        ${DC.needAlphaBlending()||DC.needAlphaTesting()?"float outputs:a":""}\n    }`
    }

    function wA(CC, DC, lC) {
      const oC = "\t\t\t",
        aC = [],
        PC = [],
        {
          diffuseMap: AC,
          diffuse: KC,
          alphaCutOff: LC,
          emissiveMap: vC,
          emissive: bC,
          normalMap: cC,
          roughnessMap: hC,
          roughnessChannel: kC,
          roughness: QC,
          metalnessMap: rC,
          metalnessChannel: iC,
          metalness: XC,
          aoMap: RC,
          aoMapChannel: EC,
          aoMapIntensity: xC,
          alphaMap: nC,
          ior: wC,
          clearCoatEnabled: uC,
          clearCoat: jC,
          clearCoatMap: SC,
          clearCoatRoughness: BC,
          clearCoatRoughnessMap: sC
        } = function(CC) {
          const DC = {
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
          return CC instanceof Ao.StandardMaterial ? {
            ...DC,
            diffuseMap: CC.diffuseTexture,
            diffuse: CC.diffuseColor,
            alphaCutOff: CC.alphaCutOff,
            emissiveMap: CC.emissiveTexture,
            emissive: CC.emissiveColor,
            roughness: 1,
            alphaMap: CC.opacityTexture
          } : CC instanceof nD ? {
            ...DC,
            diffuseMap: CC._albedoTexture,
            diffuse: CC._albedoColor,
            alphaCutOff: CC._alphaCutOff,
            emissiveMap: CC._emissiveTexture,
            emissive: CC._emissiveColor,
            normalMap: CC._bumpTexture,
            roughnessMap: CC._metallicTexture,
            roughnessChannel: CC._useRoughnessFromMetallicTextureAlpha ? "a" : "g",
            roughness: CC._roughness ?? 1,
            metalnessMap: CC._metallicTexture,
            metalnessChannel: CC._useMetallnessFromMetallicTextureBlue ? "b" : "r",
            metalness: CC._metallic ?? 0,
            aoMap: CC._ambientTexture,
            aoMapChannel: CC._useAmbientInGrayScale ? "r" : "rgb",
            aoMapIntensity: CC._ambientTextureStrength,
            alphaMap: CC._opacityTexture,
            ior: CC.subSurface.indexOfRefraction,
            clearCoatEnabled: CC.clearCoat.isEnabled,
            clearCoat: CC.clearCoat.intensity,
            clearCoatMap: CC.clearCoat.texture,
            clearCoatRoughness: CC.clearCoat.roughness,
            clearCoatRoughnessMap: CC.clearCoat.useRoughnessFromMainTexture ? CC.clearCoat.texture : CC.clearCoat.textureRoughness
          } : DC
        }(CC);
      return null !== AC ? (aC.push(`${oC}color3f inputs:diffuseColor.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${AC.uniqueId}_diffuse.outputs:rgb>`), CC.needAlphaBlending() ? aC.push(`${oC}float inputs:opacity.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${AC.uniqueId}_diffuse.outputs:a>`) : CC.needAlphaTesting() && (aC.push(`${oC}float inputs:opacity.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${AC.uniqueId}_diffuse.outputs:a>`), aC.push(`${oC}float inputs:opacityThreshold = ${LC}`)), PC.push(nA(AC, CC, "diffuse", KC, DC, lC))) : aC.push(`${oC}color3f inputs:diffuseColor = ${EA(KC||yC.Color3.White())}`), null !== vC ? (aC.push(`${oC}color3f inputs:emissiveColor.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${vC.uniqueId}_emissive.outputs:rgb>`), PC.push(nA(vC, CC, "emissive", bC, DC, lC))) : bC && bC.toLuminance() > 0 && aC.push(`${oC}color3f inputs:emissiveColor = ${EA(bC)}`), null !== cC && (aC.push(`${oC}normal3f inputs:normal.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${cC.uniqueId}_normal.outputs:rgb>`), PC.push(nA(cC, CC, "normal", null, DC, lC))), null !== RC && (aC.push(`${oC}float inputs:occlusion.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${RC.uniqueId}_occlusion.outputs:${EC}>`), PC.push(nA(RC, CC, "occlusion", new yC.Color3(xC, xC, xC), DC, lC))), null !== hC ? (aC.push(`${oC}float inputs:roughness.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${hC.uniqueId}_roughness.outputs:${kC}>`), PC.push(nA(hC, CC, "roughness", new yC.Color3(QC, QC, QC), DC, lC))) : aC.push(`${oC}float inputs:roughness = ${QC}`), null !== rC ? (aC.push(`${oC}float inputs:metallic.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${rC.uniqueId}_metallic.outputs:${iC}>`), PC.push(nA(rC, CC, "metallic", new yC.Color3(XC, XC, XC), DC, lC))) : aC.push(`${oC}float inputs:metallic = ${XC}`), null !== nC ? (aC.push(`${oC}float inputs:opacity.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${nC.uniqueId}_opacity.outputs:r>`), aC.push(`${oC}float inputs:opacityThreshold = 0.0001`), PC.push(nA(nC, CC, "opacity", null, DC, lC))) : aC.push(`${oC}float inputs:opacity = ${CC.alpha}`), uC && (null !== SC ? (aC.push(`${oC}float inputs:clearcoat.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${SC.uniqueId}_clearcoat.outputs:r>`), PC.push(nA(SC, CC, "clearcoat", new yC.Color3(jC, jC, jC), DC, lC))) : aC.push(`${oC}float inputs:clearcoat = ${jC}`), null !== sC ? (aC.push(`${oC}float inputs:clearcoatRoughness.connect = </Root/Materials/Material_${CC.uniqueId}/Texture_${sC.uniqueId}_clearcoatRoughness.outputs:g>`), PC.push(nA(sC, CC, "clearcoatRoughness", new yC.Color3(BC, BC, BC), DC, lC))) : aC.push(`${oC}float inputs:clearcoatRoughness = ${BC}`)), aC.push(`${oC}float inputs:ior = ${wC}`), `\n\tdef Material "Material_${CC.uniqueId}"\n\t{\n\t\tdef Shader "PreviewSurface"\n\t\t{\n\t\t\tuniform token info:id = "UsdPreviewSurface"\n${aC.join("\n")}\n\t\t\tint inputs:useSpecularWorkflow = 0\n\t\t\ttoken outputs:surface\n\t\t}\n\n\t\ttoken outputs:surface.connect = </Root/Materials/Material_${CC.uniqueId}/PreviewSurface.outputs:surface>\n\n${PC.join("\n")}\n\n\t}\n`
    }

    function uA(CC) {
      CC.computeWorldMatrix(!0);
      const DC = CC.getWorldMatrix().clone(),
        lC = CC.YV().useRightHandedSystem;
      let oC = CC.material?._getEffectiveOrientation(CC) ?? CC.sideOrientation,
        AC = !lC,
        KC = CC.parent;
      for (; KC;) {
        if (Il(KC, lC) && null === KC.parent) {
          lC || (DC.multiplyToRef(KC.getWorldMatrix().invert(), DC), oC = oC === PC.b.ClockWiseSideOrientation ? PC.b.CounterClockWiseSideOrientation : PC.b.ClockWiseSideOrientation), AC = !1;
          break
        }
        KC = KC.parent
      }
      return DC.determinant() < 0 && aC.Tools.Warn(`Mesh ${CC.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
        matrix: DC,
        windingOrder: oC === PC.b.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
        convertToRightHanded: AC
      }
    }
    async function jA(CC, DC, lC) {
      const PC = {
        fflateUrl: "https://unpkg.com/fflate@0.8.2",
        includeAnchoringProperties: !0,
        anchoringType: "plane",
        planeAnchoringAlignment: "horizontal",
        modelFileName: "model.usda",
        precision: 5,
        exportCamera: !1,
        cameraSensorWidth: 35,
        ...DC
      };
      "undefined" === typeof fflate && await aC.Tools.LoadScriptAsync(PC.fflateUrl);
      const AC = {};
      AC[PC.modelFileName] = null;
      let KC = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
      KC += function(CC) {
        return `def Xform "Root"\n    {\n        def Scope "Scenes" (\n            kind = "sceneLibrary"\n        )\n        {\n            def Xform "Scene" (\n                customData = {\n                    bool preliminary_collidesWithEnvironment = 0\n                    string sceneName = "Scene"\n                }\n                sceneName = "Scene"\n            )\n            {${!0===CC.includeAnchoringProperties?`\n\t\ttoken preliminary:anchoring:type = "${CC.anchoringType}"\n\t\ttoken preliminary:planeAnchoring:alignment = "${CC.planeAnchoringAlignment}"`:""}\n            `
      }(PC);
      const LC = {};
      for (const oC of CC.meshes) {
        if (0 === oC.getTotalVertices()) continue;
        const CC = oC,
          DC = CC.geometry,
          vC = CC.material;
        if (!vC || !DC || lC && !lC(CC)) continue;
        if (-1 !== ["StandardMaterial", "PBRMaterial", "PBRMetallicRoughnessMaterial"].indexOf(vC.getClassName())) {
          const lC = "geometries/Geometry_" + DC.uniqueId + ".usda",
            {
              matrix: oC,
              windingOrder: aC,
              convertToRightHanded: bC
            } = uA(CC);
          if (!(lC in AC)) {
            const CC = kA(DC, PC, aC, bC);
            AC[lC] = QA(CC)
          }
          vC.uniqueId in LC || (LC[vC.uniqueId] = vC), KC += iA(CC, oC)
        } else aC.Tools.Warn("USDZExportAsync does not support this material type: " + vC.getClassName())
      }
      CC.activeCamera && PC.exportCamera && (KC += function(CC, DC) {
        const lC = "Camera_" + CC.uniqueId,
          aC = rA(oC.Matrix.RotationY(Math.PI).multiply(CC.getWorldMatrix()));
        if (CC.mode === wC.b.ORTHOGRAPHIC_CAMERA) return `def Camera "${lC}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aC}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${CC.minZ.toPrecision(DC.precision)}, ${CC.maxZ.toPrecision(DC.precision)})\n\t\t\tfloat horizontalAperture = ${(10*(Math.abs(CC.orthoLeft||1)+Math.abs(CC.orthoRight||1))).toPrecision(DC.precision)}\n\t\t\tfloat verticalAperture = ${(10*(Math.abs(CC.orthoTop||1)+Math.abs(CC.orthoBottom||1))).toPrecision(DC.precision)}\n\t\t\ttoken projection = "orthographic"\n\t\t}\n\t\n\t`;
        {
          const oC = CC.eQ().getAspectRatio(CC),
            PC = DC.cameraSensorWidth || 35;
          return `def Camera "${lC}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${aC}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${CC.minZ.toPrecision(DC.precision)}, ${CC.maxZ.toPrecision(DC.precision)})\n\t\t\tfloat focalLength = ${(PC/(2*Math.tan(.5*CC.fov))).toPrecision(DC.precision)}\n            token projection = "perspective"\n\t\t\tfloat horizontalAperture = ${(PC*oC).toPrecision(DC.precision)}\n\t\t\tfloat verticalAperture = ${(PC/oC).toPrecision(DC.precision)}            \n\t\t}\n\t\n\t`
        }
      }(CC.activeCamera, PC)), KC += "\n            }\n        }";
      const vC = {};
      KC += function(CC, DC, lC) {
        const oC = [];
        for (const aC in CC) {
          const PC = CC[aC];
          oC.push(wA(PC, DC, lC))
        }
        return `\n    def "Materials"\n{\n${oC.join("")}\n}\n\n`
      }(LC, vC, PC), KC += "\n    }", AC[PC.modelFileName] = fflate.strToU8(KC);
      for (const oC in vC) {
        const {
          texture: CC,
          ext: DC,
          mimeType: lC
        } = vC[oC], aC = await il(CC);
        if (aC && xA(aC.mimeType) && aC.mimeType === lC) AC[`textures/Texture_${oC}.${DC}`] = new Uint8Array(aC.data);
        else {
          const aC = CC.getSize(),
            PC = await (0, EC.h)(CC),
            KC = await uC.DumpTools.DumpDataAsync(aC.width, aC.height, PC, lC, void 0, !1, !0);
          AC[`textures/Texture_${oC}.${DC}`] = new Uint8Array(KC).slice()
        }
      }
      let bC = 0;
      for (const oC in AC) {
        const CC = AC[oC];
        if (!CC) continue;
        bC += 34 + oC.length;
        const DC = 63 & bC;
        if (4 !== DC) {
          const lC = new Uint8Array(64 - DC);
          AC[oC] = [CC, {
            extra: {
              12345: lC
            }
          }]
        }
        bC = CC.length
      }
      return fflate.zipSync(AC, {
        level: 0
      })
    }
    var SA = lC(43439);
    class BA {
      static Export(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (!CC || 0 === CC.bones.length) throw new Error("Invalid or empty skeleton provided");
        let oC = DC;
        DC && 0 !== DC.length || (oC = CC.animations.map((CC => CC.name)));
        let aC = null;
        for (const vC of oC) {
          const DC = CC.getAnimationRange(vC);
          DC && (aC = aC ? new SA.d("animation-range", Math.min(aC.from, DC.from), Math.max(aC.to, DC.to)) : DC)
        }
        if (!aC && (CC.animations.length > 0 && (aC = CC.getAnimationRange(CC.animations[0].name)), !aC)) throw new Error("No animation range found in skeleton");
        const PC = lC || 1 / (CC.animations[0]?.framePerSecond || 30),
          AC = this._BuildBoneHierarchy(CC, oC);
        let KC = 0;
        for (const vC of AC) vC.positionKeys.length > 0 && (KC = Math.max(KC, vC.positionKeys.length)), vC.rotationKeys.length > 0 && (KC = Math.max(KC, vC.rotationKeys.length));
        0 === KC && (KC = Math.floor((aC.to - aC.from) / PC) + 1);
        let LC = "";
        return LC += "HIERARCHY\n", LC += this._ExportHierarchy(AC, 0), LC += "MOTION\n", LC += `Frames: ${KC}\n`, LC += `Frame Time: ${PC.toFixed(6)}\n`, LC += this._ExportMotionData(AC, KC, 0, oC), LC
      }
      static _BuildBoneHierarchy(CC, DC) {
        const lC = new Map,
          oC = [];
        for (const aC of CC.bones) {
          const CC = {
            bone: aC,
            children: [],
            hasPositionChannels: !1,
            hasRotationChannels: !1,
            positionKeys: [],
            rotationKeys: []
          };
          lC.set(aC, CC)
        }
        for (const aC of CC.bones) {
          const CC = lC.get(aC);
          if (aC.animations.length > 0)
            for (const lC of aC.animations) DC.includes(lC.name) && ("position" === lC.targetProperty ? (CC.hasPositionChannels = !0, CC.positionKeys.push(...lC.getKeys())) : "rotationQuaternion" === lC.targetProperty && (CC.hasRotationChannels = !0, CC.rotationKeys.push(...lC.getKeys())));
          if (aC.getParent()) {
            const DC = lC.get(aC.getParent());
            DC && DC.children.push(CC)
          } else oC.push(CC)
        }
        return oC
      }
      static _ExportHierarchy(CC, DC) {
        let lC = "";
        const oC = "    ".repeat(DC);
        for (const aC of CC) {
          const CC = aC.bone;
          if (this._IsEndSite(aC)) {
            lC += `${oC}End Site\n`, lC += `${oC}{\n`;
            const DC = this._GetBoneOffset(CC);
            lC += `${oC}    OFFSET ${DC.x.toFixed(6)} ${DC.y.toFixed(6)} ${DC.z.toFixed(6)}\n`, lC += `${oC}}\n`
          } else {
            lC += `${0===DC?"ROOT":`${oC}JOINT`} ${CC.name}\n`, lC += `${oC}{\n`;
            const PC = this._GetBoneOffset(CC);
            lC += `${oC}    OFFSET ${PC.x.toFixed(6)} ${PC.y.toFixed(6)} ${PC.z.toFixed(6)}\n`;
            const AC = [];
            aC.hasPositionChannels && AC.push("Xposition", "Yposition", "Zposition"), aC.hasRotationChannels && AC.push("Zrotation", "Xrotation", "Yrotation"), AC.length > 0 && (lC += `${oC}    CHANNELS ${AC.length} ${AC.join(" ")}\n`), aC.children.length > 0 && (lC += this._ExportHierarchy(aC.children, DC + 1)), lC += `${oC}}\n`
          }
        }
        return lC
      }
      static _IsEndSite(CC) {
        return 0 === CC.children.length
      }
      static _GetBoneOffset(CC) {
        try {
          if (!CC.getParent()) return CC.getRestMatrix().getTranslation();
          return CC.getLocalMatrix().getTranslation()
        } catch (DC) {
          return oC.tQ.Zero()
        }
      }
      static _ExportMotionData(CC, DC, lC, oC) {
        let aC = "";
        for (let PC = 0; PC < DC; PC++) {
          const DC = [];
          this._CollectFrameValues(CC, PC + lC, DC, oC), aC += DC.map((CC => CC.toFixed(6))).join(" ") + "\n"
        }
        return aC
      }
      static _CollectFrameValues(CC, DC, lC, oC) {
        for (const aC of CC)
          if (!this._IsEndSite(aC)) {
            if (aC.hasPositionChannels) {
              const CC = this._GetPositionAtFrameIndex(aC.positionKeys, DC);
              lC.push(CC.x, CC.y, CC.z)
            }
            if (aC.hasRotationChannels) {
              const CC = this._GetRotationAtFrameIndex(aC.rotationKeys, DC),
                oC = this._QuaternionToEuler(CC);
              lC.push(oC.z, oC.x, oC.y)
            }
            aC.children.length > 0 && this._CollectFrameValues(aC.children, DC, lC, oC)
          }
      }
      static _GetPositionAtFrameIndex(CC, DC) {
        if (0 === CC.length) return oC.tQ.Zero();
        return CC[Math.max(0, Math.min(DC, CC.length - 1))].value.clone()
      }
      static _GetRotationAtFrameIndex(CC, DC) {
        if (0 === CC.length) return oC.Quaternion.Identity();
        return CC[Math.max(0, Math.min(DC, CC.length - 1))].value.clone()
      }
      static _QuaternionToEuler(CC) {
        const DC = new oC.Matrix;
        CC.toRotationMatrix(DC);
        const lC = DC.m;
        let PC, AC, KC;
        const LC = Math.sqrt(lC[0] * lC[0] + lC[1] * lC[1]);
        return LC > dl.c ? (PC = Math.atan2(lC[6], lC[10]), AC = Math.atan2(-lC[2], LC), KC = Math.atan2(lC[1], lC[0])) : (PC = Math.atan2(-lC[9], lC[5]), AC = Math.atan2(-lC[2], LC), KC = 0), new oC.tQ(aC.Tools.ToDegrees(PC), aC.Tools.ToDegrees(AC), aC.Tools.ToDegrees(KC))
      }
    }

    function sA(CC) {
      return "string" === typeof CC?.name
    }
    const ZA = Symbol("__xml:meta$__"),
      UA = Symbol("__xml:name$__");

    function TA(CC, DC) {
      Object.prototype.hasOwnProperty.call(CC.metadata, ZA) || (CC.metadata[ZA] = []), CC.metadata[ZA].push(DC)
    }

    function dA(CC) {
      return (DC, lC) => {
        DC[UA] = CC
      }
    }

    function MA() {
      return (CC, DC) => TA(DC, {
        kind: "none",
        prop: String(DC.name),
        ignore: !0
      })
    }

    function IA(CC) {
      return (DC, lC) => TA(lC, {
        kind: "attr",
        prop: String(lC.name),
        ...CC
      })
    }

    function eA(CC) {
      return (DC, lC) => TA(lC, {
        kind: "elem",
        prop: String(lC.name),
        ...CC
      })
    }

    function qA(CC) {
      const DC = "function" === typeof CC ? CC : CC?.constructor,
        lC = DC?.[Symbol.metadata];
      if (!lC) return [];
      const oC = [];
      let aC = lC;
      for (; aC;) Object.prototype.hasOwnProperty.call(aC, ZA) && oC.push(...aC[ZA]), aC = Object.getPrototypeOf(aC);
      return oC
    }

    function tA(CC) {
      const DC = CC?.constructor?.[UA];
      return DC || void 0
    }

    function FA(CC) {
      return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(CC)
    }

    function JA(CC) {
      if (sA(CC)) return CC;
      const DC = (CC ?? "").trim();
      if (!DC) return {
        name: ""
      };
      const lC = DC.indexOf(":");
      if (-1 === lC) return {
        name: DC
      };
      if (-1 !== DC.indexOf(":", lC + 1)) return {
        name: DC
      };
      const oC = DC.slice(0, lC),
        aC = DC.slice(lC + 1);
      return FA(oC) && FA(aC) ? {
        ns: oC,
        name: aC
      } : {
        name: DC
      }
    }

    function OA(CC, DC) {
      return DC ? `${DC}:${CC}` : CC
    }
    const VA = Object.freeze({
        eps: 1e-6,
        maxDecimalsCap: 15,
        trimTrailingZeros: !0,
        allowScientific: !1,
        snapNearZero: !0
      }),
      HA = Object.freeze({
        number: VA
      });

    function WA(CC) {
      const DC = CC?.eps ?? VA.eps;
      return {
        eps: DC,
        maxDecimalsCap: CC?.maxDecimalsCap ?? VA.maxDecimalsCap,
        trimTrailingZeros: CC?.trimTrailingZeros ?? VA.trimTrailingZeros,
        fixedDecimals: CC?.fixedDecimals,
        allowScientific: CC?.allowScientific ?? VA.allowScientific,
        snapNearZero: CC?.snapNearZero ?? VA.snapNearZero,
        zeroThreshold: CC?.zeroThreshold ?? DC,
        perAttributeEps: CC?.perAttributeEps
      }
    }

    function mA(CC) {
      return {
        number: WA(CC?.number)
      }
    }
    class fA {
      constructor(CC) {
        if (this.o = CC, this._o = CC.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
      }
      toString(CC) {
        if (!Number.isFinite(CC)) throw new Error(`Cannot format non-finite number: ${CC}`);
        const DC = this._o,
          lC = this._clampInt(DC.maxDecimalsCap ?? 15, 0, 20),
          oC = DC.trimTrailingZeros ?? !0,
          aC = DC.snapNearZero ?? !0,
          PC = DC.zeroThreshold ?? DC.eps,
          AC = 1 / DC.eps;
        let KC, LC = Math.round(CC * AC) / AC;
        if (Object.is(LC, -0) && (LC = 0), aC && Math.abs(LC) <= PC && (LC = 0), KC = void 0 !== DC.fixedDecimals ? this._clampInt(DC.fixedDecimals, 0, lC) : this._clampInt(Math.ceil(-Math.log10(DC.eps)), 0, lC), DC.allowScientific, 0 === KC) return String(Math.trunc(LC));
        let vC = LC.toFixed(KC);
        if (oC && void 0 === DC.fixedDecimals && (vC = vC.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(vC)) throw new Error(`Scientific notation not allowed in XML output: ${vC}`);
        return vC
      }
      _clampInt(CC, DC, lC) {
        return Number.isFinite(CC) ? (CC = Math.trunc(CC), Math.max(DC, Math.min(lC, CC))) : DC
      }
    }

    function GA(CC) {
      return CC instanceof Date
    }

    function gA(CC) {
      return "string" === typeof CC
    }

    function zA(CC) {
      return "string" === typeof CC || "number" === typeof CC || "boolean" === typeof CC || "bigint" === typeof CC || GA(CC)
    }

    function YA(CC) {
      return "number" === typeof CC || "boolean" === typeof CC || "bigint" === typeof CC || GA(CC)
    }
    class NA {
      constructor(CC, DC) {
        this._ns = new Map, this._prefixCount = 0, this._builder = CC, this._format = mA(DC), this._nFmt = new fA(this._format)
      }
      withNamespace() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        for (const oC of DC) this._assignNamespace(oC);
        return this
      }
      serialize(CC, DC) {
        if (!(DC = DC ?? tA(CC))) throw new Error("can not find name for given object");
        const lC = JA(DC);
        lC.ns && this._assignNamespace(lC.ns, "xmlns"), this._gatherNamespaces(CC, new WeakSet);
        const oC = this._builder.ele(null, lC.name);
        for (const [aC, PC] of Array.from(this._ns.entries())) oC.att("xmlns", PC, aC);
        this._writeObjectContent(oC, CC, (new WeakSet).add(CC)), this._builder.end()
      }
      _writeObject(CC, DC, lC) {
        if (lC.has(DC)) return;
        if (lC.add(DC), Array.isArray(DC)) {
          for (const oC of DC) YA(oC) || (gA(oC) ? this._builder.text(oC) : this._writeObject(CC, oC, lC));
          return
        }
        const oC = tA(DC);
        if (!oC) return;
        const aC = JA(oC),
          PC = this._getPrefix(aC),
          AC = OA(aC.name, PC);
        CC.ele(null, AC), this._writeObjectContent(CC, DC, lC), this._builder.end()
      }
      _getPrefix(CC) {
        if (CC.ns) {
          const DC = this._ns.get(CC.ns.toLowerCase());
          if ("xmlns" !== DC) return DC
        }
      }
      _writeObjectContent(CC, DC, lC) {
        const oC = qA(DC) ?? [],
          aC = new Map;
        for (const AC of oC) {
          const CC = aC.get(AC.prop) ?? [];
          CC.push(AC), aC.set(AC.prop, CC)
        }
        const PC = Object.keys(DC).sort(((CC, DC) => {
          const lC = (aC.get(CC) ?? []).some((CC => "attr" === CC.kind));
          return lC === (aC.get(DC) ?? []).some((CC => "attr" === CC.kind)) ? 0 : lC ? -1 : 1
        }));
        for (const AC of PC) {
          const oC = DC[AC];
          if (null === oC || void 0 === oC) continue;
          const PC = aC.get(AC);
          if (PC) {
            if (PC.some((CC => !0 === CC.ignore || "none" === CC.kind))) continue;
            for (const DC of PC) {
              const lC = DC.name ?? DC.prop.toLowerCase();
              if (lC) switch (DC.kind) {
                case "attr": {
                  let aC = null;
                  if ("number" === typeof oC && this._nFmt && (aC = this._nFmt.toString(oC)), DC.formatter) {
                    aC = new DC.formatter(this._format).toString(oC)
                  }
                  if (aC = aC ?? oC.toString(), aC) {
                    const DC = JA(lC),
                      oC = this._getPrefix(DC),
                      PC = OA(DC.name, oC);
                    CC.att(null, PC, aC)
                  }
                  break
                }
              }
            }
          } else YA(oC) || (gA(oC) ? this._builder.text(oC) : this._writeObject(CC, oC, lC))
        }
      }
      _gatherNamespaces(CC, DC) {
        if (DC.has(CC)) return;
        if (DC.add(CC), Array.isArray(CC)) {
          for (const lC of CC) zA(lC) || this._gatherNamespaces(lC, DC);
          return
        }
        const lC = tA(CC);
        lC && this._assignNamespace(lC);
        const oC = qA(CC) ?? [],
          aC = new Map;
        for (const AC of oC) {
          const CC = aC.get(AC.prop) ?? [];
          CC.push(AC), aC.set(AC.prop, CC)
        }
        const PC = [];
        for (const AC of Object.keys(CC)) {
          const DC = CC[AC];
          if (null === DC || void 0 === DC) continue;
          const lC = aC.get(AC);
          if (lC) {
            if (lC.some((CC => !0 === CC.ignore || "none" === CC.kind))) continue;
            for (const CC of lC) CC.name && this._assignNamespace(CC.name)
          }
          PC.push(DC)
        }
        for (const AC of PC) zA(AC) || this._gatherNamespaces(AC, DC)
      }
      _assignNamespace(CC, DC) {
        const lC = JA(CC);
        if (lC?.ns) {
          const CC = lC.ns.toLowerCase();
          this._ns.get(CC) || this._ns.set(CC, DC ?? this._buildNsPrefix(CC))
        } else if ("xmlns" === DC) {
          const CC = lC.name.toLowerCase();
          this._ns.get(CC) || this._ns.set(CC, DC ?? this._buildNsPrefix(CC))
        }
      }
      _buildNsPrefix(CC) {
        let DC, lC = !1;
        do {
          DC = "ns" + this._prefixCount++;
          for (const CC of Array.from(this._ns.values()))
            if (CC === DC) {
              lC = !0;
              break
            }
        } while (lC);
        return DC
      }
    }
    class pA {}
    var CK;
    pA.OpenTag = "<", pA.CloseTag = ">", pA.Slash = "/", pA.Question = "?", pA.Quote = '"', pA.Equal = "=", pA.Space = " ", pA.Semicolon = ":", pA.Dec = "<?xml", pA.Xml = "xml", pA.Xmlns = "xmlns", pA.Xsi = "xsi", pA.VersionKeyword = "version", pA.EncodingKeyword = "encoding", pA.StandaloneKeyword = "standalone",
      function(CC) {
        CC[CC.Declaration = 0] = "Declaration", CC[CC.Tag = 1] = "Tag", CC[CC.Attribute = 2] = "Attribute", CC[CC.Text = 3] = "Text"
      }(CK || (CK = {}));
    class DK {
      constructor(CC) {
        this._ctxStack = [], this._d = 0, this._w = CC
      }
      dec(CC, DC, lC) {
        return this._w.write(pA.Dec), this._writeAttStr(pA.VersionKeyword, CC), DC && this._writeAttStr(pA.EncodingKeyword, DC), void 0 !== lC && this._writeAttStr(pA.StandaloneKeyword, lC ? "yes" : "no"), this._w.write(pA.Question, pA.CloseTag), this
      }
      att(CC, DC, lC) {
        const oC = this._peekContext();
        if (!oC) throw new Error("att() without open element");
        if (oC.closed) throw new Error(`att() after start tag closed for <${oC.name}>`);
        if (this._isXmlnsDecl(CC, DC)) {
          if (DC === pA.Xmlns) oC.defaultNs = lC, this._registerNamespace(oC, "", lC), this._writeAttStr(pA.Xmlns, lC);
          else if (CC) this._registerNamespace(oC, DC, lC), this._writeAttStr(`${CC}:${DC}`, lC);
          else {
            const CC = DC.slice(6);
            this._registerNamespace(oC, CC, lC), this._writeAttStr(DC, lC)
          }
          return oC.lastToken = CK.Attribute, this
        }
        let aC = DC;
        if (CC) {
          aC = `${this._ensurePrefixDeclared(oC,CC)}:${DC}`
        }
        return oC.lastToken = CK.Attribute, this._writeAttStr(aC, lC), this
      }
      ele(CC, DC) {
        const lC = this._peekContext();
        lC && this._closeOpenTagIfNeeded(lC);
        let oC = DC;
        if (CC) {
          oC = `${this._lookupPrefix(CC)??CC}:${DC}`
        }
        return this._pushContext(oC, ++this._d), this._w.write(pA.OpenTag, oC), this
      }
      text(CC) {
        const DC = this._peekContext();
        if (!DC) throw new Error("text() without open element");
        return this._closeOpenTagIfNeeded(DC), DC.lastToken = CK.Text, this._w.write(this._escText(CC)), this
      }
      end() {
        const CC = this._popContext();
        return CC && (this._d--, CC.closed ? this._w.write(pA.OpenTag, pA.Slash, CC.name, pA.CloseTag) : this._w.write(pA.Slash, pA.CloseTag)), this
      }
      _pushContext(CC, DC) {
        const lC = new DK.Context(CC, DC);
        return this._ctxStack.push(lC), lC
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
      _writeAttStr(CC, DC) {
        this._w.write(pA.Space, CC, pA.Equal, pA.Quote, this._escAttr(DC), pA.Quote)
      }
      _lookupPrefix(CC) {
        let DC = this._ctxStack.length - 1;
        if (DC >= 0)
          do {
            const lC = this._ctxStack[DC--],
              oC = lC.ns2prefix?.get(CC);
            if (oC) return oC
          } while (DC >= 0)
      }
      _escText(CC) {
        return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      }
      _escAttr(CC) {
        return this._escText(CC).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
      }
      _isXmlnsDecl(CC, DC) {
        if (CC) return CC === pA.Xmlns;
        const lC = DC.length,
          oC = pA.Xmlns.length;
        return lC >= oC && (DC.startsWith(pA.Xmlns) && (DC.length == oC || DC[oC] == pA.Semicolon))
      }
      _registerNamespace(CC, DC, lC) {
        if (DC === pA.Xml || DC === pA.Xmlns) throw new Error(`reserved prefix '${DC}'`);
        const oC = CC.prefix2ns.get(DC);
        if (oC && oC !== lC) throw new Error(`prefix '${DC}' already bound to a different namespace`);
        CC.ns2prefix.get(lC) || CC.ns2prefix.set(lC, DC), CC.prefix2ns.set(DC, lC)
      }
      _allocPrefix(CC) {
        let DC = 1;
        for (;;) {
          const lC = "ns" + DC++;
          if (!CC.prefix2ns.has(lC)) return lC
        }
      }
      _ensurePrefixDeclared(CC, DC) {
        const lC = this._lookupPrefix(DC);
        if (lC) return lC;
        if (CC.closed) throw new Error(`can not declare namespace after start tag closed for <${CC.name}>`);
        const oC = this._allocPrefix(CC);
        return this._writeAttStr(`${pA.Xmlns}:${oC}`, DC), this._registerNamespace(CC, oC, DC), oC
      }
      _closeOpenTagIfNeeded(CC) {
        CC.closed || (this._w.write(pA.CloseTag), CC.closed = !0)
      }
    }
    DK.Context = class {
      constructor(CC, DC) {
        this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = CC, this.depth = DC
      }
    };
    class lK {
      constructor() {
        this.count = 0, this._chunks = []
      }
      write() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        if (0 === DC.length) return this;
        const oC = DC.join("");
        return this._chunks.push(oC), this.count += oC.length, this
      }
      toString() {
        return this._chunks.join("")
      }
      clear() {
        this._chunks = [], this.count = 0
      }
    }
    class oK {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._sink = CC, this._opts = DC, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
      }
      write() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        if (0 === DC.length) return this;
        const oC = DC.join("");
        if (0 === oC.length) return this;
        this._pending += oC, this._pendingChars += oC.length;
        const aC = this._opts.flushChars ?? 65536;
        return this._pendingChars >= aC && this.flush(), this
      }
      flush() {
        if (0 === this._pendingChars) return this;
        const CC = this._encoder.encode(this._pending);
        return this._sink.push(CC), this.count += CC.length, this._pending = "", this._pendingChars = 0, this
      }
      finish() {
        this.flush(), this._sink.push(new Uint8Array(0), !0)
      }
      clear() {
        this._pending = "", this._pendingChars = 0, this.count = 0
      }
    }
    const aK = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
      PK = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
    var AK, KK;
    ! function(CC) {
      CC.micron = "micron", CC.millimeter = "millimeter", CC.centimeter = "centimeter", CC.inch = "inch", CC.foot = "foot", CC.meter = "meter"
    }(AK || (AK = {})),
    function(CC) {
      CC.model = "model", CC.solidsupport = "solidsupport", CC.support = "support", CC.surface = "surface", CC.other = "other"
    }(KK || (KK = {}));
    const LK = "http://schemas.openxmlformats.org/package/2006/content-types",
      vK = "http://schemas.openxmlformats.org/package/2006/relationships";
    var bK;
    ! function(CC) {
      CC.Relationships = "application/vnd.openxmlformats-package.relationships+xml", CC.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", CC.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", CC.Colors = "application/vnd.ms-package.3dmanufacturing-colors+xml", CC.Texture = "application/vnd.ms-package.3dmanufacturing-texture+xml", CC.Texture2D = "application/vnd.ms-package.3dmanufacturing-texture2d+xml", CC.Production = "application/vnd.ms-package.3dmanufacturing-production+xml", CC.Slice = "application/vnd.ms-package.3dmanufacturing-slice+xml", CC.BeamLattice = "application/vnd.ms-package.3dmanufacturing-beamlattice+xml", CC.SecureContent = "application/vnd.ms-package.3dmanufacturing-securecontent+xml", CC.Png = "image/png", CC.Jpeg = "image/jpeg", CC.Tiff = "image/tiff", CC.Xml = "application/xml"
    }(bK || (bK = {}));
    const cK = "_rels/",
      hK = "3D/",
      kK = "3dmodel.model",
      QK = ".rels",
      rK = "[Content_Types].xml";
    class yK {
      static IsKnown(CC) {
        return yK.Known.has(CC)
      }
      static IsThreeDimModel(CC) {
        return CC === yK.ThreeDimModel
      }
    }
    yK.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", yK.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", yK.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", yK.MustPreserve = "http://schemas.openxmlformats.org/package/2006/relationships/mustpreserve", yK.Known = new Set([yK.ThreeDimModel, yK.Thumbnail, yK.PrintTicket, yK.MustPreserve]);
    let iK = (() => {
        let CC, DC, lC = [dA({
            ns: LK,
            name: "Types"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.items = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfContentTypes"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      XK = (() => {
        let CC, DC, lC, oC, aC = [dA({
            ns: LK,
            name: "Default"
          })],
          PC = [],
          AC = [],
          KC = [],
          LC = [],
          vC = [];
        DC = class {
          constructor(CC, DC) {
            this.ext = (0, jC.k)(this, AC, void 0), this.ct = ((0, jC.k)(this, KC), (0, jC.k)(this, LC, void 0)), (0, jC.k)(this, vC), this.ext = CC, this.ct = DC
          }
        };
        return (0, jC.l)(DC, "ThreeMfContentType"), (() => {
          const bC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: {
              ns: LK,
              name: "Extension"
            }
          })], oC = [IA({
            name: {
              ns: LK,
              name: "ContentType"
            }
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "ext",
            static: !1,
            private: !1,
            access: {
              has: CC => "ext" in CC,
              get: CC => CC.ext,
              set: (CC, DC) => {
                CC.ext = DC
              }
            },
            metadata: bC
          }, AC, KC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "ct",
            static: !1,
            private: !1,
            access: {
              has: CC => "ct" in CC,
              get: CC => CC.ct,
              set: (CC, DC) => {
                CC.ct = DC
              }
            },
            metadata: bC
          }, LC, vC), (0, jC.g)(null, CC = {
            value: DC
          }, aC, {
            kind: "class",
            name: DC.name,
            metadata: bC
          }, null, PC), DC = CC.value, bC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bC
          }), (0, jC.k)(DC, PC)
        })(), DC
      })(),
      RK = (() => {
        let CC, DC, lC = [dA({
            ns: vK,
            name: "Relationships"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.items = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfRelationships"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      EK = (() => {
        let CC, DC, lC, oC, aC, PC = [dA({
            ns: vK,
            name: "Relationship"
          })],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        DC = class {
          constructor(CC, DC, lC) {
            this.id = (0, jC.k)(this, KC, void 0), this.type = ((0, jC.k)(this, LC), (0, jC.k)(this, vC, void 0)), this.target = ((0, jC.k)(this, bC), (0, jC.k)(this, cC, void 0)), (0, jC.k)(this, hC), this.id = CC, this.type = DC, this.target = lC
          }
        };
        return (0, jC.l)(DC, "ThreeMfRelationship"), (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "Id"
          })], oC = [IA({
            name: "Type"
          })], aC = [IA({
            name: "Target"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: CC => "id" in CC,
              get: CC => CC.id,
              set: (CC, DC) => {
                CC.id = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: CC => "type" in CC,
              get: CC => CC.type,
              set: (CC, DC) => {
                CC.type = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "target",
            static: !1,
            private: !1,
            access: {
              has: CC => "target" in CC,
              get: CC => CC.target,
              set: (CC, DC) => {
                CC.target = DC
              }
            },
            metadata: kC
          }, cC, hC), (0, jC.g)(null, CC = {
            value: DC
          }, PC, {
            kind: "class",
            name: DC.name,
            metadata: kC
          }, null, AC), DC = CC.value, kC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          }), (0, jC.k)(DC, AC)
        })(), DC
      })();
    class xK {
      constructor(CC, DC, lC) {
        this.contentTypes = CC, this.relationships = DC, this.model = lC
      }
    }
    class nK {
      static Zero() {
        return new nK([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
      }
      constructor(CC) {
        this.values = CC
      }
      toString() {
        return this.values.join(" ")
      }
    }
    class wK {
      constructor(CC) {
        this.o = CC, this._f = new fA(CC)
      }
      toString(CC) {
        return CC.values.map((CC => this._f.toString(CC))).join(" ")
      }
    }
    let uK = (() => {
        let CC, DC, lC, oC, aC, PC = [dA({
            ns: aK,
            name: "model"
          })],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        DC = class {
          constructor() {
            this.unit = (0, jC.k)(this, KC, AK.millimeter), this.requiredextensions = ((0, jC.k)(this, LC), (0, jC.k)(this, vC, void 0)), this.recommendedextensions = ((0, jC.k)(this, bC), (0, jC.k)(this, cC, void 0)), this.metadata = (0, jC.k)(this, hC)
          }
        };
        return (0, jC.l)(DC, "ThreeMfModel"), (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "unit"
          })], oC = [IA({
            name: "requiredextensions"
          })], aC = [IA({
            name: "recommendedextensions"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "unit",
            static: !1,
            private: !1,
            access: {
              has: CC => "unit" in CC,
              get: CC => CC.unit,
              set: (CC, DC) => {
                CC.unit = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "requiredextensions",
            static: !1,
            private: !1,
            access: {
              has: CC => "requiredextensions" in CC,
              get: CC => CC.requiredextensions,
              set: (CC, DC) => {
                CC.requiredextensions = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "recommendedextensions",
            static: !1,
            private: !1,
            access: {
              has: CC => "recommendedextensions" in CC,
              get: CC => CC.recommendedextensions,
              set: (CC, DC) => {
                CC.recommendedextensions = DC
              }
            },
            metadata: kC
          }, cC, hC), (0, jC.g)(null, CC = {
            value: DC
          }, PC, {
            kind: "class",
            name: DC.name,
            metadata: kC
          }, null, AC), DC = CC.value, kC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          })
        })(), DC.KnownMeta = ["Title", "Designer", "Description", "Copyright", "LicenseTerms", "Rating", "CreationDate", "ModificationDate", "Application"], (0, jC.k)(DC, AC), DC
      })(),
      jK = (() => {
        let CC, DC, lC, oC, aC, PC = [dA({
            ns: aK,
            name: "meta"
          })],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        DC = class {
          constructor(CC, DC, lC, oC) {
            this.name = (0, jC.k)(this, KC, void 0), this.preserve = ((0, jC.k)(this, LC), (0, jC.k)(this, vC, void 0)), this.type = ((0, jC.k)(this, bC), (0, jC.k)(this, cC, void 0)), this.value = (0, jC.k)(this, hC), this.name = CC, this.value = DC, this.preserve = lC, this.type = oC
          }
        };
        return (0, jC.l)(DC, "ThreeMfMeta"), (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "name"
          })], oC = [IA({
            name: "preserve"
          })], aC = [IA({
            name: "type"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name,
              set: (CC, DC) => {
                CC.name = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "preserve",
            static: !1,
            private: !1,
            access: {
              has: CC => "preserve" in CC,
              get: CC => CC.preserve,
              set: (CC, DC) => {
                CC.preserve = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: CC => "type" in CC,
              get: CC => CC.type,
              set: (CC, DC) => {
                CC.type = DC
              }
            },
            metadata: kC
          }, cC, hC), (0, jC.g)(null, CC = {
            value: DC
          }, PC, {
            kind: "class",
            name: DC.name,
            metadata: kC
          }, null, AC), DC = CC.value, kC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          }), (0, jC.k)(DC, AC)
        })(), DC
      })(),
      SK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "metadatagroup"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.metadata = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfMetadataGroup"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      BK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "resources"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.object = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfResources"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      sK = (() => {
        let CC, DC, lC, oC, aC, PC, AC, KC, LC, vC = [dA({
            ns: aK,
            name: "object"
          })],
          bC = [],
          cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [],
          iC = [],
          XC = [],
          RC = [],
          EC = [],
          xC = [],
          nC = [],
          wC = [],
          uC = [];
        DC = class {
          constructor(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.model;
            this.id = (0, jC.k)(this, cC, void 0), this.type = ((0, jC.k)(this, hC), (0, jC.k)(this, kC, void 0)), this.thumbnail = ((0, jC.k)(this, QC), (0, jC.k)(this, rC, void 0)), this.partnumber = ((0, jC.k)(this, yC), (0, jC.k)(this, iC, void 0)), this.name = ((0, jC.k)(this, XC), (0, jC.k)(this, RC, void 0)), this.pid = ((0, jC.k)(this, EC), (0, jC.k)(this, xC, void 0)), this.pindex = ((0, jC.k)(this, nC), (0, jC.k)(this, wC, void 0)), this.metadatagroup = (0, jC.k)(this, uC), this.id = CC, this.type = DC
          }
        };
        return (0, jC.l)(DC, "ThreeMfObject"), (() => {
          const SC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "id"
          })], oC = [IA({
            name: "type"
          })], aC = [IA({
            name: "thumbnail"
          })], PC = [IA({
            name: "partnumber"
          })], AC = [IA({
            name: "name"
          })], KC = [IA({
            name: "pid"
          })], LC = [IA({
            name: "pindex"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: CC => "id" in CC,
              get: CC => CC.id,
              set: (CC, DC) => {
                CC.id = DC
              }
            },
            metadata: SC
          }, cC, hC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "type",
            static: !1,
            private: !1,
            access: {
              has: CC => "type" in CC,
              get: CC => CC.type,
              set: (CC, DC) => {
                CC.type = DC
              }
            },
            metadata: SC
          }, kC, QC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "thumbnail",
            static: !1,
            private: !1,
            access: {
              has: CC => "thumbnail" in CC,
              get: CC => CC.thumbnail,
              set: (CC, DC) => {
                CC.thumbnail = DC
              }
            },
            metadata: SC
          }, rC, yC), (0, jC.g)(null, null, PC, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: CC => "partnumber" in CC,
              get: CC => CC.partnumber,
              set: (CC, DC) => {
                CC.partnumber = DC
              }
            },
            metadata: SC
          }, iC, XC), (0, jC.g)(null, null, AC, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name,
              set: (CC, DC) => {
                CC.name = DC
              }
            },
            metadata: SC
          }, RC, EC), (0, jC.g)(null, null, KC, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: CC => "pid" in CC,
              get: CC => CC.pid,
              set: (CC, DC) => {
                CC.pid = DC
              }
            },
            metadata: SC
          }, xC, nC), (0, jC.g)(null, null, LC, {
            kind: "field",
            name: "pindex",
            static: !1,
            private: !1,
            access: {
              has: CC => "pindex" in CC,
              get: CC => CC.pindex,
              set: (CC, DC) => {
                CC.pindex = DC
              }
            },
            metadata: SC
          }, wC, uC), (0, jC.g)(null, CC = {
            value: DC
          }, vC, {
            kind: "class",
            name: DC.name,
            metadata: SC
          }, null, bC), DC = CC.value, SC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: SC
          }), (0, jC.k)(DC, bC)
        })(), DC
      })(),
      ZK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "mesh"
          })],
          oC = [];
        DC = class {
          constructor(CC, DC) {
            this.vertices = CC ?? new UK, this.triangles = DC ?? new dK
          }
        };
        return (0, jC.l)(DC, "ThreeMfMesh"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      UK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "vertices"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.vertex = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfVertices"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      TK = (() => {
        let CC, DC, lC, oC, aC, PC = [dA({
            ns: aK,
            name: "vertex"
          })],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        DC = class {
          constructor() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            this.x = (0, jC.k)(this, KC, void 0), this.y = ((0, jC.k)(this, LC), (0, jC.k)(this, vC, void 0)), this.z = ((0, jC.k)(this, bC), (0, jC.k)(this, cC, void 0)), (0, jC.k)(this, hC), this.x = CC, this.y = DC, this.z = lC
          }
        };
        return (0, jC.l)(DC, "ThreeMfVertex"), (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "x"
          })], oC = [IA({
            name: "y"
          })], aC = [IA({
            name: "z"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "x",
            static: !1,
            private: !1,
            access: {
              has: CC => "x" in CC,
              get: CC => CC.x,
              set: (CC, DC) => {
                CC.x = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "y",
            static: !1,
            private: !1,
            access: {
              has: CC => "y" in CC,
              get: CC => CC.y,
              set: (CC, DC) => {
                CC.y = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "z",
            static: !1,
            private: !1,
            access: {
              has: CC => "z" in CC,
              get: CC => CC.z,
              set: (CC, DC) => {
                CC.z = DC
              }
            },
            metadata: kC
          }, cC, hC), (0, jC.g)(null, CC = {
            value: DC
          }, PC, {
            kind: "class",
            name: DC.name,
            metadata: kC
          }, null, AC), DC = CC.value, kC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          }), (0, jC.k)(DC, AC)
        })(), DC
      })(),
      dK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "triangles"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.triangle = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfTriangles"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      MK = (() => {
        let CC, DC, lC, oC, aC, PC, AC, KC, LC, vC = [dA({
            ns: aK,
            name: "triangle"
          })],
          bC = [],
          cC = [],
          hC = [],
          kC = [],
          QC = [],
          rC = [],
          yC = [],
          iC = [],
          XC = [],
          RC = [],
          EC = [],
          xC = [],
          nC = [],
          wC = [],
          uC = [];
        DC = class {
          constructor(CC, DC, lC) {
            this.v1 = (0, jC.k)(this, cC, void 0), this.v2 = ((0, jC.k)(this, hC), (0, jC.k)(this, kC, void 0)), this.v3 = ((0, jC.k)(this, QC), (0, jC.k)(this, rC, void 0)), this.p1 = ((0, jC.k)(this, yC), (0, jC.k)(this, iC, void 0)), this.p2 = ((0, jC.k)(this, XC), (0, jC.k)(this, RC, void 0)), this.p3 = ((0, jC.k)(this, EC), (0, jC.k)(this, xC, void 0)), this.pid = ((0, jC.k)(this, nC), (0, jC.k)(this, wC, void 0)), (0, jC.k)(this, uC), this.v1 = CC, this.v2 = DC, this.v3 = lC
          }
        };
        return (0, jC.l)(DC, "ThreeMfTriangle"), (() => {
          const SC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "v1"
          })], oC = [IA({
            name: "v2"
          })], aC = [IA({
            name: "v3"
          })], PC = [IA({
            name: "p1"
          })], AC = [IA({
            name: "p2"
          })], KC = [IA({
            name: "p3"
          })], LC = [IA({
            name: "pid"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "v1",
            static: !1,
            private: !1,
            access: {
              has: CC => "v1" in CC,
              get: CC => CC.v1,
              set: (CC, DC) => {
                CC.v1 = DC
              }
            },
            metadata: SC
          }, cC, hC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "v2",
            static: !1,
            private: !1,
            access: {
              has: CC => "v2" in CC,
              get: CC => CC.v2,
              set: (CC, DC) => {
                CC.v2 = DC
              }
            },
            metadata: SC
          }, kC, QC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "v3",
            static: !1,
            private: !1,
            access: {
              has: CC => "v3" in CC,
              get: CC => CC.v3,
              set: (CC, DC) => {
                CC.v3 = DC
              }
            },
            metadata: SC
          }, rC, yC), (0, jC.g)(null, null, PC, {
            kind: "field",
            name: "p1",
            static: !1,
            private: !1,
            access: {
              has: CC => "p1" in CC,
              get: CC => CC.p1,
              set: (CC, DC) => {
                CC.p1 = DC
              }
            },
            metadata: SC
          }, iC, XC), (0, jC.g)(null, null, AC, {
            kind: "field",
            name: "p2",
            static: !1,
            private: !1,
            access: {
              has: CC => "p2" in CC,
              get: CC => CC.p2,
              set: (CC, DC) => {
                CC.p2 = DC
              }
            },
            metadata: SC
          }, RC, EC), (0, jC.g)(null, null, KC, {
            kind: "field",
            name: "p3",
            static: !1,
            private: !1,
            access: {
              has: CC => "p3" in CC,
              get: CC => CC.p3,
              set: (CC, DC) => {
                CC.p3 = DC
              }
            },
            metadata: SC
          }, xC, nC), (0, jC.g)(null, null, LC, {
            kind: "field",
            name: "pid",
            static: !1,
            private: !1,
            access: {
              has: CC => "pid" in CC,
              get: CC => CC.pid,
              set: (CC, DC) => {
                CC.pid = DC
              }
            },
            metadata: SC
          }, wC, uC), (0, jC.g)(null, CC = {
            value: DC
          }, vC, {
            kind: "class",
            name: DC.name,
            metadata: SC
          }, null, bC), DC = CC.value, SC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: SC
          }), (0, jC.k)(DC, bC)
        })(), DC
      })(),
      IK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "components"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.component = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfComponents"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      eK = (() => {
        let CC, DC, lC, oC, aC = [dA({
            ns: aK,
            name: "component"
          })],
          PC = [],
          AC = [],
          KC = [],
          LC = [],
          vC = [];
        DC = class {
          constructor(CC, DC) {
            this.objectid = (0, jC.k)(this, AC, void 0), this.transform = ((0, jC.k)(this, KC), (0, jC.k)(this, LC, void 0)), (0, jC.k)(this, vC), this.objectid = CC, this.transform = DC
          }
        };
        return (0, jC.l)(DC, "ThreeMfComponent"), (() => {
          const bC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "objectid"
          })], oC = [IA({
            name: "transform",
            formatter: wK
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: CC => "objectid" in CC,
              get: CC => CC.objectid,
              set: (CC, DC) => {
                CC.objectid = DC
              }
            },
            metadata: bC
          }, AC, KC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: CC => "transform" in CC,
              get: CC => CC.transform,
              set: (CC, DC) => {
                CC.transform = DC
              }
            },
            metadata: bC
          }, LC, vC), (0, jC.g)(null, CC = {
            value: DC
          }, aC, {
            kind: "class",
            name: DC.name,
            metadata: bC
          }, null, PC), DC = CC.value, bC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bC
          }), (0, jC.k)(DC, PC)
        })(), DC
      })(),
      qK = (() => {
        let CC, DC, lC, oC = [dA({
            ns: aK,
            name: "basematerials"
          })],
          aC = [],
          PC = [],
          AC = [];
        DC = class {
          constructor(CC) {
            this.id = (0, jC.k)(this, PC, void 0), this.base = ((0, jC.k)(this, AC), []), this.id = CC
          }
        };
        return (0, jC.l)(DC, "ThreeMfBaseMaterials"), (() => {
          const KC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "id"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "id",
            static: !1,
            private: !1,
            access: {
              has: CC => "id" in CC,
              get: CC => CC.id,
              set: (CC, DC) => {
                CC.id = DC
              }
            },
            metadata: KC
          }, PC, AC), (0, jC.g)(null, CC = {
            value: DC
          }, oC, {
            kind: "class",
            name: DC.name,
            metadata: KC
          }, null, aC), DC = CC.value, KC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: KC
          }), (0, jC.k)(DC, aC)
        })(), DC
      })(),
      tK = (() => {
        let CC, DC, lC, oC, aC = [dA({
            ns: aK,
            name: "base"
          })],
          PC = [],
          AC = [],
          KC = [],
          LC = [],
          vC = [];
        DC = class {
          constructor(CC, DC) {
            this.name = (0, jC.k)(this, AC, void 0), this.displaycolor = ((0, jC.k)(this, KC), (0, jC.k)(this, LC, void 0)), (0, jC.k)(this, vC), this.name = CC, this.displaycolor = DC
          }
        };
        return (0, jC.l)(DC, "ThreeMfBase"), (() => {
          const bC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "name"
          })], oC = [IA({
            name: "displaycolor"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "name",
            static: !1,
            private: !1,
            access: {
              has: CC => "name" in CC,
              get: CC => CC.name,
              set: (CC, DC) => {
                CC.name = DC
              }
            },
            metadata: bC
          }, AC, KC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "displaycolor",
            static: !1,
            private: !1,
            access: {
              has: CC => "displaycolor" in CC,
              get: CC => CC.displaycolor,
              set: (CC, DC) => {
                CC.displaycolor = DC
              }
            },
            metadata: bC
          }, LC, vC), (0, jC.g)(null, CC = {
            value: DC
          }, aC, {
            kind: "class",
            name: DC.name,
            metadata: bC
          }, null, PC), DC = CC.value, bC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: bC
          }), (0, jC.k)(DC, PC)
        })(), DC
      })(),
      FK = (() => {
        let CC, DC, lC = [dA({
            ns: aK,
            name: "build"
          })],
          oC = [];
        DC = class {
          constructor() {
            this.item = []
          }
        };
        return (0, jC.l)(DC, "ThreeMfBuild"), (() => {
          const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          (0, jC.g)(null, CC = {
            value: DC
          }, lC, {
            kind: "class",
            name: DC.name,
            metadata: aC
          }, null, oC), DC = CC.value, aC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: aC
          }), (0, jC.k)(DC, oC)
        })(), DC
      })(),
      JK = (() => {
        let CC, DC, lC, oC, aC, PC = [dA({
            ns: aK,
            name: "item"
          })],
          AC = [],
          KC = [],
          LC = [],
          vC = [],
          bC = [],
          cC = [],
          hC = [];
        DC = class {
          constructor(CC, DC, lC) {
            this.objectid = (0, jC.k)(this, KC, void 0), this.transform = ((0, jC.k)(this, LC), (0, jC.k)(this, vC, void 0)), this.partnumber = ((0, jC.k)(this, bC), (0, jC.k)(this, cC, void 0)), this.metadatagroup = (0, jC.k)(this, hC), this.objectid = CC, this.transform = DC, this.partnumber = lC
          }
        };
        return (0, jC.l)(DC, "ThreeMfItem"), (() => {
          const kC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
          lC = [IA({
            name: "objectid"
          })], oC = [IA({
            name: "transform",
            formatter: wK
          })], aC = [IA({
            name: "partnumber"
          })], (0, jC.g)(null, null, lC, {
            kind: "field",
            name: "objectid",
            static: !1,
            private: !1,
            access: {
              has: CC => "objectid" in CC,
              get: CC => CC.objectid,
              set: (CC, DC) => {
                CC.objectid = DC
              }
            },
            metadata: kC
          }, KC, LC), (0, jC.g)(null, null, oC, {
            kind: "field",
            name: "transform",
            static: !1,
            private: !1,
            access: {
              has: CC => "transform" in CC,
              get: CC => CC.transform,
              set: (CC, DC) => {
                CC.transform = DC
              }
            },
            metadata: kC
          }, vC, bC), (0, jC.g)(null, null, aC, {
            kind: "field",
            name: "partnumber",
            static: !1,
            private: !1,
            access: {
              has: CC => "partnumber" in CC,
              get: CC => CC.partnumber,
              set: (CC, DC) => {
                CC.partnumber = DC
              }
            },
            metadata: kC
          }, cC, hC), (0, jC.g)(null, CC = {
            value: DC
          }, PC, {
            kind: "class",
            name: DC.name,
            metadata: kC
          }, null, AC), DC = CC.value, kC && Object.defineProperty(DC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: kC
          }), (0, jC.k)(DC, AC)
        })(), DC
      })();
    class OK {
      constructor(CC, DC) {
        this._object = new sK(CC, DC)
      }
      withName(CC) {
        return this._object.name = CC, this
      }
      withThumbnail(CC) {
        return this._object.thumbnail = CC, this
      }
      withProperty(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this._object.pid = CC, this._object.id = DC, this
      }
      build() {
        return this._object
      }
      reset(CC, DC) {
        this._object = new sK(CC, DC)
      }
    }
    class VK extends OK {
      constructor(CC) {
        super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK.model), this._object.content = new IK
      }
      withComponent(CC, DC) {
        return this._object.content.component.push(new eK(CC, DC)), this
      }
    }
    class HK extends OK {
      constructor(CC) {
        super(CC, KK.model)
      }
      withPostProcessHandlers(CC, DC) {
        return this._vh = CC, this._th = DC, this
      }
      withData(CC) {
        return this._object.content = this._buildMesh(CC), this
      }
      withMaterial(CC, DC) {
        return this._object.pid = CC, this._object.pindex = DC, this
      }
      _buildMesh(CC) {
        const DC = this._buildVertices(CC.positions),
          lC = this._buildTriangle(CC.indices);
        return new ZK(DC, lC)
      }
      _buildVertices(CC) {
        const DC = new UK;
        if (CC)
          for (let lC = 0; lC < CC.length;) {
            const oC = CC[lC++],
              aC = CC[lC++],
              PC = CC[lC++];
            let AC = new TK(oC, aC, PC);
            this._vh && (AC = this._vh(AC)), DC.vertex.push(AC)
          }
        return DC
      }
      _buildTriangle(CC) {
        const DC = new dK;
        if (CC)
          for (let lC = 0; lC < CC.length;) {
            const oC = CC[lC++],
              aC = CC[lC++],
              PC = CC[lC++];
            let AC = new MK(oC, aC, PC);
            this._th && (AC = this._th(AC)), DC.triangle.push(AC)
          }
        return DC
      }
    }
    class WK {
      constructor(CC) {
        this._m = new qK(CC)
      }
      withColor(CC, DC) {
        this._m.base = this._m.base ?? [];
        let lC = this._m.base.find((DC => DC.name.toLowerCase() === CC.toLowerCase()));
        return lC ? (lC.displaycolor = this._rgbaToHex(DC), this) : (lC = new tK(CC, this._rgbaToHex(DC)), this._m.base.push(lC), this)
      }
      build() {
        return this._m
      }
      _rgbaToHex(CC) {
        const DC = CC => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(CC, 1 / 2.2)))),
          lC = DC(CC.r).toString(16).padStart(2, "0").toUpperCase(),
          oC = DC(CC.g).toString(16).padStart(2, "0").toUpperCase(),
          aC = DC(CC.b).toString(16).padStart(2, "0").toUpperCase();
        if ("number" === typeof CC.a) {
          return `#${lC}${oC}${aC}${Math.round(Math.min(255,Math.max(0,255*CC.a))).toString(16).padStart(2,"0").toUpperCase()}`
        }
        return `#${lC}${oC}${aC}`
      }
    }
    class mK {
      constructor() {
        this._model = new uK, this._objects = new Map
      }
      withMetaData(CC, DC, lC, oC) {
        return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new jK(CC, DC, lC, oC)), this
      }
      withMaterial(CC) {
        return CC instanceof WK && (CC = CC.build()), CC && (this._model.resources = this._model.resources ?? new BK, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(CC)), this
      }
      withMesh(CC) {
        return CC instanceof HK && (CC = CC.build()), this._model.resources = this._model.resources ?? new BK, this._model.resources.object.push(CC), this
      }
      withComponents(CC) {
        return CC instanceof VK && (CC = CC.build()), this._model.resources = this._model.resources ?? new BK, this._model.resources.object.push(CC), this
      }
      withBuild(CC, DC, lC) {
        return this._model.build = this._model.build ?? new FK, this._model.build.item?.push(new JK(CC, DC, lC)), this
      }
      withUnit(CC) {
        return this._model.unit = CC, this
      }
      reset() {
        return this._model = new uK, this._objects = new Map, this
      }
      build() {
        if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
        if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
        return this._model
      }
    }
    mK.KnownMetaSet = new Set(uK.KnownMeta.map((CC => CC.toLowerCase())));
    class fK {
      withContentType(CC) {
        this._cts || (this._cts = new iK);
        const DC = this._cts.items;
        return DC.some((DC => DC.ext === CC.ext && DC.ct === CC.ct)) || DC.push(CC), this
      }
      withRelationship(CC) {
        this._rs || (this._rs = new RK);
        const DC = this._rs.items;
        return DC.some((DC => DC.id === CC.id)) || DC.push(CC), this.withContentType(new XK("rels", bK.Relationships)), this
      }
      withModel(CC) {
        return CC instanceof mK && (CC = CC.build()), this._m = CC, this.withContentType(new XK("model", bK.Model)), this
      }
      build() {
        if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
        const CC = `${hK}${kK}`;
        if (!this._rs) {
          const DC = `/${CC}`;
          this.withRelationship(new EK("rel0", yK.ThreeDimModel, DC))
        }
        return new xK(this._cts, this._rs, this._m)
      }
    }
    class GK {
      constructor(CC) {
        this._o = CC
      }
      get options() {
        return this._o
      }
      async serializeAsync(CC) {
        const DC = await this.ensureZipLibReadyAsync();
        if (!DC) return;
        const lC = DC.Zip,
          oC = DC.ZipDeflate;
        if (!lC || !oC) throw new Error("fflate Zip / ZipDeflate not available");
        const aC = function(CC, DC, lC) {
          const aC = new oC(DC, {
            level: 6
          });
          CC.add(aC);
          const PC = function(CC) {
              return {
                push: (DC, lC) => CC.push(DC, lC)
              }
            }(aC),
            AC = new oK(PC),
            KC = new DK(AC).dec("1.0", "UTF-8");
          new NA(KC).serialize(lC), AC.finish()
        };
        for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
        const LC = this.toDocument(...AC);
        if (!LC) return;
        const vC = new lC(CC);
        aC(vC, rK, LC.contentTypes), aC(vC, `${cK}${QK}`, LC.relationships), aC(vC, `${hK}${kK}`, LC.model), vC.end()
      }
      toDocument() {
        const CC = (new mK).withUnit(this._o?.unit ?? AK.millimeter);
        if (this.options.metadata)
          for (const aC in this.options.metadata) CC.withMetaData(aC, this.options.metadata[aC]);
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return (new fK).withModel(this.toModel(CC, ...lC)).build()
      }
    }
    class gK {
      static async SerializeToMemoryAsync(CC) {
        const DC = new Array;
        let lC = 0;
        for (var oC = arguments.length, aC = new Array(oC > 1 ? oC - 1 : 0), PC = 1; PC < oC; PC++) aC[PC - 1] = arguments[PC];
        if (await CC.serializeAsync((function(CC, oC, aC) {
            DC.push(oC), lC += oC.length
          }), ...aC), !lC) return;
        const AC = new Uint8Array(lC);
        let KC = 0;
        for (const LC of DC) AC.set(LC, KC), KC += LC.length;
        return AC
      }
    }
    class zK {}
    zK.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
    class YK {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        this._from = CC, this._to = DC, this._step = lC, this._i = CC
      }
      next() {
        if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
        const CC = this._i;
        return this._i += this._step, CC
      }
      reset() {
        return this._i = this._from, this
      }
    }
    class NK extends GK {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super({
          ...NK.DefaultOptions,
          ...CC
        })
      }
      toModel(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        lC = lC.filter((CC => CC instanceof bo.c || CC instanceof kC.b));
        const aC = new YK,
          PC = CC,
          AC = new Map,
          KC = this.options.exportInstances ? [] : null;
        for (let LC = 0; LC < lC.length; LC++) {
          const CC = lC[LC];
          if (CC instanceof kC.b) {
            KC?.push(CC);
            continue
          }
          const DC = CC.name || `mesh${LC}`,
            oC = CC.getWorldMatrix(),
            vC = this._handleBabylonTo3mfMatrixTransformToRef(oC, nK.Zero()),
            bC = CC.PU;
          if (void 0 === bC) continue;
          const cC = 1 == bC.length;
          for (let lC = 0; lC < bC.length; lC++) {
            const oC = bC[lC],
              KC = this._extractSubMesh(CC, oC);
            if (KC) {
              const CC = cC ? `${DC}` : `${DC}_${lC}`,
                LC = new HK(aC.next()).withData(KC).withName(CC).build();
              PC.withMesh(LC), PC.withBuild(LC.id, vC), AC.set(oC, LC)
            }
          }
        }
        if (KC && KC.length) {
          const CC = this._groupBy(KC, (CC => CC.xLC));
          for (const [DC, lC] of Array.from(CC.entries()))
            if (lC && lC.length)
              for (let CC = 0; CC < lC.length; CC++) {
                const oC = lC[CC].getWorldMatrix(),
                  aC = DC.PU;
                for (let CC = 0; CC < aC.length; CC++) {
                  const DC = aC[CC],
                    lC = AC.get(DC);
                  lC && PC.withBuild(lC.id, this._handleBabylonTo3mfMatrixTransformToRef(oC, nK.Zero()))
                }
              }
        }
        return PC.build()
      }
      async ensureZipLibReadyAsync() {
        return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
          const CC = globalThis;
          return CC.fflate || await aC.Tools.LoadScriptAsync(zK.FFLATEUrl), CC.fflate
        })()), await this._fflateReadyPromise
      }
      _extractSubMesh(CC, DC) {
        const lC = CC.VaC();
        if (!lC) return;
        const oC = CC.getVerticesData(NK._PositionKind);
        if (!oC) return;
        if (0 == DC.indexStart && DC.indexCount == lC.length) return {
          positions: oC,
          indices: lC
        };
        const aC = DC.indexStart,
          PC = new Map,
          AC = [],
          KC = new Uint32Array(DC.indexCount);
        for (let LC = 0; LC < DC.indexCount; LC++) {
          const CC = lC[aC + LC];
          let DC = PC.get(CC);
          if (void 0 === DC) {
            DC = PC.size, PC.set(CC, DC);
            const lC = 3 * CC;
            AC.push(oC[lC], oC[lC + 1], oC[lC + 2])
          }
          KC[LC] = DC
        }
        return {
          positions: new Float32Array(AC),
          indices: KC
        }
      }
      _groupBy(CC, DC) {
        const lC = new Map;
        for (const oC of CC) {
          const CC = DC(oC),
            aC = lC.get(CC);
          aC ? aC.push(oC) : lC.set(CC, [oC])
        }
        return lC
      }
      _handleBabylonTo3mfMatrixTransformToRef(CC, DC) {
        const lC = CC.multiplyToRef(NK._R_BJS_TO_3MF, tC.d.Zero()).m;
        return DC.values = [lC[0], lC[1], lC[2], lC[4], lC[5], lC[6], lC[8], lC[9], lC[10], lC[12], lC[13], lC[14]], DC
      }
    }
    NK.DefaultOptions = {
      unit: AK.meter,
      exportInstances: !1
    }, NK._PositionKind = "position", NK._R_BJS_TO_3MF = tC.d.RotationX(Math.PI / 2).multiply(tC.d.Scaling(1, -1, 1))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);