export const id = 284;
export const ids = [284];
export const modules = {
  44155: (VV, XV, PV) => {
    PV.d(XV, {
      noaDevTools: () => cV
    });
    var tV = PV(40361),
      pV = PV(40339),
      fV = PV(2718),
      IV = PV(2068),
      SV = PV(44092);

    function gV(VV) {
      const {
        Fc: XV
      } = VV, PV = XV.engine, tV = {
        width: PV.getRenderWidth(),
        height: PV.getRenderHeight()
      };
      return {
        canvas: PV.getRenderingCanvas(),
        maxTextureSize: PV.getCaps().maxTextureSize,
        Cc: () => !VV.Kc,
        resize: (VV, XV) => {
          PV.setSize(VV, XV)
        },
        restoreSize: () => {
          PV.setSize(tV.width, tV.height), XV.resize()
        },
        onFrameDrawn: PV => {
          const tV = () => {
            XV.jF && PV()
          };
          return VV.on("afterRender", tV), () => {
            VV.off("afterRender", tV)
          }
        }
      }
    }
    var jV = PV(36286);

    function ZV(VV, XV) {
      let {
        width: jV,
        height: ZV,
        colouring: cV
      } = XV;
      const bV = "normals" === cV,
        kV = "depth" === cV;
      return new Promise((XV => {
        try {
          const LV = (0, fV.f)();
          if (LV.Fc.ST) return "screenshot" !== VV || null !== cV ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void XV()) : void(0, SV.d)(gV(LV), jV, ZV).finally(XV);
          const TV = LV.Fc.engine,
            wV = LV.Fc.xJ(),
            nV = jV,
            eV = ZV;
          Promise.all([Promise.all([PV.e(305), PV.e(306), PV.e(280)]).then((() => PV(65846))), Promise.all([PV.e(279), PV.e(278), PV.e(305), PV.e(306), PV.e(303), PV.e(307), PV.e(310), PV.e(647), PV.e(285)]).then((() => PV(65853))), Promise.all([PV.e(279), PV.e(278), PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(315), PV.e(287)]).then((() => PV(65858))), PV.e(688).then((() => PV(65861))), Promise.all([PV.e(278), PV.e(274)]).then((() => PV(39964))), PV.e(304).then((() => PV(65867))), PV.e(283).then((() => PV(65876)))]).then((fV => {
            const {
              CreateScreenshotUsingRenderTarget: SV
            } = fV[1], {
              ShaderMaterial: gV
            } = fV[2], {
              ShaderLanguage: jV
            } = fV[3], {
              hL: ZV
            } = fV[4], {
              registerDevtoolsShader: cV
            } = fV[6], LV = jV.GLSL, sV = new Map, YV = wV.meshes.filter((VV => VV.material));
            let UV = !1,
              CV = null;

            function lV() {
              var VV;
              UV && (UV = !1, (0, tV.h)(wV.meshes, !1)), null === (VV = CV) || void 0 === VV || VV(), CV = null, YV.forEach((VV => {
                const XV = sV.get(VV);
                XV && (VV.material = XV)
              }))
            }
            if (bV) {
              const VV = [],
                XV = [];
              YV.forEach((PV => {
                const tV = PV.name.toLowerCase(),
                  pV = PV.oR().boundingBox.center,
                  fV = wV.activeCamera.position.subtract(pV).length();
                tV.includes("sky") || tV.includes("background") || tV.includes("environment") || fV > 1e3 ? XV.push(PV) : VV.push(PV)
              })), cV("devtoolsNormal", LV);
              const PV = new gV("normalMaterial", wV, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: LV
              });
              cV("devtoolsWhite", LV);
              const tV = new gV("whiteMaterial", wV, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: LV
              });
              VV.forEach((VV => {
                sV.set(VV, VV.material), VV.material = PV
              })), XV.forEach((VV => {
                sV.set(VV, VV.material), VV.material = tV
              }))
            } else if (kV) {
              cV("devtoolsDepth", LV);
              const VV = wV.activeCamera.position;
              let XV = 0,
                PV = 1 / 0;
              YV.forEach((tV => {
                const pV = tV.name.toLowerCase();
                if (pV.includes("sky") || pV.includes("background") || pV.includes("environment")) return;
                const fV = tV.oR().boundingBox.center,
                  IV = ZV.TransformCoordinates(fV, tV.getWorldMatrix()),
                  SV = VV.subtract(IV).length();
                SV > 1e3 || (XV = Math.max(XV, SV), PV = Math.min(PV, SV))
              }));
              const tV = XV - PV;
              XV += .1 * tV, PV = Math.max(0, PV - .1 * tV), console.log(`Depth range: min=${PV.toFixed(2)}, max=${XV.toFixed(2)}, range=${tV.toFixed(2)}`), tV < 1 && (XV = PV + 10);
              const pV = new gV("depthMaterial", wV, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: LV
              });
              pV.setVector3("cameraPosition", VV), pV.setFloat("maxDepth", XV), pV.setFloat("minDepth", PV), YV.forEach((VV => {
                sV.set(VV, VV.material), VV.material = pV
              }))
            }
            if ((0, tV.h)(wV.meshes, !0), UV = !0, "glb" === VV && (CV = (0, pV.c)(wV.meshes)), "screenshot" === VV) {
              let VV = `bloxd-screenshot-${nV}x${eV}-${Date.now()}.png`;
              bV ? VV = `bloxd-screenshot-normals-${nV}x${eV}-${Date.now()}.png` : kV && (VV = `bloxd-screenshot-depth-${nV}x${eV}-${Date.now()}.png`), SV(TV, wV.activeCamera, {
                width: nV,
                height: eV
              }, (function(PV) {
                lV(), fetch(PV).then((function(VV) {
                  return VV.blob()
                })).then((function(PV) {
                  (0, IV.downloadBlob)(PV, VV), XV()
                })).catch((function(VV) {
                  console.error("Error processing screenshot:", VV), XV()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), lV(), XV()
              }))
            } else {
              let VV = "RT";
              bV ? VV = "scene-normals" : kV && (VV = "scene-depth"), bV || kV ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: VV
                  } = await Promise.all([PV.e(279), PV.e(278), PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(312), PV.e(286)]).then((() => PV(43591))), {
                    Color3: XV
                  } = await Promise.all([PV.e(279), PV.e(282)]).then((() => PV(40082))), tV = [], pV = [];
                  if (YV.forEach((VV => {
                      const XV = VV.name.toLowerCase(),
                        PV = VV.oR().boundingBox.center,
                        fV = wV.activeCamera.position.subtract(PV).length();
                      XV.includes("sky") || XV.includes("background") || XV.includes("environment") || fV > 1e3 ? pV.push(VV) : tV.push(VV)
                    })), bV) tV.forEach(((PV, tV) => {
                    const pV = PV.getVerticesData("normal");
                    if (pV) {
                      const fV = [];
                      for (let VV = 0; VV < pV.length; VV += 3) {
                        const XV = Math.abs(pV[VV]),
                          PV = Math.abs(pV[VV + 1]),
                          tV = Math.abs(pV[VV + 2]);
                        fV.push(XV, PV, tV, 1)
                      }
                      PV.setVerticesData("color", fV);
                      const IV = new VV(`vertexColorMat_${tV}`, wV);
                      IV.disableLighting = !0, IV.emissiveColor = new XV(1, 1, 1), IV.specularColor = new XV(0, 0, 0), PV.material = IV
                    }
                  })), pV.forEach(((PV, tV) => {
                    const pV = PV.getVerticesData("position");
                    if (pV) {
                      const fV = [],
                        IV = pV.length / 3;
                      for (let VV = 0; VV < IV; VV++) fV.push(1, 1, 1, 1);
                      PV.setVerticesData("color", fV);
                      const SV = new VV(`whiteMat_${tV}`, wV);
                      SV.disableLighting = !0, SV.emissiveColor = new XV(1, 1, 1), SV.specularColor = new XV(0, 0, 0), PV.material = SV
                    }
                  }));
                  else if (kV) {
                    const PV = wV.activeCamera.position;
                    let pV = 0,
                      fV = 1 / 0;
                    tV.forEach((VV => {
                      const XV = VV.oR().boundingBox.center,
                        tV = ZV.TransformCoordinates(XV, VV.getWorldMatrix()),
                        IV = PV.subtract(tV).length();
                      pV = Math.max(pV, IV), fV = Math.min(fV, IV)
                    }));
                    const IV = pV - fV;
                    pV += .1 * IV, fV = Math.max(0, fV - .1 * IV), IV < 1 && (pV = fV + 10), YV.forEach(((tV, IV) => {
                      const SV = tV.name.toLowerCase(),
                        gV = tV.oR().boundingBox.center,
                        jV = ZV.TransformCoordinates(gV, tV.getWorldMatrix()),
                        cV = PV.subtract(jV).length();
                      if (!(SV.includes("sky") || SV.includes("background") || SV.includes("environment") || cV > 1e3)) {
                        const PV = 1 - Math.min(Math.max((cV - fV) / (pV - fV), 0), 1),
                          SV = new VV(`depthMat_${IV}`, wV);
                        SV.diffuseColor = new XV(PV, PV, PV), SV.specularColor = new XV(0, 0, 0), tV.material = SV
                      }
                    }))
                  }
                })().then((() => Promise.all([PV.e(279), PV.e(278), PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(315), PV.e(325), PV.e(647), PV.e(292), PV.e(314), PV.e(277)]).then((() => PV(65881))))).then((XV => XV.GLTF2Export.GLBAsync(wV, VV))).then((VV => {
                  lV(), VV.downloadFiles(), XV()
                })).catch((VV => {
                  console.error("Error exporting GLB:", VV), lV(), XV()
                }))
              }), 100) : Promise.all([PV.e(279), PV.e(278), PV.e(305), PV.e(306), PV.e(303), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(315), PV.e(325), PV.e(647), PV.e(292), PV.e(314), PV.e(277)]).then((() => PV(65881))).then((PV => {
                PV.GLTF2Export.GLBAsync(wV, VV).then((VV => {
                  lV(), VV.downloadFiles(), XV()
                })).catch((VV => {
                  console.error("Error exporting GLB:", VV), lV(), XV()
                }))
              })).catch((VV => {
                console.error("Error importing serializers:", VV), lV(), XV()
              }))
            }
          })).catch((VV => {
            console.error("Error downloading the scene:", VV), XV()
          }))
        } catch (LV) {
          console.error("Error taking screenshot:", LV), XV()
        }
      }))
    }
    const cV = new class {
      constructor() {
        this.tools = jV.ALL_DEV_TOOLS
      }
      downloadScene(VV, XV) {
        return ZV(VV, XV)
      }
      async setAmbientLightIntensity(VV) {
        const {
          Color3: XV
        } = await Promise.all([PV.e(279), PV.e(282)]).then((() => PV(40082)));
        (0, fV.f)().Fc.xJ().ambientColor = XV.FromArray([VV, VV, VV])
      }
      capturePhoto(VV, XV, PV) {
        return function(VV, XV, PV, tV) {
          return (0, SV.b)(gV(VV), XV, PV, tV)
        }((0, fV.f)(), VV, XV, PV)
      }
      snapshotNextFrame() {
        return (0, SV.e)(gV((0, fV.f)()))
      }
    }
  },
  44092: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => jV,
      e: () => gV
    });
    var tV = PV(2082);
    const pV = 33177600,
      fV = 3e4;
    let IV = !1;

    function SV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: SV = 1,
        type: gV = "image/png",
        quality: jV
      } = tV;
      return VV.Cc() ? IV ? Promise.reject(new Error("A screenshot is already being taken")) : (IV = !0, new Promise(((tV, ZV) => {
        let cV, bV = 2,
          kV = null;
        const LV = () => {
          var XV;
          IV = !1, null === (XV = kV) || void 0 === XV || XV(), clearTimeout(cV);
          try {
            VV.restoreSize()
          } catch (PV) {
            console.error("A screenshot couldn't size the canvas back", PV)
          }
        };
        cV = setTimeout((() => {
          LV(), ZV(new Error("No frame was drawn to capture"))
        }), fV);
        try {
          const tV = function(VV, XV, PV) {
            const tV = Math.max(1, VV),
              fV = Math.max(1, XV),
              IV = Math.min(1, PV / Math.max(tV, fV), Math.sqrt(pV / (tV * fV)));
            return {
              width: Math.max(1, Math.floor(tV * IV)),
              height: Math.max(1, Math.floor(fV * IV))
            }
          }(XV, PV, VV.maxTextureSize);
          VV.resize(tV.width, tV.height, SV * tV.width / Math.max(1, XV))
        } catch (TV) {
          return LV(), void ZV(TV)
        }
        kV = VV.onFrameDrawn((() => {
          if (bV--, bV > 0) return;
          const {
            canvas: XV
          } = VV, PV = {
            width: XV.width,
            height: XV.height
          };
          try {
            "toBlob" in XV ? XV.toBlob((VV => {
              VV ? tV({
                blob: VV,
                ...PV
              }) : ZV(new Error("The canvas gave no image"))
            }), gV, jV) : XV.convertToBlob({
              type: gV,
              quality: jV
            }).then((VV => {
              tV({
                blob: VV,
                ...PV
              })
            }), ZV)
          } catch (TV) {
            ZV(TV)
          } finally {
            LV()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function gV(VV) {
      return VV.Cc() ? new Promise(((XV, PV) => {
        let tV;
        const pV = VV.onFrameDrawn((() => {
          pV(), clearTimeout(tV), createImageBitmap(VV.canvas).then(XV, PV)
        }));
        tV = setTimeout((() => {
          pV(), PV(new Error("No frame was drawn to take"))
        }), fV)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function jV(VV, XV, PV) {
      try {
        const pV = await SV(VV, XV, PV);
        (0, tV.d)(pV.blob, `bloxd-screenshot-${pV.width}x${pV.height}-${Date.now()}.png`)
      } catch (pV) {
        console.error("Error taking screenshot:", pV)
      }
    }
  },
  40361: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV,
      h: () => SV,
      j: () => IV
    });
    var tV = PV(40354),
      pV = PV(40366);
    let fV = 0;

    function IV(VV, XV) {
      const PV = VV;
      PV._noaFaceGroups = null !== XV && void 0 !== XV ? XV : null, PV._noaFaceEpoch = -1, PV._noaFaceMask = -1, PV._noaFaceCount = -1, PV._noaFaceMaterial = null;
      const tV = VV.YF;
      tV && 1 === tV.length && (tV[0].indexStart = 0, tV[0].indexCount = VV.getTotalIndices())
    }

    function SV(VV, XV) {
      if (XV) {
        fV++;
        for (const XV of VV) {
          const VV = XV._noaFaceGroups;
          VV && IV(XV, VV)
        }
      } else fV = Math.max(0, fV - 1)
    }

    function gV(VV, XV, PV) {
      let pV = -1,
        fV = 0;
      for (let IV = 0; IV < tV.e; IV++) {
        const PV = VV[IV],
          SV = VV[IV + 1];
        SV > PV && XV & 1 << tV.c[IV] && (pV < 0 && (pV = PV), fV = SV)
      }
      return pV < 0 ? (PV[0] = 0, PV[1] = 0, 0) : (PV[0] = pV, PV[1] = fV - pV, fV - pV)
    }
    class jV {
      constructor(VV, XV) {
        this.wc = VV, this.engine = XV, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(VV, XV) {
        if (!XV) return;
        const PV = XV.getProjectionMatrix().m,
          IV = 0 === fV && 0 === PV[15],
          SV = XV.globalPosition,
          {
            engine: jV
          } = this,
          ZV = IV ? (0, pV.e)(PV, jV.getRenderWidth(), jV.getRenderHeight()) : 0;
        SV.x === this.eyeX && SV.y === this.eyeY && SV.z === this.eyeZ && ZV === this.focalPx && IV === this.culling || (this.epoch++, this.eyeX = SV.x, this.eyeY = SV.y, this.eyeZ = SV.z, this.focalPx = ZV, this.culling = IV);
        const {
          epoch: cV,
          range: bV
        } = this, kV = this.wc / 2, LV = kV * Math.sqrt(3), TV = VV.data, wV = VV.length;
        let nV = 0;
        for (let fV = 0; fV < wV; fV++) {
          const VV = TV[fV],
            XV = VV._noaFaceGroups;
          if (XV && (VV._noaFaceEpoch !== cV || VV._noaFaceMaterial !== VV.material)) {
            VV._noaFaceEpoch = cV, VV._noaFaceMaterial = VV.material;
            const PV = VV.YF,
              fV = PV && 1 === PV.length ? PV[0] : null;
            let jV = -1;
            if (IV && fV && (0, tV.r)(VV.material)) {
              const PV = VV.position,
                tV = SV.x - PV.x,
                fV = SV.y - PV.y,
                IV = SV.z - PV.z,
                gV = tV - kV,
                cV = fV - kV,
                bV = IV - kV,
                TV = Math.sqrt(gV * gV + cV * cV + bV * bV) + LV;
              jV = (0, pV.m)(XV, tV, fV, IV, (0, pV.g)(TV, ZV))
            }
            if (fV && jV !== VV._noaFaceMask) {
              VV._noaFaceMask = jV;
              let PV = 0,
                pV = XV[tV.e]; - 1 !== jV && (pV = gV(XV, jV, bV), PV = bV[0]), VV._noaFaceCount = pV, fV.indexStart = 6 * PV, fV.indexCount = 6 * pV, fV.setBoundingInfo(VV.oR())
            }
          }
          XV && 0 === VV._noaFaceCount || (TV[nV++] = VV)
        }
        VV.length = nV
      }
    }
  },
  40339: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      g: () => SV
    });
    const tV = new WeakSet;
    let pV = 0;
    const fV = new Set;

    function IV(VV, XV) {
      VV._data = XV
    }

    function SV(VV) {
      var XV, PV;
      (null !== (XV = null === (PV = VV.getBuffer()) || void 0 === PV ? void 0 : PV.yc) && void 0 !== XV ? XV : 0) > 0 && (tV.add(VV), 0 === pV ? IV(VV, null) : fV.add(VV))
    }

    function gV(VV) {
      pV++;
      for (const PV of function(VV) {
          const XV = new Set;
          for (const pV of VV) {
            const VV = pV.geometry;
            for (const pV of Object.values(null !== (PV = null === VV || void 0 === VV ? void 0 : VV.getVertexBuffers()) && void 0 !== PV ? PV : {})) {
              var PV;
              const VV = pV.getWrapperBuffer();
              tV.has(VV) && XV.add(VV)
            }
          }
          return XV
        }(VV)) PV.getData() || jV(PV), fV.add(PV);
      let XV = !0;
      return () => {
        if (XV && (XV = !1, pV--, 0 === pV)) {
          for (const VV of fV) IV(VV, null);
          fV.clear()
        }
      }
    }

    function jV(VV) {
      const XV = VV.getBuffer();
      if (!XV || !(XV.yc > 0)) return;
      const PV = VV._engine,
        tV = new Uint8Array(XV.yc);
      PV.bindArrayBuffer(XV), PV._gl.getBufferSubData(PV._gl.ARRAY_BUFFER, 0, tV), PV._resetVertexBufferBinding(), IV(VV, tV)
    }
  },
  40354: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => fV,
      f: () => gV,
      j: () => tV,
      k: () => SV,
      o: () => pV,
      r: () => jV
    });
    const tV = 6,
      pV = [0, 2, 4, 1, 3, 5, 0, 2],
      fV = 6,
      IV = [1, 0, 3, 2, 5, 4];
    for (let ZV = fV; ZV < pV.length; ZV++)
      if (pV[ZV] !== pV[ZV - fV]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const SV = pV.length + 1,
      gV = (() => {
        const VV = [];
        for (let XV = 0; XV < fV; XV++) VV[pV[XV]] = XV;
        return VV
      })();

    function jV(VV) {
      return !!VV && VV.backFaceCulling && (0 === VV.transparencyMode || 1 === VV.transparencyMode)
    }
  },
  40366: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      g: () => gV,
      k: () => ZV,
      m: () => jV,
      o: () => LV
    });
    var tV = PV(40354);
    const pV = 1 / 16,
      fV = 1 / 64,
      IV = 2048;
    tV.j;

    function SV(VV, XV, PV) {
      return Math.min(Math.abs(VV[0] * XV), Math.abs(VV[5] * PV)) / 2
    }

    function gV(VV, XV) {
      return pV + fV * VV * VV / XV
    }

    function jV(VV, XV, PV, pV, fV) {
      const IV = tV.k;
      return ZV(VV[IV], VV[IV + 1], VV[IV + 2], VV[IV + 3], VV[IV + 4], VV[IV + 5], XV, PV, pV, fV)
    }

    function ZV(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
      return (IV <= VV - jV ? 0 : 1) | (IV >= XV + jV ? 0 : 2) | (SV <= PV - jV ? 0 : 4) | (SV >= tV + jV ? 0 : 8) | (gV <= pV - jV ? 0 : 16) | (gV >= fV + jV ? 0 : 32)
    }
    const cV = (() => {
        const VV = [];
        for (let XV = 0; XV < tV.o.length; XV++) {
          let PV = 0;
          for (let pV = XV + 1; pV <= tV.o.length; pV++) {
            const fV = 1 << tV.o[pV - 1];
            if (PV & fV) break;
            PV |= fV, VV.push({
              start: XV,
              end: pV,
              XV: PV
            })
          }
        }
        return VV
      })(),
      bV = [];

    function kV(VV, XV) {
      const PV = tV.f[XV];
      return VV[PV + 1] - VV[PV]
    }

    function LV(VV, XV, PV) {
      let pV = 0;
      for (let IV = 0; IV < tV.j; IV++) kV(VV, IV) > 0 && (pV |= 1 << IV);
      if (0 === (XV &= pV)) return 0;
      if (XV === pV) return PV[0] = 0, PV[1] = VV[tV.e], 1;
      let fV = null,
        SV = 1 / 0;
      for (const jV of function(VV) {
          let XV = bV[VV];
          if (XV) return XV;
          const PV = new Map,
            tV = (VV, XV) => {
              const tV = 4 * VV + XV.length / 2;
              PV.has(tV) || PV.set(tV, {
                XV: VV,
                windows: XV
              })
            };
          for (const fV of cV)
            if ((fV.XV & VV) === VV && tV(fV.XV, [fV.start, fV.end]), 0 !== (fV.XV & VV))
              for (const XV of cV) XV.start < fV.end || 0 !== (fV.XV & XV.XV) || 0 === (XV.XV & VV) || ((fV.XV | XV.XV) & VV) !== VV || tV(fV.XV | XV.XV, [fV.start, fV.end, XV.start, XV.end]);
          const pV = [...PV.values()];
          return XV = pV.filter((VV => !pV.some((XV => XV !== VV && (XV.XV & VV.XV) === XV.XV && XV.windows.length <= VV.windows.length)))), bV[VV] = XV, XV
        }(XV)) {
        let PV = (jV.windows.length / 2 - 1) * IV;
        const gV = jV.XV & ~XV & pV;
        for (let XV = 0; XV < tV.j; XV++) gV & 1 << XV && (PV += kV(VV, XV));
        PV < SV && (fV = jV, SV = PV)
      }
      const gV = fV.windows;
      for (let tV = 0; tV < gV.length; tV += 2) {
        const XV = VV[gV[tV]];
        PV[tV] = XV, PV[tV + 1] = VV[gV[tV + 1]] - XV
      }
      return gV.length / 2
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);