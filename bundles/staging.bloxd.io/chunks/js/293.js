export const id = 293;
export const ids = [293];
export const modules = {
  42195: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      g: () => PJ
    });
    var eJ = cJ(40256),
      sJ = cJ(41968),
      nJ = cJ(42159),
      WJ = {};
    class PJ {
      constructor(JJ) {
        this.attachedToElement = !1, this.attached = {}, this.camera = JJ, this.checkInputs = () => {}
      }
      add(JJ) {
        const ZJ = JJ.getSimpleName();
        this.attached[ZJ] ? eJ.b.Warn("camera input of type " + ZJ + " already exists on camera") : (this.attached[ZJ] = JJ, JJ.camera = this.camera, JJ.checkInputs && (this.checkInputs = this._addCheckInputs(JJ.checkInputs.bind(JJ))), this.attachedToElement && JJ.attachControl(this.noPreventDefault))
      }
      remove(JJ) {
        for (const ZJ in this.attached) {
          const cJ = this.attached[ZJ];
          if (cJ === JJ) return cJ.detachControl(), cJ.camera = null, delete this.attached[ZJ], void this.rebuildInputCheck()
        }
      }
      removeByType(JJ) {
        for (const ZJ in this.attached) {
          const cJ = this.attached[ZJ];
          cJ.getClassName() === JJ && (cJ.detachControl(), cJ.camera = null, delete this.attached[ZJ], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(JJ) {
        const ZJ = this.checkInputs;
        return () => {
          ZJ(), JJ()
        }
      }
      attachInput(JJ) {
        this.attachedToElement && JJ.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          JJ = !nJ.b.ForceAttachControlToAlwaysPreventDefault && JJ, this.attachedToElement = !0, this.noPreventDefault = JJ;
          for (const ZJ in this.attached) this.attached[ZJ].attachControl(JJ)
        }
      }
      detachElement() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const ZJ in this.attached) this.attached[ZJ].detachControl(), JJ && (this.attached[ZJ].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const JJ in this.attached) {
          const ZJ = this.attached[JJ];
          ZJ.checkInputs && (this.checkInputs = this._addCheckInputs(ZJ.checkInputs.bind(ZJ)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(JJ) {
        const ZJ = {};
        for (const cJ in this.attached) {
          const JJ = this.attached[cJ],
            eJ = sJ.e.Serialize(JJ);
          ZJ[JJ.getClassName()] = eJ
        }
        JJ.inputsmgr = ZJ
      }
      parse(JJ) {
        const ZJ = JJ.inputsmgr;
        if (ZJ) {
          this.clear();
          for (const JJ in ZJ) {
            const cJ = WJ[JJ];
            if (cJ) {
              const eJ = ZJ[JJ],
                nJ = sJ.e.Parse((() => new cJ), eJ, null);
              this.add(nJ)
            }
          }
        } else
          for (const cJ in this.attached) {
            const ZJ = WJ[this.attached[cJ].getClassName()];
            if (ZJ) {
              const eJ = sJ.e.Parse((() => new ZJ), JJ, null);
              this.remove(this.attached[cJ]), this.add(eJ)
            }
          }
      }
    }
  },
  43100: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => jJ
    });
    var eJ = cJ(41949),
      sJ = cJ(41952),
      nJ = cJ(41849),
      WJ = cJ(38579),
      PJ = cJ(41946),
      xJ = cJ(42449),
      FJ = cJ(38627),
      iJ = cJ(38612),
      hJ = cJ(41968),
      SJ = cJ(41796),
      RJ = cJ(40256),
      CJ = cJ(41988),
      tJ = cJ(39407),
      gJ = cJ(42030);
    var pJ = cJ(41858);
    let qJ = !1;
    let jJ = (() => {
        var JJ;
        let ZJ, cJ, FJ, jJ, IJ, wJ, LJ, AJ, bJ, EJ = PJ.c,
          HJ = [],
          aJ = [],
          vJ = [],
          zJ = [],
          QJ = [],
          VJ = [],
          GJ = [],
          kJ = [],
          dJ = [],
          MJ = [],
          YJ = [],
          uJ = [],
          OJ = [],
          KJ = [],
          lJ = [];
        return JJ = class extends EJ {
          set boundingBoxSize(JJ) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(JJ)) return;
            this._boundingBoxSize = JJ;
            const ZJ = this.rM();
            ZJ && ZJ.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(JJ) {
            this._rotationY = JJ, this.setReflectionTextureMatrix(WJ.e.RotationY(this._rotationY))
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
          constructor(JJ, ZJ) {
            let cJ, sJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              nJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              PJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              FJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              hJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              jJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              IJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              wJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              LJ = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              AJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              bJ = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              EJ = arguments.length > 13 ? arguments[13] : void 0,
              NJ = arguments.length > 14 ? arguments[14] : void 0;
            super(ZJ), this._delayedOnLoad = (0, eJ.i)(this, HJ), this.onLoadObservable = new iJ.e, this.url = (0, eJ.i)(this, aJ, void 0), this.boundingBoxPosition = ((0, eJ.i)(this, vJ), (0, eJ.i)(this, zJ, WJ.o.Zero())), this._boundingBoxSize = (0, eJ.i)(this, QJ), this._rotationY = 0, this._files = (0, eJ.i)(this, VJ, null), this._forcedExtension = ((0, eJ.i)(this, GJ), (0, eJ.i)(this, kJ, null)), this._extensions = ((0, eJ.i)(this, dJ), (0, eJ.i)(this, MJ, null)), this._textureMatrix = ((0, eJ.i)(this, YJ), (0, eJ.i)(this, uJ, void 0)), this._textureMatrixRefraction = ((0, eJ.i)(this, OJ), (0, eJ.i)(this, KJ, new WJ.e)), this._format = (0, eJ.i)(this, lJ), this._buffer = null, qJ || (qJ = !0, pJ.c.prototype._partialLoadFile = function(JJ, ZJ, cJ, eJ) {
              let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(JJ, (JJ => {
                cJ[ZJ] = JJ, cJ._internalCount++, 6 === cJ._internalCount && eJ(cJ)
              }), void 0, void 0, !0, ((JJ, ZJ) => {
                sJ && JJ && sJ(JJ.status + " " + JJ.statusText, ZJ)
              }))
            }, pJ.c.prototype._cascadeLoadFiles = function(JJ, ZJ, cJ) {
              let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const sJ = [];
              sJ._internalCount = 0;
              for (let nJ = 0; nJ < 6; nJ++) this._partialLoadFile(cJ[nJ], nJ, sJ, ZJ, eJ)
            }, pJ.c.prototype._cascadeLoadImgs = function(JJ, ZJ, cJ, eJ) {
              let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                nJ = arguments.length > 5 ? arguments[5] : void 0;
              const WJ = [];
              WJ._internalCount = 0;
              for (let PJ = 0; PJ < 6; PJ++) this._partialLoadImg(eJ[PJ], PJ, WJ, JJ, ZJ, cJ, sJ, nJ)
            }, pJ.c.prototype._partialLoadImg = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
              let WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                PJ = arguments.length > 7 ? arguments[7] : void 0;
              const xJ = (0, tJ.c)();
              (0, CJ.r)(JJ, (JJ => {
                cJ[ZJ] = JJ, cJ._internalCount++, eJ && eJ.removePendingData(xJ), 6 === cJ._internalCount && nJ && nJ(sJ, cJ)
              }), ((JJ, ZJ) => {
                eJ && eJ.removePendingData(xJ), WJ && WJ(JJ, ZJ)
              }), eJ ? eJ.offlineProvider : null, PJ), eJ && eJ.addPendingData(xJ)
            }, pJ.c.prototype.createCubeTextureBase = function(JJ, ZJ, cJ, eJ) {
              let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                WJ = arguments.length > 6 ? arguments[6] : void 0,
                PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                xJ = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                FJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                iJ = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                hJ = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                CJ = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                tJ = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                pJ = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                qJ = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const jJ = hJ || new SJ.d(this, 7);
              jJ.isCube = !0, jJ.url = JJ, jJ.generateMipMaps = !eJ, jJ._lodGenerationScale = FJ, jJ._lodGenerationOffset = iJ, jJ._useSRGBBuffer = !!pJ && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!eJ), jJ !== hJ && (jJ.label = JJ.substring(0, 60)), this._doNotHandleContextLost || (jJ._extension = PJ, jJ._files = cJ, jJ._buffer = qJ);
              const IJ = JJ;
              this._transformTextureUrl && !hJ && (JJ = this._transformTextureUrl(JJ));
              const wJ = PJ ?? function(JJ) {
                  const ZJ = JJ.split("?")[0],
                    cJ = ZJ.lastIndexOf(".");
                  return cJ > -1 ? ZJ.substring(cJ).toLowerCase() : ""
                }(JJ),
                LJ = (0, gJ.b)(wJ),
                AJ = (JJ, ZJ) => {
                  jJ.dispose(), nJ ? nJ(JJ, ZJ) : JJ && RJ.b.Warn(JJ)
                },
                bJ = (nJ, hJ) => {
                  JJ === IJ ? nJ && AJ(nJ.status + " " + nJ.statusText, hJ) : (RJ.b.Warn(`Failed to load ${JJ}, falling back to the ${IJ}`), this.createCubeTextureBase(IJ, ZJ, cJ, !!eJ, sJ, AJ, WJ, PJ, xJ, FJ, iJ, jJ, CJ, tJ, pJ, qJ))
                };
              if (LJ) LJ.then((eJ => {
                const nJ = JJ => {
                  CJ && CJ(jJ, JJ), eJ.loadCubeData(JJ, jJ, xJ, sJ, ((JJ, ZJ) => {
                    AJ(JJ, ZJ)
                  }))
                };
                qJ ? nJ(qJ) : cJ && 6 === cJ.length ? eJ.supportCascades ? this._cascadeLoadFiles(ZJ, (JJ => nJ(JJ.map((JJ => new Uint8Array(JJ))))), cJ, AJ) : AJ("Textures type does not support cascades.") : this._loadFile(JJ, (JJ => nJ(new Uint8Array(JJ))), void 0, ZJ ? ZJ.offlineProvider || null : void 0, !0, bJ)
              }));
              else {
                if (!cJ || 0 === cJ.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(ZJ, jJ, ((JJ, ZJ) => {
                  tJ && tJ(JJ, ZJ)
                }), cJ, AJ)
              }
              return this._internalTexturesCache.push(jJ), jJ
            }), this.name = JJ, this.url = JJ, this._noMipmap = nJ, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = WJ.e.Identity(), this.coordinatesMode = xJ.f.CUBIC_MODE;
            let yJ = null;
            null === sJ || Array.isArray(sJ) ? (this._noMipmap = nJ, this._format = jJ, this._createPolynomials = LJ, cJ = sJ, this._loaderOptions = EJ, this._useSRGBBuffer = NJ, this._lodScale = AJ, this._lodOffset = bJ) : (cJ = sJ.extensions ?? null, this._noMipmap = sJ.noMipmap ?? !1, PJ = sJ.files ?? null, yJ = sJ.buffer ?? null, this._format = sJ.format ?? 5, IJ = sJ.prefiltered ?? !1, wJ = sJ.forcedExtension ?? null, this._createPolynomials = sJ.createPolynomials ?? !1, this._lodScale = sJ.lodScale ?? .8, this._lodOffset = sJ.lodOffset ?? 0, this._loaderOptions = sJ.loaderOptions, this._useSRGBBuffer = sJ.useSRGBBuffer, this._sphericalPolynomialTargetSize = sJ.sphericalPolynomialTargetSize ?? 0, FJ = sJ.onLoad ?? null, hJ = sJ.onError ?? null), (JJ || PJ) && this.updateURL(JJ, wJ, FJ, IJ, hJ, cJ, this.rM()?.useDelayedTextureLoading, PJ, yJ)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              WJ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = JJ), this.url = JJ, ZJ && (this._forcedExtension = ZJ);
            const FJ = JJ.lastIndexOf("."),
              iJ = ZJ || (FJ > -1 ? JJ.substring(FJ).toLowerCase() : ""),
              hJ = 0 === iJ.indexOf(".dds"),
              SJ = 0 === iJ.indexOf(".env"),
              RJ = 0 === iJ.indexOf(".basis");
            if (SJ ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = eJ, eJ && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), PJ) this._files = PJ;
            else if (RJ || SJ || hJ || nJ || (nJ = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, nJ) {
              for (let ZJ = 0; ZJ < nJ.length; ZJ++) this._files.push(JJ + nJ[ZJ]);
              this._extensions = nJ
            }
            this._buffer = xJ, WJ ? (this.delayLoadState = 4, this._delayedOnLoad = cJ, this._delayedOnError = sJ) : this._loadTexture(cJ, sJ)
          }
          delayLoad(JJ) {
            4 === this.delayLoadState && (JJ && (this._forcedExtension = JJ), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(JJ) {
            if (JJ.updateFlag === this._textureMatrix.updateFlag) return;
            if (JJ.isIdentity() !== this._textureMatrix.isIdentity() && this.rM()?.markAllMaterialsAsDirty(1, (JJ => -1 !== JJ.getActiveTextures().indexOf(this))), this._textureMatrix = JJ, !this.rM()?.useRightHandedSystem) return;
            const ZJ = WJ.k.Jt[0],
              cJ = WJ.k.Quaternion[0],
              eJ = WJ.k.Jt[1];
            this._textureMatrix.decompose(ZJ, cJ, eJ), cJ.z *= -1, cJ.w *= -1, WJ.e.ComposeToRef(ZJ, cJ, eJ, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.rM()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const cJ = this.rM(),
              eJ = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const sJ = () => {
                this.onLoadObservable.notifyObservers(this), eJ && (eJ.dispose(), this.rM()?.markAllMaterialsAsDirty(1)), JJ && JJ()
              },
              WJ = (JJ, cJ) => {
                this._loadingError = !0, this._errorObject = {
                  message: JJ,
                  exception: cJ
                }, ZJ && ZJ(JJ, cJ), xJ.f.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? nJ.c.SetImmediate((() => sJ())) : this._texture.onLoadedObservable.add((() => sJ())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, cJ, this._lodScale, this._lodOffset, JJ, WJ, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, cJ, this._files, this._noMipmap, JJ, WJ, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let ZJ = 0;
            const cJ = this.irradianceTexture,
              eJ = hJ.e.Clone((() => {
                const cJ = new JJ(this.url, this.rM() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return ZJ = cJ.uniqueId, cJ
              }), this);
            return eJ.uniqueId = ZJ, cJ && !this.irradianceTexture && (this.irradianceTexture = cJ), eJ
          }
        }, (() => {
          const nJ = "function" === typeof Symbol && Symbol.metadata ? Object.create(EJ[Symbol.metadata] ?? null) : void 0;
          ZJ = [(0, sJ.I)()], cJ = [(0, sJ.F)()], FJ = [(0, sJ.F)()], jJ = [(0, sJ.I)("rotationY")], IJ = [(0, sJ.I)("files")], wJ = [(0, sJ.I)("forcedExtension")], LJ = [(0, sJ.I)("extensions")], AJ = [(0, sJ.q)("textureMatrix")], bJ = [(0, sJ.q)("textureMatrixRefraction")], (0, eJ.h)(JJ, null, FJ, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: JJ => "boundingBoxSize" in JJ,
              get: JJ => JJ.boundingBoxSize
            },
            metadata: nJ
          }, null, HJ), (0, eJ.h)(JJ, null, jJ, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: JJ => "rotationY" in JJ,
              set: (JJ, ZJ) => {
                JJ.rotationY = ZJ
              }
            },
            metadata: nJ
          }, null, HJ), (0, eJ.h)(null, null, ZJ, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: JJ => "url" in JJ,
              get: JJ => JJ.url,
              set: (JJ, ZJ) => {
                JJ.url = ZJ
              }
            },
            metadata: nJ
          }, aJ, vJ), (0, eJ.h)(null, null, cJ, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: JJ => "boundingBoxPosition" in JJ,
              get: JJ => JJ.boundingBoxPosition,
              set: (JJ, ZJ) => {
                JJ.boundingBoxPosition = ZJ
              }
            },
            metadata: nJ
          }, zJ, QJ), (0, eJ.h)(null, null, IJ, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_files" in JJ,
              get: JJ => JJ._files,
              set: (JJ, ZJ) => {
                JJ._files = ZJ
              }
            },
            metadata: nJ
          }, VJ, GJ), (0, eJ.h)(null, null, wJ, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_forcedExtension" in JJ,
              get: JJ => JJ._forcedExtension,
              set: (JJ, ZJ) => {
                JJ._forcedExtension = ZJ
              }
            },
            metadata: nJ
          }, kJ, dJ), (0, eJ.h)(null, null, LJ, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_extensions" in JJ,
              get: JJ => JJ._extensions,
              set: (JJ, ZJ) => {
                JJ._extensions = ZJ
              }
            },
            metadata: nJ
          }, MJ, YJ), (0, eJ.h)(null, null, AJ, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_textureMatrix" in JJ,
              get: JJ => JJ._textureMatrix,
              set: (JJ, ZJ) => {
                JJ._textureMatrix = ZJ
              }
            },
            metadata: nJ
          }, uJ, OJ), (0, eJ.h)(null, null, bJ, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: JJ => "_textureMatrixRefraction" in JJ,
              get: JJ => JJ._textureMatrixRefraction,
              set: (JJ, ZJ) => {
                JJ._textureMatrixRefraction = ZJ
              }
            },
            metadata: nJ
          }, KJ, lJ), nJ && Object.defineProperty(JJ, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: nJ
          })
        })(), JJ
      })(),
      IJ = !1;

    function wJ(JJ, ZJ, cJ) {
      let eJ = "";
      for (const sJ of JJ) eJ += sJ;
      return new jJ(eJ, ZJ, null, cJ, JJ)
    }

    function LJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        eJ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const sJ = ZJ.useDelayedTextureLoading;
      ZJ.useDelayedTextureLoading = !1;
      const nJ = new jJ(JJ, ZJ, null, !1, null, null, null, void 0, !0, cJ, eJ);
      return ZJ.useDelayedTextureLoading = sJ, nJ
    }

    function AJ(JJ, ZJ, cJ) {
      const eJ = hJ.e.Parse((() => {
        let eJ = !1;
        return JJ.prefiltered && (eJ = JJ.prefiltered), new jJ(cJ + (JJ.url ?? JJ.name), ZJ, JJ.extensions, !1, JJ.files || null, null, null, void 0, eJ, JJ.forcedExtension)
      }), JJ, ZJ);
      if (JJ.boundingBoxPosition && (eJ.boundingBoxPosition = WJ.o.FromArray(JJ.boundingBoxPosition)), JJ.boundingBoxSize && (eJ.boundingBoxSize = WJ.o.FromArray(JJ.boundingBoxSize)), JJ.animations)
        for (let sJ = 0; sJ < JJ.animations.length; sJ++) {
          const ZJ = JJ.animations[sJ],
            cJ = (0, FJ.b)("BABYLON.Animation");
          cJ && eJ.animations.push(cJ.Parse(ZJ))
        }
      return eJ
    }
    IJ || (IJ = !0, jJ.CreateFromImages = wJ, jJ.CreateFromPrefilteredData = LJ, jJ.Parse = AJ, xJ.f._CubeTextureParser = AJ, (0, FJ.f)("BABYLON.CubeTexture", jJ))
  },
  43158: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ
    });
    var eJ = cJ(40256),
      sJ = cJ(42449),
      nJ = cJ(41890),
      WJ = cJ(41804),
      PJ = cJ(41796);
    let xJ = !1;
    class FJ extends sJ.f {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          FJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          iJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          hJ = arguments.length > 6 ? arguments[6] : void 0;
        const SJ = !cJ || cJ._isScene;
        super(null, SJ ? cJ : cJ?.hg, SJ ? !eJ : cJ, hJ, FJ, void 0, void 0, void 0, void 0, iJ), xJ || (xJ = !0, WJ.ThinEngine.prototype.createDynamicTexture = function(JJ, ZJ, cJ, eJ) {
          const sJ = new PJ.d(this, 4);
          return sJ.baseWidth = JJ, sJ.baseHeight = ZJ, cJ && (JJ = this.needPOTTextures ? (0, nJ.h)(JJ, this._caps.maxTextureSize) : JJ, ZJ = this.needPOTTextures ? (0, nJ.h)(ZJ, this._caps.maxTextureSize) : ZJ), sJ.width = JJ, sJ.height = ZJ, sJ.isReady = !1, sJ.generateMipMaps = cJ, sJ.samplingMode = eJ, this.updateTextureSamplingMode(eJ, sJ), this._internalTexturesCache.push(sJ), sJ
        }, WJ.ThinEngine.prototype.updateDynamicTexture = function(JJ, ZJ, cJ) {
          let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sJ = arguments.length > 4 ? arguments[4] : void 0,
            nJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!JJ) return;
          const WJ = this._gl,
            PJ = WJ.TEXTURE_2D,
            xJ = this._bindTextureDirectly(PJ, JJ, !0, nJ);
          this._unpackFlipY(void 0 === cJ ? JJ.invertY : cJ), eJ && WJ.pixelStorei(WJ.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const FJ = this._getWebGLTextureType(JJ.type),
            iJ = this._getInternalFormat(sJ || JJ.format),
            hJ = this._getRGBABufferInternalSizedFormat(JJ.type, iJ);
          WJ.texImage2D(PJ, 0, hJ, iJ, FJ, ZJ), JJ.generateMipMaps && WJ.generateMipmap(PJ), xJ || this._bindTextureDirectly(PJ, null), eJ && WJ.pixelStorei(WJ.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), sJ && (JJ.format = sJ), JJ._dynamicTextureSource = ZJ, JJ._premulAlpha = eJ, JJ.invertY = cJ || !1, JJ.isReady = !0
        }), this.name = JJ, this.wrapU = sJ.f.CLAMP_ADDRESSMODE, this.wrapV = sJ.f.CLAMP_ADDRESSMODE, this._generateMipMaps = eJ;
        const RJ = this._getEngine();
        if (!RJ) return;
        if (ZJ.getContext) this._canvas = ZJ, this._ownCanvas = !1, this._texture = RJ.createDynamicTexture(this._canvas.width, this._canvas.height, eJ, FJ);
        else {
          this._canvas = RJ.createCanvas(1, 1), this._ownCanvas = !0;
          const JJ = ZJ;
          JJ.width || 0 === JJ.width ? this._texture = RJ.createDynamicTexture(JJ.width, JJ.height, eJ, FJ) : this._texture = RJ.createDynamicTexture(ZJ, ZJ, eJ, FJ)
        }
        const CJ = this.getSize();
        this._canvas.width !== CJ.width && (this._canvas.width = CJ.width), this._canvas.height !== CJ.height && (this._canvas.height = CJ.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(JJ) {
        this._canvas.width = JJ.width, this._canvas.height = JJ.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(JJ.width, JJ.height, this._generateMipMaps, this.samplingMode)
      }
      scale(JJ) {
        const ZJ = this.getSize();
        ZJ.width *= JJ, ZJ.height *= JJ, this._recreate(ZJ)
      }
      scaleTo(JJ, ZJ) {
        const cJ = this.getSize();
        cJ.width = JJ, cJ.height = ZJ, this._recreate(cJ)
      }
      getContext() {
        return this._context
      }
      clear(JJ) {
        const ZJ = this.getSize();
        JJ && (this._context.fillStyle = JJ), this._context.clearRect(0, 0, ZJ.width, ZJ.height)
      }
      update(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === JJ || JJ, ZJ, this._format || void 0, void 0, cJ)
      }
      drawText(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
        let PJ = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const xJ = this.getSize();
        if (nJ && (this._context.fillStyle = nJ, this._context.fillRect(0, 0, xJ.width, xJ.height)), this._context.font = eJ, null === ZJ || void 0 === ZJ) {
          const cJ = this._context.measureText(JJ);
          ZJ = (xJ.width - cJ.width) / 2
        }
        if (null === cJ || void 0 === cJ) {
          const JJ = parseInt(eJ.replace(/\D/g, ""));
          cJ = xJ.height / 2 + JJ / 3.65
        }
        this._context.fillStyle = sJ || "", this._context.fillText(JJ, ZJ, cJ), PJ && this.update(WJ)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const JJ = this.rM();
        if (!JJ) return this;
        const ZJ = this.getSize(),
          cJ = new FJ(this.name, ZJ, JJ, this._generateMipMaps);
        return cJ.hasAlpha = this.hasAlpha, cJ.level = this.level, cJ.wrapU = this.wrapU, cJ.wrapV = this.wrapV, cJ
      }
      serialize() {
        const JJ = this.rM();
        JJ && !JJ.isReady() && eJ.b.Warn("The scene must be ready before serializing the dynamic texture");
        const ZJ = super.serialize();
        return FJ._IsCanvasElement(this._canvas) && (ZJ.base64String = this._canvas.toDataURL()), ZJ.invertY = this._invertY, ZJ.samplingMode = this.samplingMode, ZJ
      }
      static _IsCanvasElement(JJ) {
        return void 0 !== JJ.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43125: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(42449);
    class sJ extends eJ.f {
      get depth() {
        return this._depth
      }
      constructor(JJ, ZJ, cJ, sJ, nJ, WJ) {
        let PJ = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          xJ = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          FJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : eJ.f.TRILINEAR_SAMPLINGMODE,
          iJ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          hJ = arguments.length > 10 ? arguments[10] : void 0,
          SJ = arguments.length > 11 ? arguments[11] : void 0;
        super(null, WJ, !PJ, xJ), this.format = nJ, this._texture = WJ.TC().createRawTexture2DArray(JJ, ZJ, cJ, sJ, nJ, PJ, xJ, FJ, null, iJ, hJ ?? 0, SJ), this._depth = sJ, this.is2DArray = !0
      }
      update(JJ) {
        this.updateMipLevel(JJ, 0)
      }
      updateMipLevel(JJ, ZJ) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, JJ, this._texture.format, this._texture.invertY, null, this._texture.type, ZJ)
      }
      static CreateRGBATexture(JJ, ZJ, cJ, eJ, nJ) {
        return new sJ(JJ, ZJ, cJ, eJ, 5, nJ, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43116: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ.d
    });
    var eJ = cJ(42328);
    (0, eJ.g)()
  },
  42033: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ.h
    });
    var eJ = cJ(42035);
    (0, eJ.e)()
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);