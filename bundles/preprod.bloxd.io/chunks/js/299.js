export const id = 299;
export const ids = [299];
export const modules = {
  42781: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      d: () => KC
    });
    var oC = lC(40814),
      aC = lC(42557),
      PC = lC(42756),
      AC = {};
    class KC {
      constructor(CC) {
        this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
      }
      add(CC) {
        const DC = CC.getSimpleName();
        this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(this.noPreventDefault))
      }
      remove(CC) {
        for (const DC in this.attached) {
          const lC = this.attached[DC];
          if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
        }
      }
      removeByType(CC) {
        for (const DC in this.attached) {
          const lC = this.attached[DC];
          lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(CC) {
        const DC = this.checkInputs;
        return () => {
          DC(), CC()
        }
      }
      attachInput(CC) {
        this.attachedToElement && CC.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
          for (const DC in this.attached) this.attached[DC].attachControl(CC)
        }
      }
      detachElement() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const CC in this.attached) {
          const DC = this.attached[CC];
          DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(CC) {
        const DC = {};
        for (const lC in this.attached) {
          const CC = this.attached[lC],
            oC = aC.e.Serialize(CC);
          DC[CC.getClassName()] = oC
        }
        CC.inputsmgr = DC
      }
      parse(CC) {
        const DC = CC.inputsmgr;
        if (DC) {
          this.clear();
          for (const CC in DC) {
            const lC = AC[CC];
            if (lC) {
              const oC = DC[CC],
                PC = aC.e.Parse((() => new lC), oC, null);
              this.add(PC)
            }
          }
        } else
          for (const lC in this.attached) {
            const DC = AC[this.attached[lC].getClassName()];
            if (DC) {
              const oC = aC.e.Parse((() => new DC), CC, null);
              this.remove(this.attached[lC]), this.add(oC)
            }
          }
      }
    }
  },
  43464: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => RC
    });
    var oC = lC(42530),
      aC = lC(42534),
      PC = lC(42417),
      AC = lC(39144),
      KC = lC(42521),
      LC = lC(43006),
      vC = lC(39182),
      bC = lC(39174),
      cC = lC(42557),
      hC = lC(42360),
      kC = lC(40814),
      QC = lC(42585),
      rC = lC(40003),
      yC = lC(42633);
    var iC = lC(42421);
    let XC = !1;
    let RC = (() => {
        var CC;
        let DC, lC, vC, RC, EC, xC, nC, wC, uC, jC = KC.b,
          SC = [],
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
          OC = [];
        return CC = class extends jC {
          set boundingBoxSize(CC) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(CC)) return;
            this._boundingBoxSize = CC;
            const DC = this.YV();
            DC && DC.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(CC) {
            this._rotationY = CC, this.setReflectionTextureMatrix(AC.d.RotationY(this._rotationY))
          }
          get rotationY() {
            return this._rotationY
          }
          get noMipmap() {
            return this._noMipmap
          }
          get forcedExtension() {
            return this._forcedExtension
          }
          constructor(CC, DC) {
            let lC, aC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              PC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              vC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              cC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              RC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              EC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              xC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              nC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              wC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              uC = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              jC = arguments.length > 13 ? arguments[13] : void 0,
              VC = arguments.length > 14 ? arguments[14] : void 0;
            super(DC), this._delayedOnLoad = (0, oC.k)(this, SC), this.onLoadObservable = new bC.c, this.url = (0, oC.k)(this, BC, void 0), this.boundingBoxPosition = ((0, oC.k)(this, sC), (0, oC.k)(this, ZC, AC.k.Zero())), this._boundingBoxSize = (0, oC.k)(this, UC), this._rotationY = 0, this._files = (0, oC.k)(this, TC, null), this._forcedExtension = ((0, oC.k)(this, dC), (0, oC.k)(this, MC, null)), this._extensions = ((0, oC.k)(this, IC), (0, oC.k)(this, eC, null)), this._textureMatrix = ((0, oC.k)(this, qC), (0, oC.k)(this, tC, void 0)), this._textureMatrixRefraction = ((0, oC.k)(this, FC), (0, oC.k)(this, JC, new AC.d)), this._format = (0, oC.k)(this, OC), this._buffer = null, XC || (XC = !0, iC.c.prototype._partialLoadFile = function(CC, DC, lC, oC) {
              let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(CC, (CC => {
                lC[DC] = CC, lC._internalCount++, 6 === lC._internalCount && oC(lC)
              }), void 0, void 0, !0, ((CC, DC) => {
                aC && CC && aC(CC.status + " " + CC.statusText, DC)
              }))
            }, iC.c.prototype._cascadeLoadFiles = function(CC, DC, lC) {
              let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const aC = [];
              aC._internalCount = 0;
              for (let PC = 0; PC < 6; PC++) this._partialLoadFile(lC[PC], PC, aC, DC, oC)
            }, iC.c.prototype._cascadeLoadImgs = function(CC, DC, lC, oC) {
              let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                PC = arguments.length > 5 ? arguments[5] : void 0;
              const AC = [];
              AC._internalCount = 0;
              for (let KC = 0; KC < 6; KC++) this._partialLoadImg(oC[KC], KC, AC, CC, DC, lC, aC, PC)
            }, iC.c.prototype._partialLoadImg = function(CC, DC, lC, oC, aC, PC) {
              let AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                KC = arguments.length > 7 ? arguments[7] : void 0;
              const LC = (0, rC.e)();
              (0, QC.n)(CC, (CC => {
                lC[DC] = CC, lC._internalCount++, oC && oC.removePendingData(LC), 6 === lC._internalCount && PC && PC(aC, lC)
              }), ((CC, DC) => {
                oC && oC.removePendingData(LC), AC && AC(CC, DC)
              }), oC ? oC.offlineProvider : null, KC), oC && oC.addPendingData(LC)
            }, iC.c.prototype.createCubeTextureBase = function(CC, DC, lC, oC) {
              let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                AC = arguments.length > 6 ? arguments[6] : void 0,
                KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                vC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                bC = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                cC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                QC = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                rC = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                iC = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                XC = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const RC = cC || new hC.c(this, 7);
              RC.isCube = !0, RC.url = CC, RC.generateMipMaps = !oC, RC._lodGenerationScale = vC, RC._lodGenerationOffset = bC, RC._useSRGBBuffer = !!iC && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!oC), RC !== cC && (RC.label = CC.substring(0, 60)), this._doNotHandleContextLost || (RC._extension = KC, RC._files = lC, RC._buffer = XC);
              const EC = CC;
              this._transformTextureUrl && !cC && (CC = this._transformTextureUrl(CC));
              const xC = KC ?? function(CC) {
                  const DC = CC.split("?")[0],
                    lC = DC.lastIndexOf(".");
                  return lC > -1 ? DC.substring(lC).toLowerCase() : ""
                }(CC),
                nC = (0, yC.e)(xC),
                wC = (CC, DC) => {
                  RC.dispose(), PC ? PC(CC, DC) : CC && kC.c.Warn(CC)
                },
                uC = (PC, cC) => {
                  CC === EC ? PC && wC(PC.status + " " + PC.statusText, cC) : (kC.c.Warn(`Failed to load ${CC}, falling back to the ${EC}`), this.createCubeTextureBase(EC, DC, lC, !!oC, aC, wC, AC, KC, LC, vC, bC, RC, QC, rC, iC, XC))
                };
              if (nC) nC.then((oC => {
                const PC = CC => {
                  QC && QC(RC, CC), oC.loadCubeData(CC, RC, LC, aC, ((CC, DC) => {
                    wC(CC, DC)
                  }))
                };
                XC ? PC(XC) : lC && 6 === lC.length ? oC.supportCascades ? this._cascadeLoadFiles(DC, (CC => PC(CC.map((CC => new Uint8Array(CC))))), lC, wC) : wC("Textures type does not support cascades.") : this._loadFile(CC, (CC => PC(new Uint8Array(CC))), void 0, DC ? DC.offlineProvider || null : void 0, !0, uC)
              }));
              else {
                if (!lC || 0 === lC.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(DC, RC, ((CC, DC) => {
                  rC && rC(CC, DC)
                }), lC, wC)
              }
              return this._internalTexturesCache.push(RC), RC
            }), this.name = CC, this.url = CC, this._noMipmap = PC, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = AC.d.Identity(), this.coordinatesMode = LC.c.CUBIC_MODE;
            let HC = null;
            null === aC || Array.isArray(aC) ? (this._noMipmap = PC, this._format = RC, this._createPolynomials = nC, lC = aC, this._loaderOptions = jC, this._useSRGBBuffer = VC, this._lodScale = wC, this._lodOffset = uC) : (lC = aC.extensions ?? null, this._noMipmap = aC.noMipmap ?? !1, KC = aC.files ?? null, HC = aC.buffer ?? null, this._format = aC.format ?? 5, EC = aC.prefiltered ?? !1, xC = aC.forcedExtension ?? null, this._createPolynomials = aC.createPolynomials ?? !1, this._lodScale = aC.lodScale ?? .8, this._lodOffset = aC.lodOffset ?? 0, this._loaderOptions = aC.loaderOptions, this._useSRGBBuffer = aC.useSRGBBuffer, this._sphericalPolynomialTargetSize = aC.sphericalPolynomialTargetSize ?? 0, vC = aC.onLoad ?? null, cC = aC.onError ?? null), (CC || KC) && this.updateURL(CC, xC, vC, EC, cC, lC, this.YV()?.useDelayedTextureLoading, KC, HC)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = CC), this.url = CC, DC && (this._forcedExtension = DC);
            const vC = CC.lastIndexOf("."),
              bC = DC || (vC > -1 ? CC.substring(vC).toLowerCase() : ""),
              cC = 0 === bC.indexOf(".dds"),
              hC = 0 === bC.indexOf(".env"),
              kC = 0 === bC.indexOf(".basis");
            if (hC ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = oC, oC && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), KC) this._files = KC;
            else if (kC || hC || cC || PC || (PC = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, PC) {
              for (let DC = 0; DC < PC.length; DC++) this._files.push(CC + PC[DC]);
              this._extensions = PC
            }
            this._buffer = LC, AC ? (this.delayLoadState = 4, this._delayedOnLoad = lC, this._delayedOnError = aC) : this._loadTexture(lC, aC)
          }
          delayLoad(CC) {
            4 === this.delayLoadState && (CC && (this._forcedExtension = CC), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(CC) {
            if (CC.updateFlag === this._textureMatrix.updateFlag) return;
            if (CC.isIdentity() !== this._textureMatrix.isIdentity() && this.YV()?.markAllMaterialsAsDirty(1, (CC => -1 !== CC.getActiveTextures().indexOf(this))), this._textureMatrix = CC, !this.YV()?.useRightHandedSystem) return;
            const DC = AC.g.tQ[0],
              lC = AC.g.Quaternion[0],
              oC = AC.g.tQ[1];
            this._textureMatrix.decompose(DC, lC, oC), lC.z *= -1, lC.w *= -1, AC.d.ComposeToRef(DC, lC, oC, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.YV()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const lC = this.YV(),
              oC = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const aC = () => {
                this.onLoadObservable.notifyObservers(this), oC && (oC.dispose(), this.YV()?.markAllMaterialsAsDirty(1)), CC && CC()
              },
              AC = (CC, lC) => {
                this._loadingError = !0, this._errorObject = {
                  message: CC,
                  exception: lC
                }, DC && DC(CC, lC), LC.c.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? PC.d.SetImmediate((() => aC())) : this._texture.onLoadedObservable.add((() => aC())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, lC, this._lodScale, this._lodOffset, CC, AC, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, lC, this._files, this._noMipmap, CC, AC, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let DC = 0;
            const lC = this.irradianceTexture,
              oC = cC.e.Clone((() => {
                const lC = new CC(this.url, this.YV() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return DC = lC.uniqueId, lC
              }), this);
            return oC.uniqueId = DC, lC && !this.irradianceTexture && (this.irradianceTexture = lC), oC
          }
        }, (() => {
          const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(jC[Symbol.metadata] ?? null) : void 0;
          DC = [(0, aC.J)()], lC = [(0, aC.F)()], vC = [(0, aC.F)()], RC = [(0, aC.J)("rotationY")], EC = [(0, aC.J)("files")], xC = [(0, aC.J)("forcedExtension")], nC = [(0, aC.J)("extensions")], wC = [(0, aC.w)("textureMatrix")], uC = [(0, aC.w)("textureMatrixRefraction")], (0, oC.g)(CC, null, vC, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: CC => "boundingBoxSize" in CC,
              get: CC => CC.boundingBoxSize
            },
            metadata: PC
          }, null, SC), (0, oC.g)(CC, null, RC, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: CC => "rotationY" in CC,
              set: (CC, DC) => {
                CC.rotationY = DC
              }
            },
            metadata: PC
          }, null, SC), (0, oC.g)(null, null, DC, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: CC => "url" in CC,
              get: CC => CC.url,
              set: (CC, DC) => {
                CC.url = DC
              }
            },
            metadata: PC
          }, BC, sC), (0, oC.g)(null, null, lC, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: CC => "boundingBoxPosition" in CC,
              get: CC => CC.boundingBoxPosition,
              set: (CC, DC) => {
                CC.boundingBoxPosition = DC
              }
            },
            metadata: PC
          }, ZC, UC), (0, oC.g)(null, null, EC, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: CC => "_files" in CC,
              get: CC => CC._files,
              set: (CC, DC) => {
                CC._files = DC
              }
            },
            metadata: PC
          }, TC, dC), (0, oC.g)(null, null, xC, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: CC => "_forcedExtension" in CC,
              get: CC => CC._forcedExtension,
              set: (CC, DC) => {
                CC._forcedExtension = DC
              }
            },
            metadata: PC
          }, MC, IC), (0, oC.g)(null, null, nC, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: CC => "_extensions" in CC,
              get: CC => CC._extensions,
              set: (CC, DC) => {
                CC._extensions = DC
              }
            },
            metadata: PC
          }, eC, qC), (0, oC.g)(null, null, wC, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: CC => "_textureMatrix" in CC,
              get: CC => CC._textureMatrix,
              set: (CC, DC) => {
                CC._textureMatrix = DC
              }
            },
            metadata: PC
          }, tC, FC), (0, oC.g)(null, null, uC, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: CC => "_textureMatrixRefraction" in CC,
              get: CC => CC._textureMatrixRefraction,
              set: (CC, DC) => {
                CC._textureMatrixRefraction = DC
              }
            },
            metadata: PC
          }, JC, OC), PC && Object.defineProperty(CC, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: PC
          })
        })(), CC
      })(),
      EC = !1;

    function xC(CC, DC, lC) {
      let oC = "";
      for (const aC of CC) oC += aC;
      return new RC(oC, DC, null, lC, CC)
    }

    function nC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const aC = DC.useDelayedTextureLoading;
      DC.useDelayedTextureLoading = !1;
      const PC = new RC(CC, DC, null, !1, null, null, null, void 0, !0, lC, oC);
      return DC.useDelayedTextureLoading = aC, PC
    }

    function wC(CC, DC, lC) {
      const oC = cC.e.Parse((() => {
        let oC = !1;
        return CC.prefiltered && (oC = CC.prefiltered), new RC(lC + (CC.url ?? CC.name), DC, CC.extensions, !1, CC.files || null, null, null, void 0, oC, CC.forcedExtension)
      }), CC, DC);
      if (CC.boundingBoxPosition && (oC.boundingBoxPosition = AC.k.FromArray(CC.boundingBoxPosition)), CC.boundingBoxSize && (oC.boundingBoxSize = AC.k.FromArray(CC.boundingBoxSize)), CC.animations)
        for (let aC = 0; aC < CC.animations.length; aC++) {
          const DC = CC.animations[aC],
            lC = (0, vC.e)("BABYLON.Animation");
          lC && oC.animations.push(lC.Parse(DC))
        }
      return oC
    }
    EC || (EC = !0, RC.CreateFromImages = xC, RC.CreateFromPrefilteredData = nC, RC.Parse = wC, LC.c._CubeTextureParser = wC, (0, vC.f)("BABYLON.CubeTexture", RC))
  },
  43512: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC
    });
    var oC = lC(40814),
      aC = lC(43006),
      PC = lC(42459),
      AC = lC(42366),
      KC = lC(42360);
    let LC = !1;
    class vC extends aC.c {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          vC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          bC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          cC = arguments.length > 6 ? arguments[6] : void 0;
        const hC = !lC || lC._isScene;
        super(null, hC ? lC : lC?.mr, hC ? !oC : lC, cC, vC, void 0, void 0, void 0, void 0, bC), LC || (LC = !0, AC.ThinEngine.prototype.createDynamicTexture = function(CC, DC, lC, oC) {
          const aC = new KC.c(this, 4);
          return aC.baseWidth = CC, aC.baseHeight = DC, lC && (CC = this.needPOTTextures ? (0, PC.i)(CC, this._caps.maxTextureSize) : CC, DC = this.needPOTTextures ? (0, PC.i)(DC, this._caps.maxTextureSize) : DC), aC.width = CC, aC.height = DC, aC.isReady = !1, aC.generateMipMaps = lC, aC.samplingMode = oC, this.updateTextureSamplingMode(oC, aC), this._internalTexturesCache.push(aC), aC
        }, AC.ThinEngine.prototype.updateDynamicTexture = function(CC, DC, lC) {
          let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            aC = arguments.length > 4 ? arguments[4] : void 0,
            PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!CC) return;
          const AC = this._gl,
            KC = AC.TEXTURE_2D,
            LC = this._bindTextureDirectly(KC, CC, !0, PC);
          this._unpackFlipY(void 0 === lC ? CC.invertY : lC), oC && AC.pixelStorei(AC.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const vC = this._getWebGLTextureType(CC.type),
            bC = this._getInternalFormat(aC || CC.format),
            cC = this._getRGBABufferInternalSizedFormat(CC.type, bC);
          AC.texImage2D(KC, 0, cC, bC, vC, DC), CC.generateMipMaps && AC.generateMipmap(KC), LC || this._bindTextureDirectly(KC, null), oC && AC.pixelStorei(AC.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), aC && (CC.format = aC), CC._dynamicTextureSource = DC, CC._premulAlpha = oC, CC.invertY = lC || !1, CC.isReady = !0
        }), this.name = CC, this.wrapU = aC.c.CLAMP_ADDRESSMODE, this.wrapV = aC.c.CLAMP_ADDRESSMODE, this._generateMipMaps = oC;
        const kC = this._getEngine();
        if (!kC) return;
        if (DC.getContext) this._canvas = DC, this._ownCanvas = !1, this._texture = kC.createDynamicTexture(this._canvas.width, this._canvas.height, oC, vC);
        else {
          this._canvas = kC.createCanvas(1, 1), this._ownCanvas = !0;
          const CC = DC;
          CC.width || 0 === CC.width ? this._texture = kC.createDynamicTexture(CC.width, CC.height, oC, vC) : this._texture = kC.createDynamicTexture(DC, DC, oC, vC)
        }
        const QC = this.getSize();
        this._canvas.width !== QC.width && (this._canvas.width = QC.width), this._canvas.height !== QC.height && (this._canvas.height = QC.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(CC) {
        this._canvas.width = CC.width, this._canvas.height = CC.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(CC.width, CC.height, this._generateMipMaps, this.samplingMode)
      }
      scale(CC) {
        const DC = this.getSize();
        DC.width *= CC, DC.height *= CC, this._recreate(DC)
      }
      scaleTo(CC, DC) {
        const lC = this.getSize();
        lC.width = CC, lC.height = DC, this._recreate(lC)
      }
      getContext() {
        return this._context
      }
      clear(CC) {
        const DC = this.getSize();
        CC && (this._context.fillStyle = CC), this._context.clearRect(0, 0, DC.width, DC.height)
      }
      update(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === CC || CC, DC, this._format || void 0, void 0, lC)
      }
      drawText(CC, DC, lC, oC, aC, PC, AC) {
        let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const LC = this.getSize();
        if (PC && (this._context.fillStyle = PC, this._context.fillRect(0, 0, LC.width, LC.height)), this._context.font = oC, null === DC || void 0 === DC) {
          const lC = this._context.measureText(CC);
          DC = (LC.width - lC.width) / 2
        }
        if (null === lC || void 0 === lC) {
          const CC = parseInt(oC.replace(/\D/g, ""));
          lC = LC.height / 2 + CC / 3.65
        }
        this._context.fillStyle = aC || "", this._context.fillText(CC, DC, lC), KC && this.update(AC)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const CC = this.YV();
        if (!CC) return this;
        const DC = this.getSize(),
          lC = new vC(this.name, DC, CC, this._generateMipMaps);
        return lC.hasAlpha = this.hasAlpha, lC.level = this.level, lC.wrapU = this.wrapU, lC.wrapV = this.wrapV, lC
      }
      serialize() {
        const CC = this.YV();
        CC && !CC.isReady() && oC.c.Warn("The scene must be ready before serializing the dynamic texture");
        const DC = super.serialize();
        return vC._IsCanvasElement(this._canvas) && (DC.base64String = this._canvas.toDataURL()), DC.invertY = this._invertY, DC.samplingMode = this.samplingMode, DC
      }
      static _IsCanvasElement(CC) {
        return void 0 !== CC.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43485: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC
    });
    var oC = lC(43006);
    class aC extends oC.c {
      get depth() {
        return this._depth
      }
      constructor(CC, DC, lC, aC, PC, AC) {
        let KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : oC.c.TRILINEAR_SAMPLINGMODE,
          bC = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          cC = arguments.length > 10 ? arguments[10] : void 0,
          hC = arguments.length > 11 ? arguments[11] : void 0;
        super(null, AC, !KC, LC), this.format = PC, this._texture = AC.eQ().createRawTexture2DArray(CC, DC, lC, aC, PC, KC, LC, vC, null, bC, cC ?? 0, hC), this._depth = aC, this.is2DArray = !0
      }
      update(CC) {
        this.updateMipLevel(CC, 0)
      }
      updateMipLevel(CC, DC) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, CC, this._texture.format, this._texture.invertY, null, this._texture.type, DC)
      }
      static CreateRGBATexture(CC, DC, lC, oC, PC) {
        return new aC(CC, DC, lC, oC, 5, PC, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43476: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.e
    });
    var oC = lC(42899);
    (0, oC.g)()
  },
  42639: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.e
    });
    var oC = lC(42644);
    (0, oC.b)()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);