export const id = 297;
export const ids = [297];
export const modules = {
  44655: (II, RI, sI) => {
    sI.d(RI, {
      noaDevTools: () => AI
    });
    var WI = sI(40616),
      QI = sI(40602),
      TI = sI(2854),
      eI = sI(2200),
      gI = sI(44430);

    function MI(II) {
      const {
        dA: RI
      } = II, sI = RI.engine, WI = {
        width: sI.getRenderWidth(),
        height: sI.getRenderHeight()
      };
      return {
        canvas: sI.getRenderingCanvas(),
        maxTextureSize: sI.getCaps().maxTextureSize,
        pA: () => !II.jA,
        resize: (II, RI) => {
          sI.setSize(II, RI)
        },
        restoreSize: () => {
          sI.setSize(WI.width, WI.height), RI.resize()
        },
        onFrameDrawn: sI => {
          const WI = () => {
            RI.sZ && sI()
          };
          return II.on("afterRender", WI), () => {
            II.off("afterRender", WI)
          }
        }
      }
    }
    var OI = sI(36452);

    function lI(II, RI) {
      let {
        width: OI,
        height: lI,
        colouring: AI
      } = RI;
      const cI = "normals" === AI,
        zI = "depth" === AI;
      return new Promise((RI => {
        try {
          const JI = (0, TI.h)();
          if (JI.dA.Qq) return "screenshot" !== II || null !== AI ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void RI()) : void(0, gI.f)(MI(JI), OI, lI).finally(RI);
          const qI = JI.dA.engine,
            XI = JI.dA.rU(),
            wI = OI,
            EI = lI;
          Promise.all([Promise.all([sI.e(316), sI.e(317), sI.e(293)]).then((() => sI(67044))), Promise.all([sI.e(292), sI.e(291), sI.e(316), sI.e(317), sI.e(314), sI.e(318), sI.e(321), sI.e(664), sI.e(298)]).then((() => sI(67046))), Promise.all([sI.e(292), sI.e(291), sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(326), sI.e(300)]).then((() => sI(67049))), sI.e(705).then((() => sI(67056))), Promise.all([sI.e(291), sI.e(287)]).then((() => sI(40238))), sI.e(315).then((() => sI(67065))), sI.e(296).then((() => sI(67074)))]).then((TI => {
            const {
              CreateScreenshotUsingRenderTarget: gI
            } = TI[1], {
              ShaderMaterial: MI
            } = TI[2], {
              ShaderLanguage: OI
            } = TI[3], {
              VJ: lI
            } = TI[4], {
              registerDevtoolsShader: AI
            } = TI[6], JI = OI.GLSL, kI = new Map, bI = XI.meshes.filter((II => II.material));
            let xI = !1,
              SI = null;

            function HI() {
              var II;
              xI && (xI = !1, (0, WI.f)(XI.meshes, !1)), null === (II = SI) || void 0 === II || II(), SI = null, bI.forEach((II => {
                const RI = kI.get(II);
                RI && (II.material = RI)
              }))
            }
            if (cI) {
              const II = [],
                RI = [];
              bI.forEach((sI => {
                const WI = sI.name.toLowerCase(),
                  QI = sI.kN().boundingBox.center,
                  TI = XI.activeCamera.position.subtract(QI).length();
                WI.includes("sky") || WI.includes("background") || WI.includes("environment") || TI > 1e3 ? RI.push(sI) : II.push(sI)
              })), AI("devtoolsNormal", JI);
              const sI = new MI("normalMaterial", XI, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: JI
              });
              AI("devtoolsWhite", JI);
              const WI = new MI("whiteMaterial", XI, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: JI
              });
              II.forEach((II => {
                kI.set(II, II.material), II.material = sI
              })), RI.forEach((II => {
                kI.set(II, II.material), II.material = WI
              }))
            } else if (zI) {
              AI("devtoolsDepth", JI);
              const II = XI.activeCamera.position;
              let RI = 0,
                sI = 1 / 0;
              bI.forEach((WI => {
                const QI = WI.name.toLowerCase();
                if (QI.includes("sky") || QI.includes("background") || QI.includes("environment")) return;
                const TI = WI.kN().boundingBox.center,
                  eI = lI.TransformCoordinates(TI, WI.getWorldMatrix()),
                  gI = II.subtract(eI).length();
                gI > 1e3 || (RI = Math.max(RI, gI), sI = Math.min(sI, gI))
              }));
              const WI = RI - sI;
              RI += .1 * WI, sI = Math.max(0, sI - .1 * WI), console.log(`Depth range: min=${sI.toFixed(2)}, max=${RI.toFixed(2)}, range=${WI.toFixed(2)}`), WI < 1 && (RI = sI + 10);
              const QI = new MI("depthMaterial", XI, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: JI
              });
              QI.setVector3("cameraPosition", II), QI.setFloat("maxDepth", RI), QI.setFloat("minDepth", sI), bI.forEach((II => {
                kI.set(II, II.material), II.material = QI
              }))
            }
            if ((0, WI.f)(XI.meshes, !0), xI = !0, "glb" === II && (SI = (0, QI.b)(XI.meshes)), "screenshot" === II) {
              let II = `bloxd-screenshot-${wI}x${EI}-${Date.now()}.png`;
              cI ? II = `bloxd-screenshot-normals-${wI}x${EI}-${Date.now()}.png` : zI && (II = `bloxd-screenshot-depth-${wI}x${EI}-${Date.now()}.png`), gI(qI, XI.activeCamera, {
                width: wI,
                height: EI
              }, (function(sI) {
                HI(), fetch(sI).then((function(II) {
                  return II.blob()
                })).then((function(sI) {
                  (0, eI.downloadBlob)(sI, II), RI()
                })).catch((function(II) {
                  console.error("Error processing screenshot:", II), RI()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), HI(), RI()
              }))
            } else {
              let II = "Uq";
              cI ? II = "scene-normals" : zI && (II = "scene-depth"), cI || zI ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: II
                  } = await Promise.all([sI.e(292), sI.e(291), sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(323), sI.e(299)]).then((() => sI(43904))), {
                    Color3: RI
                  } = await Promise.all([sI.e(292), sI.e(295)]).then((() => sI(40346))), WI = [], QI = [];
                  if (bI.forEach((II => {
                      const RI = II.name.toLowerCase(),
                        sI = II.kN().boundingBox.center,
                        TI = XI.activeCamera.position.subtract(sI).length();
                      RI.includes("sky") || RI.includes("background") || RI.includes("environment") || TI > 1e3 ? QI.push(II) : WI.push(II)
                    })), cI) WI.forEach(((sI, WI) => {
                    const QI = sI.getVerticesData("normal");
                    if (QI) {
                      const TI = [];
                      for (let II = 0; II < QI.length; II += 3) {
                        const RI = Math.abs(QI[II]),
                          sI = Math.abs(QI[II + 1]),
                          WI = Math.abs(QI[II + 2]);
                        TI.push(RI, sI, WI, 1)
                      }
                      sI.setVerticesData("color", TI);
                      const eI = new II(`vertexColorMat_${WI}`, XI);
                      eI.disableLighting = !0, eI.emissiveColor = new RI(1, 1, 1), eI.specularColor = new RI(0, 0, 0), sI.material = eI
                    }
                  })), QI.forEach(((sI, WI) => {
                    const QI = sI.getVerticesData("position");
                    if (QI) {
                      const TI = [],
                        eI = QI.length / 3;
                      for (let II = 0; II < eI; II++) TI.push(1, 1, 1, 1);
                      sI.setVerticesData("color", TI);
                      const gI = new II(`whiteMat_${WI}`, XI);
                      gI.disableLighting = !0, gI.emissiveColor = new RI(1, 1, 1), gI.specularColor = new RI(0, 0, 0), sI.material = gI
                    }
                  }));
                  else if (zI) {
                    const sI = XI.activeCamera.position;
                    let QI = 0,
                      TI = 1 / 0;
                    WI.forEach((II => {
                      const RI = II.kN().boundingBox.center,
                        WI = lI.TransformCoordinates(RI, II.getWorldMatrix()),
                        eI = sI.subtract(WI).length();
                      QI = Math.max(QI, eI), TI = Math.min(TI, eI)
                    }));
                    const eI = QI - TI;
                    QI += .1 * eI, TI = Math.max(0, TI - .1 * eI), eI < 1 && (QI = TI + 10), bI.forEach(((WI, eI) => {
                      const gI = WI.name.toLowerCase(),
                        MI = WI.kN().boundingBox.center,
                        OI = lI.TransformCoordinates(MI, WI.getWorldMatrix()),
                        AI = sI.subtract(OI).length();
                      if (!(gI.includes("sky") || gI.includes("background") || gI.includes("environment") || AI > 1e3)) {
                        const sI = 1 - Math.min(Math.max((AI - TI) / (QI - TI), 0), 1),
                          gI = new II(`depthMat_${eI}`, XI);
                        gI.diffuseColor = new RI(sI, sI, sI), gI.specularColor = new RI(0, 0, 0), WI.material = gI
                      }
                    }))
                  }
                })().then((() => Promise.all([sI.e(292), sI.e(291), sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(326), sI.e(341), sI.e(664), sI.e(304), sI.e(325), sI.e(290)]).then((() => sI(67082))))).then((RI => RI.GLTF2Export.GLBAsync(XI, II))).then((II => {
                  HI(), II.downloadFiles(), RI()
                })).catch((II => {
                  console.error("Error exporting GLB:", II), HI(), RI()
                }))
              }), 100) : Promise.all([sI.e(292), sI.e(291), sI.e(316), sI.e(317), sI.e(314), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(326), sI.e(341), sI.e(664), sI.e(304), sI.e(325), sI.e(290)]).then((() => sI(67082))).then((sI => {
                sI.GLTF2Export.GLBAsync(XI, II).then((II => {
                  HI(), II.downloadFiles(), RI()
                })).catch((II => {
                  console.error("Error exporting GLB:", II), HI(), RI()
                }))
              })).catch((II => {
                console.error("Error importing serializers:", II), HI(), RI()
              }))
            }
          })).catch((II => {
            console.error("Error downloading the scene:", II), RI()
          }))
        } catch (JI) {
          console.error("Error taking screenshot:", JI), RI()
        }
      }))
    }
    const AI = new class {
      constructor() {
        this.tools = OI.ALL_DEV_TOOLS
      }
      downloadScene(II, RI) {
        return lI(II, RI)
      }
      async setAmbientLightIntensity(II) {
        const {
          Color3: RI
        } = await Promise.all([sI.e(292), sI.e(295)]).then((() => sI(40346)));
        (0, TI.h)().dA.rU().ambientColor = RI.FromArray([II, II, II])
      }
      capturePhoto(II, RI, sI) {
        return function(II, RI, sI, WI) {
          return (0, gI.c)(MI(II), RI, sI, WI)
        }((0, TI.h)(), II, RI, sI)
      }
      snapshotNextFrame() {
        return (0, gI.i)(MI((0, TI.h)()))
      }
    }
  },
  44430: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      f: () => OI,
      i: () => MI
    });
    var WI = sI(2212);
    const QI = 33177600,
      TI = 3e4;
    let eI = !1;

    function gI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: gI = 1,
        type: MI = "image/png",
        quality: OI
      } = WI;
      return II.pA() ? eI ? Promise.reject(new Error("A screenshot is already being taken")) : (eI = !0, new Promise(((WI, lI) => {
        let AI, cI = 2,
          zI = null;
        const JI = () => {
          var RI;
          eI = !1, null === (RI = zI) || void 0 === RI || RI(), clearTimeout(AI);
          try {
            II.restoreSize()
          } catch (sI) {
            console.error("A screenshot couldn't size the canvas back", sI)
          }
        };
        AI = setTimeout((() => {
          JI(), lI(new Error("No frame was drawn to capture"))
        }), TI);
        try {
          const WI = function(II, RI, sI) {
            const WI = Math.max(1, II),
              TI = Math.max(1, RI),
              eI = Math.min(1, sI / Math.max(WI, TI), Math.sqrt(QI / (WI * TI)));
            return {
              width: Math.max(1, Math.floor(WI * eI)),
              height: Math.max(1, Math.floor(TI * eI))
            }
          }(RI, sI, II.maxTextureSize);
          II.resize(WI.width, WI.height, gI * WI.width / Math.max(1, RI))
        } catch (qI) {
          return JI(), void lI(qI)
        }
        zI = II.onFrameDrawn((() => {
          if (cI--, cI > 0) return;
          const {
            canvas: RI
          } = II, sI = {
            width: RI.width,
            height: RI.height
          };
          try {
            "toBlob" in RI ? RI.toBlob((II => {
              II ? WI({
                blob: II,
                ...sI
              }) : lI(new Error("The canvas gave no image"))
            }), MI, OI) : RI.convertToBlob({
              type: MI,
              quality: OI
            }).then((II => {
              WI({
                blob: II,
                ...sI
              })
            }), lI)
          } catch (qI) {
            lI(qI)
          } finally {
            JI()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function MI(II) {
      return II.pA() ? new Promise(((RI, sI) => {
        let WI;
        const QI = II.onFrameDrawn((() => {
          QI(), clearTimeout(WI), createImageBitmap(II.canvas).then(RI, sI)
        }));
        WI = setTimeout((() => {
          QI(), sI(new Error("No frame was drawn to take"))
        }), TI)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function OI(II, RI, sI) {
      try {
        const QI = await gI(II, RI, sI);
        (0, WI.d)(QI.blob, `bloxd-screenshot-${QI.width}x${QI.height}-${Date.now()}.png`)
      } catch (QI) {
        console.error("Error taking screenshot:", QI)
      }
    }
  },
  40616: (II, RI, sI) => {
    sI.d(RI, {
      c: () => OI,
      f: () => gI,
      h: () => eI
    });
    var WI = sI(40614),
      QI = sI(40621);
    let TI = 0;

    function eI(II, RI) {
      const sI = II;
      sI._noaFaceGroups = null !== RI && void 0 !== RI ? RI : null, sI._noaFaceEpoch = -1, sI._noaFaceMask = -1, sI._noaFaceCount = -1, sI._noaFaceMaterial = null;
      const WI = II.HZ;
      WI && 1 === WI.length && (WI[0].indexStart = 0, WI[0].indexCount = II.getTotalIndices())
    }

    function gI(II, RI) {
      if (RI) {
        TI++;
        for (const RI of II) {
          const II = RI._noaFaceGroups;
          II && eI(RI, II)
        }
      } else TI = Math.max(0, TI - 1)
    }

    function MI(II, RI, sI) {
      let QI = -1,
        TI = 0;
      for (let eI = 0; eI < WI.e; eI++) {
        const sI = II[eI],
          gI = II[eI + 1];
        gI > sI && RI & 1 << WI.b[eI] && (QI < 0 && (QI = sI), TI = gI)
      }
      return QI < 0 ? (sI[0] = 0, sI[1] = 0, 0) : (sI[0] = QI, sI[1] = TI - QI, TI - QI)
    }
    class OI {
      constructor(II, RI) {
        this.kA = II, this.engine = RI, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(II, RI) {
        if (!RI) return;
        const sI = RI.getProjectionMatrix().m,
          eI = 0 === TI && 0 === sI[15],
          gI = RI.globalPosition,
          {
            engine: OI
          } = this,
          lI = eI ? (0, QI.b)(sI, OI.getRenderWidth(), OI.getRenderHeight()) : 0;
        gI.x === this.eyeX && gI.y === this.eyeY && gI.z === this.eyeZ && lI === this.focalPx && eI === this.culling || (this.epoch++, this.eyeX = gI.x, this.eyeY = gI.y, this.eyeZ = gI.z, this.focalPx = lI, this.culling = eI);
        const {
          epoch: AI,
          range: cI
        } = this, zI = this.kA / 2, JI = zI * Math.sqrt(3), qI = II.data, XI = II.length;
        let wI = 0;
        for (let TI = 0; TI < XI; TI++) {
          const II = qI[TI],
            RI = II._noaFaceGroups;
          if (RI && (II._noaFaceEpoch !== AI || II._noaFaceMaterial !== II.material)) {
            II._noaFaceEpoch = AI, II._noaFaceMaterial = II.material;
            const sI = II.HZ,
              TI = sI && 1 === sI.length ? sI[0] : null;
            let OI = -1;
            if (eI && TI && (0, WI.s)(II.material)) {
              const sI = II.position,
                WI = gI.x - sI.x,
                TI = gI.y - sI.y,
                eI = gI.z - sI.z,
                MI = WI - zI,
                AI = TI - zI,
                cI = eI - zI,
                qI = Math.sqrt(MI * MI + AI * AI + cI * cI) + JI;
              OI = (0, QI.i)(RI, WI, TI, eI, (0, QI.d)(qI, lI))
            }
            if (TI && OI !== II._noaFaceMask) {
              II._noaFaceMask = OI;
              let sI = 0,
                QI = RI[WI.e]; - 1 !== OI && (QI = MI(RI, OI, cI), sI = cI[0]), II._noaFaceCount = QI, TI.indexStart = 6 * sI, TI.indexCount = 6 * QI, TI.setBoundingInfo(II.kN())
            }
          }
          RI && 0 === II._noaFaceCount || (qI[wI++] = II)
        }
        II.length = wI
      }
    }
  },
  40602: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      c: () => gI
    });
    const WI = new WeakSet;
    let QI = 0;
    const TI = new Set;

    function eI(II, RI) {
      II._data = RI
    }

    function gI(II) {
      var RI, sI;
      (null !== (RI = null === (sI = II.getBuffer()) || void 0 === sI ? void 0 : sI.capacity) && void 0 !== RI ? RI : 0) > 0 && (WI.add(II), 0 === QI ? eI(II, null) : TI.add(II))
    }

    function MI(II) {
      QI++;
      for (const sI of function(II) {
          const RI = new Set;
          for (const QI of II) {
            const II = QI.geometry;
            for (const QI of Object.values(null !== (sI = null === II || void 0 === II ? void 0 : II.getVertexBuffers()) && void 0 !== sI ? sI : {})) {
              var sI;
              const II = QI.getWrapperBuffer();
              WI.has(II) && RI.add(II)
            }
          }
          return RI
        }(II)) sI.getData() || OI(sI), TI.add(sI);
      let RI = !0;
      return () => {
        if (RI && (RI = !1, QI--, 0 === QI)) {
          for (const II of TI) eI(II, null);
          TI.clear()
        }
      }
    }

    function OI(II) {
      const RI = II.getBuffer();
      if (!RI || !(RI.capacity > 0)) return;
      const sI = II._engine,
        WI = new Uint8Array(RI.capacity);
      sI.bindArrayBuffer(RI), sI._gl.getBufferSubData(sI._gl.ARRAY_BUFFER, 0, WI), sI._resetVertexBufferBinding(), eI(II, WI)
    }
  },
  40614: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => TI,
      f: () => MI,
      j: () => WI,
      n: () => gI,
      r: () => QI,
      s: () => OI
    });
    const WI = 6,
      QI = [0, 2, 4, 1, 3, 5, 0, 2],
      TI = 6,
      eI = [1, 0, 3, 2, 5, 4];
    for (let lI = TI; lI < QI.length; lI++)
      if (QI[lI] !== QI[lI - TI]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const gI = QI.length + 1,
      MI = (() => {
        const II = [];
        for (let RI = 0; RI < TI; RI++) II[QI[RI]] = RI;
        return II
      })();

    function OI(II) {
      return !!II && II.backFaceCulling && (0 === II.transparencyMode || 1 === II.transparencyMode)
    }
  },
  40621: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      d: () => MI,
      g: () => lI,
      i: () => OI,
      m: () => JI
    });
    var WI = sI(40614);
    const QI = 1 / 16,
      TI = 1 / 64,
      eI = 2048;
    WI.j;

    function gI(II, RI, sI) {
      return Math.min(Math.abs(II[0] * RI), Math.abs(II[5] * sI)) / 2
    }

    function MI(II, RI) {
      return QI + TI * II * II / RI
    }

    function OI(II, RI, sI, QI, TI) {
      const eI = WI.n;
      return lI(II[eI], II[eI + 1], II[eI + 2], II[eI + 3], II[eI + 4], II[eI + 5], RI, sI, QI, TI)
    }

    function lI(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
      return (eI <= II - OI ? 0 : 1) | (eI >= RI + OI ? 0 : 2) | (gI <= sI - OI ? 0 : 4) | (gI >= WI + OI ? 0 : 8) | (MI <= QI - OI ? 0 : 16) | (MI >= TI + OI ? 0 : 32)
    }
    const AI = (() => {
        const II = [];
        for (let RI = 0; RI < WI.r.length; RI++) {
          let sI = 0;
          for (let QI = RI + 1; QI <= WI.r.length; QI++) {
            const TI = 1 << WI.r[QI - 1];
            if (sI & TI) break;
            sI |= TI, II.push({
              start: RI,
              end: QI,
              HT: sI
            })
          }
        }
        return II
      })(),
      cI = [];

    function zI(II, RI) {
      const sI = WI.f[RI];
      return II[sI + 1] - II[sI]
    }

    function JI(II, RI, sI) {
      let QI = 0;
      for (let eI = 0; eI < WI.j; eI++) zI(II, eI) > 0 && (QI |= 1 << eI);
      if (0 === (RI &= QI)) return 0;
      if (RI === QI) return sI[0] = 0, sI[1] = II[WI.e], 1;
      let TI = null,
        gI = 1 / 0;
      for (const OI of function(II) {
          let RI = cI[II];
          if (RI) return RI;
          const sI = new Map,
            WI = (II, RI) => {
              const WI = 4 * II + RI.length / 2;
              sI.has(WI) || sI.set(WI, {
                HT: II,
                windows: RI
              })
            };
          for (const TI of AI)
            if ((TI.HT & II) === II && WI(TI.HT, [TI.start, TI.end]), 0 !== (TI.HT & II))
              for (const RI of AI) RI.start < TI.end || 0 !== (TI.HT & RI.HT) || 0 === (RI.HT & II) || ((TI.HT | RI.HT) & II) !== II || WI(TI.HT | RI.HT, [TI.start, TI.end, RI.start, RI.end]);
          const QI = [...sI.values()];
          return RI = QI.filter((II => !QI.some((RI => RI !== II && (RI.HT & II.HT) === RI.HT && RI.windows.length <= II.windows.length)))), cI[II] = RI, RI
        }(RI)) {
        let sI = (OI.windows.length / 2 - 1) * eI;
        const MI = OI.HT & ~RI & QI;
        for (let RI = 0; RI < WI.j; RI++) MI & 1 << RI && (sI += zI(II, RI));
        sI < gI && (TI = OI, gI = sI)
      }
      const MI = TI.windows;
      for (let WI = 0; WI < MI.length; WI += 2) {
        const RI = II[MI[WI]];
        sI[WI] = RI, sI[WI + 1] = II[MI[WI + 1]] - RI
      }
      return MI.length / 2
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);