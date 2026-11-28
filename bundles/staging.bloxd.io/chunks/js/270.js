export const id = 270;
export const ids = [270];
export const modules = {
  43033: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      noaDevTools: () => hJ
    });
    var eJ = cJ(38970),
      sJ = cJ(38953),
      nJ = cJ(2396),
      WJ = cJ(1880),
      PJ = cJ(42956);

    function xJ(JJ) {
      const {
        Dh: ZJ
      } = JJ, cJ = ZJ.engine, eJ = {
        width: cJ.getRenderWidth(),
        height: cJ.getRenderHeight()
      };
      return {
        canvas: cJ.getRenderingCanvas(),
        maxTextureSize: cJ.getCaps().maxTextureSize,
        Oh: () => !JJ.Bh,
        resize: (JJ, ZJ) => {
          cJ.setSize(JJ, ZJ)
        },
        restoreSize: () => {
          cJ.setSize(eJ.width, eJ.height), ZJ.resize()
        },
        onFrameDrawn: cJ => {
          const eJ = () => {
            ZJ.yE && cJ()
          };
          return JJ.on("afterRender", eJ), () => {
            JJ.off("afterRender", eJ)
          }
        }
      }
    }
    var FJ = cJ(35347);

    function iJ(JJ, ZJ) {
      let {
        width: FJ,
        height: iJ,
        colouring: hJ
      } = ZJ;
      const SJ = "normals" === hJ,
        RJ = "depth" === hJ;
      return new Promise((ZJ => {
        try {
          const CJ = (0, nJ.e)();
          if (CJ.Dh.Lt) return "screenshot" !== JJ || null !== hJ ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void ZJ()) : void(0, PJ.d)(xJ(CJ), FJ, iJ).finally(ZJ);
          const tJ = CJ.Dh.engine,
            gJ = CJ.Dh.rM(),
            pJ = FJ,
            qJ = iJ;
          Promise.all([Promise.all([cJ.e(290), cJ.e(291), cJ.e(266)]).then((() => cJ(64874))), Promise.all([cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(292), cJ.e(295), cJ.e(630), cJ.e(272)]).then((() => cJ(64876))), Promise.all([cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(300), cJ.e(274)]).then((() => cJ(64883))), cJ.e(671).then((() => cJ(64892))), Promise.all([cJ.e(264), cJ.e(260)]).then((() => cJ(38576))), cJ.e(289).then((() => cJ(64896))), cJ.e(269).then((() => cJ(64901)))]).then((nJ => {
            const {
              CreateScreenshotUsingRenderTarget: PJ
            } = nJ[1], {
              ShaderMaterial: xJ
            } = nJ[2], {
              ShaderLanguage: FJ
            } = nJ[3], {
              Jt: iJ
            } = nJ[4], {
              registerDevtoolsShader: hJ
            } = nJ[6], CJ = FJ.GLSL, jJ = new Map, IJ = gJ.meshes.filter((JJ => JJ.material));
            let wJ = !1,
              LJ = null;

            function AJ() {
              var JJ;
              wJ && (wJ = !1, (0, eJ.e)(gJ.meshes, !1)), null === (JJ = LJ) || void 0 === JJ || JJ(), LJ = null, IJ.forEach((JJ => {
                const ZJ = jJ.get(JJ);
                ZJ && (JJ.material = ZJ)
              }))
            }
            if (SJ) {
              const JJ = [],
                ZJ = [];
              IJ.forEach((cJ => {
                const eJ = cJ.name.toLowerCase(),
                  sJ = cJ.TY().boundingBox.center,
                  nJ = gJ.activeCamera.position.subtract(sJ).length();
                eJ.includes("sky") || eJ.includes("background") || eJ.includes("environment") || nJ > 1e3 ? ZJ.push(cJ) : JJ.push(cJ)
              })), hJ("devtoolsNormal", CJ);
              const cJ = new xJ("normalMaterial", gJ, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: CJ
              });
              hJ("devtoolsWhite", CJ);
              const eJ = new xJ("whiteMaterial", gJ, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: CJ
              });
              JJ.forEach((JJ => {
                jJ.set(JJ, JJ.material), JJ.material = cJ
              })), ZJ.forEach((JJ => {
                jJ.set(JJ, JJ.material), JJ.material = eJ
              }))
            } else if (RJ) {
              hJ("devtoolsDepth", CJ);
              const JJ = gJ.activeCamera.position;
              let ZJ = 0,
                cJ = 1 / 0;
              IJ.forEach((eJ => {
                const sJ = eJ.name.toLowerCase();
                if (sJ.includes("sky") || sJ.includes("background") || sJ.includes("environment")) return;
                const nJ = eJ.TY().boundingBox.center,
                  WJ = iJ.TransformCoordinates(nJ, eJ.getWorldMatrix()),
                  PJ = JJ.subtract(WJ).length();
                PJ > 1e3 || (ZJ = Math.max(ZJ, PJ), cJ = Math.min(cJ, PJ))
              }));
              const eJ = ZJ - cJ;
              ZJ += .1 * eJ, cJ = Math.max(0, cJ - .1 * eJ), console.log(`Depth range: min=${cJ.toFixed(2)}, max=${ZJ.toFixed(2)}, range=${eJ.toFixed(2)}`), eJ < 1 && (ZJ = cJ + 10);
              const sJ = new xJ("depthMaterial", gJ, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: CJ
              });
              sJ.setVector3("cameraPosition", JJ), sJ.setFloat("maxDepth", ZJ), sJ.setFloat("minDepth", cJ), IJ.forEach((JJ => {
                jJ.set(JJ, JJ.material), JJ.material = sJ
              }))
            }
            if ((0, eJ.e)(gJ.meshes, !0), wJ = !0, "glb" === JJ && (LJ = (0, sJ.e)(gJ.meshes)), "screenshot" === JJ) {
              let JJ = `bloxd-screenshot-${pJ}x${qJ}-${Date.now()}.png`;
              SJ ? JJ = `bloxd-screenshot-normals-${pJ}x${qJ}-${Date.now()}.png` : RJ && (JJ = `bloxd-screenshot-depth-${pJ}x${qJ}-${Date.now()}.png`), PJ(tJ, gJ.activeCamera, {
                width: pJ,
                height: qJ
              }, (function(cJ) {
                AJ(), fetch(cJ).then((function(JJ) {
                  return JJ.blob()
                })).then((function(cJ) {
                  (0, WJ.downloadBlob)(cJ, JJ), ZJ()
                })).catch((function(JJ) {
                  console.error("Error processing screenshot:", JJ), ZJ()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), AJ(), ZJ()
              }))
            } else {
              let JJ = "hg";
              SJ ? JJ = "scene-normals" : RJ && (JJ = "scene-depth"), SJ || RJ ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: JJ
                  } = await Promise.all([cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(297), cJ.e(273)]).then((() => cJ(42221))), {
                    Color3: ZJ
                  } = await Promise.all([cJ.e(265), cJ.e(268)]).then((() => cJ(38699))), eJ = [], sJ = [];
                  if (IJ.forEach((JJ => {
                      const ZJ = JJ.name.toLowerCase(),
                        cJ = JJ.TY().boundingBox.center,
                        nJ = gJ.activeCamera.position.subtract(cJ).length();
                      ZJ.includes("sky") || ZJ.includes("background") || ZJ.includes("environment") || nJ > 1e3 ? sJ.push(JJ) : eJ.push(JJ)
                    })), SJ) eJ.forEach(((cJ, eJ) => {
                    const sJ = cJ.getVerticesData("normal");
                    if (sJ) {
                      const nJ = [];
                      for (let JJ = 0; JJ < sJ.length; JJ += 3) {
                        const ZJ = Math.abs(sJ[JJ]),
                          cJ = Math.abs(sJ[JJ + 1]),
                          eJ = Math.abs(sJ[JJ + 2]);
                        nJ.push(ZJ, cJ, eJ, 1)
                      }
                      cJ.setVerticesData("color", nJ);
                      const WJ = new JJ(`vertexColorMat_${eJ}`, gJ);
                      WJ.disableLighting = !0, WJ.emissiveColor = new ZJ(1, 1, 1), WJ.specularColor = new ZJ(0, 0, 0), cJ.material = WJ
                    }
                  })), sJ.forEach(((cJ, eJ) => {
                    const sJ = cJ.getVerticesData("position");
                    if (sJ) {
                      const nJ = [],
                        WJ = sJ.length / 3;
                      for (let JJ = 0; JJ < WJ; JJ++) nJ.push(1, 1, 1, 1);
                      cJ.setVerticesData("color", nJ);
                      const PJ = new JJ(`whiteMat_${eJ}`, gJ);
                      PJ.disableLighting = !0, PJ.emissiveColor = new ZJ(1, 1, 1), PJ.specularColor = new ZJ(0, 0, 0), cJ.material = PJ
                    }
                  }));
                  else if (RJ) {
                    const cJ = gJ.activeCamera.position;
                    let sJ = 0,
                      nJ = 1 / 0;
                    eJ.forEach((JJ => {
                      const ZJ = JJ.TY().boundingBox.center,
                        eJ = iJ.TransformCoordinates(ZJ, JJ.getWorldMatrix()),
                        WJ = cJ.subtract(eJ).length();
                      sJ = Math.max(sJ, WJ), nJ = Math.min(nJ, WJ)
                    }));
                    const WJ = sJ - nJ;
                    sJ += .1 * WJ, nJ = Math.max(0, nJ - .1 * WJ), WJ < 1 && (sJ = nJ + 10), IJ.forEach(((eJ, WJ) => {
                      const PJ = eJ.name.toLowerCase(),
                        xJ = eJ.TY().boundingBox.center,
                        FJ = iJ.TransformCoordinates(xJ, eJ.getWorldMatrix()),
                        hJ = cJ.subtract(FJ).length();
                      if (!(PJ.includes("sky") || PJ.includes("background") || PJ.includes("environment") || hJ > 1e3)) {
                        const cJ = 1 - Math.min(Math.max((hJ - nJ) / (sJ - nJ), 0), 1),
                          PJ = new JJ(`depthMat_${WJ}`, gJ);
                        PJ.diffuseColor = new ZJ(cJ, cJ, cJ), PJ.specularColor = new ZJ(0, 0, 0), eJ.material = PJ
                      }
                    }))
                  }
                })().then((() => Promise.all([cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(300), cJ.e(312), cJ.e(630), cJ.e(279), cJ.e(299), cJ.e(263)]).then((() => cJ(64907))))).then((ZJ => ZJ.GLTF2Export.GLBAsync(gJ, JJ))).then((JJ => {
                  AJ(), JJ.downloadFiles(), ZJ()
                })).catch((JJ => {
                  console.error("Error exporting GLB:", JJ), AJ(), ZJ()
                }))
              }), 100) : Promise.all([cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(291), cJ.e(288), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(300), cJ.e(312), cJ.e(630), cJ.e(279), cJ.e(299), cJ.e(263)]).then((() => cJ(64907))).then((cJ => {
                cJ.GLTF2Export.GLBAsync(gJ, JJ).then((JJ => {
                  AJ(), JJ.downloadFiles(), ZJ()
                })).catch((JJ => {
                  console.error("Error exporting GLB:", JJ), AJ(), ZJ()
                }))
              })).catch((JJ => {
                console.error("Error importing serializers:", JJ), AJ(), ZJ()
              }))
            }
          })).catch((JJ => {
            console.error("Error downloading the scene:", JJ), ZJ()
          }))
        } catch (CJ) {
          console.error("Error taking screenshot:", CJ), ZJ()
        }
      }))
    }
    const hJ = new class {
      constructor() {
        this.tools = FJ.ALL_DEV_TOOLS
      }
      downloadScene(JJ, ZJ) {
        return iJ(JJ, ZJ)
      }
      async setAmbientLightIntensity(JJ) {
        const {
          Color3: ZJ
        } = await Promise.all([cJ.e(265), cJ.e(268)]).then((() => cJ(38699)));
        (0, nJ.e)().Dh.rM().ambientColor = ZJ.FromArray([JJ, JJ, JJ])
      }
      capturePhoto(JJ, ZJ, cJ) {
        return function(JJ, ZJ, cJ, eJ) {
          return (0, PJ.c)(xJ(JJ), ZJ, cJ, eJ)
        }((0, nJ.e)(), JJ, ZJ, cJ)
      }
      snapshotNextFrame() {
        return (0, PJ.e)(xJ((0, nJ.e)()))
      }
    }
  },
  42956: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      d: () => FJ,
      e: () => xJ
    });
    var eJ = cJ(1892);
    const sJ = 33177600,
      nJ = 3e4;
    let WJ = !1;

    function PJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: PJ = 1,
        type: xJ = "image/png",
        quality: FJ
      } = eJ;
      return JJ.Oh() ? WJ ? Promise.reject(new Error("A screenshot is already being taken")) : (WJ = !0, new Promise(((eJ, iJ) => {
        let hJ, SJ = 2,
          RJ = null;
        const CJ = () => {
          var ZJ;
          WJ = !1, null === (ZJ = RJ) || void 0 === ZJ || ZJ(), clearTimeout(hJ);
          try {
            JJ.restoreSize()
          } catch (cJ) {
            console.error("A screenshot couldn't size the canvas back", cJ)
          }
        };
        hJ = setTimeout((() => {
          CJ(), iJ(new Error("No frame was drawn to capture"))
        }), nJ);
        try {
          const eJ = function(JJ, ZJ, cJ) {
            const eJ = Math.max(1, JJ),
              nJ = Math.max(1, ZJ),
              WJ = Math.min(1, cJ / Math.max(eJ, nJ), Math.sqrt(sJ / (eJ * nJ)));
            return {
              width: Math.max(1, Math.floor(eJ * WJ)),
              height: Math.max(1, Math.floor(nJ * WJ))
            }
          }(ZJ, cJ, JJ.maxTextureSize);
          JJ.resize(eJ.width, eJ.height, PJ * eJ.width / Math.max(1, ZJ))
        } catch (tJ) {
          return CJ(), void iJ(tJ)
        }
        RJ = JJ.onFrameDrawn((() => {
          if (SJ--, SJ > 0) return;
          const {
            canvas: ZJ
          } = JJ, cJ = {
            width: ZJ.width,
            height: ZJ.height
          };
          try {
            ZJ.toBlob((JJ => {
              JJ ? eJ({
                blob: JJ,
                ...cJ
              }) : iJ(new Error("The canvas gave no image"))
            }), xJ, FJ)
          } catch (tJ) {
            iJ(tJ)
          } finally {
            CJ()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function xJ(JJ) {
      return JJ.Oh() ? new Promise(((ZJ, cJ) => {
        let eJ;
        const sJ = JJ.onFrameDrawn((() => {
          sJ(), clearTimeout(eJ), createImageBitmap(JJ.canvas).then(ZJ, cJ)
        }));
        eJ = setTimeout((() => {
          sJ(), cJ(new Error("No frame was drawn to take"))
        }), nJ)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function FJ(JJ, ZJ, cJ) {
      try {
        const sJ = await PJ(JJ, ZJ, cJ);
        (0, eJ.b)(sJ.blob, `bloxd-screenshot-${sJ.width}x${sJ.height}-${Date.now()}.png`)
      } catch (sJ) {
        console.error("Error taking screenshot:", sJ)
      }
    }
  },
  38970: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => FJ,
      e: () => PJ,
      g: () => WJ
    });
    var eJ = cJ(38961),
      sJ = cJ(38972);
    let nJ = 0;

    function WJ(JJ, ZJ) {
      const cJ = JJ;
      cJ._noaFaceGroups = null !== ZJ && void 0 !== ZJ ? ZJ : null, cJ._noaFaceEpoch = -1, cJ._noaFaceMask = -1, cJ._noaFaceCount = -1, cJ._noaFaceMaterial = null;
      const eJ = JJ.TE;
      eJ && 1 === eJ.length && (eJ[0].indexStart = 0, eJ[0].indexCount = JJ.getTotalIndices())
    }

    function PJ(JJ, ZJ) {
      if (ZJ) {
        nJ++;
        for (const ZJ of JJ) {
          const JJ = ZJ._noaFaceGroups;
          JJ && WJ(ZJ, JJ)
        }
      } else nJ = Math.max(0, nJ - 1)
    }

    function xJ(JJ, ZJ, cJ) {
      let sJ = -1,
        nJ = 0;
      for (let WJ = 0; WJ < eJ.f; WJ++) {
        const cJ = JJ[WJ],
          PJ = JJ[WJ + 1];
        PJ > cJ && ZJ & 1 << eJ.d[WJ] && (sJ < 0 && (sJ = cJ), nJ = PJ)
      }
      return sJ < 0 ? (cJ[0] = 0, cJ[1] = 0, 0) : (cJ[0] = sJ, cJ[1] = nJ - sJ, nJ - sJ)
    }
    class FJ {
      constructor(JJ, ZJ) {
        this.kh = JJ, this.engine = ZJ, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(JJ, ZJ) {
        if (!ZJ) return;
        const cJ = ZJ.getProjectionMatrix().m,
          WJ = 0 === nJ && 0 === cJ[15],
          PJ = ZJ.globalPosition,
          {
            engine: FJ
          } = this,
          iJ = WJ ? (0, sJ.d)(cJ, FJ.getRenderWidth(), FJ.getRenderHeight()) : 0;
        PJ.x === this.eyeX && PJ.y === this.eyeY && PJ.z === this.eyeZ && iJ === this.focalPx && WJ === this.culling || (this.epoch++, this.eyeX = PJ.x, this.eyeY = PJ.y, this.eyeZ = PJ.z, this.focalPx = iJ, this.culling = WJ);
        const {
          epoch: hJ,
          range: SJ
        } = this, RJ = this.kh / 2, CJ = RJ * Math.sqrt(3), tJ = JJ.data, gJ = JJ.length;
        let pJ = 0;
        for (let nJ = 0; nJ < gJ; nJ++) {
          const JJ = tJ[nJ],
            ZJ = JJ._noaFaceGroups;
          if (ZJ && (JJ._noaFaceEpoch !== hJ || JJ._noaFaceMaterial !== JJ.material)) {
            JJ._noaFaceEpoch = hJ, JJ._noaFaceMaterial = JJ.material;
            const cJ = JJ.TE,
              nJ = cJ && 1 === cJ.length ? cJ[0] : null;
            let FJ = -1;
            if (WJ && nJ && (0, eJ.o)(JJ.material)) {
              const cJ = JJ.position,
                eJ = PJ.x - cJ.x,
                nJ = PJ.y - cJ.y,
                WJ = PJ.z - cJ.z,
                xJ = eJ - RJ,
                hJ = nJ - RJ,
                SJ = WJ - RJ,
                tJ = Math.sqrt(xJ * xJ + hJ * hJ + SJ * SJ) + CJ;
              FJ = (0, sJ.m)(ZJ, eJ, nJ, WJ, (0, sJ.h)(tJ, iJ))
            }
            if (nJ && FJ !== JJ._noaFaceMask) {
              JJ._noaFaceMask = FJ;
              let cJ = 0,
                sJ = ZJ[eJ.f]; - 1 !== FJ && (sJ = xJ(ZJ, FJ, SJ), cJ = SJ[0]), JJ._noaFaceCount = sJ, nJ.indexStart = 6 * cJ, nJ.indexCount = 6 * sJ, nJ.setBoundingInfo(JJ.TY())
            }
          }
          ZJ && 0 === JJ._noaFaceCount || (tJ[pJ++] = JJ)
        }
        JJ.length = pJ
      }
    }
  },
  38953: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => xJ,
      g: () => PJ
    });
    const eJ = new WeakSet;
    let sJ = 0;
    const nJ = new Set;

    function WJ(JJ, ZJ) {
      JJ._data = ZJ
    }

    function PJ(JJ) {
      var ZJ, cJ;
      (null !== (ZJ = null === (cJ = JJ.getBuffer()) || void 0 === cJ ? void 0 : cJ.tS) && void 0 !== ZJ ? ZJ : 0) > 0 && (eJ.add(JJ), 0 === sJ ? WJ(JJ, null) : nJ.add(JJ))
    }

    function xJ(JJ) {
      sJ++;
      for (const cJ of function(JJ) {
          const ZJ = new Set;
          for (const sJ of JJ) {
            const JJ = sJ.geometry;
            for (const sJ of Object.values(null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.getVertexBuffers()) && void 0 !== cJ ? cJ : {})) {
              var cJ;
              const JJ = sJ.getWrapperBuffer();
              eJ.has(JJ) && ZJ.add(JJ)
            }
          }
          return ZJ
        }(JJ)) cJ.getData() || FJ(cJ), nJ.add(cJ);
      let ZJ = !0;
      return () => {
        if (ZJ && (ZJ = !1, sJ--, 0 === sJ)) {
          for (const JJ of nJ) WJ(JJ, null);
          nJ.clear()
        }
      }
    }

    function FJ(JJ) {
      const ZJ = JJ.getBuffer();
      if (!ZJ || !(ZJ.tS > 0)) return;
      const cJ = JJ._engine,
        eJ = new Uint8Array(ZJ.tS);
      cJ.bindArrayBuffer(ZJ), cJ._gl.getBufferSubData(cJ._gl.ARRAY_BUFFER, 0, eJ), cJ._resetVertexBufferBinding(), WJ(JJ, eJ)
    }
  },
  38961: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => nJ,
      g: () => xJ,
      j: () => eJ,
      l: () => PJ,
      n: () => sJ,
      o: () => FJ
    });
    const eJ = 6,
      sJ = [0, 2, 4, 1, 3, 5, 0, 2],
      nJ = 6,
      WJ = [1, 0, 3, 2, 5, 4];
    for (let iJ = nJ; iJ < sJ.length; iJ++)
      if (sJ[iJ] !== sJ[iJ - nJ]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const PJ = sJ.length + 1,
      xJ = (() => {
        const JJ = [];
        for (let ZJ = 0; ZJ < nJ; ZJ++) JJ[sJ[ZJ]] = ZJ;
        return JJ
      })();

    function FJ(JJ) {
      return !!JJ && JJ.backFaceCulling && (0 === JJ.transparencyMode || 1 === JJ.transparencyMode)
    }
  },
  38972: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ,
      h: () => xJ,
      j: () => iJ,
      m: () => FJ,
      o: () => CJ
    });
    var eJ = cJ(38961);
    const sJ = 1 / 16,
      nJ = 1 / 64,
      WJ = 2048;
    eJ.j;

    function PJ(JJ, ZJ, cJ) {
      return Math.min(Math.abs(JJ[0] * ZJ), Math.abs(JJ[5] * cJ)) / 2
    }

    function xJ(JJ, ZJ) {
      return sJ + nJ * JJ * JJ / ZJ
    }

    function FJ(JJ, ZJ, cJ, sJ, nJ) {
      const WJ = eJ.l;
      return iJ(JJ[WJ], JJ[WJ + 1], JJ[WJ + 2], JJ[WJ + 3], JJ[WJ + 4], JJ[WJ + 5], ZJ, cJ, sJ, nJ)
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
      return (WJ <= JJ - FJ ? 0 : 1) | (WJ >= ZJ + FJ ? 0 : 2) | (PJ <= cJ - FJ ? 0 : 4) | (PJ >= eJ + FJ ? 0 : 8) | (xJ <= sJ - FJ ? 0 : 16) | (xJ >= nJ + FJ ? 0 : 32)
    }
    const hJ = (() => {
        const JJ = [];
        for (let ZJ = 0; ZJ < eJ.n.length; ZJ++) {
          let cJ = 0;
          for (let sJ = ZJ + 1; sJ <= eJ.n.length; sJ++) {
            const nJ = 1 << eJ.n[sJ - 1];
            if (cJ & nJ) break;
            cJ |= nJ, JJ.push({
              start: ZJ,
              end: sJ,
              ZJ: cJ
            })
          }
        }
        return JJ
      })(),
      SJ = [];

    function RJ(JJ, ZJ) {
      const cJ = eJ.g[ZJ];
      return JJ[cJ + 1] - JJ[cJ]
    }

    function CJ(JJ, ZJ, cJ) {
      let sJ = 0;
      for (let WJ = 0; WJ < eJ.j; WJ++) RJ(JJ, WJ) > 0 && (sJ |= 1 << WJ);
      if (0 === (ZJ &= sJ)) return 0;
      if (ZJ === sJ) return cJ[0] = 0, cJ[1] = JJ[eJ.f], 1;
      let nJ = null,
        PJ = 1 / 0;
      for (const FJ of function(JJ) {
          let ZJ = SJ[JJ];
          if (ZJ) return ZJ;
          const cJ = new Map,
            eJ = (JJ, ZJ) => {
              const eJ = 4 * JJ + ZJ.length / 2;
              cJ.has(eJ) || cJ.set(eJ, {
                ZJ: JJ,
                windows: ZJ
              })
            };
          for (const nJ of hJ)
            if ((nJ.ZJ & JJ) === JJ && eJ(nJ.ZJ, [nJ.start, nJ.end]), 0 !== (nJ.ZJ & JJ))
              for (const ZJ of hJ) ZJ.start < nJ.end || 0 !== (nJ.ZJ & ZJ.ZJ) || 0 === (ZJ.ZJ & JJ) || ((nJ.ZJ | ZJ.ZJ) & JJ) !== JJ || eJ(nJ.ZJ | ZJ.ZJ, [nJ.start, nJ.end, ZJ.start, ZJ.end]);
          const sJ = [...cJ.values()];
          return ZJ = sJ.filter((JJ => !sJ.some((ZJ => ZJ !== JJ && (ZJ.ZJ & JJ.ZJ) === ZJ.ZJ && ZJ.windows.length <= JJ.windows.length)))), SJ[JJ] = ZJ, ZJ
        }(ZJ)) {
        let cJ = (FJ.windows.length / 2 - 1) * WJ;
        const xJ = FJ.ZJ & ~ZJ & sJ;
        for (let ZJ = 0; ZJ < eJ.j; ZJ++) xJ & 1 << ZJ && (cJ += RJ(JJ, ZJ));
        cJ < PJ && (nJ = FJ, PJ = cJ)
      }
      const xJ = nJ.windows;
      for (let eJ = 0; eJ < xJ.length; eJ += 2) {
        const ZJ = JJ[xJ[eJ]];
        cJ[eJ] = ZJ, cJ[eJ + 1] = JJ[xJ[eJ + 1]] - ZJ
      }
      return xJ.length / 2
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);