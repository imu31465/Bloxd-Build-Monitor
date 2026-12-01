export const id = 305;
export const ids = [305];
export const modules = {
  43030: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => tF
    });
    var HF = pF(41093),
      oF = pF(42835),
      vF = pF(43012),
      WF = {};
    class tF {
      constructor(FF) {
        this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
      }
      add(FF) {
        const jF = FF.getSimpleName();
        this.attached[jF] ? HF.e.Warn("camera input of type " + jF + " already exists on camera") : (this.attached[jF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(this.noPreventDefault))
      }
      remove(FF) {
        for (const jF in this.attached) {
          const pF = this.attached[jF];
          if (pF === FF) return pF.detachControl(), pF.camera = null, delete this.attached[jF], void this.rebuildInputCheck()
        }
      }
      removeByType(FF) {
        for (const jF in this.attached) {
          const pF = this.attached[jF];
          pF.getClassName() === FF && (pF.detachControl(), pF.camera = null, delete this.attached[jF], this.rebuildInputCheck())
        }
      }
      _addCheckInputs(FF) {
        const jF = this.checkInputs;
        return () => {
          jF(), FF()
        }
      }
      attachInput(FF) {
        this.attachedToElement && FF.attachControl(this.noPreventDefault)
      }
      attachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!this.attachedToElement) {
          FF = !vF.e.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
          for (const jF in this.attached) this.attached[jF].attachControl(FF)
        }
      }
      detachElement() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (const jF in this.attached) this.attached[jF].detachControl(), FF && (this.attached[jF].camera = null);
        this.attachedToElement = !1
      }
      rebuildInputCheck() {
        this.checkInputs = () => {};
        for (const FF in this.attached) {
          const jF = this.attached[FF];
          jF.checkInputs && (this.checkInputs = this._addCheckInputs(jF.checkInputs.bind(jF)))
        }
      }
      clear() {
        this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
      }
      serialize(FF) {
        const jF = {};
        for (const pF in this.attached) {
          const FF = this.attached[pF],
            HF = oF.b.Serialize(FF);
          jF[FF.getClassName()] = HF
        }
        FF.inputsmgr = jF
      }
      parse(FF) {
        const jF = FF.inputsmgr;
        if (jF) {
          this.clear();
          for (const FF in jF) {
            const pF = WF[FF];
            if (pF) {
              const HF = jF[FF],
                vF = oF.b.Parse((() => new pF), HF, null);
              this.add(vF)
            }
          }
        } else
          for (const pF in this.attached) {
            const jF = WF[this.attached[pF].getClassName()];
            if (jF) {
              const HF = oF.b.Parse((() => new jF), FF, null);
              this.remove(this.attached[pF]), this.add(HF)
            }
          }
      }
    }
  },
  43737: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => RF
    });
    var HF = pF(42813),
      oF = pF(42815),
      vF = pF(42701),
      WF = pF(39410),
      tF = pF(42807),
      KF = pF(43248),
      zF = pF(39443),
      CF = pF(39429),
      qF = pF(42835),
      gF = pF(42641),
      iF = pF(41093),
      lF = pF(42853),
      sF = pF(40227),
      ZF = pF(42895);
    var yF = pF(42709);
    let JF = !1;
    let RF = (() => {
        var FF;
        let jF, pF, zF, RF, DF, hF, bF, OF, YF, XF = tF.b,
          QF = [],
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
          AF = [];
        return FF = class extends XF {
          set boundingBoxSize(FF) {
            if (this._boundingBoxSize && this._boundingBoxSize.equals(FF)) return;
            this._boundingBoxSize = FF;
            const jF = this.TE();
            jF && jF.markAllMaterialsAsDirty(1)
          }
          get boundingBoxSize() {
            return this._boundingBoxSize
          }
          set rotationY(FF) {
            this._rotationY = FF, this.setReflectionTextureMatrix(WF.e.RotationY(this._rotationY))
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
          constructor(FF, jF) {
            let pF, oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              zF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              qF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
              RF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
              DF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
              hF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
              bF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
              OF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
              YF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
              XF = arguments.length > 13 ? arguments[13] : void 0,
              UF = arguments.length > 14 ? arguments[14] : void 0;
            super(jF), this._delayedOnLoad = (0, HF.k)(this, QF), this.onLoadObservable = new CF.d, this.url = (0, HF.k)(this, mF, void 0), this.boundingBoxPosition = ((0, HF.k)(this, IF), (0, HF.k)(this, MF, WF.q.Zero())), this._boundingBoxSize = (0, HF.k)(this, TF), this._rotationY = 0, this._files = (0, HF.k)(this, LF, null), this._forcedExtension = ((0, HF.k)(this, xF), (0, HF.k)(this, fF, null)), this._extensions = ((0, HF.k)(this, aF), (0, HF.k)(this, VF, null)), this._textureMatrix = ((0, HF.k)(this, EF), (0, HF.k)(this, dF, void 0)), this._textureMatrixRefraction = ((0, HF.k)(this, nF), (0, HF.k)(this, BF, new WF.e)), this._format = (0, HF.k)(this, AF), this._buffer = null, JF || (JF = !0, yF.b.prototype._partialLoadFile = function(FF, jF, pF, HF) {
              let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
              this._loadFile(FF, (FF => {
                pF[jF] = FF, pF._internalCount++, 6 === pF._internalCount && HF(pF)
              }), void 0, void 0, !0, ((FF, jF) => {
                oF && FF && oF(FF.status + " " + FF.statusText, jF)
              }))
            }, yF.b.prototype._cascadeLoadFiles = function(FF, jF, pF) {
              let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
              const oF = [];
              oF._internalCount = 0;
              for (let vF = 0; vF < 6; vF++) this._partialLoadFile(pF[vF], vF, oF, jF, HF)
            }, yF.b.prototype._cascadeLoadImgs = function(FF, jF, pF, HF) {
              let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vF = arguments.length > 5 ? arguments[5] : void 0;
              const WF = [];
              WF._internalCount = 0;
              for (let tF = 0; tF < 6; tF++) this._partialLoadImg(HF[tF], tF, WF, FF, jF, pF, oF, vF)
            }, yF.b.prototype._partialLoadImg = function(FF, jF, pF, HF, oF, vF) {
              let WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
                tF = arguments.length > 7 ? arguments[7] : void 0;
              const KF = (0, sF.b)();
              (0, lF.u)(FF, (FF => {
                pF[jF] = FF, pF._internalCount++, HF && HF.removePendingData(KF), 6 === pF._internalCount && vF && vF(oF, pF)
              }), ((FF, jF) => {
                HF && HF.removePendingData(KF), WF && WF(FF, jF)
              }), HF ? HF.offlineProvider : null, tF), HF && HF.addPendingData(KF)
            }, yF.b.prototype.createCubeTextureBase = function(FF, jF, pF, HF) {
              let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
                vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
                WF = arguments.length > 6 ? arguments[6] : void 0,
                tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
                KF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
                zF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
                CF = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 0,
                qF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : null,
                lF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : null,
                sF = arguments.length > 13 && void 0 !== arguments[13] ? arguments[13] : null,
                yF = arguments.length > 14 && void 0 !== arguments[14] && arguments[14],
                JF = arguments.length > 15 && void 0 !== arguments[15] ? arguments[15] : null;
              const RF = qF || new gF.d(this, 7);
              RF.isCube = !0, RF.url = FF, RF.generateMipMaps = !HF, RF._lodGenerationScale = zF, RF._lodGenerationOffset = CF, RF._useSRGBBuffer = !!yF && this._caps.supportSRGBBuffers && (this.version > 1 || this.isWebGPU || !!HF), RF !== qF && (RF.label = FF.substring(0, 60)), this._doNotHandleContextLost || (RF._extension = tF, RF._files = pF, RF._buffer = JF);
              const DF = FF;
              this._transformTextureUrl && !qF && (FF = this._transformTextureUrl(FF));
              const hF = tF ?? function(FF) {
                  const jF = FF.split("?")[0],
                    pF = jF.lastIndexOf(".");
                  return pF > -1 ? jF.substring(pF).toLowerCase() : ""
                }(FF),
                bF = (0, ZF.e)(hF),
                OF = (FF, jF) => {
                  RF.dispose(), vF ? vF(FF, jF) : FF && iF.e.Warn(FF)
                },
                YF = (vF, qF) => {
                  FF === DF ? vF && OF(vF.status + " " + vF.statusText, qF) : (iF.e.Warn(`Failed to load ${FF}, falling back to the ${DF}`), this.createCubeTextureBase(DF, jF, pF, !!HF, oF, OF, WF, tF, KF, zF, CF, RF, lF, sF, yF, JF))
                };
              if (bF) bF.then((HF => {
                const vF = FF => {
                  lF && lF(RF, FF), HF.loadCubeData(FF, RF, KF, oF, ((FF, jF) => {
                    OF(FF, jF)
                  }))
                };
                JF ? vF(JF) : pF && 6 === pF.length ? HF.supportCascades ? this._cascadeLoadFiles(jF, (FF => vF(FF.map((FF => new Uint8Array(FF))))), pF, OF) : OF("Textures type does not support cascades.") : this._loadFile(FF, (FF => vF(new Uint8Array(FF))), void 0, jF ? jF.offlineProvider || null : void 0, !0, YF)
              }));
              else {
                if (!pF || 0 === pF.length) throw new Error("Cannot load cubemap because files were not defined, or the correct loader was not found.");
                this._cascadeLoadImgs(jF, RF, ((FF, jF) => {
                  sF && sF(FF, jF)
                }), pF, OF)
              }
              return this._internalTexturesCache.push(RF), RF
            }), this.name = FF, this.url = FF, this._noMipmap = vF, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = WF.e.Identity(), this.coordinatesMode = KF.g.CUBIC_MODE;
            let eF = null;
            null === oF || Array.isArray(oF) ? (this._noMipmap = vF, this._format = RF, this._createPolynomials = bF, pF = oF, this._loaderOptions = XF, this._useSRGBBuffer = UF, this._lodScale = OF, this._lodOffset = YF) : (pF = oF.extensions ?? null, this._noMipmap = oF.noMipmap ?? !1, tF = oF.files ?? null, eF = oF.buffer ?? null, this._format = oF.format ?? 5, DF = oF.prefiltered ?? !1, hF = oF.forcedExtension ?? null, this._createPolynomials = oF.createPolynomials ?? !1, this._lodScale = oF.lodScale ?? .8, this._lodOffset = oF.lodOffset ?? 0, this._loaderOptions = oF.loaderOptions, this._useSRGBBuffer = oF.useSRGBBuffer, this._sphericalPolynomialTargetSize = oF.sphericalPolynomialTargetSize ?? 0, zF = oF.onLoad ?? null, qF = oF.onError ?? null), (FF || tF) && this.updateURL(FF, hF, zF, DF, qF, pF, this.TE()?.useDelayedTextureLoading, tF, eF)
          }
          getClassName() {
            return "CubeTexture"
          }
          updateURL(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
              HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
              oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
              vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
              WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
              tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
              KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
            this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, jF && (this._forcedExtension = jF);
            const zF = FF.lastIndexOf("."),
              CF = jF || (zF > -1 ? FF.substring(zF).toLowerCase() : ""),
              qF = 0 === CF.indexOf(".dds"),
              gF = 0 === CF.indexOf(".env"),
              iF = 0 === CF.indexOf(".basis");
            if (gF ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = HF, HF && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), tF) this._files = tF;
            else if (iF || gF || qF || vF || (vF = ["_px.jpg", "_py.jpg", "_pz.jpg", "_nx.jpg", "_ny.jpg", "_nz.jpg"]), this._files = this._files || [], this._files.length = 0, vF) {
              for (let jF = 0; jF < vF.length; jF++) this._files.push(FF + vF[jF]);
              this._extensions = vF
            }
            this._buffer = KF, WF ? (this.delayLoadState = 4, this._delayedOnLoad = pF, this._delayedOnError = oF) : this._loadTexture(pF, oF)
          }
          delayLoad(FF) {
            4 === this.delayLoadState && (FF && (this._forcedExtension = FF), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
          }
          getReflectionTextureMatrix() {
            return this._textureMatrix
          }
          setReflectionTextureMatrix(FF) {
            if (FF.updateFlag === this._textureMatrix.updateFlag) return;
            if (FF.isIdentity() !== this._textureMatrix.isIdentity() && this.TE()?.markAllMaterialsAsDirty(1, (FF => -1 !== FF.getActiveTextures().indexOf(this))), this._textureMatrix = FF, !this.TE()?.useRightHandedSystem) return;
            const jF = WF.m.wl[0],
              pF = WF.m.Quaternion[0],
              HF = WF.m.wl[1];
            this._textureMatrix.decompose(jF, pF, HF), pF.z *= -1, pF.w *= -1, WF.e.ComposeToRef(jF, pF, HF, this._textureMatrixRefraction)
          }
          getRefractionTextureMatrix() {
            return this.TE()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
          }
          _loadTexture() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            const pF = this.TE(),
              HF = this._texture;
            this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
            const oF = () => {
                this.onLoadObservable.notifyObservers(this), HF && (HF.dispose(), this.TE()?.markAllMaterialsAsDirty(1)), FF && FF()
              },
              WF = (FF, pF) => {
                this._loadingError = !0, this._errorObject = {
                  message: FF,
                  exception: pF
                }, jF && jF(FF, pF), KF.g.OnTextureLoadErrorObservable.notifyObservers(this)
              };
            this._texture ? this._texture.isReady ? vF.e.SetImmediate((() => oF())) : this._texture.onLoadedObservable.add((() => oF())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, pF, this._lodScale, this._lodOffset, FF, WF, this._format, this._forcedExtension, this._createPolynomials, this._buffer) : this._texture = this._getEngine().createCubeTexture(this.url, pF, this._files, this._noMipmap, FF, WF, this._format, this._forcedExtension, !1, this._lodScale, this._lodOffset, null, this._loaderOptions, !!this._useSRGBBuffer, this._buffer), this._texture?.onLoadedObservable.add((() => this.onLoadObservable.notifyObservers(this))))
          }
          clone() {
            let jF = 0;
            const pF = this.irradianceTexture,
              HF = qF.b.Clone((() => {
                const pF = new FF(this.url, this.TE() || this._getEngine(), this._extensions, this._noMipmap, this._files);
                return jF = pF.uniqueId, pF
              }), this);
            return HF.uniqueId = jF, pF && !this.irradianceTexture && (this.irradianceTexture = pF), HF
          }
        }, (() => {
          const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(XF[Symbol.metadata] ?? null) : void 0;
          jF = [(0, oF.I)()], pF = [(0, oF.F)()], zF = [(0, oF.F)()], RF = [(0, oF.I)("rotationY")], DF = [(0, oF.I)("files")], hF = [(0, oF.I)("forcedExtension")], bF = [(0, oF.I)("extensions")], OF = [(0, oF.r)("textureMatrix")], YF = [(0, oF.r)("textureMatrixRefraction")], (0, HF.i)(FF, null, zF, {
            kind: "getter",
            name: "boundingBoxSize",
            static: !1,
            private: !1,
            access: {
              has: FF => "boundingBoxSize" in FF,
              get: FF => FF.boundingBoxSize
            },
            metadata: vF
          }, null, QF), (0, HF.i)(FF, null, RF, {
            kind: "setter",
            name: "rotationY",
            static: !1,
            private: !1,
            access: {
              has: FF => "rotationY" in FF,
              set: (FF, jF) => {
                FF.rotationY = jF
              }
            },
            metadata: vF
          }, null, QF), (0, HF.i)(null, null, jF, {
            kind: "field",
            name: "url",
            static: !1,
            private: !1,
            access: {
              has: FF => "url" in FF,
              get: FF => FF.url,
              set: (FF, jF) => {
                FF.url = jF
              }
            },
            metadata: vF
          }, mF, IF), (0, HF.i)(null, null, pF, {
            kind: "field",
            name: "boundingBoxPosition",
            static: !1,
            private: !1,
            access: {
              has: FF => "boundingBoxPosition" in FF,
              get: FF => FF.boundingBoxPosition,
              set: (FF, jF) => {
                FF.boundingBoxPosition = jF
              }
            },
            metadata: vF
          }, MF, TF), (0, HF.i)(null, null, DF, {
            kind: "field",
            name: "_files",
            static: !1,
            private: !1,
            access: {
              has: FF => "_files" in FF,
              get: FF => FF._files,
              set: (FF, jF) => {
                FF._files = jF
              }
            },
            metadata: vF
          }, LF, xF), (0, HF.i)(null, null, hF, {
            kind: "field",
            name: "_forcedExtension",
            static: !1,
            private: !1,
            access: {
              has: FF => "_forcedExtension" in FF,
              get: FF => FF._forcedExtension,
              set: (FF, jF) => {
                FF._forcedExtension = jF
              }
            },
            metadata: vF
          }, fF, aF), (0, HF.i)(null, null, bF, {
            kind: "field",
            name: "_extensions",
            static: !1,
            private: !1,
            access: {
              has: FF => "_extensions" in FF,
              get: FF => FF._extensions,
              set: (FF, jF) => {
                FF._extensions = jF
              }
            },
            metadata: vF
          }, VF, EF), (0, HF.i)(null, null, OF, {
            kind: "field",
            name: "_textureMatrix",
            static: !1,
            private: !1,
            access: {
              has: FF => "_textureMatrix" in FF,
              get: FF => FF._textureMatrix,
              set: (FF, jF) => {
                FF._textureMatrix = jF
              }
            },
            metadata: vF
          }, dF, nF), (0, HF.i)(null, null, YF, {
            kind: "field",
            name: "_textureMatrixRefraction",
            static: !1,
            private: !1,
            access: {
              has: FF => "_textureMatrixRefraction" in FF,
              get: FF => FF._textureMatrixRefraction,
              set: (FF, jF) => {
                FF._textureMatrixRefraction = jF
              }
            },
            metadata: vF
          }, BF, AF), vF && Object.defineProperty(FF, Symbol.metadata, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: vF
          })
        })(), FF
      })(),
      DF = !1;

    function hF(FF, jF, pF) {
      let HF = "";
      for (const oF of FF) HF += oF;
      return new RF(HF, jF, null, pF, FF)
    }

    function bF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
      const oF = jF.useDelayedTextureLoading;
      jF.useDelayedTextureLoading = !1;
      const vF = new RF(FF, jF, null, !1, null, null, null, void 0, !0, pF, HF);
      return jF.useDelayedTextureLoading = oF, vF
    }

    function OF(FF, jF, pF) {
      const HF = qF.b.Parse((() => {
        let HF = !1;
        return FF.prefiltered && (HF = FF.prefiltered), new RF(pF + (FF.url ?? FF.name), jF, FF.extensions, !1, FF.files || null, null, null, void 0, HF, FF.forcedExtension)
      }), FF, jF);
      if (FF.boundingBoxPosition && (HF.boundingBoxPosition = WF.q.FromArray(FF.boundingBoxPosition)), FF.boundingBoxSize && (HF.boundingBoxSize = WF.q.FromArray(FF.boundingBoxSize)), FF.animations)
        for (let oF = 0; oF < FF.animations.length; oF++) {
          const jF = FF.animations[oF],
            pF = (0, zF.c)("BABYLON.Animation");
          pF && HF.animations.push(pF.Parse(jF))
        }
      return HF
    }
    DF || (DF = !0, RF.CreateFromImages = hF, RF.CreateFromPrefilteredData = bF, RF.Parse = OF, KF.g._CubeTextureParser = OF, (0, zF.d)("BABYLON.CubeTexture", RF))
  },
  43784: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF
    });
    var HF = pF(41093),
      oF = pF(43248),
      vF = pF(42745),
      WF = pF(42657),
      tF = pF(42641);
    let KF = !1;
    class zF extends oF.g {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
          zF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
          CF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
          qF = arguments.length > 6 ? arguments[6] : void 0;
        const gF = !pF || pF._isScene;
        super(null, gF ? pF : pF?.CZ, gF ? !HF : pF, qF, zF, void 0, void 0, void 0, void 0, CF), KF || (KF = !0, WF.ThinEngine.prototype.createDynamicTexture = function(FF, jF, pF, HF) {
          const oF = new tF.d(this, 4);
          return oF.baseWidth = FF, oF.baseHeight = jF, pF && (FF = this.needPOTTextures ? (0, vF.f)(FF, this._caps.maxTextureSize) : FF, jF = this.needPOTTextures ? (0, vF.f)(jF, this._caps.maxTextureSize) : jF), oF.width = FF, oF.height = jF, oF.isReady = !1, oF.generateMipMaps = pF, oF.samplingMode = HF, this.updateTextureSamplingMode(HF, oF), this._internalTexturesCache.push(oF), oF
        }, WF.ThinEngine.prototype.updateDynamicTexture = function(FF, jF, pF) {
          let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            oF = arguments.length > 4 ? arguments[4] : void 0,
            vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
          if (!FF) return;
          const WF = this._gl,
            tF = WF.TEXTURE_2D,
            KF = this._bindTextureDirectly(tF, FF, !0, vF);
          this._unpackFlipY(void 0 === pF ? FF.invertY : pF), HF && WF.pixelStorei(WF.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 1);
          const zF = this._getWebGLTextureType(FF.type),
            CF = this._getInternalFormat(oF || FF.format),
            qF = this._getRGBABufferInternalSizedFormat(FF.type, CF);
          WF.texImage2D(tF, 0, qF, CF, zF, jF), FF.generateMipMaps && WF.generateMipmap(tF), KF || this._bindTextureDirectly(tF, null), HF && WF.pixelStorei(WF.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0), oF && (FF.format = oF), FF._dynamicTextureSource = jF, FF._premulAlpha = HF, FF.invertY = pF || !1, FF.isReady = !0
        }), this.name = FF, this.wrapU = oF.g.CLAMP_ADDRESSMODE, this.wrapV = oF.g.CLAMP_ADDRESSMODE, this._generateMipMaps = HF;
        const iF = this._getEngine();
        if (!iF) return;
        if (jF.getContext) this._canvas = jF, this._ownCanvas = !1, this._texture = iF.createDynamicTexture(this._canvas.width, this._canvas.height, HF, zF);
        else {
          this._canvas = iF.createCanvas(1, 1), this._ownCanvas = !0;
          const FF = jF;
          FF.width || 0 === FF.width ? this._texture = iF.createDynamicTexture(FF.width, FF.height, HF, zF) : this._texture = iF.createDynamicTexture(jF, jF, HF, zF)
        }
        const lF = this.getSize();
        this._canvas.width !== lF.width && (this._canvas.width = lF.width), this._canvas.height !== lF.height && (this._canvas.height = lF.height), this._context = this._canvas.getContext("2d")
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
        const jF = this.getSize();
        jF.width *= FF, jF.height *= FF, this._recreate(jF)
      }
      scaleTo(FF, jF) {
        const pF = this.getSize();
        pF.width = FF, pF.height = jF, this._recreate(pF)
      }
      getContext() {
        return this._context
      }
      clear(FF) {
        const jF = this.getSize();
        FF && (this._context.fillStyle = FF), this._context.clearRect(0, 0, jF.width, jF.height)
      }
      update(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === FF || FF, jF, this._format || void 0, void 0, pF)
      }
      drawText(FF, jF, pF, HF, oF, vF, WF) {
        let tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
        const KF = this.getSize();
        if (vF && (this._context.fillStyle = vF, this._context.fillRect(0, 0, KF.width, KF.height)), this._context.font = HF, null === jF || void 0 === jF) {
          const pF = this._context.measureText(FF);
          jF = (KF.width - pF.width) / 2
        }
        if (null === pF || void 0 === pF) {
          const FF = parseInt(HF.replace(/\D/g, ""));
          pF = KF.height / 2 + FF / 3.65
        }
        this._context.fillStyle = oF || "", this._context.fillText(FF, jF, pF), tF && this.update(WF)
      }
      dispose() {
        super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
      }
      clone() {
        const FF = this.TE();
        if (!FF) return this;
        const jF = this.getSize(),
          pF = new zF(this.name, jF, FF, this._generateMipMaps);
        return pF.hasAlpha = this.hasAlpha, pF.level = this.level, pF.wrapU = this.wrapU, pF.wrapV = this.wrapV, pF
      }
      serialize() {
        const FF = this.TE();
        FF && !FF.isReady() && HF.e.Warn("The scene must be ready before serializing the dynamic texture");
        const jF = super.serialize();
        return zF._IsCanvasElement(this._canvas) && (jF.base64String = this._canvas.toDataURL()), jF.invertY = this._invertY, jF.samplingMode = this.samplingMode, jF
      }
      static _IsCanvasElement(FF) {
        return void 0 !== FF.toDataURL
      }
      _rebuild() {
        this.update()
      }
    }
  },
  43756: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(43248);
    class oF extends HF.g {
      get depth() {
        return this._depth
      }
      constructor(FF, jF, pF, oF, vF, WF) {
        let tF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
          zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : HF.g.TRILINEAR_SAMPLINGMODE,
          CF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          qF = arguments.length > 10 ? arguments[10] : void 0,
          gF = arguments.length > 11 ? arguments[11] : void 0;
        super(null, WF, !tF, KF), this.format = vF, this._texture = WF.Gl().createRawTexture2DArray(FF, jF, pF, oF, vF, tF, KF, zF, null, CF, qF ?? 0, gF), this._depth = oF, this.is2DArray = !0
      }
      update(FF) {
        this.updateMipLevel(FF, 0)
      }
      updateMipLevel(FF, jF) {
        this._texture && this._getEngine().updateRawTexture2DArray(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, jF)
      }
      static CreateRGBATexture(FF, jF, pF, HF, vF) {
        return new oF(FF, jF, pF, HF, 5, vF, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0)
      }
    }
  },
  43748: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => HF.d
    });
    var HF = pF(43145);
    (0, HF.g)()
  },
  42903: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF.e
    });
    var HF = pF(42907);
    (0, HF.d)()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);