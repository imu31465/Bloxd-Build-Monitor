export const id = 304;
export const ids = [304];
export const modules = {
  45569: (PP, JP, RP) => {
    RP.d(JP, {
      noaDevTools: () => gP
    });
    var AP = RP(41353),
      fP = RP(41343),
      sP = RP(3016),
      SP = RP(2160),
      GP = RP(45348);

    function lP(PP) {
      const {
        og: JP
      } = PP, RP = JP.engine, AP = {
        width: RP.getRenderWidth(),
        height: RP.getRenderHeight()
      };
      return {
        canvas: RP.getRenderingCanvas(),
        maxTextureSize: RP.getCaps().maxTextureSize,
        mg: () => !PP.Ng,
        resize: (PP, JP) => {
          RP.setSize(PP, JP)
        },
        restoreSize: () => {
          RP.setSize(AP.width, AP.height), JP.resize()
        },
        onFrameDrawn: RP => {
          const AP = () => {
            JP.VY && RP()
          };
          return PP.on("afterRender", AP), () => {
            PP.off("afterRender", AP)
          }
        }
      }
    }
    var wP = RP(36940);

    function IP(PP, JP) {
      let {
        width: wP,
        height: IP,
        colouring: gP
      } = JP;
      const jP = "normals" === gP,
        vP = "depth" === gP;
      return new Promise((JP => {
        try {
          const yP = (0, sP.h)();
          if (yP.og.jz) return "screenshot" !== PP || null !== gP ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void JP()) : void(0, GP.g)(lP(yP), wP, IP).finally(JP);
          const zP = yP.og.engine,
            pP = yP.og.YM(),
            xP = wP,
            LP = IP;
          Promise.all([Promise.all([RP.e(324), RP.e(325), RP.e(300)]).then((() => RP(68222))), Promise.all([RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(322), RP.e(326), RP.e(329), RP.e(673), RP.e(305)]).then((() => RP(68228))), Promise.all([RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(334), RP.e(307)]).then((() => RP(68234))), RP.e(714).then((() => RP(68238))), Promise.all([RP.e(298), RP.e(294)]).then((() => RP(40965))), RP.e(323).then((() => RP(68242))), RP.e(303).then((() => RP(68249)))]).then((sP => {
            const {
              CreateScreenshotUsingRenderTarget: GP
            } = sP[1], {
              ShaderMaterial: lP
            } = sP[2], {
              ShaderLanguage: wP
            } = sP[3], {
              Cy: IP
            } = sP[4], {
              registerDevtoolsShader: gP
            } = sP[6], yP = wP.GLSL, HP = new Map, ZP = pP.meshes.filter((PP => PP.material));
            let nP = !1,
              DP = null;

            function TP() {
              var PP;
              nP && (nP = !1, (0, AP.d)(pP.meshes, !1)), null === (PP = DP) || void 0 === PP || PP(), DP = null, ZP.forEach((PP => {
                const JP = HP.get(PP);
                JP && (PP.material = JP)
              }))
            }
            if (jP) {
              const PP = [],
                JP = [];
              ZP.forEach((RP => {
                const AP = RP.name.toLowerCase(),
                  fP = RP.yE().boundingBox.center,
                  sP = pP.activeCamera.position.subtract(fP).length();
                AP.includes("sky") || AP.includes("background") || AP.includes("environment") || sP > 1e3 ? JP.push(RP) : PP.push(RP)
              })), gP("devtoolsNormal", yP);
              const RP = new lP("normalMaterial", pP, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: yP
              });
              gP("devtoolsWhite", yP);
              const AP = new lP("whiteMaterial", pP, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: yP
              });
              PP.forEach((PP => {
                HP.set(PP, PP.material), PP.material = RP
              })), JP.forEach((PP => {
                HP.set(PP, PP.material), PP.material = AP
              }))
            } else if (vP) {
              gP("devtoolsDepth", yP);
              const PP = pP.activeCamera.position;
              let JP = 0,
                RP = 1 / 0;
              ZP.forEach((AP => {
                const fP = AP.name.toLowerCase();
                if (fP.includes("sky") || fP.includes("background") || fP.includes("environment")) return;
                const sP = AP.yE().boundingBox.center,
                  SP = IP.TransformCoordinates(sP, AP.getWorldMatrix()),
                  GP = PP.subtract(SP).length();
                GP > 1e3 || (JP = Math.max(JP, GP), RP = Math.min(RP, GP))
              }));
              const AP = JP - RP;
              JP += .1 * AP, RP = Math.max(0, RP - .1 * AP), console.log(`Depth range: min=${RP.toFixed(2)}, max=${JP.toFixed(2)}, range=${AP.toFixed(2)}`), AP < 1 && (JP = RP + 10);
              const fP = new lP("depthMaterial", pP, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: yP
              });
              fP.setVector3("cameraPosition", PP), fP.setFloat("maxDepth", JP), fP.setFloat("minDepth", RP), ZP.forEach((PP => {
                HP.set(PP, PP.material), PP.material = fP
              }))
            }
            if ((0, AP.d)(pP.meshes, !0), nP = !0, "glb" === PP && (DP = (0, fP.c)(pP.meshes)), "screenshot" === PP) {
              let PP = `bloxd-screenshot-${xP}x${LP}-${Date.now()}.png`;
              jP ? PP = `bloxd-screenshot-normals-${xP}x${LP}-${Date.now()}.png` : vP && (PP = `bloxd-screenshot-depth-${xP}x${LP}-${Date.now()}.png`), GP(zP, pP.activeCamera, {
                width: xP,
                height: LP
              }, (function(RP) {
                TP(), fetch(RP).then((function(PP) {
                  return PP.blob()
                })).then((function(RP) {
                  (0, SP.downloadBlob)(RP, PP), JP()
                })).catch((function(PP) {
                  console.error("Error processing screenshot:", PP), JP()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), TP(), JP()
              }))
            } else {
              let PP = "Rp";
              jP ? PP = "scene-normals" : vP && (PP = "scene-depth"), jP || vP ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: PP
                  } = await Promise.all([RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(331), RP.e(306)]).then((() => RP(44819))), {
                    Color3: JP
                  } = await Promise.all([RP.e(299), RP.e(302)]).then((() => RP(41084))), AP = [], fP = [];
                  if (ZP.forEach((PP => {
                      const JP = PP.name.toLowerCase(),
                        RP = PP.yE().boundingBox.center,
                        sP = pP.activeCamera.position.subtract(RP).length();
                      JP.includes("sky") || JP.includes("background") || JP.includes("environment") || sP > 1e3 ? fP.push(PP) : AP.push(PP)
                    })), jP) AP.forEach(((RP, AP) => {
                    const fP = RP.getVerticesData("normal");
                    if (fP) {
                      const sP = [];
                      for (let PP = 0; PP < fP.length; PP += 3) {
                        const JP = Math.abs(fP[PP]),
                          RP = Math.abs(fP[PP + 1]),
                          AP = Math.abs(fP[PP + 2]);
                        sP.push(JP, RP, AP, 1)
                      }
                      RP.setVerticesData("color", sP);
                      const SP = new PP(`vertexColorMat_${AP}`, pP);
                      SP.disableLighting = !0, SP.emissiveColor = new JP(1, 1, 1), SP.specularColor = new JP(0, 0, 0), RP.material = SP
                    }
                  })), fP.forEach(((RP, AP) => {
                    const fP = RP.getVerticesData("position");
                    if (fP) {
                      const sP = [],
                        SP = fP.length / 3;
                      for (let PP = 0; PP < SP; PP++) sP.push(1, 1, 1, 1);
                      RP.setVerticesData("color", sP);
                      const GP = new PP(`whiteMat_${AP}`, pP);
                      GP.disableLighting = !0, GP.emissiveColor = new JP(1, 1, 1), GP.specularColor = new JP(0, 0, 0), RP.material = GP
                    }
                  }));
                  else if (vP) {
                    const RP = pP.activeCamera.position;
                    let fP = 0,
                      sP = 1 / 0;
                    AP.forEach((PP => {
                      const JP = PP.yE().boundingBox.center,
                        AP = IP.TransformCoordinates(JP, PP.getWorldMatrix()),
                        SP = RP.subtract(AP).length();
                      fP = Math.max(fP, SP), sP = Math.min(sP, SP)
                    }));
                    const SP = fP - sP;
                    fP += .1 * SP, sP = Math.max(0, sP - .1 * SP), SP < 1 && (fP = sP + 10), ZP.forEach(((AP, SP) => {
                      const GP = AP.name.toLowerCase(),
                        lP = AP.yE().boundingBox.center,
                        wP = IP.TransformCoordinates(lP, AP.getWorldMatrix()),
                        gP = RP.subtract(wP).length();
                      if (!(GP.includes("sky") || GP.includes("background") || GP.includes("environment") || gP > 1e3)) {
                        const RP = 1 - Math.min(Math.max((gP - sP) / (fP - sP), 0), 1),
                          GP = new PP(`depthMat_${SP}`, pP);
                        GP.diffuseColor = new JP(RP, RP, RP), GP.specularColor = new JP(0, 0, 0), AP.material = GP
                      }
                    }))
                  }
                })().then((() => Promise.all([RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(673), RP.e(312), RP.e(333), RP.e(297)]).then((() => RP(68253))))).then((JP => JP.GLTF2Export.GLBAsync(pP, PP))).then((PP => {
                  TP(), PP.downloadFiles(), JP()
                })).catch((PP => {
                  console.error("Error exporting GLB:", PP), TP(), JP()
                }))
              }), 100) : Promise.all([RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(322), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(334), RP.e(350), RP.e(673), RP.e(312), RP.e(333), RP.e(297)]).then((() => RP(68253))).then((RP => {
                RP.GLTF2Export.GLBAsync(pP, PP).then((PP => {
                  TP(), PP.downloadFiles(), JP()
                })).catch((PP => {
                  console.error("Error exporting GLB:", PP), TP(), JP()
                }))
              })).catch((PP => {
                console.error("Error importing serializers:", PP), TP(), JP()
              }))
            }
          })).catch((PP => {
            console.error("Error downloading the scene:", PP), JP()
          }))
        } catch (yP) {
          console.error("Error taking screenshot:", yP), JP()
        }
      }))
    }
    const gP = new class {
      constructor() {
        this.tools = wP.ALL_DEV_TOOLS
      }
      downloadScene(PP, JP) {
        return IP(PP, JP)
      }
      async setAmbientLightIntensity(PP) {
        const {
          Color3: JP
        } = await Promise.all([RP.e(299), RP.e(302)]).then((() => RP(41084)));
        (0, sP.h)().og.YM().ambientColor = JP.FromArray([PP, PP, PP])
      }
      capturePhoto(PP, JP, RP) {
        return function(PP, JP, RP, AP) {
          return (0, GP.e)(lP(PP), JP, RP, AP)
        }((0, sP.h)(), PP, JP, RP)
      }
      snapshotNextFrame() {
        return (0, GP.k)(lP((0, sP.h)()))
      }
    }
  },
  45348: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => wP,
      k: () => lP
    });
    var AP = RP(2179);
    const fP = 33177600,
      sP = 3e4;
    let SP = !1;

    function GP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: GP = 1,
        type: lP = "image/png",
        quality: wP
      } = AP;
      return PP.mg() ? SP ? Promise.reject(new Error("A screenshot is already being taken")) : (SP = !0, new Promise(((AP, IP) => {
        let gP, jP = 2,
          vP = null;
        const yP = () => {
          var JP;
          SP = !1, null === (JP = vP) || void 0 === JP || JP(), clearTimeout(gP);
          try {
            PP.restoreSize()
          } catch (RP) {
            console.error("A screenshot couldn't size the canvas back", RP)
          }
        };
        gP = setTimeout((() => {
          yP(), IP(new Error("No frame was drawn to capture"))
        }), sP);
        try {
          const AP = function(PP, JP, RP) {
            const AP = Math.max(1, PP),
              sP = Math.max(1, JP),
              SP = Math.min(1, RP / Math.max(AP, sP), Math.sqrt(fP / (AP * sP)));
            return {
              width: Math.max(1, Math.floor(AP * SP)),
              height: Math.max(1, Math.floor(sP * SP))
            }
          }(JP, RP, PP.maxTextureSize);
          PP.resize(AP.width, AP.height, GP * AP.width / Math.max(1, JP))
        } catch (zP) {
          return yP(), void IP(zP)
        }
        vP = PP.onFrameDrawn((() => {
          if (jP--, jP > 0) return;
          const {
            canvas: JP
          } = PP, RP = {
            width: JP.width,
            height: JP.height
          };
          try {
            "toBlob" in JP ? JP.toBlob((PP => {
              PP ? AP({
                blob: PP,
                ...RP
              }) : IP(new Error("The canvas gave no image"))
            }), lP, wP) : JP.convertToBlob({
              type: lP,
              quality: wP
            }).then((PP => {
              AP({
                blob: PP,
                ...RP
              })
            }), IP)
          } catch (zP) {
            IP(zP)
          } finally {
            yP()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function lP(PP) {
      return PP.mg() ? new Promise(((JP, RP) => {
        let AP;
        const fP = PP.onFrameDrawn((() => {
          fP(), clearTimeout(AP), createImageBitmap(PP.canvas).then(JP, RP)
        }));
        AP = setTimeout((() => {
          fP(), RP(new Error("No frame was drawn to take"))
        }), sP)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function wP(PP, JP, RP) {
      try {
        const fP = await GP(PP, JP, RP);
        (0, AP.e)(fP.blob, `bloxd-screenshot-${fP.width}x${fP.height}-${Date.now()}.png`)
      } catch (fP) {
        console.error("Error taking screenshot:", fP)
      }
    }
  },
  41353: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      d: () => GP,
      g: () => SP
    });
    var AP = RP(41350),
      fP = RP(41361);
    let sP = 0;

    function SP(PP, JP) {
      const RP = PP;
      RP._noaFaceGroups = null !== JP && void 0 !== JP ? JP : null, RP._noaFaceEpoch = -1, RP._noaFaceMask = -1, RP._noaFaceCount = -1, RP._noaFaceMaterial = null;
      const AP = PP.wW;
      AP && 1 === AP.length && (AP[0].indexStart = 0, AP[0].indexCount = PP.getTotalIndices())
    }

    function GP(PP, JP) {
      if (JP) {
        sP++;
        for (const JP of PP) {
          const PP = JP._noaFaceGroups;
          PP && SP(JP, PP)
        }
      } else sP = Math.max(0, sP - 1)
    }

    function lP(PP, JP, RP) {
      let fP = -1,
        sP = 0;
      for (let SP = 0; SP < AP.f; SP++) {
        const RP = PP[SP],
          GP = PP[SP + 1];
        GP > RP && JP & 1 << AP.c[SP] && (fP < 0 && (fP = RP), sP = GP)
      }
      return fP < 0 ? (RP[0] = 0, RP[1] = 0, 0) : (RP[0] = fP, RP[1] = sP - fP, sP - fP)
    }
    class wP {
      constructor(PP, JP) {
        this.hg = PP, this.engine = JP, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(PP, JP) {
        if (!JP) return;
        const RP = JP.getProjectionMatrix().m,
          SP = 0 === sP && 0 === RP[15],
          GP = JP.globalPosition,
          {
            engine: wP
          } = this,
          IP = SP ? (0, fP.e)(RP, wP.getRenderWidth(), wP.getRenderHeight()) : 0;
        GP.x === this.eyeX && GP.y === this.eyeY && GP.z === this.eyeZ && IP === this.focalPx && SP === this.culling || (this.epoch++, this.eyeX = GP.x, this.eyeY = GP.y, this.eyeZ = GP.z, this.focalPx = IP, this.culling = SP);
        const {
          epoch: gP,
          range: jP
        } = this, vP = this.hg / 2, yP = vP * Math.sqrt(3), zP = PP.data, pP = PP.length;
        let xP = 0;
        for (let sP = 0; sP < pP; sP++) {
          const PP = zP[sP],
            JP = PP._noaFaceGroups;
          if (JP && (PP._noaFaceEpoch !== gP || PP._noaFaceMaterial !== PP.material)) {
            PP._noaFaceEpoch = gP, PP._noaFaceMaterial = PP.material;
            const RP = PP.wW,
              sP = RP && 1 === RP.length ? RP[0] : null;
            let wP = -1;
            if (SP && sP && (0, AP.n)(PP.material)) {
              const RP = PP.position,
                AP = GP.x - RP.x,
                sP = GP.y - RP.y,
                SP = GP.z - RP.z,
                lP = AP - vP,
                gP = sP - vP,
                jP = SP - vP,
                zP = Math.sqrt(lP * lP + gP * gP + jP * jP) + yP;
              wP = (0, fP.j)(JP, AP, sP, SP, (0, fP.f)(zP, IP))
            }
            if (sP && wP !== PP._noaFaceMask) {
              PP._noaFaceMask = wP;
              let RP = 0,
                fP = JP[AP.f]; - 1 !== wP && (fP = lP(JP, wP, jP), RP = jP[0]), PP._noaFaceCount = fP, sP.indexStart = 6 * RP, sP.indexCount = 6 * fP, sP.setBoundingInfo(PP.yE())
            }
          }
          JP && 0 === PP._noaFaceCount || (zP[xP++] = PP)
        }
        PP.length = xP
      }
    }
  },
  41343: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP,
      d: () => GP
    });
    const AP = new WeakSet;
    let fP = 0;
    const sP = new Set;

    function SP(PP, JP) {
      PP._data = JP
    }

    function GP(PP) {
      var JP, RP;
      (null !== (JP = null === (RP = PP.getBuffer()) || void 0 === RP ? void 0 : RP.capacity) && void 0 !== JP ? JP : 0) > 0 && (AP.add(PP), 0 === fP ? SP(PP, null) : sP.add(PP))
    }

    function lP(PP) {
      fP++;
      for (const RP of function(PP) {
          const JP = new Set;
          for (const fP of PP) {
            const PP = fP.geometry;
            for (const fP of Object.values(null !== (RP = null === PP || void 0 === PP ? void 0 : PP.getVertexBuffers()) && void 0 !== RP ? RP : {})) {
              var RP;
              const PP = fP.getWrapperBuffer();
              AP.has(PP) && JP.add(PP)
            }
          }
          return JP
        }(PP)) RP.getData() || wP(RP), sP.add(RP);
      let JP = !0;
      return () => {
        if (JP && (JP = !1, fP--, 0 === fP)) {
          for (const PP of sP) SP(PP, null);
          sP.clear()
        }
      }
    }

    function wP(PP) {
      const JP = PP.getBuffer();
      if (!JP || !(JP.capacity > 0)) return;
      const RP = PP._engine,
        AP = new Uint8Array(JP.capacity);
      RP.bindArrayBuffer(JP), RP._gl.getBufferSubData(RP._gl.ARRAY_BUFFER, 0, AP), RP._resetVertexBufferBinding(), SP(PP, AP)
    }
  },
  41350: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      f: () => sP,
      g: () => lP,
      i: () => AP,
      k: () => GP,
      l: () => fP,
      n: () => wP
    });
    const AP = 6,
      fP = [0, 2, 4, 1, 3, 5, 0, 2],
      sP = 6,
      SP = [1, 0, 3, 2, 5, 4];
    for (let IP = sP; IP < fP.length; IP++)
      if (fP[IP] !== fP[IP - sP]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const GP = fP.length + 1,
      lP = (() => {
        const PP = [];
        for (let JP = 0; JP < sP; JP++) PP[fP[JP]] = JP;
        return PP
      })();

    function wP(PP) {
      return !!PP && PP.backFaceCulling && (0 === PP.transparencyMode || 1 === PP.transparencyMode)
    }
  },
  41361: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      f: () => lP,
      i: () => IP,
      j: () => wP,
      m: () => yP
    });
    var AP = RP(41350);
    const fP = 1 / 16,
      sP = 1 / 64,
      SP = 2048;
    AP.i;

    function GP(PP, JP, RP) {
      return Math.min(Math.abs(PP[0] * JP), Math.abs(PP[5] * RP)) / 2
    }

    function lP(PP, JP) {
      return fP + sP * PP * PP / JP
    }

    function wP(PP, JP, RP, fP, sP) {
      const SP = AP.k;
      return IP(PP[SP], PP[SP + 1], PP[SP + 2], PP[SP + 3], PP[SP + 4], PP[SP + 5], JP, RP, fP, sP)
    }

    function IP(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
      return (SP <= PP - wP ? 0 : 1) | (SP >= JP + wP ? 0 : 2) | (GP <= RP - wP ? 0 : 4) | (GP >= AP + wP ? 0 : 8) | (lP <= fP - wP ? 0 : 16) | (lP >= sP + wP ? 0 : 32)
    }
    const gP = (() => {
        const PP = [];
        for (let JP = 0; JP < AP.l.length; JP++) {
          let RP = 0;
          for (let fP = JP + 1; fP <= AP.l.length; fP++) {
            const sP = 1 << AP.l[fP - 1];
            if (RP & sP) break;
            RP |= sP, PP.push({
              start: JP,
              end: fP,
              yJ: RP
            })
          }
        }
        return PP
      })(),
      jP = [];

    function vP(PP, JP) {
      const RP = AP.g[JP];
      return PP[RP + 1] - PP[RP]
    }

    function yP(PP, JP, RP) {
      let fP = 0;
      for (let SP = 0; SP < AP.i; SP++) vP(PP, SP) > 0 && (fP |= 1 << SP);
      if (0 === (JP &= fP)) return 0;
      if (JP === fP) return RP[0] = 0, RP[1] = PP[AP.f], 1;
      let sP = null,
        GP = 1 / 0;
      for (const wP of function(PP) {
          let JP = jP[PP];
          if (JP) return JP;
          const RP = new Map,
            AP = (PP, JP) => {
              const AP = 4 * PP + JP.length / 2;
              RP.has(AP) || RP.set(AP, {
                yJ: PP,
                windows: JP
              })
            };
          for (const sP of gP)
            if ((sP.yJ & PP) === PP && AP(sP.yJ, [sP.start, sP.end]), 0 !== (sP.yJ & PP))
              for (const JP of gP) JP.start < sP.end || 0 !== (sP.yJ & JP.yJ) || 0 === (JP.yJ & PP) || ((sP.yJ | JP.yJ) & PP) !== PP || AP(sP.yJ | JP.yJ, [sP.start, sP.end, JP.start, JP.end]);
          const fP = [...RP.values()];
          return JP = fP.filter((PP => !fP.some((JP => JP !== PP && (JP.yJ & PP.yJ) === JP.yJ && JP.windows.length <= PP.windows.length)))), jP[PP] = JP, JP
        }(JP)) {
        let RP = (wP.windows.length / 2 - 1) * SP;
        const lP = wP.yJ & ~JP & fP;
        for (let JP = 0; JP < AP.i; JP++) lP & 1 << JP && (RP += vP(PP, JP));
        RP < GP && (sP = wP, GP = RP)
      }
      const lP = sP.windows;
      for (let AP = 0; AP < lP.length; AP += 2) {
        const JP = PP[lP[AP]];
        RP[AP] = JP, RP[AP + 1] = PP[lP[AP + 1]] - JP
      }
      return lP.length / 2
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);