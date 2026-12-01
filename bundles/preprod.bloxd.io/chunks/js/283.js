export const id = 283;
export const ids = [283];
export const modules = {
  43673: (FF, jF, pF) => {
    pF.d(jF, {
      noaDevTools: () => qF
    });
    var HF = pF(39757),
      oF = pF(39742),
      vF = pF(2511),
      WF = pF(2007),
      tF = pF(43602);

    function KF(FF) {
      const {
        mq: jF
      } = FF, pF = jF.engine, HF = {
        width: pF.getRenderWidth(),
        height: pF.getRenderHeight()
      };
      return {
        canvas: pF.getRenderingCanvas(),
        maxTextureSize: pF.getCaps().maxTextureSize,
        Oq: () => !FF.Iq,
        resize: (FF, jF) => {
          pF.setSize(FF, jF)
        },
        restoreSize: () => {
          pF.setSize(HF.width, HF.height), jF.resize()
        },
        onFrameDrawn: pF => {
          const HF = () => {
            jF.JY && pF()
          };
          return FF.on("afterRender", HF), () => {
            FF.off("afterRender", HF)
          }
        }
      }
    }
    var zF = pF(35911);

    function CF(FF, jF) {
      let {
        width: zF,
        height: CF,
        colouring: qF
      } = jF;
      const gF = "normals" === qF,
        iF = "depth" === qF;
      return new Promise((jF => {
        try {
          const lF = (0, vF.g)();
          if (lF.mq.Zs) return "screenshot" !== FF || null !== qF ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void jF()) : void(0, tF.f)(KF(lF), zF, CF).finally(jF);
          const sF = lF.mq.engine,
            ZF = lF.mq.TE(),
            yF = zF,
            JF = CF;
          Promise.all([Promise.all([pF.e(302), pF.e(303), pF.e(279)]).then((() => pF(65687))), Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(304), pF.e(307), pF.e(645), pF.e(284)]).then((() => pF(65694))), Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(312), pF.e(286)]).then((() => pF(65702))), pF.e(686).then((() => pF(65708))), Promise.all([pF.e(277), pF.e(273)]).then((() => pF(39408))), pF.e(301).then((() => pF(65710))), pF.e(282).then((() => pF(65714)))]).then((vF => {
            const {
              CreateScreenshotUsingRenderTarget: tF
            } = vF[1], {
              ShaderMaterial: KF
            } = vF[2], {
              ShaderLanguage: zF
            } = vF[3], {
              wl: CF
            } = vF[4], {
              registerDevtoolsShader: qF
            } = vF[6], lF = zF.GLSL, RF = new Map, DF = ZF.meshes.filter((FF => FF.material));
            let hF = !1,
              bF = null;

            function OF() {
              var FF;
              hF && (hF = !1, (0, HF.f)(ZF.meshes, !1)), null === (FF = bF) || void 0 === FF || FF(), bF = null, DF.forEach((FF => {
                const jF = RF.get(FF);
                jF && (FF.material = jF)
              }))
            }
            if (gF) {
              const FF = [],
                jF = [];
              DF.forEach((pF => {
                const HF = pF.name.toLowerCase(),
                  oF = pF.KU().boundingBox.center,
                  vF = ZF.activeCamera.position.subtract(oF).length();
                HF.includes("sky") || HF.includes("background") || HF.includes("environment") || vF > 1e3 ? jF.push(pF) : FF.push(pF)
              })), qF("devtoolsNormal", lF);
              const pF = new KF("normalMaterial", ZF, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: lF
              });
              qF("devtoolsWhite", lF);
              const HF = new KF("whiteMaterial", ZF, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: lF
              });
              FF.forEach((FF => {
                RF.set(FF, FF.material), FF.material = pF
              })), jF.forEach((FF => {
                RF.set(FF, FF.material), FF.material = HF
              }))
            } else if (iF) {
              qF("devtoolsDepth", lF);
              const FF = ZF.activeCamera.position;
              let jF = 0,
                pF = 1 / 0;
              DF.forEach((HF => {
                const oF = HF.name.toLowerCase();
                if (oF.includes("sky") || oF.includes("background") || oF.includes("environment")) return;
                const vF = HF.KU().boundingBox.center,
                  WF = CF.TransformCoordinates(vF, HF.getWorldMatrix()),
                  tF = FF.subtract(WF).length();
                tF > 1e3 || (jF = Math.max(jF, tF), pF = Math.min(pF, tF))
              }));
              const HF = jF - pF;
              jF += .1 * HF, pF = Math.max(0, pF - .1 * HF), console.log(`Depth range: min=${pF.toFixed(2)}, max=${jF.toFixed(2)}, range=${HF.toFixed(2)}`), HF < 1 && (jF = pF + 10);
              const oF = new KF("depthMaterial", ZF, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: lF
              });
              oF.setVector3("cameraPosition", FF), oF.setFloat("maxDepth", jF), oF.setFloat("minDepth", pF), DF.forEach((FF => {
                RF.set(FF, FF.material), FF.material = oF
              }))
            }
            if ((0, HF.f)(ZF.meshes, !0), hF = !0, "glb" === FF && (bF = (0, oF.c)(ZF.meshes)), "screenshot" === FF) {
              let FF = `bloxd-screenshot-${yF}x${JF}-${Date.now()}.png`;
              gF ? FF = `bloxd-screenshot-normals-${yF}x${JF}-${Date.now()}.png` : iF && (FF = `bloxd-screenshot-depth-${yF}x${JF}-${Date.now()}.png`), tF(sF, ZF.activeCamera, {
                width: yF,
                height: JF
              }, (function(pF) {
                OF(), fetch(pF).then((function(FF) {
                  return FF.blob()
                })).then((function(pF) {
                  (0, WF.downloadBlob)(pF, FF), jF()
                })).catch((function(FF) {
                  console.error("Error processing screenshot:", FF), jF()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), OF(), jF()
              }))
            } else {
              let FF = "CZ";
              gF ? FF = "scene-normals" : iF && (FF = "scene-depth"), gF || iF ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: FF
                  } = await Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(309), pF.e(285)]).then((() => pF(43050))), {
                    Color3: jF
                  } = await Promise.all([pF.e(278), pF.e(281)]).then((() => pF(39503))), HF = [], oF = [];
                  if (DF.forEach((FF => {
                      const jF = FF.name.toLowerCase(),
                        pF = FF.KU().boundingBox.center,
                        vF = ZF.activeCamera.position.subtract(pF).length();
                      jF.includes("sky") || jF.includes("background") || jF.includes("environment") || vF > 1e3 ? oF.push(FF) : HF.push(FF)
                    })), gF) HF.forEach(((pF, HF) => {
                    const oF = pF.getVerticesData("normal");
                    if (oF) {
                      const vF = [];
                      for (let FF = 0; FF < oF.length; FF += 3) {
                        const jF = Math.abs(oF[FF]),
                          pF = Math.abs(oF[FF + 1]),
                          HF = Math.abs(oF[FF + 2]);
                        vF.push(jF, pF, HF, 1)
                      }
                      pF.setVerticesData("color", vF);
                      const WF = new FF(`vertexColorMat_${HF}`, ZF);
                      WF.disableLighting = !0, WF.emissiveColor = new jF(1, 1, 1), WF.specularColor = new jF(0, 0, 0), pF.material = WF
                    }
                  })), oF.forEach(((pF, HF) => {
                    const oF = pF.getVerticesData("position");
                    if (oF) {
                      const vF = [],
                        WF = oF.length / 3;
                      for (let FF = 0; FF < WF; FF++) vF.push(1, 1, 1, 1);
                      pF.setVerticesData("color", vF);
                      const tF = new FF(`whiteMat_${HF}`, ZF);
                      tF.disableLighting = !0, tF.emissiveColor = new jF(1, 1, 1), tF.specularColor = new jF(0, 0, 0), pF.material = tF
                    }
                  }));
                  else if (iF) {
                    const pF = ZF.activeCamera.position;
                    let oF = 0,
                      vF = 1 / 0;
                    HF.forEach((FF => {
                      const jF = FF.KU().boundingBox.center,
                        HF = CF.TransformCoordinates(jF, FF.getWorldMatrix()),
                        WF = pF.subtract(HF).length();
                      oF = Math.max(oF, WF), vF = Math.min(vF, WF)
                    }));
                    const WF = oF - vF;
                    oF += .1 * WF, vF = Math.max(0, vF - .1 * WF), WF < 1 && (oF = vF + 10), DF.forEach(((HF, WF) => {
                      const tF = HF.name.toLowerCase(),
                        KF = HF.KU().boundingBox.center,
                        zF = CF.TransformCoordinates(KF, HF.getWorldMatrix()),
                        qF = pF.subtract(zF).length();
                      if (!(tF.includes("sky") || tF.includes("background") || tF.includes("environment") || qF > 1e3)) {
                        const pF = 1 - Math.min(Math.max((qF - vF) / (oF - vF), 0), 1),
                          tF = new FF(`depthMat_${WF}`, ZF);
                        tF.diffuseColor = new jF(pF, pF, pF), tF.specularColor = new jF(0, 0, 0), HF.material = tF
                      }
                    }))
                  }
                })().then((() => Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(645), pF.e(290), pF.e(311), pF.e(276)]).then((() => pF(65719))))).then((jF => jF.GLTF2Export.GLBAsync(ZF, FF))).then((FF => {
                  OF(), FF.downloadFiles(), jF()
                })).catch((FF => {
                  console.error("Error exporting GLB:", FF), OF(), jF()
                }))
              }), 100) : Promise.all([pF.e(278), pF.e(277), pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(645), pF.e(290), pF.e(311), pF.e(276)]).then((() => pF(65719))).then((pF => {
                pF.GLTF2Export.GLBAsync(ZF, FF).then((FF => {
                  OF(), FF.downloadFiles(), jF()
                })).catch((FF => {
                  console.error("Error exporting GLB:", FF), OF(), jF()
                }))
              })).catch((FF => {
                console.error("Error importing serializers:", FF), OF(), jF()
              }))
            }
          })).catch((FF => {
            console.error("Error downloading the scene:", FF), jF()
          }))
        } catch (lF) {
          console.error("Error taking screenshot:", lF), jF()
        }
      }))
    }
    const qF = new class {
      constructor() {
        this.tools = zF.ALL_DEV_TOOLS
      }
      downloadScene(FF, jF) {
        return CF(FF, jF)
      }
      async setAmbientLightIntensity(FF) {
        const {
          Color3: jF
        } = await Promise.all([pF.e(278), pF.e(281)]).then((() => pF(39503)));
        (0, vF.g)().mq.TE().ambientColor = jF.FromArray([FF, FF, FF])
      }
      capturePhoto(FF, jF, pF) {
        return function(FF, jF, pF, HF) {
          return (0, tF.e)(KF(FF), jF, pF, HF)
        }((0, vF.g)(), FF, jF, pF)
      }
      snapshotNextFrame() {
        return (0, tF.j)(KF((0, vF.g)()))
      }
    }
  },
  43602: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      f: () => zF,
      j: () => KF
    });
    var HF = pF(2021);
    const oF = 33177600,
      vF = 3e4;
    let WF = !1;

    function tF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: tF = 1,
        type: KF = "image/png",
        quality: zF
      } = HF;
      return FF.Oq() ? WF ? Promise.reject(new Error("A screenshot is already being taken")) : (WF = !0, new Promise(((HF, CF) => {
        let qF, gF = 2,
          iF = null;
        const lF = () => {
          var jF;
          WF = !1, null === (jF = iF) || void 0 === jF || jF(), clearTimeout(qF);
          try {
            FF.restoreSize()
          } catch (pF) {
            console.error("A screenshot couldn't size the canvas back", pF)
          }
        };
        qF = setTimeout((() => {
          lF(), CF(new Error("No frame was drawn to capture"))
        }), vF);
        try {
          const HF = function(FF, jF, pF) {
            const HF = Math.max(1, FF),
              vF = Math.max(1, jF),
              WF = Math.min(1, pF / Math.max(HF, vF), Math.sqrt(oF / (HF * vF)));
            return {
              width: Math.max(1, Math.floor(HF * WF)),
              height: Math.max(1, Math.floor(vF * WF))
            }
          }(jF, pF, FF.maxTextureSize);
          FF.resize(HF.width, HF.height, tF * HF.width / Math.max(1, jF))
        } catch (sF) {
          return lF(), void CF(sF)
        }
        iF = FF.onFrameDrawn((() => {
          if (gF--, gF > 0) return;
          const {
            canvas: jF
          } = FF, pF = {
            width: jF.width,
            height: jF.height
          };
          try {
            "toBlob" in jF ? jF.toBlob((FF => {
              FF ? HF({
                blob: FF,
                ...pF
              }) : CF(new Error("The canvas gave no image"))
            }), KF, zF) : jF.convertToBlob({
              type: KF,
              quality: zF
            }).then((FF => {
              HF({
                blob: FF,
                ...pF
              })
            }), CF)
          } catch (sF) {
            CF(sF)
          } finally {
            lF()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function KF(FF) {
      return FF.Oq() ? new Promise(((jF, pF) => {
        let HF;
        const oF = FF.onFrameDrawn((() => {
          oF(), clearTimeout(HF), createImageBitmap(FF.canvas).then(jF, pF)
        }));
        HF = setTimeout((() => {
          oF(), pF(new Error("No frame was drawn to take"))
        }), vF)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function zF(FF, jF, pF) {
      try {
        const oF = await tF(FF, jF, pF);
        (0, HF.d)(oF.blob, `bloxd-screenshot-${oF.width}x${oF.height}-${Date.now()}.png`)
      } catch (oF) {
        console.error("Error taking screenshot:", oF)
      }
    }
  },
  39757: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      f: () => tF,
      h: () => WF
    });
    var HF = pF(39753),
      oF = pF(39761);
    let vF = 0;

    function WF(FF, jF) {
      const pF = FF;
      pF._noaFaceGroups = null !== jF && void 0 !== jF ? jF : null, pF._noaFaceEpoch = -1, pF._noaFaceMask = -1, pF._noaFaceCount = -1, pF._noaFaceMaterial = null;
      const HF = FF.hY;
      HF && 1 === HF.length && (HF[0].indexStart = 0, HF[0].indexCount = FF.getTotalIndices())
    }

    function tF(FF, jF) {
      if (jF) {
        vF++;
        for (const jF of FF) {
          const FF = jF._noaFaceGroups;
          FF && WF(jF, FF)
        }
      } else vF = Math.max(0, vF - 1)
    }

    function KF(FF, jF, pF) {
      let oF = -1,
        vF = 0;
      for (let WF = 0; WF < HF.e; WF++) {
        const pF = FF[WF],
          tF = FF[WF + 1];
        tF > pF && jF & 1 << HF.c[WF] && (oF < 0 && (oF = pF), vF = tF)
      }
      return oF < 0 ? (pF[0] = 0, pF[1] = 0, 0) : (pF[0] = oF, pF[1] = vF - oF, vF - oF)
    }
    class zF {
      constructor(FF, jF) {
        this.Jq = FF, this.engine = jF, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(FF, jF) {
        if (!jF) return;
        const pF = jF.getProjectionMatrix().m,
          WF = 0 === vF && 0 === pF[15],
          tF = jF.globalPosition,
          {
            engine: zF
          } = this,
          CF = WF ? (0, oF.d)(pF, zF.getRenderWidth(), zF.getRenderHeight()) : 0;
        tF.x === this.eyeX && tF.y === this.eyeY && tF.z === this.eyeZ && CF === this.focalPx && WF === this.culling || (this.epoch++, this.eyeX = tF.x, this.eyeY = tF.y, this.eyeZ = tF.z, this.focalPx = CF, this.culling = WF);
        const {
          epoch: qF,
          range: gF
        } = this, iF = this.Jq / 2, lF = iF * Math.sqrt(3), sF = FF.data, ZF = FF.length;
        let yF = 0;
        for (let vF = 0; vF < ZF; vF++) {
          const FF = sF[vF],
            jF = FF._noaFaceGroups;
          if (jF && (FF._noaFaceEpoch !== qF || FF._noaFaceMaterial !== FF.material)) {
            FF._noaFaceEpoch = qF, FF._noaFaceMaterial = FF.material;
            const pF = FF.hY,
              vF = pF && 1 === pF.length ? pF[0] : null;
            let zF = -1;
            if (WF && vF && (0, HF.u)(FF.material)) {
              const pF = FF.position,
                HF = tF.x - pF.x,
                vF = tF.y - pF.y,
                WF = tF.z - pF.z,
                KF = HF - iF,
                qF = vF - iF,
                gF = WF - iF,
                sF = Math.sqrt(KF * KF + qF * qF + gF * gF) + lF;
              zF = (0, oF.j)(jF, HF, vF, WF, (0, oF.e)(sF, CF))
            }
            if (vF && zF !== FF._noaFaceMask) {
              FF._noaFaceMask = zF;
              let pF = 0,
                oF = jF[HF.e]; - 1 !== zF && (oF = KF(jF, zF, gF), pF = gF[0]), FF._noaFaceCount = oF, vF.indexStart = 6 * pF, vF.indexCount = 6 * oF, vF.setBoundingInfo(FF.KU())
            }
          }
          jF && 0 === FF._noaFaceCount || (sF[yF++] = FF)
        }
        FF.length = yF
      }
    }
  },
  39742: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => tF
    });
    const HF = new WeakSet;
    let oF = 0;
    const vF = new Set;

    function WF(FF, jF) {
      FF._data = jF
    }

    function tF(FF) {
      var jF, pF;
      (null !== (jF = null === (pF = FF.getBuffer()) || void 0 === pF ? void 0 : pF.Nq) && void 0 !== jF ? jF : 0) > 0 && (HF.add(FF), 0 === oF ? WF(FF, null) : vF.add(FF))
    }

    function KF(FF) {
      oF++;
      for (const pF of function(FF) {
          const jF = new Set;
          for (const oF of FF) {
            const FF = oF.geometry;
            for (const oF of Object.values(null !== (pF = null === FF || void 0 === FF ? void 0 : FF.getVertexBuffers()) && void 0 !== pF ? pF : {})) {
              var pF;
              const FF = oF.getWrapperBuffer();
              HF.has(FF) && jF.add(FF)
            }
          }
          return jF
        }(FF)) pF.getData() || zF(pF), vF.add(pF);
      let jF = !0;
      return () => {
        if (jF && (jF = !1, oF--, 0 === oF)) {
          for (const FF of vF) WF(FF, null);
          vF.clear()
        }
      }
    }

    function zF(FF) {
      const jF = FF.getBuffer();
      if (!jF || !(jF.Nq > 0)) return;
      const pF = FF._engine,
        HF = new Uint8Array(jF.Nq);
      pF.bindArrayBuffer(jF), pF._gl.getBufferSubData(pF._gl.ARRAY_BUFFER, 0, HF), pF._resetVertexBufferBinding(), WF(FF, HF)
    }
  },
  39753: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => vF,
      f: () => KF,
      j: () => HF,
      m: () => tF,
      q: () => oF,
      u: () => zF
    });
    const HF = 6,
      oF = [0, 2, 4, 1, 3, 5, 0, 2],
      vF = 6,
      WF = [1, 0, 3, 2, 5, 4];
    for (let CF = vF; CF < oF.length; CF++)
      if (oF[CF] !== oF[CF - vF]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const tF = oF.length + 1,
      KF = (() => {
        const FF = [];
        for (let jF = 0; jF < vF; jF++) FF[oF[jF]] = jF;
        return FF
      })();

    function zF(FF) {
      return !!FF && FF.backFaceCulling && (0 === FF.transparencyMode || 1 === FF.transparencyMode)
    }
  },
  39761: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      e: () => KF,
      f: () => CF,
      j: () => zF,
      l: () => lF
    });
    var HF = pF(39753);
    const oF = 1 / 16,
      vF = 1 / 64,
      WF = 2048;
    HF.j;

    function tF(FF, jF, pF) {
      return Math.min(Math.abs(FF[0] * jF), Math.abs(FF[5] * pF)) / 2
    }

    function KF(FF, jF) {
      return oF + vF * FF * FF / jF
    }

    function zF(FF, jF, pF, oF, vF) {
      const WF = HF.m;
      return CF(FF[WF], FF[WF + 1], FF[WF + 2], FF[WF + 3], FF[WF + 4], FF[WF + 5], jF, pF, oF, vF)
    }

    function CF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
      return (WF <= FF - zF ? 0 : 1) | (WF >= jF + zF ? 0 : 2) | (tF <= pF - zF ? 0 : 4) | (tF >= HF + zF ? 0 : 8) | (KF <= oF - zF ? 0 : 16) | (KF >= vF + zF ? 0 : 32)
    }
    const qF = (() => {
        const FF = [];
        for (let jF = 0; jF < HF.q.length; jF++) {
          let pF = 0;
          for (let oF = jF + 1; oF <= HF.q.length; oF++) {
            const vF = 1 << HF.q[oF - 1];
            if (pF & vF) break;
            pF |= vF, FF.push({
              start: jF,
              end: oF,
              jF: pF
            })
          }
        }
        return FF
      })(),
      gF = [];

    function iF(FF, jF) {
      const pF = HF.f[jF];
      return FF[pF + 1] - FF[pF]
    }

    function lF(FF, jF, pF) {
      let oF = 0;
      for (let WF = 0; WF < HF.j; WF++) iF(FF, WF) > 0 && (oF |= 1 << WF);
      if (0 === (jF &= oF)) return 0;
      if (jF === oF) return pF[0] = 0, pF[1] = FF[HF.e], 1;
      let vF = null,
        tF = 1 / 0;
      for (const zF of function(FF) {
          let jF = gF[FF];
          if (jF) return jF;
          const pF = new Map,
            HF = (FF, jF) => {
              const HF = 4 * FF + jF.length / 2;
              pF.has(HF) || pF.set(HF, {
                jF: FF,
                windows: jF
              })
            };
          for (const vF of qF)
            if ((vF.jF & FF) === FF && HF(vF.jF, [vF.start, vF.end]), 0 !== (vF.jF & FF))
              for (const jF of qF) jF.start < vF.end || 0 !== (vF.jF & jF.jF) || 0 === (jF.jF & FF) || ((vF.jF | jF.jF) & FF) !== FF || HF(vF.jF | jF.jF, [vF.start, vF.end, jF.start, jF.end]);
          const oF = [...pF.values()];
          return jF = oF.filter((FF => !oF.some((jF => jF !== FF && (jF.jF & FF.jF) === jF.jF && jF.windows.length <= FF.windows.length)))), gF[FF] = jF, jF
        }(jF)) {
        let pF = (zF.windows.length / 2 - 1) * WF;
        const KF = zF.jF & ~jF & oF;
        for (let jF = 0; jF < HF.j; jF++) KF & 1 << jF && (pF += iF(FF, jF));
        pF < tF && (vF = zF, tF = pF)
      }
      const KF = vF.windows;
      for (let HF = 0; HF < KF.length; HF += 2) {
        const jF = FF[KF[HF]];
        pF[HF] = jF, pF[HF + 1] = FF[KF[HF + 1]] - jF
      }
      return KF.length / 2
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);