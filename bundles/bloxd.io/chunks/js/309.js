export const id = 309;
export const ids = [309];
export const modules = {
  45772: (NN, nN, eN) => {
    eN.d(nN, {
      noaDevTools: () => rN
    });
    var tN = eN(41644),
      ON = eN(41631),
      VN = eN(3125),
      uN = eN(2152),
      KN = eN(45557);

    function HN(NN) {
      const {
        Ir: nN
      } = NN, eN = nN.engine, tN = {
        width: eN.getRenderWidth(),
        height: eN.getRenderHeight()
      };
      return {
        canvas: eN.getRenderingCanvas(),
        maxTextureSize: eN.getCaps().maxTextureSize,
        Mr: () => !NN.Sr,
        resize: (NN, nN) => {
          eN.setSize(NN, nN)
        },
        restoreSize: () => {
          eN.setSize(tN.width, tN.height), nN.resize()
        },
        onFrameDrawn: eN => {
          const tN = () => {
            nN.WG && eN()
          };
          return NN.on("afterRender", tN), () => {
            NN.off("afterRender", tN)
          }
        }
      }
    }
    var FN = eN(37270);

    function fN(NN, nN) {
      let {
        width: FN,
        height: fN,
        colouring: rN
      } = nN;
      const dN = "normals" === rN,
        LN = "depth" === rN;
      return new Promise((nN => {
        try {
          const BN = (0, VN.g)();
          if (BN.Ir.Rj) return "screenshot" !== NN || null !== rN ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void nN()) : void(0, KN.h)(HN(BN), FN, fN).finally(nN);
          const jN = BN.Ir.engine,
            TN = BN.Ir.UW(),
            hN = FN,
            RN = fN;
          Promise.all([Promise.all([eN.e(328), eN.e(329), eN.e(306)]).then((() => eN(68490))), Promise.all([eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(326), eN.e(330), eN.e(333), eN.e(677), eN.e(310)]).then((() => eN(68497))), Promise.all([eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(338), eN.e(312)]).then((() => eN(68505))), eN.e(718).then((() => eN(68510))), Promise.all([eN.e(304), eN.e(300)]).then((() => eN(41252))), eN.e(327).then((() => eN(68519))), eN.e(308).then((() => eN(68528)))]).then((VN => {
            const {
              CreateScreenshotUsingRenderTarget: KN
            } = VN[1], {
              ShaderMaterial: HN
            } = VN[2], {
              ShaderLanguage: FN
            } = VN[3], {
              AB: fN
            } = VN[4], {
              registerDevtoolsShader: rN
            } = VN[6], BN = FN.GLSL, XN = new Map, YN = TN.meshes.filter((NN => NN.material));
            let gN = !1,
              JN = null;

            function iN() {
              var NN;
              gN && (gN = !1, (0, tN.g)(TN.meshes, !1)), null === (NN = JN) || void 0 === NN || NN(), JN = null, YN.forEach((NN => {
                const nN = XN.get(NN);
                nN && (NN.material = nN)
              }))
            }
            if (dN) {
              const NN = [],
                nN = [];
              YN.forEach((eN => {
                const tN = eN.name.toLowerCase(),
                  ON = eN.L_().boundingBox.center,
                  VN = TN.activeCamera.position.subtract(ON).length();
                tN.includes("sky") || tN.includes("background") || tN.includes("environment") || VN > 1e3 ? nN.push(eN) : NN.push(eN)
              })), rN("devtoolsNormal", BN);
              const eN = new HN("normalMaterial", TN, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: BN
              });
              rN("devtoolsWhite", BN);
              const tN = new HN("whiteMaterial", TN, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: BN
              });
              NN.forEach((NN => {
                XN.set(NN, NN.material), NN.material = eN
              })), nN.forEach((NN => {
                XN.set(NN, NN.material), NN.material = tN
              }))
            } else if (LN) {
              rN("devtoolsDepth", BN);
              const NN = TN.activeCamera.position;
              let nN = 0,
                eN = 1 / 0;
              YN.forEach((tN => {
                const ON = tN.name.toLowerCase();
                if (ON.includes("sky") || ON.includes("background") || ON.includes("environment")) return;
                const VN = tN.L_().boundingBox.center,
                  uN = fN.TransformCoordinates(VN, tN.getWorldMatrix()),
                  KN = NN.subtract(uN).length();
                KN > 1e3 || (nN = Math.max(nN, KN), eN = Math.min(eN, KN))
              }));
              const tN = nN - eN;
              nN += .1 * tN, eN = Math.max(0, eN - .1 * tN), console.log(`Depth range: min=${eN.toFixed(2)}, max=${nN.toFixed(2)}, range=${tN.toFixed(2)}`), tN < 1 && (nN = eN + 10);
              const ON = new HN("depthMaterial", TN, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: BN
              });
              ON.setVector3("cameraPosition", NN), ON.setFloat("maxDepth", nN), ON.setFloat("minDepth", eN), YN.forEach((NN => {
                XN.set(NN, NN.material), NN.material = ON
              }))
            }
            if ((0, tN.g)(TN.meshes, !0), gN = !0, "glb" === NN && (JN = (0, ON.c)(TN.meshes)), "screenshot" === NN) {
              let NN = `bloxd-screenshot-${hN}x${RN}-${Date.now()}.png`;
              dN ? NN = `bloxd-screenshot-normals-${hN}x${RN}-${Date.now()}.png` : LN && (NN = `bloxd-screenshot-depth-${hN}x${RN}-${Date.now()}.png`), KN(jN, TN.activeCamera, {
                width: hN,
                height: RN
              }, (function(eN) {
                iN(), fetch(eN).then((function(NN) {
                  return NN.blob()
                })).then((function(eN) {
                  (0, uN.downloadBlob)(eN, NN), nN()
                })).catch((function(NN) {
                  console.error("Error processing screenshot:", NN), nN()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), iN(), nN()
              }))
            } else {
              let NN = "VT";
              dN ? NN = "scene-normals" : LN && (NN = "scene-depth"), dN || LN ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: NN
                  } = await Promise.all([eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(335), eN.e(311)]).then((() => eN(45038))), {
                    Color3: nN
                  } = await Promise.all([eN.e(305), eN.e(307)]).then((() => eN(41361))), tN = [], ON = [];
                  if (YN.forEach((NN => {
                      const nN = NN.name.toLowerCase(),
                        eN = NN.L_().boundingBox.center,
                        VN = TN.activeCamera.position.subtract(eN).length();
                      nN.includes("sky") || nN.includes("background") || nN.includes("environment") || VN > 1e3 ? ON.push(NN) : tN.push(NN)
                    })), dN) tN.forEach(((eN, tN) => {
                    const ON = eN.getVerticesData("normal");
                    if (ON) {
                      const VN = [];
                      for (let NN = 0; NN < ON.length; NN += 3) {
                        const nN = Math.abs(ON[NN]),
                          eN = Math.abs(ON[NN + 1]),
                          tN = Math.abs(ON[NN + 2]);
                        VN.push(nN, eN, tN, 1)
                      }
                      eN.setVerticesData("color", VN);
                      const uN = new NN(`vertexColorMat_${tN}`, TN);
                      uN.disableLighting = !0, uN.emissiveColor = new nN(1, 1, 1), uN.specularColor = new nN(0, 0, 0), eN.material = uN
                    }
                  })), ON.forEach(((eN, tN) => {
                    const ON = eN.getVerticesData("position");
                    if (ON) {
                      const VN = [],
                        uN = ON.length / 3;
                      for (let NN = 0; NN < uN; NN++) VN.push(1, 1, 1, 1);
                      eN.setVerticesData("color", VN);
                      const KN = new NN(`whiteMat_${tN}`, TN);
                      KN.disableLighting = !0, KN.emissiveColor = new nN(1, 1, 1), KN.specularColor = new nN(0, 0, 0), eN.material = KN
                    }
                  }));
                  else if (LN) {
                    const eN = TN.activeCamera.position;
                    let ON = 0,
                      VN = 1 / 0;
                    tN.forEach((NN => {
                      const nN = NN.L_().boundingBox.center,
                        tN = fN.TransformCoordinates(nN, NN.getWorldMatrix()),
                        uN = eN.subtract(tN).length();
                      ON = Math.max(ON, uN), VN = Math.min(VN, uN)
                    }));
                    const uN = ON - VN;
                    ON += .1 * uN, VN = Math.max(0, VN - .1 * uN), uN < 1 && (ON = VN + 10), YN.forEach(((tN, uN) => {
                      const KN = tN.name.toLowerCase(),
                        HN = tN.L_().boundingBox.center,
                        FN = fN.TransformCoordinates(HN, tN.getWorldMatrix()),
                        rN = eN.subtract(FN).length();
                      if (!(KN.includes("sky") || KN.includes("background") || KN.includes("environment") || rN > 1e3)) {
                        const eN = 1 - Math.min(Math.max((rN - VN) / (ON - VN), 0), 1),
                          KN = new NN(`depthMat_${uN}`, TN);
                        KN.diffuseColor = new nN(eN, eN, eN), KN.specularColor = new nN(0, 0, 0), tN.material = KN
                      }
                    }))
                  }
                })().then((() => Promise.all([eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(338), eN.e(354), eN.e(677), eN.e(316), eN.e(337), eN.e(303)]).then((() => eN(68534))))).then((nN => nN.GLTF2Export.GLBAsync(TN, NN))).then((NN => {
                  iN(), NN.downloadFiles(), nN()
                })).catch((NN => {
                  console.error("Error exporting GLB:", NN), iN(), nN()
                }))
              }), 100) : Promise.all([eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(326), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(338), eN.e(354), eN.e(677), eN.e(316), eN.e(337), eN.e(303)]).then((() => eN(68534))).then((eN => {
                eN.GLTF2Export.GLBAsync(TN, NN).then((NN => {
                  iN(), NN.downloadFiles(), nN()
                })).catch((NN => {
                  console.error("Error exporting GLB:", NN), iN(), nN()
                }))
              })).catch((NN => {
                console.error("Error importing serializers:", NN), iN(), nN()
              }))
            }
          })).catch((NN => {
            console.error("Error downloading the scene:", NN), nN()
          }))
        } catch (BN) {
          console.error("Error taking screenshot:", BN), nN()
        }
      }))
    }
    const rN = new class {
      constructor() {
        this.tools = FN.ALL_DEV_TOOLS
      }
      downloadScene(NN, nN) {
        return fN(NN, nN)
      }
      async setAmbientLightIntensity(NN) {
        const {
          Color3: nN
        } = await Promise.all([eN.e(305), eN.e(307)]).then((() => eN(41361)));
        (0, VN.g)().Ir.UW().ambientColor = nN.FromArray([NN, NN, NN])
      }
      capturePhoto(NN, nN, eN) {
        return function(NN, nN, eN, tN) {
          return (0, KN.e)(HN(NN), nN, eN, tN)
        }((0, VN.g)(), NN, nN, eN)
      }
      snapshotNextFrame() {
        return (0, KN.k)(HN((0, VN.g)()))
      }
    }
  },
  45557: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => FN,
      k: () => HN
    });
    var tN = eN(2169);
    const ON = 33177600,
      VN = 3e4;
    let uN = !1;

    function KN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: KN = 1,
        type: HN = "image/png",
        quality: FN
      } = tN;
      return NN.Mr() ? uN ? Promise.reject(new Error("A screenshot is already being taken")) : (uN = !0, new Promise(((tN, fN) => {
        let rN, dN = 2,
          LN = null;
        const BN = () => {
          var nN;
          uN = !1, null === (nN = LN) || void 0 === nN || nN(), clearTimeout(rN);
          try {
            NN.restoreSize()
          } catch (eN) {
            console.error("A screenshot couldn't size the canvas back", eN)
          }
        };
        rN = setTimeout((() => {
          BN(), fN(new Error("No frame was drawn to capture"))
        }), VN);
        try {
          const tN = function(NN, nN, eN) {
            const tN = Math.max(1, NN),
              VN = Math.max(1, nN),
              uN = Math.min(1, eN / Math.max(tN, VN), Math.sqrt(ON / (tN * VN)));
            return {
              width: Math.max(1, Math.floor(tN * uN)),
              height: Math.max(1, Math.floor(VN * uN))
            }
          }(nN, eN, NN.maxTextureSize);
          NN.resize(tN.width, tN.height, KN * tN.width / Math.max(1, nN))
        } catch (jN) {
          return BN(), void fN(jN)
        }
        LN = NN.onFrameDrawn((() => {
          if (dN--, dN > 0) return;
          const {
            canvas: nN
          } = NN, eN = {
            width: nN.width,
            height: nN.height
          };
          try {
            "toBlob" in nN ? nN.toBlob((NN => {
              NN ? tN({
                blob: NN,
                ...eN
              }) : fN(new Error("The canvas gave no image"))
            }), HN, FN) : nN.convertToBlob({
              type: HN,
              quality: FN
            }).then((NN => {
              tN({
                blob: NN,
                ...eN
              })
            }), fN)
          } catch (jN) {
            fN(jN)
          } finally {
            BN()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function HN(NN) {
      return NN.Mr() ? new Promise(((nN, eN) => {
        let tN;
        const ON = NN.onFrameDrawn((() => {
          ON(), clearTimeout(tN), createImageBitmap(NN.canvas).then(nN, eN)
        }));
        tN = setTimeout((() => {
          ON(), eN(new Error("No frame was drawn to take"))
        }), VN)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function FN(NN, nN, eN) {
      try {
        const ON = await KN(NN, nN, eN);
        (0, tN.d)(ON.blob, `bloxd-screenshot-${ON.width}x${ON.height}-${Date.now()}.png`)
      } catch (ON) {
        console.error("Error taking screenshot:", ON)
      }
    }
  },
  41644: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN,
      g: () => KN,
      j: () => uN
    });
    var tN = eN(41642),
      ON = eN(41646);
    let VN = 0;

    function uN(NN, nN) {
      const eN = NN;
      eN._noaFaceGroups = null !== nN && void 0 !== nN ? nN : null, eN._noaFaceEpoch = -1, eN._noaFaceMask = -1, eN._noaFaceCount = -1, eN._noaFaceMaterial = null;
      const tN = NN.vy;
      tN && 1 === tN.length && (tN[0].indexStart = 0, tN[0].indexCount = NN.getTotalIndices())
    }

    function KN(NN, nN) {
      if (nN) {
        VN++;
        for (const nN of NN) {
          const NN = nN._noaFaceGroups;
          NN && uN(nN, NN)
        }
      } else VN = Math.max(0, VN - 1)
    }

    function HN(NN, nN, eN) {
      let ON = -1,
        VN = 0;
      for (let uN = 0; uN < tN.h; uN++) {
        const eN = NN[uN],
          KN = NN[uN + 1];
        KN > eN && nN & 1 << tN.e[uN] && (ON < 0 && (ON = eN), VN = KN)
      }
      return ON < 0 ? (eN[0] = 0, eN[1] = 0, 0) : (eN[0] = ON, eN[1] = VN - ON, VN - ON)
    }
    class FN {
      constructor(NN, nN) {
        this.Gr = NN, this.engine = nN, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(NN, nN) {
        if (!nN) return;
        const eN = nN.getProjectionMatrix().m,
          uN = 0 === VN && 0 === eN[15],
          KN = nN.globalPosition,
          {
            engine: FN
          } = this,
          fN = uN ? (0, ON.d)(eN, FN.getRenderWidth(), FN.getRenderHeight()) : 0;
        KN.x === this.eyeX && KN.y === this.eyeY && KN.z === this.eyeZ && fN === this.focalPx && uN === this.culling || (this.epoch++, this.eyeX = KN.x, this.eyeY = KN.y, this.eyeZ = KN.z, this.focalPx = fN, this.culling = uN);
        const {
          epoch: rN,
          range: dN
        } = this, LN = this.Gr / 2, BN = LN * Math.sqrt(3), jN = NN.data, TN = NN.length;
        let hN = 0;
        for (let VN = 0; VN < TN; VN++) {
          const NN = jN[VN],
            nN = NN._noaFaceGroups;
          if (nN && (NN._noaFaceEpoch !== rN || NN._noaFaceMaterial !== NN.material)) {
            NN._noaFaceEpoch = rN, NN._noaFaceMaterial = NN.material;
            const eN = NN.vy,
              VN = eN && 1 === eN.length ? eN[0] : null;
            let FN = -1;
            if (uN && VN && (0, tN.t)(NN.material)) {
              const eN = NN.position,
                tN = KN.x - eN.x,
                VN = KN.y - eN.y,
                uN = KN.z - eN.z,
                HN = tN - LN,
                rN = VN - LN,
                dN = uN - LN,
                jN = Math.sqrt(HN * HN + rN * rN + dN * dN) + BN;
              FN = (0, ON.k)(nN, tN, VN, uN, (0, ON.e)(jN, fN))
            }
            if (VN && FN !== NN._noaFaceMask) {
              NN._noaFaceMask = FN;
              let eN = 0,
                ON = nN[tN.h]; - 1 !== FN && (ON = HN(nN, FN, dN), eN = dN[0]), NN._noaFaceCount = ON, VN.indexStart = 6 * eN, VN.indexCount = 6 * ON, VN.setBoundingInfo(NN.L_())
            }
          }
          nN && 0 === NN._noaFaceCount || (jN[hN++] = NN)
        }
        NN.length = hN
      }
    }
  },
  41631: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      d: () => KN
    });
    const tN = new WeakSet;
    let ON = 0;
    const VN = new Set;

    function uN(NN, nN) {
      NN._data = nN
    }

    function KN(NN) {
      var nN, eN;
      (null !== (nN = null === (eN = NN.getBuffer()) || void 0 === eN ? void 0 : eN.capacity) && void 0 !== nN ? nN : 0) > 0 && (tN.add(NN), 0 === ON ? uN(NN, null) : VN.add(NN))
    }

    function HN(NN) {
      ON++;
      for (const eN of function(NN) {
          const nN = new Set;
          for (const ON of NN) {
            const NN = ON.geometry;
            for (const ON of Object.values(null !== (eN = null === NN || void 0 === NN ? void 0 : NN.getVertexBuffers()) && void 0 !== eN ? eN : {})) {
              var eN;
              const NN = ON.getWrapperBuffer();
              tN.has(NN) && nN.add(NN)
            }
          }
          return nN
        }(NN)) eN.getData() || FN(eN), VN.add(eN);
      let nN = !0;
      return () => {
        if (nN && (nN = !1, ON--, 0 === ON)) {
          for (const NN of VN) uN(NN, null);
          VN.clear()
        }
      }
    }

    function FN(NN) {
      const nN = NN.getBuffer();
      if (!nN || !(nN.capacity > 0)) return;
      const eN = NN._engine,
        tN = new Uint8Array(nN.capacity);
      eN.bindArrayBuffer(nN), eN._gl.getBufferSubData(eN._gl.ARRAY_BUFFER, 0, tN), eN._resetVertexBufferBinding(), uN(NN, tN)
    }
  },
  41642: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => VN,
      j: () => HN,
      l: () => tN,
      n: () => KN,
      p: () => ON,
      t: () => FN
    });
    const tN = 6,
      ON = [0, 2, 4, 1, 3, 5, 0, 2],
      VN = 6,
      uN = [1, 0, 3, 2, 5, 4];
    for (let fN = VN; fN < ON.length; fN++)
      if (ON[fN] !== ON[fN - VN]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const KN = ON.length + 1,
      HN = (() => {
        const NN = [];
        for (let nN = 0; nN < VN; nN++) NN[ON[nN]] = nN;
        return NN
      })();

    function FN(NN) {
      return !!NN && NN.backFaceCulling && (0 === NN.transparencyMode || 1 === NN.transparencyMode)
    }
  },
  41646: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      e: () => HN,
      h: () => fN,
      k: () => FN,
      o: () => BN
    });
    var tN = eN(41642);
    const ON = 1 / 16,
      VN = 1 / 64,
      uN = 2048;
    tN.l;

    function KN(NN, nN, eN) {
      return Math.min(Math.abs(NN[0] * nN), Math.abs(NN[5] * eN)) / 2
    }

    function HN(NN, nN) {
      return ON + VN * NN * NN / nN
    }

    function FN(NN, nN, eN, ON, VN) {
      const uN = tN.n;
      return fN(NN[uN], NN[uN + 1], NN[uN + 2], NN[uN + 3], NN[uN + 4], NN[uN + 5], nN, eN, ON, VN)
    }

    function fN(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
      return (uN <= NN - FN ? 0 : 1) | (uN >= nN + FN ? 0 : 2) | (KN <= eN - FN ? 0 : 4) | (KN >= tN + FN ? 0 : 8) | (HN <= ON - FN ? 0 : 16) | (HN >= VN + FN ? 0 : 32)
    }
    const rN = (() => {
        const NN = [];
        for (let nN = 0; nN < tN.p.length; nN++) {
          let eN = 0;
          for (let ON = nN + 1; ON <= tN.p.length; ON++) {
            const VN = 1 << tN.p[ON - 1];
            if (eN & VN) break;
            eN |= VN, NN.push({
              start: nN,
              end: ON,
              ge: eN
            })
          }
        }
        return NN
      })(),
      dN = [];

    function LN(NN, nN) {
      const eN = tN.j[nN];
      return NN[eN + 1] - NN[eN]
    }

    function BN(NN, nN, eN) {
      let ON = 0;
      for (let uN = 0; uN < tN.l; uN++) LN(NN, uN) > 0 && (ON |= 1 << uN);
      if (0 === (nN &= ON)) return 0;
      if (nN === ON) return eN[0] = 0, eN[1] = NN[tN.h], 1;
      let VN = null,
        KN = 1 / 0;
      for (const FN of function(NN) {
          let nN = dN[NN];
          if (nN) return nN;
          const eN = new Map,
            tN = (NN, nN) => {
              const tN = 4 * NN + nN.length / 2;
              eN.has(tN) || eN.set(tN, {
                ge: NN,
                windows: nN
              })
            };
          for (const VN of rN)
            if ((VN.ge & NN) === NN && tN(VN.ge, [VN.start, VN.end]), 0 !== (VN.ge & NN))
              for (const nN of rN) nN.start < VN.end || 0 !== (VN.ge & nN.ge) || 0 === (nN.ge & NN) || ((VN.ge | nN.ge) & NN) !== NN || tN(VN.ge | nN.ge, [VN.start, VN.end, nN.start, nN.end]);
          const ON = [...eN.values()];
          return nN = ON.filter((NN => !ON.some((nN => nN !== NN && (nN.ge & NN.ge) === nN.ge && nN.windows.length <= NN.windows.length)))), dN[NN] = nN, nN
        }(nN)) {
        let eN = (FN.windows.length / 2 - 1) * uN;
        const HN = FN.ge & ~nN & ON;
        for (let nN = 0; nN < tN.l; nN++) HN & 1 << nN && (eN += LN(NN, nN));
        eN < KN && (VN = FN, KN = eN)
      }
      const HN = VN.windows;
      for (let tN = 0; tN < HN.length; tN += 2) {
        const nN = NN[HN[tN]];
        eN[tN] = nN, eN[tN + 1] = NN[HN[tN + 1]] - nN
      }
      return HN.length / 2
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);