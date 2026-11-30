export const id = 277;
export const ids = [277];
export const modules = {
  43395: (CC, DC, lC) => {
    lC.d(DC, {
      noaDevTools: () => cC
    });
    var oC = lC(39540),
      aC = lC(39524),
      PC = lC(2551),
      AC = lC(2004),
      KC = lC(43324);

    function LC(CC) {
      const {
        wc: DC
      } = CC, lC = DC.engine, oC = {
        width: lC.getRenderWidth(),
        height: lC.getRenderHeight()
      };
      return {
        canvas: lC.getRenderingCanvas(),
        maxTextureSize: lC.getCaps().maxTextureSize,
        Rc: () => !CC.uc,
        resize: (CC, DC) => {
          lC.setSize(CC, DC)
        },
        restoreSize: () => {
          lC.setSize(oC.width, oC.height), DC.resize()
        },
        onFrameDrawn: lC => {
          const oC = () => {
            DC.HZ && lC()
          };
          return CC.on("afterRender", oC), () => {
            CC.off("afterRender", oC)
          }
        }
      }
    }
    var vC = lC(35694);

    function bC(CC, DC) {
      let {
        width: vC,
        height: bC,
        colouring: cC
      } = DC;
      const hC = "normals" === cC,
        kC = "depth" === cC;
      return new Promise((DC => {
        try {
          const QC = (0, PC.e)();
          if (QC.wc.ar) return "screenshot" !== CC || null !== cC ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void DC()) : void(0, KC.f)(LC(QC), vC, bC).finally(DC);
          const rC = QC.wc.engine,
            yC = QC.wc.YV(),
            iC = vC,
            XC = bC;
          Promise.all([Promise.all([lC.e(296), lC.e(297), lC.e(273)]).then((() => lC(65022))), Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(298), lC.e(301), lC.e(635), lC.e(278)]).then((() => lC(65028))), Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(306), lC.e(280)]).then((() => lC(65035))), lC.e(676).then((() => lC(65043))), Promise.all([lC.e(271), lC.e(267)]).then((() => lC(39136))), lC.e(295).then((() => lC(65051))), lC.e(276).then((() => lC(65058)))]).then((PC => {
            const {
              CreateScreenshotUsingRenderTarget: KC
            } = PC[1], {
              ShaderMaterial: LC
            } = PC[2], {
              ShaderLanguage: vC
            } = PC[3], {
              tQ: bC
            } = PC[4], {
              registerDevtoolsShader: cC
            } = PC[6], QC = vC.GLSL, RC = new Map, EC = yC.meshes.filter((CC => CC.material));
            let xC = !1,
              nC = null;

            function wC() {
              var CC;
              xC && (xC = !1, (0, oC.e)(yC.meshes, !1)), null === (CC = nC) || void 0 === CC || CC(), nC = null, EC.forEach((CC => {
                const DC = RC.get(CC);
                DC && (CC.material = DC)
              }))
            }
            if (hC) {
              const CC = [],
                DC = [];
              EC.forEach((lC => {
                const oC = lC.name.toLowerCase(),
                  aC = lC.cW().boundingBox.center,
                  PC = yC.activeCamera.position.subtract(aC).length();
                oC.includes("sky") || oC.includes("background") || oC.includes("environment") || PC > 1e3 ? DC.push(lC) : CC.push(lC)
              })), cC("devtoolsNormal", QC);
              const lC = new LC("normalMaterial", yC, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: QC
              });
              cC("devtoolsWhite", QC);
              const oC = new LC("whiteMaterial", yC, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: QC
              });
              CC.forEach((CC => {
                RC.set(CC, CC.material), CC.material = lC
              })), DC.forEach((CC => {
                RC.set(CC, CC.material), CC.material = oC
              }))
            } else if (kC) {
              cC("devtoolsDepth", QC);
              const CC = yC.activeCamera.position;
              let DC = 0,
                lC = 1 / 0;
              EC.forEach((oC => {
                const aC = oC.name.toLowerCase();
                if (aC.includes("sky") || aC.includes("background") || aC.includes("environment")) return;
                const PC = oC.cW().boundingBox.center,
                  AC = bC.TransformCoordinates(PC, oC.getWorldMatrix()),
                  KC = CC.subtract(AC).length();
                KC > 1e3 || (DC = Math.max(DC, KC), lC = Math.min(lC, KC))
              }));
              const oC = DC - lC;
              DC += .1 * oC, lC = Math.max(0, lC - .1 * oC), console.log(`Depth range: min=${lC.toFixed(2)}, max=${DC.toFixed(2)}, range=${oC.toFixed(2)}`), oC < 1 && (DC = lC + 10);
              const aC = new LC("depthMaterial", yC, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: QC
              });
              aC.setVector3("cameraPosition", CC), aC.setFloat("maxDepth", DC), aC.setFloat("minDepth", lC), EC.forEach((CC => {
                RC.set(CC, CC.material), CC.material = aC
              }))
            }
            if ((0, oC.e)(yC.meshes, !0), xC = !0, "glb" === CC && (nC = (0, aC.b)(yC.meshes)), "screenshot" === CC) {
              let CC = `bloxd-screenshot-${iC}x${XC}-${Date.now()}.png`;
              hC ? CC = `bloxd-screenshot-normals-${iC}x${XC}-${Date.now()}.png` : kC && (CC = `bloxd-screenshot-depth-${iC}x${XC}-${Date.now()}.png`), KC(rC, yC.activeCamera, {
                width: iC,
                height: XC
              }, (function(lC) {
                wC(), fetch(lC).then((function(CC) {
                  return CC.blob()
                })).then((function(lC) {
                  (0, AC.downloadBlob)(lC, CC), DC()
                })).catch((function(CC) {
                  console.error("Error processing screenshot:", CC), DC()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), wC(), DC()
              }))
            } else {
              let CC = "mr";
              hC ? CC = "scene-normals" : kC && (CC = "scene-depth"), hC || kC ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: CC
                  } = await Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(303), lC.e(279)]).then((() => lC(42810))), {
                    Color3: DC
                  } = await Promise.all([lC.e(272), lC.e(275)]).then((() => lC(39266))), oC = [], aC = [];
                  if (EC.forEach((CC => {
                      const DC = CC.name.toLowerCase(),
                        lC = CC.cW().boundingBox.center,
                        PC = yC.activeCamera.position.subtract(lC).length();
                      DC.includes("sky") || DC.includes("background") || DC.includes("environment") || PC > 1e3 ? aC.push(CC) : oC.push(CC)
                    })), hC) oC.forEach(((lC, oC) => {
                    const aC = lC.getVerticesData("normal");
                    if (aC) {
                      const PC = [];
                      for (let CC = 0; CC < aC.length; CC += 3) {
                        const DC = Math.abs(aC[CC]),
                          lC = Math.abs(aC[CC + 1]),
                          oC = Math.abs(aC[CC + 2]);
                        PC.push(DC, lC, oC, 1)
                      }
                      lC.setVerticesData("color", PC);
                      const AC = new CC(`vertexColorMat_${oC}`, yC);
                      AC.disableLighting = !0, AC.emissiveColor = new DC(1, 1, 1), AC.specularColor = new DC(0, 0, 0), lC.material = AC
                    }
                  })), aC.forEach(((lC, oC) => {
                    const aC = lC.getVerticesData("position");
                    if (aC) {
                      const PC = [],
                        AC = aC.length / 3;
                      for (let CC = 0; CC < AC; CC++) PC.push(1, 1, 1, 1);
                      lC.setVerticesData("color", PC);
                      const KC = new CC(`whiteMat_${oC}`, yC);
                      KC.disableLighting = !0, KC.emissiveColor = new DC(1, 1, 1), KC.specularColor = new DC(0, 0, 0), lC.material = KC
                    }
                  }));
                  else if (kC) {
                    const lC = yC.activeCamera.position;
                    let aC = 0,
                      PC = 1 / 0;
                    oC.forEach((CC => {
                      const DC = CC.cW().boundingBox.center,
                        oC = bC.TransformCoordinates(DC, CC.getWorldMatrix()),
                        AC = lC.subtract(oC).length();
                      aC = Math.max(aC, AC), PC = Math.min(PC, AC)
                    }));
                    const AC = aC - PC;
                    aC += .1 * AC, PC = Math.max(0, PC - .1 * AC), AC < 1 && (aC = PC + 10), EC.forEach(((oC, AC) => {
                      const KC = oC.name.toLowerCase(),
                        LC = oC.cW().boundingBox.center,
                        vC = bC.TransformCoordinates(LC, oC.getWorldMatrix()),
                        cC = lC.subtract(vC).length();
                      if (!(KC.includes("sky") || KC.includes("background") || KC.includes("environment") || cC > 1e3)) {
                        const lC = 1 - Math.min(Math.max((cC - PC) / (aC - PC), 0), 1),
                          KC = new CC(`depthMat_${AC}`, yC);
                        KC.diffuseColor = new DC(lC, lC, lC), KC.specularColor = new DC(0, 0, 0), oC.material = KC
                      }
                    }))
                  }
                })().then((() => Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(635), lC.e(285), lC.e(305), lC.e(270)]).then((() => lC(65063))))).then((DC => DC.GLTF2Export.GLBAsync(yC, CC))).then((CC => {
                  wC(), CC.downloadFiles(), DC()
                })).catch((CC => {
                  console.error("Error exporting GLB:", CC), wC(), DC()
                }))
              }), 100) : Promise.all([lC.e(272), lC.e(271), lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(635), lC.e(285), lC.e(305), lC.e(270)]).then((() => lC(65063))).then((lC => {
                lC.GLTF2Export.GLBAsync(yC, CC).then((CC => {
                  wC(), CC.downloadFiles(), DC()
                })).catch((CC => {
                  console.error("Error exporting GLB:", CC), wC(), DC()
                }))
              })).catch((CC => {
                console.error("Error importing serializers:", CC), wC(), DC()
              }))
            }
          })).catch((CC => {
            console.error("Error downloading the scene:", CC), DC()
          }))
        } catch (QC) {
          console.error("Error taking screenshot:", QC), DC()
        }
      }))
    }
    const cC = new class {
      constructor() {
        this.tools = vC.ALL_DEV_TOOLS
      }
      downloadScene(CC, DC) {
        return bC(CC, DC)
      }
      async setAmbientLightIntensity(CC) {
        const {
          Color3: DC
        } = await Promise.all([lC.e(272), lC.e(275)]).then((() => lC(39266)));
        (0, PC.e)().wc.YV().ambientColor = DC.FromArray([CC, CC, CC])
      }
      capturePhoto(CC, DC, lC) {
        return function(CC, DC, lC, oC) {
          return (0, KC.c)(LC(CC), DC, lC, oC)
        }((0, PC.e)(), CC, DC, lC)
      }
      snapshotNextFrame() {
        return (0, KC.g)(LC((0, PC.e)()))
      }
    }
  },
  43324: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      f: () => vC,
      g: () => LC
    });
    var oC = lC(2022);
    const aC = 33177600,
      PC = 3e4;
    let AC = !1;

    function KC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: KC = 1,
        type: LC = "image/png",
        quality: vC
      } = oC;
      return CC.Rc() ? AC ? Promise.reject(new Error("A screenshot is already being taken")) : (AC = !0, new Promise(((oC, bC) => {
        let cC, hC = 2,
          kC = null;
        const QC = () => {
          var DC;
          AC = !1, null === (DC = kC) || void 0 === DC || DC(), clearTimeout(cC);
          try {
            CC.restoreSize()
          } catch (lC) {
            console.error("A screenshot couldn't size the canvas back", lC)
          }
        };
        cC = setTimeout((() => {
          QC(), bC(new Error("No frame was drawn to capture"))
        }), PC);
        try {
          const oC = function(CC, DC, lC) {
            const oC = Math.max(1, CC),
              PC = Math.max(1, DC),
              AC = Math.min(1, lC / Math.max(oC, PC), Math.sqrt(aC / (oC * PC)));
            return {
              width: Math.max(1, Math.floor(oC * AC)),
              height: Math.max(1, Math.floor(PC * AC))
            }
          }(DC, lC, CC.maxTextureSize);
          CC.resize(oC.width, oC.height, KC * oC.width / Math.max(1, DC))
        } catch (rC) {
          return QC(), void bC(rC)
        }
        kC = CC.onFrameDrawn((() => {
          if (hC--, hC > 0) return;
          const {
            canvas: DC
          } = CC, lC = {
            width: DC.width,
            height: DC.height
          };
          try {
            "toBlob" in DC ? DC.toBlob((CC => {
              CC ? oC({
                blob: CC,
                ...lC
              }) : bC(new Error("The canvas gave no image"))
            }), LC, vC) : DC.convertToBlob({
              type: LC,
              quality: vC
            }).then((CC => {
              oC({
                blob: CC,
                ...lC
              })
            }), bC)
          } catch (rC) {
            bC(rC)
          } finally {
            QC()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function LC(CC) {
      return CC.Rc() ? new Promise(((DC, lC) => {
        let oC;
        const aC = CC.onFrameDrawn((() => {
          aC(), clearTimeout(oC), createImageBitmap(CC.canvas).then(DC, lC)
        }));
        oC = setTimeout((() => {
          aC(), lC(new Error("No frame was drawn to take"))
        }), PC)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function vC(CC, DC, lC) {
      try {
        const aC = await KC(CC, DC, lC);
        (0, oC.d)(aC.blob, `bloxd-screenshot-${aC.width}x${aC.height}-${Date.now()}.png`)
      } catch (aC) {
        console.error("Error taking screenshot:", aC)
      }
    }
  },
  39540: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      e: () => KC,
      f: () => AC
    });
    var oC = lC(39537),
      aC = lC(39547);
    let PC = 0;

    function AC(CC, DC) {
      const lC = CC;
      lC._noaFaceGroups = null !== DC && void 0 !== DC ? DC : null, lC._noaFaceEpoch = -1, lC._noaFaceMask = -1, lC._noaFaceCount = -1, lC._noaFaceMaterial = null;
      const oC = CC.PU;
      oC && 1 === oC.length && (oC[0].indexStart = 0, oC[0].indexCount = CC.getTotalIndices())
    }

    function KC(CC, DC) {
      if (DC) {
        PC++;
        for (const DC of CC) {
          const CC = DC._noaFaceGroups;
          CC && AC(DC, CC)
        }
      } else PC = Math.max(0, PC - 1)
    }

    function LC(CC, DC, lC) {
      let aC = -1,
        PC = 0;
      for (let AC = 0; AC < oC.e; AC++) {
        const lC = CC[AC],
          KC = CC[AC + 1];
        KC > lC && DC & 1 << oC.d[AC] && (aC < 0 && (aC = lC), PC = KC)
      }
      return aC < 0 ? (lC[0] = 0, lC[1] = 0, 0) : (lC[0] = aC, lC[1] = PC - aC, PC - aC)
    }
    class vC {
      constructor(CC, DC) {
        this.kc = CC, this.engine = DC, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(CC, DC) {
        if (!DC) return;
        const lC = DC.getProjectionMatrix().m,
          AC = 0 === PC && 0 === lC[15],
          KC = DC.globalPosition,
          {
            engine: vC
          } = this,
          bC = AC ? (0, aC.d)(lC, vC.getRenderWidth(), vC.getRenderHeight()) : 0;
        KC.x === this.eyeX && KC.y === this.eyeY && KC.z === this.eyeZ && bC === this.focalPx && AC === this.culling || (this.epoch++, this.eyeX = KC.x, this.eyeY = KC.y, this.eyeZ = KC.z, this.focalPx = bC, this.culling = AC);
        const {
          epoch: cC,
          range: hC
        } = this, kC = this.kc / 2, QC = kC * Math.sqrt(3), rC = CC.data, yC = CC.length;
        let iC = 0;
        for (let PC = 0; PC < yC; PC++) {
          const CC = rC[PC],
            DC = CC._noaFaceGroups;
          if (DC && (CC._noaFaceEpoch !== cC || CC._noaFaceMaterial !== CC.material)) {
            CC._noaFaceEpoch = cC, CC._noaFaceMaterial = CC.material;
            const lC = CC.PU,
              PC = lC && 1 === lC.length ? lC[0] : null;
            let vC = -1;
            if (AC && PC && (0, oC.o)(CC.material)) {
              const lC = CC.position,
                oC = KC.x - lC.x,
                PC = KC.y - lC.y,
                AC = KC.z - lC.z,
                LC = oC - kC,
                cC = PC - kC,
                hC = AC - kC,
                rC = Math.sqrt(LC * LC + cC * cC + hC * hC) + QC;
              vC = (0, aC.k)(DC, oC, PC, AC, (0, aC.f)(rC, bC))
            }
            if (PC && vC !== CC._noaFaceMask) {
              CC._noaFaceMask = vC;
              let lC = 0,
                aC = DC[oC.e]; - 1 !== vC && (aC = LC(DC, vC, hC), lC = hC[0]), CC._noaFaceCount = aC, PC.indexStart = 6 * lC, PC.indexCount = 6 * aC, PC.setBoundingInfo(CC.cW())
            }
          }
          DC && 0 === CC._noaFaceCount || (rC[iC++] = CC)
        }
        CC.length = iC
      }
    }
  },
  39524: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => KC
    });
    const oC = new WeakSet;
    let aC = 0;
    const PC = new Set;

    function AC(CC, DC) {
      CC._data = DC
    }

    function KC(CC) {
      var DC, lC;
      (null !== (DC = null === (lC = CC.getBuffer()) || void 0 === lC ? void 0 : lC.mc) && void 0 !== DC ? DC : 0) > 0 && (oC.add(CC), 0 === aC ? AC(CC, null) : PC.add(CC))
    }

    function LC(CC) {
      aC++;
      for (const lC of function(CC) {
          const DC = new Set;
          for (const aC of CC) {
            const CC = aC.geometry;
            for (const aC of Object.values(null !== (lC = null === CC || void 0 === CC ? void 0 : CC.getVertexBuffers()) && void 0 !== lC ? lC : {})) {
              var lC;
              const CC = aC.getWrapperBuffer();
              oC.has(CC) && DC.add(CC)
            }
          }
          return DC
        }(CC)) lC.getData() || vC(lC), PC.add(lC);
      let DC = !0;
      return () => {
        if (DC && (DC = !1, aC--, 0 === aC)) {
          for (const CC of PC) AC(CC, null);
          PC.clear()
        }
      }
    }

    function vC(CC) {
      const DC = CC.getBuffer();
      if (!DC || !(DC.mc > 0)) return;
      const lC = CC._engine,
        oC = new Uint8Array(DC.mc);
      lC.bindArrayBuffer(DC), lC._gl.getBufferSubData(lC._gl.ARRAY_BUFFER, 0, oC), lC._resetVertexBufferBinding(), AC(CC, oC)
    }
  },
  39537: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => PC,
      g: () => LC,
      i: () => oC,
      k: () => KC,
      l: () => aC,
      o: () => vC
    });
    const oC = 6,
      aC = [0, 2, 4, 1, 3, 5, 0, 2],
      PC = 6,
      AC = [1, 0, 3, 2, 5, 4];
    for (let bC = PC; bC < aC.length; bC++)
      if (aC[bC] !== aC[bC - PC]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const KC = aC.length + 1,
      LC = (() => {
        const CC = [];
        for (let DC = 0; DC < PC; DC++) CC[aC[DC]] = DC;
        return CC
      })();

    function vC(CC) {
      return !!CC && CC.backFaceCulling && (0 === CC.transparencyMode || 1 === CC.transparencyMode)
    }
  },
  39547: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => LC,
      i: () => bC,
      k: () => vC,
      m: () => QC
    });
    var oC = lC(39537);
    const aC = 1 / 16,
      PC = 1 / 64,
      AC = 2048;
    oC.i;

    function KC(CC, DC, lC) {
      return Math.min(Math.abs(CC[0] * DC), Math.abs(CC[5] * lC)) / 2
    }

    function LC(CC, DC) {
      return aC + PC * CC * CC / DC
    }

    function vC(CC, DC, lC, aC, PC) {
      const AC = oC.k;
      return bC(CC[AC], CC[AC + 1], CC[AC + 2], CC[AC + 3], CC[AC + 4], CC[AC + 5], DC, lC, aC, PC)
    }

    function bC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
      return (AC <= CC - vC ? 0 : 1) | (AC >= DC + vC ? 0 : 2) | (KC <= lC - vC ? 0 : 4) | (KC >= oC + vC ? 0 : 8) | (LC <= aC - vC ? 0 : 16) | (LC >= PC + vC ? 0 : 32)
    }
    const cC = (() => {
        const CC = [];
        for (let DC = 0; DC < oC.l.length; DC++) {
          let lC = 0;
          for (let aC = DC + 1; aC <= oC.l.length; aC++) {
            const PC = 1 << oC.l[aC - 1];
            if (lC & PC) break;
            lC |= PC, CC.push({
              start: DC,
              end: aC,
              yD: lC
            })
          }
        }
        return CC
      })(),
      hC = [];

    function kC(CC, DC) {
      const lC = oC.g[DC];
      return CC[lC + 1] - CC[lC]
    }

    function QC(CC, DC, lC) {
      let aC = 0;
      for (let AC = 0; AC < oC.i; AC++) kC(CC, AC) > 0 && (aC |= 1 << AC);
      if (0 === (DC &= aC)) return 0;
      if (DC === aC) return lC[0] = 0, lC[1] = CC[oC.e], 1;
      let PC = null,
        KC = 1 / 0;
      for (const vC of function(CC) {
          let DC = hC[CC];
          if (DC) return DC;
          const lC = new Map,
            oC = (CC, DC) => {
              const oC = 4 * CC + DC.length / 2;
              lC.has(oC) || lC.set(oC, {
                yD: CC,
                windows: DC
              })
            };
          for (const PC of cC)
            if ((PC.yD & CC) === CC && oC(PC.yD, [PC.start, PC.end]), 0 !== (PC.yD & CC))
              for (const DC of cC) DC.start < PC.end || 0 !== (PC.yD & DC.yD) || 0 === (DC.yD & CC) || ((PC.yD | DC.yD) & CC) !== CC || oC(PC.yD | DC.yD, [PC.start, PC.end, DC.start, DC.end]);
          const aC = [...lC.values()];
          return DC = aC.filter((CC => !aC.some((DC => DC !== CC && (DC.yD & CC.yD) === DC.yD && DC.windows.length <= CC.windows.length)))), hC[CC] = DC, DC
        }(DC)) {
        let lC = (vC.windows.length / 2 - 1) * AC;
        const LC = vC.yD & ~DC & aC;
        for (let DC = 0; DC < oC.i; DC++) LC & 1 << DC && (lC += kC(CC, DC));
        lC < KC && (PC = vC, KC = lC)
      }
      const LC = PC.windows;
      for (let oC = 0; oC < LC.length; oC += 2) {
        const DC = CC[LC[oC]];
        lC[oC] = DC, lC[oC + 1] = CC[LC[oC + 1]] - DC
      }
      return LC.length / 2
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);