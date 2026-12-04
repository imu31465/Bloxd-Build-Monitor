export const id = 296;
export const ids = [296];
export const modules = {
  44424: (FF, cF, IF) => {
    IF.d(cF, {
      noaDevTools: () => GF
    });
    var KF = IF(40450),
      sF = IF(40434),
      AF = IF(2707),
      uF = IF(2029),
      iF = IF(44229);

    function bF(FF) {
      const {
        UG: cF
      } = FF, IF = cF.engine, KF = {
        width: IF.getRenderWidth(),
        height: IF.getRenderHeight()
      };
      return {
        canvas: IF.getRenderingCanvas(),
        maxTextureSize: IF.getCaps().maxTextureSize,
        yG: () => !FF.hG,
        resize: (FF, cF) => {
          IF.setSize(FF, cF)
        },
        restoreSize: () => {
          IF.setSize(KF.width, KF.height), cF.resize()
        },
        onFrameDrawn: IF => {
          const KF = () => {
            cF.YL && IF()
          };
          return FF.on("afterRender", KF), () => {
            FF.off("afterRender", KF)
          }
        }
      }
    }
    var oF = IF(36289);

    function rF(FF, cF) {
      let {
        width: oF,
        height: rF,
        colouring: GF
      } = cF;
      const kF = "normals" === GF,
        QF = "depth" === GF;
      return new Promise((cF => {
        try {
          const YF = (0, AF.h)();
          if (YF.UG.tz) return "screenshot" !== FF || null !== GF ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void cF()) : void(0, iF.g)(bF(YF), oF, rF).finally(cF);
          const zF = YF.UG.engine,
            BF = YF.UG.vN(),
            JF = oF,
            SF = rF;
          Promise.all([Promise.all([IF.e(315), IF.e(316), IF.e(292)]).then((() => IF(67016))), Promise.all([IF.e(291), IF.e(290), IF.e(315), IF.e(316), IF.e(313), IF.e(317), IF.e(320), IF.e(663), IF.e(297)]).then((() => IF(67020))), Promise.all([IF.e(291), IF.e(290), IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(325), IF.e(299)]).then((() => IF(67028))), IF.e(704).then((() => IF(67032))), Promise.all([IF.e(290), IF.e(286)]).then((() => IF(40068))), IF.e(314).then((() => IF(67034))), IF.e(295).then((() => IF(67043)))]).then((AF => {
            const {
              CreateScreenshotUsingRenderTarget: iF
            } = AF[1], {
              ShaderMaterial: bF
            } = AF[2], {
              ShaderLanguage: oF
            } = AF[3], {
              vY: rF
            } = AF[4], {
              registerDevtoolsShader: GF
            } = AF[6], YF = oF.GLSL, VF = new Map, tF = BF.meshes.filter((FF => FF.material));
            let RF = !1,
              pF = null;

            function fF() {
              var FF;
              RF && (RF = !1, (0, KF.h)(BF.meshes, !1)), null === (FF = pF) || void 0 === FF || FF(), pF = null, tF.forEach((FF => {
                const cF = VF.get(FF);
                cF && (FF.material = cF)
              }))
            }
            if (kF) {
              const FF = [],
                cF = [];
              tF.forEach((IF => {
                const KF = IF.name.toLowerCase(),
                  sF = IF.iW().boundingBox.center,
                  AF = BF.activeCamera.position.subtract(sF).length();
                KF.includes("sky") || KF.includes("background") || KF.includes("environment") || AF > 1e3 ? cF.push(IF) : FF.push(IF)
              })), GF("devtoolsNormal", YF);
              const IF = new bF("normalMaterial", BF, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: YF
              });
              GF("devtoolsWhite", YF);
              const KF = new bF("whiteMaterial", BF, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: YF
              });
              FF.forEach((FF => {
                VF.set(FF, FF.material), FF.material = IF
              })), cF.forEach((FF => {
                VF.set(FF, FF.material), FF.material = KF
              }))
            } else if (QF) {
              GF("devtoolsDepth", YF);
              const FF = BF.activeCamera.position;
              let cF = 0,
                IF = 1 / 0;
              tF.forEach((KF => {
                const sF = KF.name.toLowerCase();
                if (sF.includes("sky") || sF.includes("background") || sF.includes("environment")) return;
                const AF = KF.iW().boundingBox.center,
                  uF = rF.TransformCoordinates(AF, KF.getWorldMatrix()),
                  iF = FF.subtract(uF).length();
                iF > 1e3 || (cF = Math.max(cF, iF), IF = Math.min(IF, iF))
              }));
              const KF = cF - IF;
              cF += .1 * KF, IF = Math.max(0, IF - .1 * KF), console.log(`Depth range: min=${IF.toFixed(2)}, max=${cF.toFixed(2)}, range=${KF.toFixed(2)}`), KF < 1 && (cF = IF + 10);
              const sF = new bF("depthMaterial", BF, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: YF
              });
              sF.setVector3("cameraPosition", FF), sF.setFloat("maxDepth", cF), sF.setFloat("minDepth", IF), tF.forEach((FF => {
                VF.set(FF, FF.material), FF.material = sF
              }))
            }
            if ((0, KF.h)(BF.meshes, !0), RF = !0, "glb" === FF && (pF = (0, sF.c)(BF.meshes)), "screenshot" === FF) {
              let FF = `bloxd-screenshot-${JF}x${SF}-${Date.now()}.png`;
              kF ? FF = `bloxd-screenshot-normals-${JF}x${SF}-${Date.now()}.png` : QF && (FF = `bloxd-screenshot-depth-${JF}x${SF}-${Date.now()}.png`), iF(zF, BF.activeCamera, {
                width: JF,
                height: SF
              }, (function(IF) {
                fF(), fetch(IF).then((function(FF) {
                  return FF.blob()
                })).then((function(IF) {
                  (0, uF.downloadBlob)(IF, FF), cF()
                })).catch((function(FF) {
                  console.error("Error processing screenshot:", FF), cF()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), fF(), cF()
              }))
            } else {
              let FF = "bB";
              kF ? FF = "scene-normals" : QF && (FF = "scene-depth"), kF || QF ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: FF
                  } = await Promise.all([IF.e(291), IF.e(290), IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(322), IF.e(298)]).then((() => IF(43718))), {
                    Color3: cF
                  } = await Promise.all([IF.e(291), IF.e(294)]).then((() => IF(40175))), KF = [], sF = [];
                  if (tF.forEach((FF => {
                      const cF = FF.name.toLowerCase(),
                        IF = FF.iW().boundingBox.center,
                        AF = BF.activeCamera.position.subtract(IF).length();
                      cF.includes("sky") || cF.includes("background") || cF.includes("environment") || AF > 1e3 ? sF.push(FF) : KF.push(FF)
                    })), kF) KF.forEach(((IF, KF) => {
                    const sF = IF.getVerticesData("normal");
                    if (sF) {
                      const AF = [];
                      for (let FF = 0; FF < sF.length; FF += 3) {
                        const cF = Math.abs(sF[FF]),
                          IF = Math.abs(sF[FF + 1]),
                          KF = Math.abs(sF[FF + 2]);
                        AF.push(cF, IF, KF, 1)
                      }
                      IF.setVerticesData("color", AF);
                      const uF = new FF(`vertexColorMat_${KF}`, BF);
                      uF.disableLighting = !0, uF.emissiveColor = new cF(1, 1, 1), uF.specularColor = new cF(0, 0, 0), IF.material = uF
                    }
                  })), sF.forEach(((IF, KF) => {
                    const sF = IF.getVerticesData("position");
                    if (sF) {
                      const AF = [],
                        uF = sF.length / 3;
                      for (let FF = 0; FF < uF; FF++) AF.push(1, 1, 1, 1);
                      IF.setVerticesData("color", AF);
                      const iF = new FF(`whiteMat_${KF}`, BF);
                      iF.disableLighting = !0, iF.emissiveColor = new cF(1, 1, 1), iF.specularColor = new cF(0, 0, 0), IF.material = iF
                    }
                  }));
                  else if (QF) {
                    const IF = BF.activeCamera.position;
                    let sF = 0,
                      AF = 1 / 0;
                    KF.forEach((FF => {
                      const cF = FF.iW().boundingBox.center,
                        KF = rF.TransformCoordinates(cF, FF.getWorldMatrix()),
                        uF = IF.subtract(KF).length();
                      sF = Math.max(sF, uF), AF = Math.min(AF, uF)
                    }));
                    const uF = sF - AF;
                    sF += .1 * uF, AF = Math.max(0, AF - .1 * uF), uF < 1 && (sF = AF + 10), tF.forEach(((KF, uF) => {
                      const iF = KF.name.toLowerCase(),
                        bF = KF.iW().boundingBox.center,
                        oF = rF.TransformCoordinates(bF, KF.getWorldMatrix()),
                        GF = IF.subtract(oF).length();
                      if (!(iF.includes("sky") || iF.includes("background") || iF.includes("environment") || GF > 1e3)) {
                        const IF = 1 - Math.min(Math.max((GF - AF) / (sF - AF), 0), 1),
                          iF = new FF(`depthMat_${uF}`, BF);
                        iF.diffuseColor = new cF(IF, IF, IF), iF.specularColor = new cF(0, 0, 0), KF.material = iF
                      }
                    }))
                  }
                })().then((() => Promise.all([IF.e(291), IF.e(290), IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(663), IF.e(303), IF.e(324), IF.e(289)]).then((() => IF(67046))))).then((cF => cF.GLTF2Export.GLBAsync(BF, FF))).then((FF => {
                  fF(), FF.downloadFiles(), cF()
                })).catch((FF => {
                  console.error("Error exporting GLB:", FF), fF(), cF()
                }))
              }), 100) : Promise.all([IF.e(291), IF.e(290), IF.e(315), IF.e(316), IF.e(313), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(325), IF.e(340), IF.e(663), IF.e(303), IF.e(324), IF.e(289)]).then((() => IF(67046))).then((IF => {
                IF.GLTF2Export.GLBAsync(BF, FF).then((FF => {
                  fF(), FF.downloadFiles(), cF()
                })).catch((FF => {
                  console.error("Error exporting GLB:", FF), fF(), cF()
                }))
              })).catch((FF => {
                console.error("Error importing serializers:", FF), fF(), cF()
              }))
            }
          })).catch((FF => {
            console.error("Error downloading the scene:", FF), cF()
          }))
        } catch (YF) {
          console.error("Error taking screenshot:", YF), cF()
        }
      }))
    }
    const GF = new class {
      constructor() {
        this.tools = oF.ALL_DEV_TOOLS
      }
      downloadScene(FF, cF) {
        return rF(FF, cF)
      }
      async setAmbientLightIntensity(FF) {
        const {
          Color3: cF
        } = await Promise.all([IF.e(291), IF.e(294)]).then((() => IF(40175)));
        (0, AF.h)().UG.vN().ambientColor = cF.FromArray([FF, FF, FF])
      }
      capturePhoto(FF, cF, IF) {
        return function(FF, cF, IF, KF) {
          return (0, iF.e)(bF(FF), cF, IF, KF)
        }((0, AF.h)(), FF, cF, IF)
      }
      snapshotNextFrame() {
        return (0, iF.i)(bF((0, AF.h)()))
      }
    }
  },
  44229: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => oF,
      i: () => bF
    });
    var KF = IF(2044);
    const sF = 33177600,
      AF = 3e4;
    let uF = !1;

    function iF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: iF = 1,
        type: bF = "image/png",
        quality: oF
      } = KF;
      return FF.yG() ? uF ? Promise.reject(new Error("A screenshot is already being taken")) : (uF = !0, new Promise(((KF, rF) => {
        let GF, kF = 2,
          QF = null;
        const YF = () => {
          var cF;
          uF = !1, null === (cF = QF) || void 0 === cF || cF(), clearTimeout(GF);
          try {
            FF.restoreSize()
          } catch (IF) {
            console.error("A screenshot couldn't size the canvas back", IF)
          }
        };
        GF = setTimeout((() => {
          YF(), rF(new Error("No frame was drawn to capture"))
        }), AF);
        try {
          const KF = function(FF, cF, IF) {
            const KF = Math.max(1, FF),
              AF = Math.max(1, cF),
              uF = Math.min(1, IF / Math.max(KF, AF), Math.sqrt(sF / (KF * AF)));
            return {
              width: Math.max(1, Math.floor(KF * uF)),
              height: Math.max(1, Math.floor(AF * uF))
            }
          }(cF, IF, FF.maxTextureSize);
          FF.resize(KF.width, KF.height, iF * KF.width / Math.max(1, cF))
        } catch (zF) {
          return YF(), void rF(zF)
        }
        QF = FF.onFrameDrawn((() => {
          if (kF--, kF > 0) return;
          const {
            canvas: cF
          } = FF, IF = {
            width: cF.width,
            height: cF.height
          };
          try {
            "toBlob" in cF ? cF.toBlob((FF => {
              FF ? KF({
                blob: FF,
                ...IF
              }) : rF(new Error("The canvas gave no image"))
            }), bF, oF) : cF.convertToBlob({
              type: bF,
              quality: oF
            }).then((FF => {
              KF({
                blob: FF,
                ...IF
              })
            }), rF)
          } catch (zF) {
            rF(zF)
          } finally {
            YF()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function bF(FF) {
      return FF.yG() ? new Promise(((cF, IF) => {
        let KF;
        const sF = FF.onFrameDrawn((() => {
          sF(), clearTimeout(KF), createImageBitmap(FF.canvas).then(cF, IF)
        }));
        KF = setTimeout((() => {
          sF(), IF(new Error("No frame was drawn to take"))
        }), AF)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function oF(FF, cF, IF) {
      try {
        const sF = await iF(FF, cF, IF);
        (0, KF.d)(sF.blob, `bloxd-screenshot-${sF.width}x${sF.height}-${Date.now()}.png`)
      } catch (sF) {
        console.error("Error taking screenshot:", sF)
      }
    }
  },
  40450: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF,
      h: () => iF,
      j: () => uF
    });
    var KF = IF(40443),
      sF = IF(40456);
    let AF = 0;

    function uF(FF, cF) {
      const IF = FF;
      IF._noaFaceGroups = null !== cF && void 0 !== cF ? cF : null, IF._noaFaceEpoch = -1, IF._noaFaceMask = -1, IF._noaFaceCount = -1, IF._noaFaceMaterial = null;
      const KF = FF.dL;
      KF && 1 === KF.length && (KF[0].indexStart = 0, KF[0].indexCount = FF.getTotalIndices())
    }

    function iF(FF, cF) {
      if (cF) {
        AF++;
        for (const cF of FF) {
          const FF = cF._noaFaceGroups;
          FF && uF(cF, FF)
        }
      } else AF = Math.max(0, AF - 1)
    }

    function bF(FF, cF, IF) {
      let sF = -1,
        AF = 0;
      for (let uF = 0; uF < KF.e; uF++) {
        const IF = FF[uF],
          iF = FF[uF + 1];
        iF > IF && cF & 1 << KF.c[uF] && (sF < 0 && (sF = IF), AF = iF)
      }
      return sF < 0 ? (IF[0] = 0, IF[1] = 0, 0) : (IF[0] = sF, IF[1] = AF - sF, AF - sF)
    }
    class oF {
      constructor(FF, cF) {
        this.qG = FF, this.engine = cF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(FF, cF) {
        if (!cF) return;
        const IF = cF.getProjectionMatrix().m,
          uF = 0 === AF && 0 === IF[15],
          iF = cF.globalPosition,
          {
            engine: oF
          } = this,
          rF = uF ? (0, sF.c)(IF, oF.getRenderWidth(), oF.getRenderHeight()) : 0;
        iF.x === this.eyeX && iF.y === this.eyeY && iF.z === this.eyeZ && rF === this.focalPx && uF === this.culling || (this.epoch++, this.eyeX = iF.x, this.eyeY = iF.y, this.eyeZ = iF.z, this.focalPx = rF, this.culling = uF);
        const {
          epoch: GF,
          range: kF
        } = this, QF = this.qG / 2, YF = QF * Math.sqrt(3), zF = FF.data, BF = FF.length;
        let JF = 0;
        for (let AF = 0; AF < BF; AF++) {
          const FF = zF[AF],
            cF = FF._noaFaceGroups;
          if (cF && (FF._noaFaceEpoch !== GF || FF._noaFaceMaterial !== FF.material)) {
            FF._noaFaceEpoch = GF, FF._noaFaceMaterial = FF.material;
            const IF = FF.dL,
              AF = IF && 1 === IF.length ? IF[0] : null;
            let oF = -1;
            if (uF && AF && (0, KF.n)(FF.material)) {
              const IF = FF.position,
                KF = iF.x - IF.x,
                AF = iF.y - IF.y,
                uF = iF.z - IF.z,
                bF = KF - QF,
                GF = AF - QF,
                kF = uF - QF,
                zF = Math.sqrt(bF * bF + GF * GF + kF * kF) + YF;
              oF = (0, sF.f)(cF, KF, AF, uF, (0, sF.d)(zF, rF))
            }
            if (AF && oF !== FF._noaFaceMask) {
              FF._noaFaceMask = oF;
              let IF = 0,
                sF = cF[KF.e]; - 1 !== oF && (sF = bF(cF, oF, kF), IF = kF[0]), FF._noaFaceCount = sF, AF.indexStart = 6 * IF, AF.indexCount = 6 * sF, AF.setBoundingInfo(FF.iW())
            }
          }
          cF && 0 === FF._noaFaceCount || (zF[JF++] = FF)
        }
        FF.length = JF
      }
    }
  },
  40434: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => iF
    });
    const KF = new WeakSet;
    let sF = 0;
    const AF = new Set;

    function uF(FF, cF) {
      FF._data = cF
    }

    function iF(FF) {
      var cF, IF;
      (null !== (cF = null === (IF = FF.getBuffer()) || void 0 === IF ? void 0 : IF.capacity) && void 0 !== cF ? cF : 0) > 0 && (KF.add(FF), 0 === sF ? uF(FF, null) : AF.add(FF))
    }

    function bF(FF) {
      sF++;
      for (const IF of function(FF) {
          const cF = new Set;
          for (const sF of FF) {
            const FF = sF.geometry;
            for (const sF of Object.values(null !== (IF = null === FF || void 0 === FF ? void 0 : FF.getVertexBuffers()) && void 0 !== IF ? IF : {})) {
              var IF;
              const FF = sF.getWrapperBuffer();
              KF.has(FF) && cF.add(FF)
            }
          }
          return cF
        }(FF)) IF.getData() || oF(IF), AF.add(IF);
      let cF = !0;
      return () => {
        if (cF && (cF = !1, sF--, 0 === sF)) {
          for (const FF of AF) uF(FF, null);
          AF.clear()
        }
      }
    }

    function oF(FF) {
      const cF = FF.getBuffer();
      if (!cF || !(cF.capacity > 0)) return;
      const IF = FF._engine,
        KF = new Uint8Array(cF.capacity);
      IF.bindArrayBuffer(cF), IF._gl.getBufferSubData(IF._gl.ARRAY_BUFFER, 0, KF), IF._resetVertexBufferBinding(), uF(FF, KF)
    }
  },
  40443: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF,
      e: () => AF,
      g: () => bF,
      k: () => KF,
      l: () => iF,
      m: () => sF,
      n: () => oF
    });
    const KF = 6,
      sF = [0, 2, 4, 1, 3, 5, 0, 2],
      AF = 6,
      uF = [1, 0, 3, 2, 5, 4];
    for (let rF = AF; rF < sF.length; rF++)
      if (sF[rF] !== sF[rF - AF]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const iF = sF.length + 1,
      bF = (() => {
        const FF = [];
        for (let cF = 0; cF < AF; cF++) FF[sF[cF]] = cF;
        return FF
      })();

    function oF(FF) {
      return !!FF && FF.backFaceCulling && (0 === FF.transparencyMode || 1 === FF.transparencyMode)
    }
  },
  40456: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF,
      d: () => bF,
      e: () => rF,
      f: () => oF,
      h: () => YF
    });
    var KF = IF(40443);
    const sF = 1 / 16,
      AF = 1 / 64,
      uF = 2048;
    KF.k;

    function iF(FF, cF, IF) {
      return Math.min(Math.abs(FF[0] * cF), Math.abs(FF[5] * IF)) / 2
    }

    function bF(FF, cF) {
      return sF + AF * FF * FF / cF
    }

    function oF(FF, cF, IF, sF, AF) {
      const uF = KF.l;
      return rF(FF[uF], FF[uF + 1], FF[uF + 2], FF[uF + 3], FF[uF + 4], FF[uF + 5], cF, IF, sF, AF)
    }

    function rF(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
      return (uF <= FF - oF ? 0 : 1) | (uF >= cF + oF ? 0 : 2) | (iF <= IF - oF ? 0 : 4) | (iF >= KF + oF ? 0 : 8) | (bF <= sF - oF ? 0 : 16) | (bF >= AF + oF ? 0 : 32)
    }
    const GF = (() => {
        const FF = [];
        for (let cF = 0; cF < KF.m.length; cF++) {
          let IF = 0;
          for (let sF = cF + 1; sF <= KF.m.length; sF++) {
            const AF = 1 << KF.m[sF - 1];
            if (IF & AF) break;
            IF |= AF, FF.push({
              start: cF,
              end: sF,
              Ds: IF
            })
          }
        }
        return FF
      })(),
      kF = [];

    function QF(FF, cF) {
      const IF = KF.g[cF];
      return FF[IF + 1] - FF[IF]
    }

    function YF(FF, cF, IF) {
      let sF = 0;
      for (let uF = 0; uF < KF.k; uF++) QF(FF, uF) > 0 && (sF |= 1 << uF);
      if (0 === (cF &= sF)) return 0;
      if (cF === sF) return IF[0] = 0, IF[1] = FF[KF.e], 1;
      let AF = null,
        iF = 1 / 0;
      for (const oF of function(FF) {
          let cF = kF[FF];
          if (cF) return cF;
          const IF = new Map,
            KF = (FF, cF) => {
              const KF = 4 * FF + cF.length / 2;
              IF.has(KF) || IF.set(KF, {
                Ds: FF,
                windows: cF
              })
            };
          for (const AF of GF)
            if ((AF.Ds & FF) === FF && KF(AF.Ds, [AF.start, AF.end]), 0 !== (AF.Ds & FF))
              for (const cF of GF) cF.start < AF.end || 0 !== (AF.Ds & cF.Ds) || 0 === (cF.Ds & FF) || ((AF.Ds | cF.Ds) & FF) !== FF || KF(AF.Ds | cF.Ds, [AF.start, AF.end, cF.start, cF.end]);
          const sF = [...IF.values()];
          return cF = sF.filter((FF => !sF.some((cF => cF !== FF && (cF.Ds & FF.Ds) === cF.Ds && cF.windows.length <= FF.windows.length)))), kF[FF] = cF, cF
        }(cF)) {
        let IF = (oF.windows.length / 2 - 1) * uF;
        const bF = oF.Ds & ~cF & sF;
        for (let cF = 0; cF < KF.k; cF++) bF & 1 << cF && (IF += QF(FF, cF));
        IF < iF && (AF = oF, iF = IF)
      }
      const bF = AF.windows;
      for (let KF = 0; KF < bF.length; KF += 2) {
        const cF = FF[bF[KF]];
        IF[KF] = cF, IF[KF + 1] = FF[bF[KF + 1]] - cF
      }
      return bF.length / 2
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);