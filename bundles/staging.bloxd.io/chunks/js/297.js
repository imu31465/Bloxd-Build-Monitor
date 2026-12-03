export const id = 297;
export const ids = [297];
export const modules = {
  44826: (UU, uU, FU) => {
    FU.d(uU, {
      noaDevTools: () => oU
    });
    var tU = FU(40775),
      aU = FU(40764),
      gU = FU(2841),
      pU = FU(2155),
      nU = FU(44628);

    function NU(UU) {
      const {
        Io: uU
      } = UU, FU = uU.engine, tU = {
        width: FU.getRenderWidth(),
        height: FU.getRenderHeight()
      };
      return {
        canvas: FU.getRenderingCanvas(),
        maxTextureSize: FU.getCaps().maxTextureSize,
        Zo: () => !UU.ko,
        resize: (UU, uU) => {
          FU.setSize(UU, uU)
        },
        restoreSize: () => {
          FU.setSize(tU.width, tU.height), uU.resize()
        },
        onFrameDrawn: FU => {
          const tU = () => {
            uU.KJ && FU()
          };
          return UU.on("afterRender", tU), () => {
            UU.off("afterRender", tU)
          }
        }
      }
    }
    var dU = FU(36597);

    function AU(UU, uU) {
      let {
        width: dU,
        height: AU,
        colouring: oU
      } = uU;
      const WU = "normals" === oU,
        KU = "depth" === oU;
      return new Promise((uU => {
        try {
          const xU = (0, gU.i)();
          if (xU.Io.iL) return "screenshot" !== UU || null !== oU ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void uU()) : void(0, nU.f)(NU(xU), dU, AU).finally(uU);
          const LU = xU.Io.engine,
            eU = xU.Io.vY(),
            bU = dU,
            qU = AU;
          Promise.all([Promise.all([FU.e(316), FU.e(317), FU.e(293)]).then((() => FU(67270))), Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(318), FU.e(321), FU.e(664), FU.e(298)]).then((() => FU(67273))), Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(326), FU.e(300)]).then((() => FU(67281))), FU.e(705).then((() => FU(67290))), Promise.all([FU.e(291), FU.e(287)]).then((() => FU(40392))), FU.e(315).then((() => FU(67296))), FU.e(296).then((() => FU(67304)))]).then((gU => {
            const {
              CreateScreenshotUsingRenderTarget: nU
            } = gU[1], {
              ShaderMaterial: NU
            } = gU[2], {
              ShaderLanguage: dU
            } = gU[3], {
              tL: AU
            } = gU[4], {
              registerDevtoolsShader: oU
            } = gU[6], xU = dU.GLSL, CU = new Map, vU = eU.meshes.filter((UU => UU.material));
            let iU = !1,
              sU = null;

            function GU() {
              var UU;
              iU && (iU = !1, (0, tU.h)(eU.meshes, !1)), null === (UU = sU) || void 0 === UU || UU(), sU = null, vU.forEach((UU => {
                const uU = CU.get(UU);
                uU && (UU.material = uU)
              }))
            }
            if (WU) {
              const UU = [],
                uU = [];
              vU.forEach((FU => {
                const tU = FU.name.toLowerCase(),
                  aU = FU.nD().boundingBox.center,
                  gU = eU.activeCamera.position.subtract(aU).length();
                tU.includes("sky") || tU.includes("background") || tU.includes("environment") || gU > 1e3 ? uU.push(FU) : UU.push(FU)
              })), oU("devtoolsNormal", xU);
              const FU = new NU("normalMaterial", eU, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: xU
              });
              oU("devtoolsWhite", xU);
              const tU = new NU("whiteMaterial", eU, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: xU
              });
              UU.forEach((UU => {
                CU.set(UU, UU.material), UU.material = FU
              })), uU.forEach((UU => {
                CU.set(UU, UU.material), UU.material = tU
              }))
            } else if (KU) {
              oU("devtoolsDepth", xU);
              const UU = eU.activeCamera.position;
              let uU = 0,
                FU = 1 / 0;
              vU.forEach((tU => {
                const aU = tU.name.toLowerCase();
                if (aU.includes("sky") || aU.includes("background") || aU.includes("environment")) return;
                const gU = tU.nD().boundingBox.center,
                  pU = AU.TransformCoordinates(gU, tU.getWorldMatrix()),
                  nU = UU.subtract(pU).length();
                nU > 1e3 || (uU = Math.max(uU, nU), FU = Math.min(FU, nU))
              }));
              const tU = uU - FU;
              uU += .1 * tU, FU = Math.max(0, FU - .1 * tU), console.log(`Depth range: min=${FU.toFixed(2)}, max=${uU.toFixed(2)}, range=${tU.toFixed(2)}`), tU < 1 && (uU = FU + 10);
              const aU = new NU("depthMaterial", eU, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: xU
              });
              aU.setVector3("cameraPosition", UU), aU.setFloat("maxDepth", uU), aU.setFloat("minDepth", FU), vU.forEach((UU => {
                CU.set(UU, UU.material), UU.material = aU
              }))
            }
            if ((0, tU.h)(eU.meshes, !0), iU = !0, "glb" === UU && (sU = (0, aU.c)(eU.meshes)), "screenshot" === UU) {
              let UU = `bloxd-screenshot-${bU}x${qU}-${Date.now()}.png`;
              WU ? UU = `bloxd-screenshot-normals-${bU}x${qU}-${Date.now()}.png` : KU && (UU = `bloxd-screenshot-depth-${bU}x${qU}-${Date.now()}.png`), nU(LU, eU.activeCamera, {
                width: bU,
                height: qU
              }, (function(FU) {
                GU(), fetch(FU).then((function(UU) {
                  return UU.blob()
                })).then((function(FU) {
                  (0, pU.downloadBlob)(FU, UU), uU()
                })).catch((function(UU) {
                  console.error("Error processing screenshot:", UU), uU()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), GU(), uU()
              }))
            } else {
              let UU = "de";
              WU ? UU = "scene-normals" : KU && (UU = "scene-depth"), WU || KU ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: UU
                  } = await Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(323), FU.e(299)]).then((() => FU(44034))), {
                    Color3: uU
                  } = await Promise.all([FU.e(292), FU.e(295)]).then((() => FU(40512))), tU = [], aU = [];
                  if (vU.forEach((UU => {
                      const uU = UU.name.toLowerCase(),
                        FU = UU.nD().boundingBox.center,
                        gU = eU.activeCamera.position.subtract(FU).length();
                      uU.includes("sky") || uU.includes("background") || uU.includes("environment") || gU > 1e3 ? aU.push(UU) : tU.push(UU)
                    })), WU) tU.forEach(((FU, tU) => {
                    const aU = FU.getVerticesData("normal");
                    if (aU) {
                      const gU = [];
                      for (let UU = 0; UU < aU.length; UU += 3) {
                        const uU = Math.abs(aU[UU]),
                          FU = Math.abs(aU[UU + 1]),
                          tU = Math.abs(aU[UU + 2]);
                        gU.push(uU, FU, tU, 1)
                      }
                      FU.setVerticesData("color", gU);
                      const pU = new UU(`vertexColorMat_${tU}`, eU);
                      pU.disableLighting = !0, pU.emissiveColor = new uU(1, 1, 1), pU.specularColor = new uU(0, 0, 0), FU.material = pU
                    }
                  })), aU.forEach(((FU, tU) => {
                    const aU = FU.getVerticesData("position");
                    if (aU) {
                      const gU = [],
                        pU = aU.length / 3;
                      for (let UU = 0; UU < pU; UU++) gU.push(1, 1, 1, 1);
                      FU.setVerticesData("color", gU);
                      const nU = new UU(`whiteMat_${tU}`, eU);
                      nU.disableLighting = !0, nU.emissiveColor = new uU(1, 1, 1), nU.specularColor = new uU(0, 0, 0), FU.material = nU
                    }
                  }));
                  else if (KU) {
                    const FU = eU.activeCamera.position;
                    let aU = 0,
                      gU = 1 / 0;
                    tU.forEach((UU => {
                      const uU = UU.nD().boundingBox.center,
                        tU = AU.TransformCoordinates(uU, UU.getWorldMatrix()),
                        pU = FU.subtract(tU).length();
                      aU = Math.max(aU, pU), gU = Math.min(gU, pU)
                    }));
                    const pU = aU - gU;
                    aU += .1 * pU, gU = Math.max(0, gU - .1 * pU), pU < 1 && (aU = gU + 10), vU.forEach(((tU, pU) => {
                      const nU = tU.name.toLowerCase(),
                        NU = tU.nD().boundingBox.center,
                        dU = AU.TransformCoordinates(NU, tU.getWorldMatrix()),
                        oU = FU.subtract(dU).length();
                      if (!(nU.includes("sky") || nU.includes("background") || nU.includes("environment") || oU > 1e3)) {
                        const FU = 1 - Math.min(Math.max((oU - gU) / (aU - gU), 0), 1),
                          nU = new UU(`depthMat_${pU}`, eU);
                        nU.diffuseColor = new uU(FU, FU, FU), nU.specularColor = new uU(0, 0, 0), tU.material = nU
                      }
                    }))
                  }
                })().then((() => Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(664), FU.e(304), FU.e(325), FU.e(290)]).then((() => FU(67306))))).then((uU => uU.GLTF2Export.GLBAsync(eU, UU))).then((UU => {
                  GU(), UU.downloadFiles(), uU()
                })).catch((UU => {
                  console.error("Error exporting GLB:", UU), GU(), uU()
                }))
              }), 100) : Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(341), FU.e(664), FU.e(304), FU.e(325), FU.e(290)]).then((() => FU(67306))).then((FU => {
                FU.GLTF2Export.GLBAsync(eU, UU).then((UU => {
                  GU(), UU.downloadFiles(), uU()
                })).catch((UU => {
                  console.error("Error exporting GLB:", UU), GU(), uU()
                }))
              })).catch((UU => {
                console.error("Error importing serializers:", UU), GU(), uU()
              }))
            }
          })).catch((UU => {
            console.error("Error downloading the scene:", UU), uU()
          }))
        } catch (xU) {
          console.error("Error taking screenshot:", xU), uU()
        }
      }))
    }
    const oU = new class {
      constructor() {
        this.tools = dU.ALL_DEV_TOOLS
      }
      downloadScene(UU, uU) {
        return AU(UU, uU)
      }
      async setAmbientLightIntensity(UU) {
        const {
          Color3: uU
        } = await Promise.all([FU.e(292), FU.e(295)]).then((() => FU(40512)));
        (0, gU.i)().Io.vY().ambientColor = uU.FromArray([UU, UU, UU])
      }
      capturePhoto(UU, uU, FU) {
        return function(UU, uU, FU, tU) {
          return (0, nU.d)(NU(UU), uU, FU, tU)
        }((0, gU.i)(), UU, uU, FU)
      }
      snapshotNextFrame() {
        return (0, nU.j)(NU((0, gU.i)()))
      }
    }
  },
  44628: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      f: () => dU,
      j: () => NU
    });
    var tU = FU(2170);
    const aU = 33177600,
      gU = 3e4;
    let pU = !1;

    function nU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: nU = 1,
        type: NU = "image/png",
        quality: dU
      } = tU;
      return UU.Zo() ? pU ? Promise.reject(new Error("A screenshot is already being taken")) : (pU = !0, new Promise(((tU, AU) => {
        let oU, WU = 2,
          KU = null;
        const xU = () => {
          var uU;
          pU = !1, null === (uU = KU) || void 0 === uU || uU(), clearTimeout(oU);
          try {
            UU.restoreSize()
          } catch (FU) {
            console.error("A screenshot couldn't size the canvas back", FU)
          }
        };
        oU = setTimeout((() => {
          xU(), AU(new Error("No frame was drawn to capture"))
        }), gU);
        try {
          const tU = function(UU, uU, FU) {
            const tU = Math.max(1, UU),
              gU = Math.max(1, uU),
              pU = Math.min(1, FU / Math.max(tU, gU), Math.sqrt(aU / (tU * gU)));
            return {
              width: Math.max(1, Math.floor(tU * pU)),
              height: Math.max(1, Math.floor(gU * pU))
            }
          }(uU, FU, UU.maxTextureSize);
          UU.resize(tU.width, tU.height, nU * tU.width / Math.max(1, uU))
        } catch (LU) {
          return xU(), void AU(LU)
        }
        KU = UU.onFrameDrawn((() => {
          if (WU--, WU > 0) return;
          const {
            canvas: uU
          } = UU, FU = {
            width: uU.width,
            height: uU.height
          };
          try {
            "toBlob" in uU ? uU.toBlob((UU => {
              UU ? tU({
                blob: UU,
                ...FU
              }) : AU(new Error("The canvas gave no image"))
            }), NU, dU) : uU.convertToBlob({
              type: NU,
              quality: dU
            }).then((UU => {
              tU({
                blob: UU,
                ...FU
              })
            }), AU)
          } catch (LU) {
            AU(LU)
          } finally {
            xU()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function NU(UU) {
      return UU.Zo() ? new Promise(((uU, FU) => {
        let tU;
        const aU = UU.onFrameDrawn((() => {
          aU(), clearTimeout(tU), createImageBitmap(UU.canvas).then(uU, FU)
        }));
        tU = setTimeout((() => {
          aU(), FU(new Error("No frame was drawn to take"))
        }), gU)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function dU(UU, uU, FU) {
      try {
        const aU = await nU(UU, uU, FU);
        (0, tU.e)(aU.blob, `bloxd-screenshot-${aU.width}x${aU.height}-${Date.now()}.png`)
      } catch (aU) {
        console.error("Error taking screenshot:", aU)
      }
    }
  },
  40775: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      h: () => nU,
      k: () => pU
    });
    var tU = FU(40769),
      aU = FU(40783);
    let gU = 0;

    function pU(UU, uU) {
      const FU = UU;
      FU._noaFaceGroups = null !== uU && void 0 !== uU ? uU : null, FU._noaFaceEpoch = -1, FU._noaFaceMask = -1, FU._noaFaceCount = -1, FU._noaFaceMaterial = null;
      const tU = UU.LJ;
      tU && 1 === tU.length && (tU[0].indexStart = 0, tU[0].indexCount = UU.getTotalIndices())
    }

    function nU(UU, uU) {
      if (uU) {
        gU++;
        for (const uU of UU) {
          const UU = uU._noaFaceGroups;
          UU && pU(uU, UU)
        }
      } else gU = Math.max(0, gU - 1)
    }

    function NU(UU, uU, FU) {
      let aU = -1,
        gU = 0;
      for (let pU = 0; pU < tU.e; pU++) {
        const FU = UU[pU],
          nU = UU[pU + 1];
        nU > FU && uU & 1 << tU.d[pU] && (aU < 0 && (aU = FU), gU = nU)
      }
      return aU < 0 ? (FU[0] = 0, FU[1] = 0, 0) : (FU[0] = aU, FU[1] = gU - aU, gU - aU)
    }
    class dU {
      constructor(UU, uU) {
        this.Eo = UU, this.engine = uU, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(UU, uU) {
        if (!uU) return;
        const FU = uU.getProjectionMatrix().m,
          pU = 0 === gU && 0 === FU[15],
          nU = uU.globalPosition,
          {
            engine: dU
          } = this,
          AU = pU ? (0, aU.e)(FU, dU.getRenderWidth(), dU.getRenderHeight()) : 0;
        nU.x === this.eyeX && nU.y === this.eyeY && nU.z === this.eyeZ && AU === this.focalPx && pU === this.culling || (this.epoch++, this.eyeX = nU.x, this.eyeY = nU.y, this.eyeZ = nU.z, this.focalPx = AU, this.culling = pU);
        const {
          epoch: oU,
          range: WU
        } = this, KU = this.Eo / 2, xU = KU * Math.sqrt(3), LU = UU.data, eU = UU.length;
        let bU = 0;
        for (let gU = 0; gU < eU; gU++) {
          const UU = LU[gU],
            uU = UU._noaFaceGroups;
          if (uU && (UU._noaFaceEpoch !== oU || UU._noaFaceMaterial !== UU.material)) {
            UU._noaFaceEpoch = oU, UU._noaFaceMaterial = UU.material;
            const FU = UU.LJ,
              gU = FU && 1 === FU.length ? FU[0] : null;
            let dU = -1;
            if (pU && gU && (0, tU.t)(UU.material)) {
              const FU = UU.position,
                tU = nU.x - FU.x,
                gU = nU.y - FU.y,
                pU = nU.z - FU.z,
                NU = tU - KU,
                oU = gU - KU,
                WU = pU - KU,
                LU = Math.sqrt(NU * NU + oU * oU + WU * WU) + xU;
              dU = (0, aU.l)(uU, tU, gU, pU, (0, aU.g)(LU, AU))
            }
            if (gU && dU !== UU._noaFaceMask) {
              UU._noaFaceMask = dU;
              let FU = 0,
                aU = uU[tU.e]; - 1 !== dU && (aU = NU(uU, dU, WU), FU = WU[0]), UU._noaFaceCount = aU, gU.indexStart = 6 * FU, gU.indexCount = 6 * aU, gU.setBoundingInfo(UU.nD())
            }
          }
          uU && 0 === UU._noaFaceCount || (LU[bU++] = UU)
        }
        UU.length = bU
      }
    }
  },
  40764: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      d: () => nU
    });
    const tU = new WeakSet;
    let aU = 0;
    const gU = new Set;

    function pU(UU, uU) {
      UU._data = uU
    }

    function nU(UU) {
      var uU, FU;
      (null !== (uU = null === (FU = UU.getBuffer()) || void 0 === FU ? void 0 : FU.capacity) && void 0 !== uU ? uU : 0) > 0 && (tU.add(UU), 0 === aU ? pU(UU, null) : gU.add(UU))
    }

    function NU(UU) {
      aU++;
      for (const FU of function(UU) {
          const uU = new Set;
          for (const aU of UU) {
            const UU = aU.geometry;
            for (const aU of Object.values(null !== (FU = null === UU || void 0 === UU ? void 0 : UU.getVertexBuffers()) && void 0 !== FU ? FU : {})) {
              var FU;
              const UU = aU.getWrapperBuffer();
              tU.has(UU) && uU.add(UU)
            }
          }
          return uU
        }(UU)) FU.getData() || dU(FU), gU.add(FU);
      let uU = !0;
      return () => {
        if (uU && (uU = !1, aU--, 0 === aU)) {
          for (const UU of gU) pU(UU, null);
          gU.clear()
        }
      }
    }

    function dU(UU) {
      const uU = UU.getBuffer();
      if (!uU || !(uU.capacity > 0)) return;
      const FU = UU._engine,
        tU = new Uint8Array(uU.capacity);
      FU.bindArrayBuffer(uU), FU._gl.getBufferSubData(FU._gl.ARRAY_BUFFER, 0, tU), FU._resetVertexBufferBinding(), pU(UU, tU)
    }
  },
  40769: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      e: () => gU,
      i: () => NU,
      j: () => tU,
      m: () => nU,
      p: () => aU,
      t: () => dU
    });
    const tU = 6,
      aU = [0, 2, 4, 1, 3, 5, 0, 2],
      gU = 6,
      pU = [1, 0, 3, 2, 5, 4];
    for (let AU = gU; AU < aU.length; AU++)
      if (aU[AU] !== aU[AU - gU]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const nU = aU.length + 1,
      NU = (() => {
        const UU = [];
        for (let uU = 0; uU < gU; uU++) UU[aU[uU]] = uU;
        return UU
      })();

    function dU(UU) {
      return !!UU && UU.backFaceCulling && (0 === UU.transparencyMode || 1 === UU.transparencyMode)
    }
  },
  40783: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => NU,
      k: () => AU,
      l: () => dU,
      m: () => xU
    });
    var tU = FU(40769);
    const aU = 1 / 16,
      gU = 1 / 64,
      pU = 2048;
    tU.j;

    function nU(UU, uU, FU) {
      return Math.min(Math.abs(UU[0] * uU), Math.abs(UU[5] * FU)) / 2
    }

    function NU(UU, uU) {
      return aU + gU * UU * UU / uU
    }

    function dU(UU, uU, FU, aU, gU) {
      const pU = tU.m;
      return AU(UU[pU], UU[pU + 1], UU[pU + 2], UU[pU + 3], UU[pU + 4], UU[pU + 5], uU, FU, aU, gU)
    }

    function AU(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
      return (pU <= UU - dU ? 0 : 1) | (pU >= uU + dU ? 0 : 2) | (nU <= FU - dU ? 0 : 4) | (nU >= tU + dU ? 0 : 8) | (NU <= aU - dU ? 0 : 16) | (NU >= gU + dU ? 0 : 32)
    }
    const oU = (() => {
        const UU = [];
        for (let uU = 0; uU < tU.p.length; uU++) {
          let FU = 0;
          for (let aU = uU + 1; aU <= tU.p.length; aU++) {
            const gU = 1 << tU.p[aU - 1];
            if (FU & gU) break;
            FU |= gU, UU.push({
              start: uU,
              end: aU,
              Lg: FU
            })
          }
        }
        return UU
      })(),
      WU = [];

    function KU(UU, uU) {
      const FU = tU.i[uU];
      return UU[FU + 1] - UU[FU]
    }

    function xU(UU, uU, FU) {
      let aU = 0;
      for (let pU = 0; pU < tU.j; pU++) KU(UU, pU) > 0 && (aU |= 1 << pU);
      if (0 === (uU &= aU)) return 0;
      if (uU === aU) return FU[0] = 0, FU[1] = UU[tU.e], 1;
      let gU = null,
        nU = 1 / 0;
      for (const dU of function(UU) {
          let uU = WU[UU];
          if (uU) return uU;
          const FU = new Map,
            tU = (UU, uU) => {
              const tU = 4 * UU + uU.length / 2;
              FU.has(tU) || FU.set(tU, {
                Lg: UU,
                windows: uU
              })
            };
          for (const gU of oU)
            if ((gU.Lg & UU) === UU && tU(gU.Lg, [gU.start, gU.end]), 0 !== (gU.Lg & UU))
              for (const uU of oU) uU.start < gU.end || 0 !== (gU.Lg & uU.Lg) || 0 === (uU.Lg & UU) || ((gU.Lg | uU.Lg) & UU) !== UU || tU(gU.Lg | uU.Lg, [gU.start, gU.end, uU.start, uU.end]);
          const aU = [...FU.values()];
          return uU = aU.filter((UU => !aU.some((uU => uU !== UU && (uU.Lg & UU.Lg) === uU.Lg && uU.windows.length <= UU.windows.length)))), WU[UU] = uU, uU
        }(uU)) {
        let FU = (dU.windows.length / 2 - 1) * pU;
        const NU = dU.Lg & ~uU & aU;
        for (let uU = 0; uU < tU.j; uU++) NU & 1 << uU && (FU += KU(UU, uU));
        FU < nU && (gU = dU, nU = FU)
      }
      const NU = gU.windows;
      for (let tU = 0; tU < NU.length; tU += 2) {
        const uU = UU[NU[tU]];
        FU[tU] = uU, FU[tU + 1] = UU[NU[tU + 1]] - uU
      }
      return NU.length / 2
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);