export const id = 318;
export const ids = [318];
export const modules = {
  43700: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => iF
    });
    var KF = IF(41720),
      sF = IF(43481),
      AF = IF(43672),
      uF = {};
    class iF {
      constructor(FF) {
        this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
      }
      add(FF) {
        const cF = FF.getSimpleName();
        this.attached[cF] ? KF.e.Warn("camera input of type " + cF + " already exists on camera") : (this.attached[cF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(this.noPreventDefault))
      }
      remove(FF) {
        for (const cF in this.attached) {
          const IF = this.attached[cF];
          if (IF === FF) return IF.detachControl(), IF.camera = null, delete this.attached[cF], void this.rebuildInputCheck()
        }
      }
      removeByType(FF) {
        for (const cF in this.attached) {
          const IF = this.attached[cF];
          IF.getClassName() === FF && (IF.detachControl(), IF.camera = null, delete this.attached[cF], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(FF) {
        const cF = this.checkInputs;
        return () => {
          cF(), FF()
        }
      }
      attachInput(FF) {
        this.attachedToElement && FF.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          FF = !AF.d.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
          for (const cF in this.attached) this.attached[cF].attachControl(FF)
        }
      }
      detachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const cF in this.attached) this.attached[cF].detachControl(), FF && (this.attached[cF].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const FF in this.attached) {
          const cF = this.attached[FF];
          cF.checkInputs && (this.checkInputs = this._addCheckInputs(cF.checkInputs.bind(cF)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(FF) {
        const cF = {};
        for (const IF in this.attached) {
          const FF = this.attached[IF],
            KF = sF.b.Serialize(FF);
          cF[FF.getClassName()] = KF
        }
        FF.inputsmgr = cF
      }
      parse(FF) {
        const cF = FF.inputsmgr;
        if (cF) {
          this.clear();
          for (const FF in cF) {
            const IF = uF[FF];
            if (IF) {
              const KF = cF[FF],
                AF = sF.b.Parse((() => new IF), KF, null);
              this.add(AF)
            }
          }
        } else
          for (const IF in this.attached) {
            const cF = uF[this.attached[IF].getClassName()];
            if (cF) {
              const KF = sF.b.Parse((() => new cF), FF, null);
              this.remove(this.attached[IF]), this.add(KF)
            }
          }
      }
    }
  },
  44499: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => VF
    });
    var KF = IF(43459),
      sF = IF(43467),
      AF = IF(43358),
      uF = IF(40071),
      iF = IF(43454),
      bF = IF(43929),
      oF = IF(40111),
      rF = IF(40097),
      GF = IF(43481),
      kF = IF(43296),
      QF = IF(41720),
      YF = IF(43507),
      zF = IF(40896),
      BF = IF(43537);
    var JF = IF(43364);
    let SF = !1;
    let VF = (() => {
        var FF;
        let cF, IF, oF, VF, tF, RF, pF, fF, MF, eF = iF.e,
          DF = [],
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
          UF = [];
        return FF = class extends eF {
          set boundingBoxSize(FF) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(FF)) return;
            this._boundingBoxSize = FF;
            const cF = this.vN();
            cF && cF.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(FF) {
            this._rotationY = FF, this.setReflectionTextureMatrix(uF.e.RotationY(this._rotationY))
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
          constructor(FF, cF) {
            let IF, sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              AF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              iF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              oF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              GF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              VF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              tF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              RF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              pF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              fF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              MF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              eF = arguments.length > 13 ? arguments[13] : void 0,
              hF = arguments.length > 14 ? arguments[14] : void 0;
            super(cF), this._delayedOnLoad = (0, KF.h)(this, DF), this.onLoadObservable = new rF.c, this.url = (0, KF.h)(this, LF, void 0), this.boundingBoxPosition = ((0, KF.h)(this, CF), (0, KF.h)(this, xF, uF.o.Zero())), this._boundingBoxSize = (0, KF.h)(this, aF), this._rotationY = 0, this._files = (0, KF.h)(this, qF, null), this._forcedExtension = ((0, KF.h)(this, PF), (0, KF.h)(this, TF, null)), this._extensions = ((0, KF.h)(this, dF), (0, KF.h)(this, XF, null)), this._textureMatrix = ((0, KF.h)(this, yF), (0, KF.h)(this, lF, void 0)), this._textureMatrixRefraction = ((0, KF.h)(this, HF), (0, KF.h)(this, OF, new uF.e)), this._format = (0, KF.h)(this, UF), this._buffer = null, SF || (SF = !0, JF.e.prototype._partialLoadFile = function(FF, cF, IF, KF) {
              let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(FF, (FF => {
                IF[cF] = FF, IF._internalCount++, 6 === IF._internalCount && KF(IF)
              }), void 0, void 0, !0, ((FF, cF) => {
                sF && FF && sF(FF.status + " " + FF.statusText, cF)
              }))
            }, JF.e.prototype._cascadeLoadFiles = function(FF, cF, IF) {
              let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const sF = [];
              sF._internalCount = 0;
              for (let AF = 0; AF < 6; AF++) this._partialLoadFile(IF[AF], AF, sF, cF, KF)
            }, JF.e.prototype._cascadeLoadImgs = function(FF, cF, IF, KF) {
              let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                AF = arguments.length > 5 ? arguments[5] : void 0;
              const uF = [];
              uF._internalCount = 0;
              for (let iF = 0; iF < 6; iF++) this._partialLoadImg(KF[iF], iF, uF, FF, cF, IF, sF, AF)
            }, JF.e.prototype._partialLoadImg = function(FF, cF, IF, KF, sF, AF) {
              let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                iF = arguments.length > 7 ? arguments[7] : void 0;
              const bF = (0, zF.c)();
              (0, YF.o)(FF, (FF => {
                IF[cF] = FF, IF._internalCount++, KF && KF.removePendingData(bF), 6 === IF._internalCount && AF && AF(sF, IF)
              }), ((FF, cF) => {
                KF && KF.removePendingData(bF), uF && uF(FF, cF)
              }), KF ? KF.offlineProvider : null, iF), KF && KF.addPendingData(bF)
            }, JF.e.prototype.createCubeTextureBase = function(FF, cF, IF, KF) {
              let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                uF = arguments.length > 6 ? arguments[6] : void 0,
                iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                bF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                oF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                rF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                GF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                YF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                zF = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                JF = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                SF = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const VF = GF || new kF.e(this, 7);
              VF.isCube = !0, VF.url = FF, VF.generateMipMaps = !KF, VF._lodGenerationScale = oF, VF._lodGenerationOffset = rF, VF._useSRGBBuffer = !!JF && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!KF), VF !== GF && (VF.label = FF.substring(0, 60)), this._doNotHandleContextLost || (VF._extension = iF, VF._files = IF, VF._buffer = SF);
              const tF = FF;
              this._transformTextureUrl && !GF && (FF = this._transformTextureUrl(FF));
              const RF = iF ?? function(FF) {
                  const cF = FF.split("?")[0],
                    IF = cF.lastIndexOf(".");
                  return IF > -1 ? cF.substring(IF).toLowerCase() : ""
                }(FF),
                pF = (0, BF.e)(RF),
                fF = (FF, cF) => {
                  VF.dispose(), AF ? AF(FF, cF) : FF && QF.e.Warn(FF)
                },
                MF = (AF, GF) => {
                  FF === tF ? AF && fF(AF.status + " " + AF.statusText, GF) : (QF.e.Warn(`Failed to load ${FF}, falling back to the ${tF}`), this.createCubeTextureBase(tF, cF, IF, !!KF, sF, fF, uF, iF, bF, oF, rF, VF, YF, zF, JF, SF))
                };
              if (pF) pF.then((KF => {
                const AF = FF => {
                  YF && YF(VF, FF), KF.loadCubeData(FF, VF, bF, sF, ((FF, cF) => {
                    fF(FF, cF)
                  }))
                };
                SF ? AF(SF) : IF && 6 === IF.length ? KF.supportCascades ? this._cascadeLoadFiles(cF, (FF => AF(FF.map((FF => new Uint8Array(FF))))), IF, fF) : fF("Textures type does not support cascades.") : this._loadFile(FF, (FF => AF(new Uint8Array(FF))), void 0, cF ? cF.offlineProvider || null : void 0, !0, MF)
              }));
              else {
                if (!IF || 0 === IF.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(cF, VF, ((FF, cF) => {
                  zF && zF(FF, cF)
                }), IF, fF)
              }
              return this._internalTexturesCache.push(VF), VF
            }), this.name = FF, this.url = FF, this._noMipmap = AF, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = uF.e.Identity(), this.coordinatesMode = bF.e.CUBIC_MODE;
            let mF = null;
            null === sF || Array.isArray(sF) ? (this._noMipmap = AF, this._format = VF, this._createPolynomials = pF, IF = sF, this._loaderOptions = eF, this._useSRGBBuffer = hF, this._lodScale = fF, this._lodOffset = MF) : (IF = sF.extensions ?? null, this._noMipmap = sF.noMipmap ?? !1, iF = sF.files ?? null, mF = sF.buffer ?? null, this._format = sF.format ?? 5, tF = sF.prefiltered ?? !1, RF = sF.forcedExtension ?? null, this._createPolynomials = sF.createPolynomials ?? !1, this._lodScale = sF.lodScale ?? .8, this._lodOffset = sF.lodOffset ?? 0, this._loaderOptions = sF.loaderOptions, this._useSRGBBuffer = sF.useSRGBBuffer, this._sphericalPolynomialTargetSize = sF.sphericalPolynomialTargetSize ?? 0, oF = sF.onLoad ?? null, GF = sF.onError ?? null), (FF || iF) && this.updateURL(FF, RF, oF, tF, GF, IF, this.vN()?.useDelayedTextureLoading, iF, mF)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, cF && (this._forcedExtension = cF);
            const oF = FF.lastIndexOf("."),
              rF = cF || (oF > -1 ? FF.substring(oF).toLowerCase() : ""),
              GF = 0 === rF.indexOf(".dds"),
              kF = 0 === rF.indexOf(".env"),
              QF = 0 === rF.indexOf(".basis");
            if (kF ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = KF, KF && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), iF) this._files = iF;
            else if (QF || kF || GF || AF || (AF = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, AF) {
              for (let cF = 0; cF < AF.length; cF++) this._files.push(FF + AF[cF]);
              this._extensions = AF
            }
            this._buffer = bF, uF ? (this.delayLoadState = 4, this._delayedOnLoad = IF, this._delayedOnError = sF) : this._loadTexture(IF, sF)
          }
          delayLoad(FF) {
            4 === this.delayLoadState && (FF && (this._forcedExtension = FF), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(FF) {
            if (FF.updateFlag === this._textureMatrix.updateFlag) return;
            if (FF.isIdentity() !== this._textureMatrix.isIdentity() && this.vN()?.markAllMaterialsAsDirty(1, (FF => -1 !== FF.getActiveTextures().indexOf(this))), this._textureMatrix = FF, !this.vN()?.useRightHandedSystem) return;
            const cF = uF.l.vY[0],
              IF = uF.l.Quaternion[0],
              KF = uF.l.vY[1];
            this._textureMatrix.decompose(cF, IF, KF), IF.z *= -1, IF.w *= -1, uF.e.ComposeToRef(cF, IF, KF, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.vN()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const IF = this.vN(),
              KF = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const sF = () => {
                this.onLoadObservable.notifyObservers(this), KF && (KF.dispose(), this.vN()?.markAllMaterialsAsDirty(1)), FF && FF()
              },
              uF = (FF, IF) => {
                this._loadingError = !0, this._errorObject = {
                  message: FF,
                  exception: IF
                }, cF && cF(FF, IF), bF.e.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? AF.b.SetImmediate((() => sF())) : this._texture.onLoadedObservable.add((() => sF())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, IF, this._lodScale, this._lodOffset, FF, uF, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, IF, this._files, this._noMipmap, FF, uF, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let cF = 0;
            const IF = this.irradianceTexture,
              KF = GF.b.Clone((() => {
                const IF = new FF(this.url, this.vN() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return cF = IF.uniqueId, IF
              }), this);
            return KF.uniqueId = cF, IF && !this.irradianceTexture && (this.irradianceTexture = IF), KF
          }
        }, (() => {
          const AF = "function" === typeof Symbol && Symbol.metadata ? Object.create(eF[Symbol.metadata] ?? null) : void 0;
          cF = [(0, sF.K)()], IF = [(0, sF.I)()], oF = [(0, sF.I)()], VF = [(0, sF.K)("rotationY")], tF = [(0, sF.K)("files")], RF = [(0, sF.K)("forcedExtension")], pF = [(0, sF.K)("extensions")], fF = [(0, sF.r)("textureMatrix")], MF = [(0, sF.r)("textureMatrixRefraction")], (0, KF.f)(FF, null, oF, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: FF => "boundingBoxSize" in FF,
              get: FF => FF.boundingBoxSize
            },
            metadata: AF
          }, null, DF), (0, KF.f)(FF, null, VF, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: FF => "rotationY" in FF,
              set: (FF, cF) => {
                FF.rotationY = cF
              }
            },
            metadata: AF
          }, null, DF), (0, KF.f)(null, null, cF, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: FF => "url" in FF,
              get: FF => FF.url,
              set: (FF, cF) => {
                FF.url = cF
              }
            },
            metadata: AF
          }, LF, CF), (0, KF.f)(null, null, IF, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: FF => "boundingBoxPosition" in FF,
              get: FF => FF.boundingBoxPosition,
              set: (FF, cF) => {
                FF.boundingBoxPosition = cF
              }
            },
            metadata: AF
          }, xF, aF), (0, KF.f)(null, null, tF, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: FF => "_files" in FF,
              get: FF => FF._files,
              set: (FF, cF) => {
                FF._files = cF
              }
            },
            metadata: AF
          }, qF, PF), (0, KF.f)(null, null, RF, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: FF => "_forcedExtension" in FF,
              get: FF => FF._forcedExtension,
              set: (FF, cF) => {
                FF._forcedExtension = cF
              }
            },
            metadata: AF
          }, TF, dF), (0, KF.f)(null, null, pF, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "_extensions" in FF,
              get: FF => FF._extensions,
              set: (FF, cF) => {
                FF._extensions = cF
              }
            },
            metadata: AF
          }, XF, yF), (0, KF.f)(null, null, fF, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: FF => "_textureMatrix" in FF,
              get: FF => FF._textureMatrix,
              set: (FF, cF) => {
                FF._textureMatrix = cF
              }
            },
            metadata: AF
          }, lF, HF), (0, KF.f)(null, null, MF, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: FF => "_textureMatrixRefraction" in FF,
              get: FF => FF._textureMatrixRefraction,
              set: (FF, cF) => {
                FF._textureMatrixRefraction = cF
              }
            },
            metadata: AF
          }, OF, UF), AF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: AF
          })
        })(), FF
      })(),
      tF = !1;

    function RF(FF, cF, IF) {
      let KF = "";
      for (const sF of FF) KF += sF;
      return new VF(KF, cF, null, IF, FF)
    }

    function pF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const sF = cF.useDelayedTextureLoading;
      cF.useDelayedTextureLoading = !1;
      const AF = new VF(FF, cF, null, !1, null, null, null, void 0, !0, IF, KF);
      return cF.useDelayedTextureLoading = sF, AF
    }

    function fF(FF, cF, IF) {
      const KF = GF.b.Parse((() => {
        let KF = !1;
        return FF.prefiltered && (KF = FF.prefiltered), new VF(IF + (FF.url ?? FF.name), cF, FF.extensions, !1, FF.files || null, null, null, void 0, KF, FF.forcedExtension)
      }), FF, cF);
      if (FF.boundingBoxPosition && (KF.boundingBoxPosition = uF.o.FromArray(FF.boundingBoxPosition)), FF.boundingBoxSize && (KF.boundingBoxSize = uF.o.FromArray(FF.boundingBoxSize)), FF.animations)
        for (let sF = 0; sF < FF.animations.length; sF++) {
          const cF = FF.animations[sF],
            IF = (0, oF.e)("BABYLON.Animation");
          IF && KF.animations.push(IF.Parse(cF))
        }
      return KF
    }
    tF || (tF = !0, VF.CreateFromImages = RF, VF.CreateFromPrefilteredData = pF, VF.Parse = fF, bF.e._CubeTextureParser = fF, (0, oF.i)("BABYLON.CubeTexture", VF))
  },
  44553: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(41720),
      sF = IF(43929),
      AF = IF(43402),
      uF = IF(43307),
      iF = IF(43296);
    let bF = !1;
    class oF extends sF.e {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          rF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          GF = arguments.length > 6 ? arguments[6] : void 0;
        const kF = !IF || IF._isScene;
        super(null, kF ? IF : IF?.bB, kF ? !KF : IF, GF, oF, void 0, void 0, void 0, void 0, rF), bF || (bF = !0, uF.ThinEngine.prototype.createDynamicTexture = function(FF, cF, IF, KF) {
          const sF = new iF.e(this, 4);
          return sF.baseWidth = FF, sF.baseHeight = cF, IF && (FF = this.needPOTTextures ? (0, AF.d)(FF, this._caps.maxTextureSize) : FF, cF = this.needPOTTextures ? (0, AF.d)(cF, this._caps.maxTextureSize) : cF), sF.width = FF, sF.height = cF, sF.isReady = !1, sF.generateMipMaps = IF, sF.samplingMode = KF, this.updateTextureSamplingMode(KF, sF), this._internalTexturesCache.push(sF), sF
        }, uF.ThinEngine.prototype.updateDynamicTexture = function(FF, cF, IF) {
          let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            sF = arguments.length > 4 ? arguments[4] : void 0,
            AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!FF) return;
          const uF = this._gl,
            iF = uF.TEXTURE_2D,
            bF = this._bindTextureDirectly(iF, FF, !0, AF);
          this._unpackFlipY(void 0 === IF ? FF.invertY : IF), KF && uF.pixelStorei(uF.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const oF = this._getWebGLTextureType(FF.type),
            rF = this._getInternalFormat(sF || FF.format),
            GF = this._getRGBABufferInternalSizedFormat(FF.type, rF);
          uF.texImage2D(iF, 0, GF, rF, oF, cF), FF.generateMipMaps && uF.generateMipmap(iF), bF || this._bindTextureDirectly(iF, null), KF && uF.pixelStorei(uF.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), sF && (FF.format = sF), FF._dynamicTextureSource = cF, FF._premulAlpha = KF, FF.invertY = IF || !1, FF.isReady = !0
        }), this.name = FF, this.wrapU = sF.e.CLAMP_ADDRESSMODE, this.wrapV = sF.e.CLAMP_ADDRESSMODE, this._generateMipMaps = KF;
        const QF = this._getEngine();
        if (!QF) return;
        if (cF.getContext) this._canvas = cF, this._ownCanvas = !1, this._texture = QF.createDynamicTexture(this._canvas.width, this._canvas.height, KF, oF);
        else {
          this._canvas = QF.createCanvas(1, 1), this._ownCanvas = !0;
          const FF = cF;
          FF.width || 0 === FF.width ? this._texture = QF.createDynamicTexture(FF.width, FF.height, KF, oF) : this._texture = QF.createDynamicTexture(cF, cF, KF, oF)
        }
        const YF = this.getSize();
        this._canvas.width !== YF.width && (this._canvas.width = YF.width), this._canvas.height !== YF.height && (this._canvas.height = YF.height), this._context = this._canvas.getContext("2d")
      }
      getClassName() {
        return "DynamicTexture"
      }
      get canRescale() {
        return !0
      }
      _recreate(FF) {
        this._canvas.width = FF.width, this._canvas.height = FF.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(FF.width, FF.height, this._generateMipMaps, this.samplingMode)
      }
      scale(FF) {
        const cF = this.getSize();
        cF.width *= FF, cF.height *= FF, this._recreate(cF)
      }
      scaleTo(FF, cF) {
        const IF = this.getSize();
        IF.width = FF, IF.height = cF, this._recreate(IF)
      }
      getContext() {
        return this._context
      }
      clear(FF) {
        const cF = this.getSize();
        FF && (this._context.fillStyle = FF), this._context.clearRect(0, 0, cF.width, cF.height)
      }
      update(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === FF || FF, cF, this._format || void 0, void 0, IF)
      }
      drawText(FF, cF, IF, KF, sF, AF, uF) {
        let iF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const bF = this.getSize();
        if (AF && (this._context.fillStyle = AF, this._context.fillRect(0, 0, bF.width, bF.height)), this._context.font = KF, null === cF || void 0 === cF) {
          const IF = this._context.measureText(FF);
          cF = (bF.width - IF.width) / 2
        }
        if (null === IF || void 0 === IF) {
          const FF = parseInt(KF.replace(/\D/g, ""));
          IF = bF.height / 2 + FF / 3.65
        }
        this._context.fillStyle = sF || "", this._context.fillText(FF, cF, IF), iF && this.update(uF)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const FF = this.vN();
        if (!FF) return this;
        const cF = this.getSize(),
          IF = new oF(this.name, cF, FF, this._generateMipMaps);
        return IF.hasAlpha = this.hasAlpha, IF.level = this.level, IF.wrapU = this.wrapU, IF.wrapV = this.wrapV, IF
      }
      serialize() {
        const FF = this.vN();
        FF && !FF.isReady() && KF.e.Warn("The scene must be ready before serializing the dynamic texture");
        const cF = super.serialize();
        return oF._IsCanvasElement(this._canvas) && (cF.base64String = this._canvas.toDataURL()), cF.invertY = this._invertY, cF.samplingMode = this.samplingMode, cF
      }
      static _IsCanvasElement(FF) {
        return void 0 !== FF.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  44520: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43929);
    class sF extends KF.e {
      get depth() {
        return this._depth
      }
      constructor(FF, cF, IF, sF, AF, uF) {
        let iF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          bF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          oF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : KF.e.TRILINEAR_SAMPLINGMODE,
          rF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          GF = arguments.length > 10 ? arguments[10] : void 0,
          kF = arguments.length > 11 ? arguments[11] : void 0;
        super(null, uF, !iF, bF), this.format = AF, this._texture = uF.gY().createRawTexture2DArray(FF, cF, IF, sF, AF, iF, bF, oF, null, rF, GF ?? 0, kF), this._depth = sF, this.is2DArray = !0
      }
      update(FF) {
        this.updateMipLevel(FF, 0)
      }
      updateMipLevel(FF, cF) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, cF)
      }
      static CreateRGBATexture(FF, cF, IF, KF, AF) {
        return new sF(FF, cF, IF, KF, 5, AF, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  44512: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF.b
    });
    var KF = IF(43824);
    (0, KF.d)()
  },
  43543: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF.g
    });
    var KF = IF(43549);
    (0, KF.c)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);