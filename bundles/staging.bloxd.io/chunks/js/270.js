export const id = 270;
export const ids = [270];
export const modules = {
  43068: (XX, RX, CX) => {
    CX.d(RX, {
      noaDevTools: () => dX
    });
    var fX = CX(38937),
      aX = CX(38922),
      nX = CX(2458),
      AX = CX(1926),
      oX = CX(42995);

    function iX(XX) {
      const {
        Yd: RX
      } = XX, CX = RX.engine, fX = {
        width: CX.getRenderWidth(),
        height: CX.getRenderHeight()
      };
      return {
        canvas: CX.getRenderingCanvas(),
        maxTextureSize: CX.getCaps().maxTextureSize,
        vd: () => !XX.Dd,
        resize: (XX, RX) => {
          CX.setSize(XX, RX)
        },
        restoreSize: () => {
          CX.setSize(fX.width, fX.height), RX.resize()
        },
        onFrameDrawn: CX => {
          const fX = () => {
            RX.MJ && CX()
          };
          return XX.on("afterRender", fX), () => {
            XX.off("afterRender", fX)
          }
        }
      }
    }
    var LX = CX(35369);

    function cX(XX, RX) {
      let {
        width: LX,
        height: cX,
        colouring: dX
      } = RX;
      const hX = "normals" === dX,
        PX = "depth" === dX;
      return new Promise((RX => {
        try {
          const GX = (0, nX.f)();
          if (GX.Yd.eN) return "screenshot" !== XX || null !== dX ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void RX()) : void(0, oX.h)(iX(GX), LX, cX).finally(RX);
          const NX = GX.Yd.engine,
            eX = GX.Yd.Bx(),
            bX = LX,
            QX = cX;
          Promise.all([Promise.all([CX.e(290), CX.e(291), CX.e(266)]).then((() => CX(64765))), Promise.all([CX.e(265), CX.e(264), CX.e(290), CX.e(291), CX.e(288), CX.e(292), CX.e(295), CX.e(630), CX.e(272)]).then((() => CX(64774))), Promise.all([CX.e(265), CX.e(264), CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(300), CX.e(274)]).then((() => CX(64780))), CX.e(671).then((() => CX(64786))), Promise.all([CX.e(264), CX.e(260)]).then((() => CX(38542))), CX.e(289).then((() => CX(64789))), CX.e(269).then((() => CX(64798)))]).then((nX => {
            const {
              CreateScreenshotUsingRenderTarget: oX
            } = nX[1], {
              ShaderMaterial: iX
            } = nX[2], {
              ShaderLanguage: LX
            } = nX[3], {
              tG: cX
            } = nX[4], {
              registerDevtoolsShader: dX
            } = nX[6], GX = LX.GLSL, TX = new Map, uX = eX.meshes.filter((XX => XX.material));
            let jX = !1,
              SX = null;

            function zX() {
              var XX;
              jX && (jX = !1, (0, fX.c)(eX.meshes, !1)), null === (XX = SX) || void 0 === XX || XX(), SX = null, uX.forEach((XX => {
                const RX = TX.get(XX);
                RX && (XX.material = RX)
              }))
            }
            if (hX) {
              const XX = [],
                RX = [];
              uX.forEach((CX => {
                const fX = CX.name.toLowerCase(),
                  aX = CX.Zk().boundingBox.center,
                  nX = eX.activeCamera.position.subtract(aX).length();
                fX.includes("sky") || fX.includes("background") || fX.includes("environment") || nX > 1e3 ? RX.push(CX) : XX.push(CX)
              })), dX("devtoolsNormal", GX);
              const CX = new iX("normalMaterial", eX, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: GX
              });
              dX("devtoolsWhite", GX);
              const fX = new iX("whiteMaterial", eX, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: GX
              });
              XX.forEach((XX => {
                TX.set(XX, XX.material), XX.material = CX
              })), RX.forEach((XX => {
                TX.set(XX, XX.material), XX.material = fX
              }))
            } else if (PX) {
              dX("devtoolsDepth", GX);
              const XX = eX.activeCamera.position;
              let RX = 0,
                CX = 1 / 0;
              uX.forEach((fX => {
                const aX = fX.name.toLowerCase();
                if (aX.includes("sky") || aX.includes("background") || aX.includes("environment")) return;
                const nX = fX.Zk().boundingBox.center,
                  AX = cX.TransformCoordinates(nX, fX.getWorldMatrix()),
                  oX = XX.subtract(AX).length();
                oX > 1e3 || (RX = Math.max(RX, oX), CX = Math.min(CX, oX))
              }));
              const fX = RX - CX;
              RX += .1 * fX, CX = Math.max(0, CX - .1 * fX), console.log(`Depth range: min=${CX.toFixed(2)}, max=${RX.toFixed(2)}, range=${fX.toFixed(2)}`), fX < 1 && (RX = CX + 10);
              const aX = new iX("depthMaterial", eX, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: GX
              });
              aX.setVector3("cameraPosition", XX), aX.setFloat("maxDepth", RX), aX.setFloat("minDepth", CX), uX.forEach((XX => {
                TX.set(XX, XX.material), XX.material = aX
              }))
            }
            if ((0, fX.c)(eX.meshes, !0), jX = !0, "glb" === XX && (SX = (0, aX.c)(eX.meshes)), "screenshot" === XX) {
              let XX = `bloxd-screenshot-${bX}x${QX}-${Date.now()}.png`;
              hX ? XX = `bloxd-screenshot-normals-${bX}x${QX}-${Date.now()}.png` : PX && (XX = `bloxd-screenshot-depth-${bX}x${QX}-${Date.now()}.png`), oX(NX, eX.activeCamera, {
                width: bX,
                height: QX
              }, (function(CX) {
                zX(), fetch(CX).then((function(XX) {
                  return XX.blob()
                })).then((function(CX) {
                  (0, AX.downloadBlob)(CX, XX), RX()
                })).catch((function(XX) {
                  console.error("Error processing screenshot:", XX), RX()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), zX(), RX()
              }))
            } else {
              let XX = "fe";
              hX ? XX = "scene-normals" : PX && (XX = "scene-depth"), hX || PX ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: XX
                  } = await Promise.all([CX.e(265), CX.e(264), CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(297), CX.e(273)]).then((() => CX(42231))), {
                    Color3: RX
                  } = await Promise.all([CX.e(265), CX.e(268)]).then((() => CX(38657))), fX = [], aX = [];
                  if (uX.forEach((XX => {
                      const RX = XX.name.toLowerCase(),
                        CX = XX.Zk().boundingBox.center,
                        nX = eX.activeCamera.position.subtract(CX).length();
                      RX.includes("sky") || RX.includes("background") || RX.includes("environment") || nX > 1e3 ? aX.push(XX) : fX.push(XX)
                    })), hX) fX.forEach(((CX, fX) => {
                    const aX = CX.getVerticesData("normal");
                    if (aX) {
                      const nX = [];
                      for (let XX = 0; XX < aX.length; XX += 3) {
                        const RX = Math.abs(aX[XX]),
                          CX = Math.abs(aX[XX + 1]),
                          fX = Math.abs(aX[XX + 2]);
                        nX.push(RX, CX, fX, 1)
                      }
                      CX.setVerticesData("color", nX);
                      const AX = new XX(`vertexColorMat_${fX}`, eX);
                      AX.disableLighting = !0, AX.emissiveColor = new RX(1, 1, 1), AX.specularColor = new RX(0, 0, 0), CX.material = AX
                    }
                  })), aX.forEach(((CX, fX) => {
                    const aX = CX.getVerticesData("position");
                    if (aX) {
                      const nX = [],
                        AX = aX.length / 3;
                      for (let XX = 0; XX < AX; XX++) nX.push(1, 1, 1, 1);
                      CX.setVerticesData("color", nX);
                      const oX = new XX(`whiteMat_${fX}`, eX);
                      oX.disableLighting = !0, oX.emissiveColor = new RX(1, 1, 1), oX.specularColor = new RX(0, 0, 0), CX.material = oX
                    }
                  }));
                  else if (PX) {
                    const CX = eX.activeCamera.position;
                    let aX = 0,
                      nX = 1 / 0;
                    fX.forEach((XX => {
                      const RX = XX.Zk().boundingBox.center,
                        fX = cX.TransformCoordinates(RX, XX.getWorldMatrix()),
                        AX = CX.subtract(fX).length();
                      aX = Math.max(aX, AX), nX = Math.min(nX, AX)
                    }));
                    const AX = aX - nX;
                    aX += .1 * AX, nX = Math.max(0, nX - .1 * AX), AX < 1 && (aX = nX + 10), uX.forEach(((fX, AX) => {
                      const oX = fX.name.toLowerCase(),
                        iX = fX.Zk().boundingBox.center,
                        LX = cX.TransformCoordinates(iX, fX.getWorldMatrix()),
                        dX = CX.subtract(LX).length();
                      if (!(oX.includes("sky") || oX.includes("background") || oX.includes("environment") || dX > 1e3)) {
                        const CX = 1 - Math.min(Math.max((dX - nX) / (aX - nX), 0), 1),
                          oX = new XX(`depthMat_${AX}`, eX);
                        oX.diffuseColor = new RX(CX, CX, CX), oX.specularColor = new RX(0, 0, 0), fX.material = oX
                      }
                    }))
                  }
                })().then((() => Promise.all([CX.e(265), CX.e(264), CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(630), CX.e(279), CX.e(299), CX.e(263)]).then((() => CX(64803))))).then((RX => RX.GLTF2Export.GLBAsync(eX, XX))).then((XX => {
                  zX(), XX.downloadFiles(), RX()
                })).catch((XX => {
                  console.error("Error exporting GLB:", XX), zX(), RX()
                }))
              }), 100) : Promise.all([CX.e(265), CX.e(264), CX.e(290), CX.e(291), CX.e(288), CX.e(298), CX.e(292), CX.e(297), CX.e(295), CX.e(287), CX.e(300), CX.e(312), CX.e(630), CX.e(279), CX.e(299), CX.e(263)]).then((() => CX(64803))).then((CX => {
                CX.GLTF2Export.GLBAsync(eX, XX).then((XX => {
                  zX(), XX.downloadFiles(), RX()
                })).catch((XX => {
                  console.error("Error exporting GLB:", XX), zX(), RX()
                }))
              })).catch((XX => {
                console.error("Error importing serializers:", XX), zX(), RX()
              }))
            }
          })).catch((XX => {
            console.error("Error downloading the scene:", XX), RX()
          }))
        } catch (GX) {
          console.error("Error taking screenshot:", GX), RX()
        }
      }))
    }
    const dX = new class {
      constructor() {
        this.tools = LX.ALL_DEV_TOOLS
      }
      downloadScene(XX, RX) {
        return cX(XX, RX)
      }
      async setAmbientLightIntensity(XX) {
        const {
          Color3: RX
        } = await Promise.all([CX.e(265), CX.e(268)]).then((() => CX(38657)));
        (0, nX.f)().Yd.Bx().ambientColor = RX.FromArray([XX, XX, XX])
      }
      capturePhoto(XX, RX, CX) {
        return function(XX, RX, CX, fX) {
          return (0, oX.e)(iX(XX), RX, CX, fX)
        }((0, nX.f)(), XX, RX, CX)
      }
      snapshotNextFrame() {
        return (0, oX.k)(iX((0, nX.f)()))
      }
    }
  },
  42995: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => LX,
      k: () => iX
    });
    var fX = CX(1939);
    const aX = 33177600,
      nX = 3e4;
    let AX = !1;

    function oX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: oX = 1,
        type: iX = "image/png",
        quality: LX
      } = fX;
      return XX.vd() ? AX ? Promise.reject(new Error("A screenshot is already being taken")) : (AX = !0, new Promise(((fX, cX) => {
        let dX, hX = 2,
          PX = null;
        const GX = () => {
          var RX;
          AX = !1, null === (RX = PX) || void 0 === RX || RX(), clearTimeout(dX);
          try {
            XX.restoreSize()
          } catch (CX) {
            console.error("A screenshot couldn't size the canvas back", CX)
          }
        };
        dX = setTimeout((() => {
          GX(), cX(new Error("No frame was drawn to capture"))
        }), nX);
        try {
          const fX = function(XX, RX, CX) {
            const fX = Math.max(1, XX),
              nX = Math.max(1, RX),
              AX = Math.min(1, CX / Math.max(fX, nX), Math.sqrt(aX / (fX * nX)));
            return {
              width: Math.max(1, Math.floor(fX * AX)),
              height: Math.max(1, Math.floor(nX * AX))
            }
          }(RX, CX, XX.maxTextureSize);
          XX.resize(fX.width, fX.height, oX * fX.width / Math.max(1, RX))
        } catch (NX) {
          return GX(), void cX(NX)
        }
        PX = XX.onFrameDrawn((() => {
          if (hX--, hX > 0) return;
          const {
            canvas: RX
          } = XX, CX = {
            width: RX.width,
            height: RX.height
          };
          try {
            RX.toBlob((XX => {
              XX ? fX({
                blob: XX,
                ...CX
              }) : cX(new Error("The canvas gave no image"))
            }), iX, LX)
          } catch (NX) {
            cX(NX)
          } finally {
            GX()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function iX(XX) {
      return XX.vd() ? new Promise(((RX, CX) => {
        let fX;
        const aX = XX.onFrameDrawn((() => {
          aX(), clearTimeout(fX), createImageBitmap(XX.canvas).then(RX, CX)
        }));
        fX = setTimeout((() => {
          aX(), CX(new Error("No frame was drawn to take"))
        }), nX)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function LX(XX, RX, CX) {
      try {
        const aX = await oX(XX, RX, CX);
        (0, fX.c)(aX.blob, `bloxd-screenshot-${aX.width}x${aX.height}-${Date.now()}.png`)
      } catch (aX) {
        console.error("Error taking screenshot:", aX)
      }
    }
  },
  38937: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      c: () => oX,
      e: () => AX
    });
    var fX = CX(38930),
      aX = CX(38941);
    let nX = 0;

    function AX(XX, RX) {
      const CX = XX;
      CX._noaFaceGroups = null !== RX && void 0 !== RX ? RX : null, CX._noaFaceEpoch = -1, CX._noaFaceMask = -1, CX._noaFaceCount = -1, CX._noaFaceMaterial = null;
      const fX = XX.yJ;
      fX && 1 === fX.length && (fX[0].indexStart = 0, fX[0].indexCount = XX.getTotalIndices())
    }

    function oX(XX, RX) {
      if (RX) {
        nX++;
        for (const RX of XX) {
          const XX = RX._noaFaceGroups;
          XX && AX(RX, XX)
        }
      } else nX = Math.max(0, nX - 1)
    }

    function iX(XX, RX, CX) {
      let aX = -1,
        nX = 0;
      for (let AX = 0; AX < fX.h; AX++) {
        const CX = XX[AX],
          oX = XX[AX + 1];
        oX > CX && RX & 1 << fX.d[AX] && (aX < 0 && (aX = CX), nX = oX)
      }
      return aX < 0 ? (CX[0] = 0, CX[1] = 0, 0) : (CX[0] = aX, CX[1] = nX - aX, nX - aX)
    }
    class LX {
      constructor(XX, RX) {
        this.Ud = XX, this.engine = RX, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(XX, RX) {
        if (!RX) return;
        const CX = RX.getProjectionMatrix().m,
          AX = 0 === nX && 0 === CX[15],
          oX = RX.globalPosition,
          {
            engine: LX
          } = this,
          cX = AX ? (0, aX.b)(CX, LX.getRenderWidth(), LX.getRenderHeight()) : 0;
        oX.x === this.eyeX && oX.y === this.eyeY && oX.z === this.eyeZ && cX === this.focalPx && AX === this.culling || (this.epoch++, this.eyeX = oX.x, this.eyeY = oX.y, this.eyeZ = oX.z, this.focalPx = cX, this.culling = AX);
        const {
          epoch: dX,
          range: hX
        } = this, PX = this.Ud / 2, GX = PX * Math.sqrt(3), NX = XX.data, eX = XX.length;
        let bX = 0;
        for (let nX = 0; nX < eX; nX++) {
          const XX = NX[nX],
            RX = XX._noaFaceGroups;
          if (RX && (XX._noaFaceEpoch !== dX || XX._noaFaceMaterial !== XX.material)) {
            XX._noaFaceEpoch = dX, XX._noaFaceMaterial = XX.material;
            const CX = XX.yJ,
              nX = CX && 1 === CX.length ? CX[0] : null;
            let LX = -1;
            if (AX && nX && (0, fX.v)(XX.material)) {
              const CX = XX.position,
                fX = oX.x - CX.x,
                nX = oX.y - CX.y,
                AX = oX.z - CX.z,
                iX = fX - PX,
                dX = nX - PX,
                hX = AX - PX,
                NX = Math.sqrt(iX * iX + dX * dX + hX * hX) + GX;
              LX = (0, aX.k)(RX, fX, nX, AX, (0, aX.f)(NX, cX))
            }
            if (nX && LX !== XX._noaFaceMask) {
              XX._noaFaceMask = LX;
              let CX = 0,
                aX = RX[fX.h]; - 1 !== LX && (aX = iX(RX, LX, hX), CX = hX[0]), XX._noaFaceCount = aX, nX.indexStart = 6 * CX, nX.indexCount = 6 * aX, nX.setBoundingInfo(XX.Zk())
            }
          }
          RX && 0 === XX._noaFaceCount || (NX[bX++] = XX)
        }
        XX.length = bX
      }
    }
  },
  38922: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX,
      d: () => oX
    });
    const fX = new WeakSet;
    let aX = 0;
    const nX = new Set;

    function AX(XX, RX) {
      XX._data = RX
    }

    function oX(XX) {
      var RX, CX;
      (null !== (RX = null === (CX = XX.getBuffer()) || void 0 === CX ? void 0 : CX.dh) && void 0 !== RX ? RX : 0) > 0 && (fX.add(XX), 0 === aX ? AX(XX, null) : nX.add(XX))
    }

    function iX(XX) {
      aX++;
      for (const CX of function(XX) {
          const RX = new Set;
          for (const aX of XX) {
            const XX = aX.geometry;
            for (const aX of Object.values(null !== (CX = null === XX || void 0 === XX ? void 0 : XX.getVertexBuffers()) && void 0 !== CX ? CX : {})) {
              var CX;
              const XX = aX.getWrapperBuffer();
              fX.has(XX) && RX.add(XX)
            }
          }
          return RX
        }(XX)) CX.getData() || LX(CX), nX.add(CX);
      let RX = !0;
      return () => {
        if (RX && (RX = !1, aX--, 0 === aX)) {
          for (const XX of nX) AX(XX, null);
          nX.clear()
        }
      }
    }

    function LX(XX) {
      const RX = XX.getBuffer();
      if (!RX || !(RX.dh > 0)) return;
      const CX = XX._engine,
        fX = new Uint8Array(RX.dh);
      CX.bindArrayBuffer(RX), CX._gl.getBufferSubData(CX._gl.ARRAY_BUFFER, 0, fX), CX._resetVertexBufferBinding(), AX(XX, fX)
    }
  },
  38930: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX,
      h: () => nX,
      i: () => iX,
      m: () => fX,
      q: () => oX,
      s: () => aX,
      v: () => LX
    });
    const fX = 6,
      aX = [0, 2, 4, 1, 3, 5, 0, 2],
      nX = 6,
      AX = [1, 0, 3, 2, 5, 4];
    for (let cX = nX; cX < aX.length; cX++)
      if (aX[cX] !== aX[cX - nX]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const oX = aX.length + 1,
      iX = (() => {
        const XX = [];
        for (let RX = 0; RX < nX; RX++) XX[aX[RX]] = RX;
        return XX
      })();

    function LX(XX) {
      return !!XX && XX.backFaceCulling && (0 === XX.transparencyMode || 1 === XX.transparencyMode)
    }
  },
  38941: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      f: () => iX,
      h: () => cX,
      k: () => LX,
      o: () => GX
    });
    var fX = CX(38930);
    const aX = 1 / 16,
      nX = 1 / 64,
      AX = 2048;
    fX.m;

    function oX(XX, RX, CX) {
      return Math.min(Math.abs(XX[0] * RX), Math.abs(XX[5] * CX)) / 2
    }

    function iX(XX, RX) {
      return aX + nX * XX * XX / RX
    }

    function LX(XX, RX, CX, aX, nX) {
      const AX = fX.q;
      return cX(XX[AX], XX[AX + 1], XX[AX + 2], XX[AX + 3], XX[AX + 4], XX[AX + 5], RX, CX, aX, nX)
    }

    function cX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
      return (AX <= XX - LX ? 0 : 1) | (AX >= RX + LX ? 0 : 2) | (oX <= CX - LX ? 0 : 4) | (oX >= fX + LX ? 0 : 8) | (iX <= aX - LX ? 0 : 16) | (iX >= nX + LX ? 0 : 32)
    }
    const dX = (() => {
        const XX = [];
        for (let RX = 0; RX < fX.s.length; RX++) {
          let CX = 0;
          for (let aX = RX + 1; aX <= fX.s.length; aX++) {
            const nX = 1 << fX.s[aX - 1];
            if (CX & nX) break;
            CX |= nX, XX.push({
              start: RX,
              end: aX,
              RX: CX
            })
          }
        }
        return XX
      })(),
      hX = [];

    function PX(XX, RX) {
      const CX = fX.i[RX];
      return XX[CX + 1] - XX[CX]
    }

    function GX(XX, RX, CX) {
      let aX = 0;
      for (let AX = 0; AX < fX.m; AX++) PX(XX, AX) > 0 && (aX |= 1 << AX);
      if (0 === (RX &= aX)) return 0;
      if (RX === aX) return CX[0] = 0, CX[1] = XX[fX.h], 1;
      let nX = null,
        oX = 1 / 0;
      for (const LX of function(XX) {
          let RX = hX[XX];
          if (RX) return RX;
          const CX = new Map,
            fX = (XX, RX) => {
              const fX = 4 * XX + RX.length / 2;
              CX.has(fX) || CX.set(fX, {
                RX: XX,
                windows: RX
              })
            };
          for (const nX of dX)
            if ((nX.RX & XX) === XX && fX(nX.RX, [nX.start, nX.end]), 0 !== (nX.RX & XX))
              for (const RX of dX) RX.start < nX.end || 0 !== (nX.RX & RX.RX) || 0 === (RX.RX & XX) || ((nX.RX | RX.RX) & XX) !== XX || fX(nX.RX | RX.RX, [nX.start, nX.end, RX.start, RX.end]);
          const aX = [...CX.values()];
          return RX = aX.filter((XX => !aX.some((RX => RX !== XX && (RX.RX & XX.RX) === RX.RX && RX.windows.length <= XX.windows.length)))), hX[XX] = RX, RX
        }(RX)) {
        let CX = (LX.windows.length / 2 - 1) * AX;
        const iX = LX.RX & ~RX & aX;
        for (let RX = 0; RX < fX.m; RX++) iX & 1 << RX && (CX += PX(XX, RX));
        CX < oX && (nX = LX, oX = CX)
      }
      const iX = nX.windows;
      for (let fX = 0; fX < iX.length; fX += 2) {
        const RX = XX[iX[fX]];
        CX[fX] = RX, CX[fX + 1] = XX[iX[fX + 1]] - RX
      }
      return iX.length / 2
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);