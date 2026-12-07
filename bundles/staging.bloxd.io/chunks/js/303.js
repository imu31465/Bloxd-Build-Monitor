export const id = 303;
export const ids = [303];
export const modules = {
  45164: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      noaDevTools: () => Fb
    });
    var Yb = Qb(41008),
      Vb = Qb(40994),
      Hb = Qb(2962),
      Sb = Qb(2169),
      rb = Qb(44961);

    function fb(bb) {
      const {
        eF: Lb
      } = bb, Qb = Lb.engine, Yb = {
        width: Qb.getRenderWidth(),
        height: Qb.getRenderHeight()
      };
      return {
        canvas: Qb.getRenderingCanvas(),
        maxTextureSize: Qb.getCaps().maxTextureSize,
        zF: () => !bb.KF,
        resize: (bb, Lb) => {
          Qb.setSize(bb, Lb)
        },
        restoreSize: () => {
          Qb.setSize(Yb.width, Yb.height), Lb.resize()
        },
        onFrameDrawn: Qb => {
          const Yb = () => {
            Lb.lB && Qb()
          };
          return bb.on("afterRender", Yb), () => {
            bb.off("afterRender", Yb)
          }
        }
      }
    }
    var mb = Qb(36647);

    function Ab(bb, Lb) {
      let {
        width: mb,
        height: Ab,
        colouring: Fb
      } = Lb;
      const wb = "normals" === Fb,
        Xb = "depth" === Fb;
      return new Promise((Lb => {
        try {
          const Gb = (0, Hb.i)();
          if (Gb.eF.dG) return "screenshot" !== bb || null !== Fb ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Lb()) : void(0, rb.e)(fb(Gb), mb, Ab).finally(Lb);
          const Tb = Gb.eF.engine,
            kb = Gb.eF.N_(),
            ib = mb,
            ab = Ab;
          Promise.all([Promise.all([Qb.e(322), Qb.e(323), Qb.e(299)]).then((() => Qb(68019))), Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(324), Qb.e(327), Qb.e(671), Qb.e(304)]).then((() => Qb(68027))), Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(332), Qb.e(306)]).then((() => Qb(68029))), Qb.e(712).then((() => Qb(68033))), Promise.all([Qb.e(297), Qb.e(293)]).then((() => Qb(40620))), Qb.e(321).then((() => Qb(68036))), Qb.e(302).then((() => Qb(68042)))]).then((Hb => {
            const {
              CreateScreenshotUsingRenderTarget: rb
            } = Hb[1], {
              ShaderMaterial: fb
            } = Hb[2], {
              ShaderLanguage: mb
            } = Hb[3], {
              jG: Ab
            } = Hb[4], {
              registerDevtoolsShader: Fb
            } = Hb[6], Gb = mb.GLSL, lb = new Map, Nb = kb.meshes.filter((bb => bb.material));
            let sb = !1,
              xb = null;

            function zb() {
              var bb;
              sb && (sb = !1, (0, Yb.f)(kb.meshes, !1)), null === (bb = xb) || void 0 === bb || bb(), xb = null, Nb.forEach((bb => {
                const Lb = lb.get(bb);
                Lb && (bb.material = Lb)
              }))
            }
            if (wb) {
              const bb = [],
                Lb = [];
              Nb.forEach((Qb => {
                const Yb = Qb.name.toLowerCase(),
                  Vb = Qb.W9().boundingBox.center,
                  Hb = kb.activeCamera.position.subtract(Vb).length();
                Yb.includes("sky") || Yb.includes("background") || Yb.includes("environment") || Hb > 1e3 ? Lb.push(Qb) : bb.push(Qb)
              })), Fb("devtoolsNormal", Gb);
              const Qb = new fb("normalMaterial", kb, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Gb
              });
              Fb("devtoolsWhite", Gb);
              const Yb = new fb("whiteMaterial", kb, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Gb
              });
              bb.forEach((bb => {
                lb.set(bb, bb.material), bb.material = Qb
              })), Lb.forEach((bb => {
                lb.set(bb, bb.material), bb.material = Yb
              }))
            } else if (Xb) {
              Fb("devtoolsDepth", Gb);
              const bb = kb.activeCamera.position;
              let Lb = 0,
                Qb = 1 / 0;
              Nb.forEach((Yb => {
                const Vb = Yb.name.toLowerCase();
                if (Vb.includes("sky") || Vb.includes("background") || Vb.includes("environment")) return;
                const Hb = Yb.W9().boundingBox.center,
                  Sb = Ab.TransformCoordinates(Hb, Yb.getWorldMatrix()),
                  rb = bb.subtract(Sb).length();
                rb > 1e3 || (Lb = Math.max(Lb, rb), Qb = Math.min(Qb, rb))
              }));
              const Yb = Lb - Qb;
              Lb += .1 * Yb, Qb = Math.max(0, Qb - .1 * Yb), console.log(`Depth range: min=${Qb.toFixed(2)}, max=${Lb.toFixed(2)}, range=${Yb.toFixed(2)}`), Yb < 1 && (Lb = Qb + 10);
              const Vb = new fb("depthMaterial", kb, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Gb
              });
              Vb.setVector3("cameraPosition", bb), Vb.setFloat("maxDepth", Lb), Vb.setFloat("minDepth", Qb), Nb.forEach((bb => {
                lb.set(bb, bb.material), bb.material = Vb
              }))
            }
            if ((0, Yb.f)(kb.meshes, !0), sb = !0, "glb" === bb && (xb = (0, Vb.e)(kb.meshes)), "screenshot" === bb) {
              let bb = `bloxd-screenshot-${ib}x${ab}-${Date.now()}.png`;
              wb ? bb = `bloxd-screenshot-normals-${ib}x${ab}-${Date.now()}.png` : Xb && (bb = `bloxd-screenshot-depth-${ib}x${ab}-${Date.now()}.png`), rb(Tb, kb.activeCamera, {
                width: ib,
                height: ab
              }, (function(Qb) {
                zb(), fetch(Qb).then((function(bb) {
                  return bb.blob()
                })).then((function(Qb) {
                  (0, Sb.downloadBlob)(Qb, bb), Lb()
                })).catch((function(bb) {
                  console.error("Error processing screenshot:", bb), Lb()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), zb(), Lb()
              }))
            } else {
              let bb = "hT";
              wb ? bb = "scene-normals" : Xb && (bb = "scene-depth"), wb || Xb ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: bb
                  } = await Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(329), Qb.e(305)]).then((() => Qb(44453))), {
                    Color3: Lb
                  } = await Promise.all([Qb.e(298), Qb.e(301)]).then((() => Qb(40741))), Yb = [], Vb = [];
                  if (Nb.forEach((bb => {
                      const Lb = bb.name.toLowerCase(),
                        Qb = bb.W9().boundingBox.center,
                        Hb = kb.activeCamera.position.subtract(Qb).length();
                      Lb.includes("sky") || Lb.includes("background") || Lb.includes("environment") || Hb > 1e3 ? Vb.push(bb) : Yb.push(bb)
                    })), wb) Yb.forEach(((Qb, Yb) => {
                    const Vb = Qb.getVerticesData("normal");
                    if (Vb) {
                      const Hb = [];
                      for (let bb = 0; bb < Vb.length; bb += 3) {
                        const Lb = Math.abs(Vb[bb]),
                          Qb = Math.abs(Vb[bb + 1]),
                          Yb = Math.abs(Vb[bb + 2]);
                        Hb.push(Lb, Qb, Yb, 1)
                      }
                      Qb.setVerticesData("color", Hb);
                      const Sb = new bb(`vertexColorMat_${Yb}`, kb);
                      Sb.disableLighting = !0, Sb.emissiveColor = new Lb(1, 1, 1), Sb.specularColor = new Lb(0, 0, 0), Qb.material = Sb
                    }
                  })), Vb.forEach(((Qb, Yb) => {
                    const Vb = Qb.getVerticesData("position");
                    if (Vb) {
                      const Hb = [],
                        Sb = Vb.length / 3;
                      for (let bb = 0; bb < Sb; bb++) Hb.push(1, 1, 1, 1);
                      Qb.setVerticesData("color", Hb);
                      const rb = new bb(`whiteMat_${Yb}`, kb);
                      rb.disableLighting = !0, rb.emissiveColor = new Lb(1, 1, 1), rb.specularColor = new Lb(0, 0, 0), Qb.material = rb
                    }
                  }));
                  else if (Xb) {
                    const Qb = kb.activeCamera.position;
                    let Vb = 0,
                      Hb = 1 / 0;
                    Yb.forEach((bb => {
                      const Lb = bb.W9().boundingBox.center,
                        Yb = Ab.TransformCoordinates(Lb, bb.getWorldMatrix()),
                        Sb = Qb.subtract(Yb).length();
                      Vb = Math.max(Vb, Sb), Hb = Math.min(Hb, Sb)
                    }));
                    const Sb = Vb - Hb;
                    Vb += .1 * Sb, Hb = Math.max(0, Hb - .1 * Sb), Sb < 1 && (Vb = Hb + 10), Nb.forEach(((Yb, Sb) => {
                      const rb = Yb.name.toLowerCase(),
                        fb = Yb.W9().boundingBox.center,
                        mb = Ab.TransformCoordinates(fb, Yb.getWorldMatrix()),
                        Fb = Qb.subtract(mb).length();
                      if (!(rb.includes("sky") || rb.includes("background") || rb.includes("environment") || Fb > 1e3)) {
                        const Qb = 1 - Math.min(Math.max((Fb - Hb) / (Vb - Hb), 0), 1),
                          rb = new bb(`depthMat_${Sb}`, kb);
                        rb.diffuseColor = new Lb(Qb, Qb, Qb), rb.specularColor = new Lb(0, 0, 0), Yb.material = rb
                      }
                    }))
                  }
                })().then((() => Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(671), Qb.e(311), Qb.e(331), Qb.e(296)]).then((() => Qb(68045))))).then((Lb => Lb.GLTF2Export.GLBAsync(kb, bb))).then((bb => {
                  zb(), bb.downloadFiles(), Lb()
                })).catch((bb => {
                  console.error("Error exporting GLB:", bb), zb(), Lb()
                }))
              }), 100) : Promise.all([Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(671), Qb.e(311), Qb.e(331), Qb.e(296)]).then((() => Qb(68045))).then((Qb => {
                Qb.GLTF2Export.GLBAsync(kb, bb).then((bb => {
                  zb(), bb.downloadFiles(), Lb()
                })).catch((bb => {
                  console.error("Error exporting GLB:", bb), zb(), Lb()
                }))
              })).catch((bb => {
                console.error("Error importing serializers:", bb), zb(), Lb()
              }))
            }
          })).catch((bb => {
            console.error("Error downloading the scene:", bb), Lb()
          }))
        } catch (Gb) {
          console.error("Error taking screenshot:", Gb), Lb()
        }
      }))
    }
    const Fb = new class {
      constructor() {
        this.tools = mb.ALL_DEV_TOOLS
      }
      downloadScene(bb, Lb) {
        return Ab(bb, Lb)
      }
      async setAmbientLightIntensity(bb) {
        const {
          Color3: Lb
        } = await Promise.all([Qb.e(298), Qb.e(301)]).then((() => Qb(40741)));
        (0, Hb.i)().eF.N_().ambientColor = Lb.FromArray([bb, bb, bb])
      }
      capturePhoto(bb, Lb, Qb) {
        return function(bb, Lb, Qb, Yb) {
          return (0, rb.d)(fb(bb), Lb, Qb, Yb)
        }((0, Hb.i)(), bb, Lb, Qb)
      }
      snapshotNextFrame() {
        return (0, rb.i)(fb((0, Hb.i)()))
      }
    }
  },
  44961: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      e: () => mb,
      i: () => fb
    });
    var Yb = Qb(2184);
    const Vb = 33177600,
      Hb = 3e4;
    let Sb = !1;

    function rb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: rb = 1,
        type: fb = "image/png",
        quality: mb
      } = Yb;
      return bb.zF() ? Sb ? Promise.reject(new Error("A screenshot is already being taken")) : (Sb = !0, new Promise(((Yb, Ab) => {
        let Fb, wb = 2,
          Xb = null;
        const Gb = () => {
          var Lb;
          Sb = !1, null === (Lb = Xb) || void 0 === Lb || Lb(), clearTimeout(Fb);
          try {
            bb.restoreSize()
          } catch (Qb) {
            console.error("A screenshot couldn't size the canvas back", Qb)
          }
        };
        Fb = setTimeout((() => {
          Gb(), Ab(new Error("No frame was drawn to capture"))
        }), Hb);
        try {
          const Yb = function(bb, Lb, Qb) {
            const Yb = Math.max(1, bb),
              Hb = Math.max(1, Lb),
              Sb = Math.min(1, Qb / Math.max(Yb, Hb), Math.sqrt(Vb / (Yb * Hb)));
            return {
              width: Math.max(1, Math.floor(Yb * Sb)),
              height: Math.max(1, Math.floor(Hb * Sb))
            }
          }(Lb, Qb, bb.maxTextureSize);
          bb.resize(Yb.width, Yb.height, rb * Yb.width / Math.max(1, Lb))
        } catch (Tb) {
          return Gb(), void Ab(Tb)
        }
        Xb = bb.onFrameDrawn((() => {
          if (wb--, wb > 0) return;
          const {
            canvas: Lb
          } = bb, Qb = {
            width: Lb.width,
            height: Lb.height
          };
          try {
            "toBlob" in Lb ? Lb.toBlob((bb => {
              bb ? Yb({
                blob: bb,
                ...Qb
              }) : Ab(new Error("The canvas gave no image"))
            }), fb, mb) : Lb.convertToBlob({
              type: fb,
              quality: mb
            }).then((bb => {
              Yb({
                blob: bb,
                ...Qb
              })
            }), Ab)
          } catch (Tb) {
            Ab(Tb)
          } finally {
            Gb()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function fb(bb) {
      return bb.zF() ? new Promise(((Lb, Qb) => {
        let Yb;
        const Vb = bb.onFrameDrawn((() => {
          Vb(), clearTimeout(Yb), createImageBitmap(bb.canvas).then(Lb, Qb)
        }));
        Yb = setTimeout((() => {
          Vb(), Qb(new Error("No frame was drawn to take"))
        }), Hb)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function mb(bb, Lb, Qb) {
      try {
        const Vb = await rb(bb, Lb, Qb);
        (0, Yb.b)(Vb.blob, `bloxd-screenshot-${Vb.width}x${Vb.height}-${Date.now()}.png`)
      } catch (Vb) {
        console.error("Error taking screenshot:", Vb)
      }
    }
  },
  41008: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      f: () => rb,
      j: () => Sb
    });
    var Yb = Qb(40999),
      Vb = Qb(41013);
    let Hb = 0;

    function Sb(bb, Lb) {
      const Qb = bb;
      Qb._noaFaceGroups = null !== Lb && void 0 !== Lb ? Lb : null, Qb._noaFaceEpoch = -1, Qb._noaFaceMask = -1, Qb._noaFaceCount = -1, Qb._noaFaceMaterial = null;
      const Yb = bb.bC;
      Yb && 1 === Yb.length && (Yb[0].indexStart = 0, Yb[0].indexCount = bb.getTotalIndices())
    }

    function rb(bb, Lb) {
      if (Lb) {
        Hb++;
        for (const Lb of bb) {
          const bb = Lb._noaFaceGroups;
          bb && Sb(Lb, bb)
        }
      } else Hb = Math.max(0, Hb - 1)
    }

    function fb(bb, Lb, Qb) {
      let Vb = -1,
        Hb = 0;
      for (let Sb = 0; Sb < Yb.g; Sb++) {
        const Qb = bb[Sb],
          rb = bb[Sb + 1];
        rb > Qb && Lb & 1 << Yb.c[Sb] && (Vb < 0 && (Vb = Qb), Hb = rb)
      }
      return Vb < 0 ? (Qb[0] = 0, Qb[1] = 0, 0) : (Qb[0] = Vb, Qb[1] = Hb - Vb, Hb - Vb)
    }
    class mb {
      constructor(bb, Lb) {
        this.aF = bb, this.engine = Lb, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(bb, Lb) {
        if (!Lb) return;
        const Qb = Lb.getProjectionMatrix().m,
          Sb = 0 === Hb && 0 === Qb[15],
          rb = Lb.globalPosition,
          {
            engine: mb
          } = this,
          Ab = Sb ? (0, Vb.e)(Qb, mb.getRenderWidth(), mb.getRenderHeight()) : 0;
        rb.x === this.eyeX && rb.y === this.eyeY && rb.z === this.eyeZ && Ab === this.focalPx && Sb === this.culling || (this.epoch++, this.eyeX = rb.x, this.eyeY = rb.y, this.eyeZ = rb.z, this.focalPx = Ab, this.culling = Sb);
        const {
          epoch: Fb,
          range: wb
        } = this, Xb = this.aF / 2, Gb = Xb * Math.sqrt(3), Tb = bb.data, kb = bb.length;
        let ib = 0;
        for (let Hb = 0; Hb < kb; Hb++) {
          const bb = Tb[Hb],
            Lb = bb._noaFaceGroups;
          if (Lb && (bb._noaFaceEpoch !== Fb || bb._noaFaceMaterial !== bb.material)) {
            bb._noaFaceEpoch = Fb, bb._noaFaceMaterial = bb.material;
            const Qb = bb.bC,
              Hb = Qb && 1 === Qb.length ? Qb[0] : null;
            let mb = -1;
            if (Sb && Hb && (0, Yb.x)(bb.material)) {
              const Qb = bb.position,
                Yb = rb.x - Qb.x,
                Hb = rb.y - Qb.y,
                Sb = rb.z - Qb.z,
                fb = Yb - Xb,
                Fb = Hb - Xb,
                wb = Sb - Xb,
                Tb = Math.sqrt(fb * fb + Fb * Fb + wb * wb) + Gb;
              mb = (0, Vb.j)(Lb, Yb, Hb, Sb, (0, Vb.g)(Tb, Ab))
            }
            if (Hb && mb !== bb._noaFaceMask) {
              bb._noaFaceMask = mb;
              let Qb = 0,
                Vb = Lb[Yb.g]; - 1 !== mb && (Vb = fb(Lb, mb, wb), Qb = wb[0]), bb._noaFaceCount = Vb, Hb.indexStart = 6 * Qb, Hb.indexCount = 6 * Vb, Hb.setBoundingInfo(bb.W9())
            }
          }
          Lb && 0 === bb._noaFaceCount || (Tb[ib++] = bb)
        }
        bb.length = ib
      }
    }
  },
  40994: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      i: () => rb
    });
    const Yb = new WeakSet;
    let Vb = 0;
    const Hb = new Set;

    function Sb(bb, Lb) {
      bb._data = Lb
    }

    function rb(bb) {
      var Lb, Qb;
      (null !== (Lb = null === (Qb = bb.getBuffer()) || void 0 === Qb ? void 0 : Qb.capacity) && void 0 !== Lb ? Lb : 0) > 0 && (Yb.add(bb), 0 === Vb ? Sb(bb, null) : Hb.add(bb))
    }

    function fb(bb) {
      Vb++;
      for (const Qb of function(bb) {
          const Lb = new Set;
          for (const Vb of bb) {
            const bb = Vb.geometry;
            for (const Vb of Object.values(null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.getVertexBuffers()) && void 0 !== Qb ? Qb : {})) {
              var Qb;
              const bb = Vb.getWrapperBuffer();
              Yb.has(bb) && Lb.add(bb)
            }
          }
          return Lb
        }(bb)) Qb.getData() || mb(Qb), Hb.add(Qb);
      let Lb = !0;
      return () => {
        if (Lb && (Lb = !1, Vb--, 0 === Vb)) {
          for (const bb of Hb) Sb(bb, null);
          Hb.clear()
        }
      }
    }

    function mb(bb) {
      const Lb = bb.getBuffer();
      if (!Lb || !(Lb.capacity > 0)) return;
      const Qb = bb._engine,
        Yb = new Uint8Array(Lb.capacity);
      Qb.bindArrayBuffer(Lb), Qb._gl.getBufferSubData(Qb._gl.ARRAY_BUFFER, 0, Yb), Qb._resetVertexBufferBinding(), Sb(bb, Yb)
    }
  },
  40999: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Hb,
      j: () => fb,
      m: () => Yb,
      q: () => rb,
      u: () => Vb,
      x: () => mb
    });
    const Yb = 6,
      Vb = [0, 2, 4, 1, 3, 5, 0, 2],
      Hb = 6,
      Sb = [1, 0, 3, 2, 5, 4];
    for (let Ab = Hb; Ab < Vb.length; Ab++)
      if (Vb[Ab] !== Vb[Ab - Hb]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const rb = Vb.length + 1,
      fb = (() => {
        const bb = [];
        for (let Lb = 0; Lb < Hb; Lb++) bb[Vb[Lb]] = Lb;
        return bb
      })();

    function mb(bb) {
      return !!bb && bb.backFaceCulling && (0 === bb.transparencyMode || 1 === bb.transparencyMode)
    }
  },
  41013: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      g: () => fb,
      i: () => Ab,
      j: () => mb,
      m: () => Gb
    });
    var Yb = Qb(40999);
    const Vb = 1 / 16,
      Hb = 1 / 64,
      Sb = 2048;
    Yb.m;

    function rb(bb, Lb, Qb) {
      return Math.min(Math.abs(bb[0] * Lb), Math.abs(bb[5] * Qb)) / 2
    }

    function fb(bb, Lb) {
      return Vb + Hb * bb * bb / Lb
    }

    function mb(bb, Lb, Qb, Vb, Hb) {
      const Sb = Yb.q;
      return Ab(bb[Sb], bb[Sb + 1], bb[Sb + 2], bb[Sb + 3], bb[Sb + 4], bb[Sb + 5], Lb, Qb, Vb, Hb)
    }

    function Ab(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb) {
      return (Sb <= bb - mb ? 0 : 1) | (Sb >= Lb + mb ? 0 : 2) | (rb <= Qb - mb ? 0 : 4) | (rb >= Yb + mb ? 0 : 8) | (fb <= Vb - mb ? 0 : 16) | (fb >= Hb + mb ? 0 : 32)
    }
    const Fb = (() => {
        const bb = [];
        for (let Lb = 0; Lb < Yb.u.length; Lb++) {
          let Qb = 0;
          for (let Vb = Lb + 1; Vb <= Yb.u.length; Vb++) {
            const Hb = 1 << Yb.u[Vb - 1];
            if (Qb & Hb) break;
            Qb |= Hb, bb.push({
              start: Lb,
              end: Vb,
              IQ: Qb
            })
          }
        }
        return bb
      })(),
      wb = [];

    function Xb(bb, Lb) {
      const Qb = Yb.j[Lb];
      return bb[Qb + 1] - bb[Qb]
    }

    function Gb(bb, Lb, Qb) {
      let Vb = 0;
      for (let Sb = 0; Sb < Yb.m; Sb++) Xb(bb, Sb) > 0 && (Vb |= 1 << Sb);
      if (0 === (Lb &= Vb)) return 0;
      if (Lb === Vb) return Qb[0] = 0, Qb[1] = bb[Yb.g], 1;
      let Hb = null,
        rb = 1 / 0;
      for (const mb of function(bb) {
          let Lb = wb[bb];
          if (Lb) return Lb;
          const Qb = new Map,
            Yb = (bb, Lb) => {
              const Yb = 4 * bb + Lb.length / 2;
              Qb.has(Yb) || Qb.set(Yb, {
                IQ: bb,
                windows: Lb
              })
            };
          for (const Hb of Fb)
            if ((Hb.IQ & bb) === bb && Yb(Hb.IQ, [Hb.start, Hb.end]), 0 !== (Hb.IQ & bb))
              for (const Lb of Fb) Lb.start < Hb.end || 0 !== (Hb.IQ & Lb.IQ) || 0 === (Lb.IQ & bb) || ((Hb.IQ | Lb.IQ) & bb) !== bb || Yb(Hb.IQ | Lb.IQ, [Hb.start, Hb.end, Lb.start, Lb.end]);
          const Vb = [...Qb.values()];
          return Lb = Vb.filter((bb => !Vb.some((Lb => Lb !== bb && (Lb.IQ & bb.IQ) === Lb.IQ && Lb.windows.length <= bb.windows.length)))), wb[bb] = Lb, Lb
        }(Lb)) {
        let Qb = (mb.windows.length / 2 - 1) * Sb;
        const fb = mb.IQ & ~Lb & Vb;
        for (let Lb = 0; Lb < Yb.m; Lb++) fb & 1 << Lb && (Qb += Xb(bb, Lb));
        Qb < rb && (Hb = mb, rb = Qb)
      }
      const fb = Hb.windows;
      for (let Yb = 0; Yb < fb.length; Yb += 2) {
        const Lb = bb[fb[Yb]];
        Qb[Yb] = Lb, Qb[Yb + 1] = bb[fb[Yb + 1]] - Lb
      }
      return fb.length / 2
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);