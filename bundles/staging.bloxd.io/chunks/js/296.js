export const id = 296;
export const ids = [296];
export const modules = {
  44539: (ss, Ms, qs) => {
    qs.d(Ms, {
      noaDevTools: () => Xs
    });
    var Ps = qs(40477),
      as = qs(40456),
      Ys = qs(2779),
      bs = qs(2114),
      gs = qs(44322);

    function vs(ss) {
      const {
        OX: Ms
      } = ss, qs = Ms.engine, Ps = {
        width: qs.getRenderWidth(),
        height: qs.getRenderHeight()
      };
      return {
        canvas: qs.getRenderingCanvas(),
        maxTextureSize: qs.getCaps().maxTextureSize,
        XX: () => !ss.JX,
        resize: (ss, Ms) => {
          qs.setSize(ss, Ms)
        },
        restoreSize: () => {
          qs.setSize(Ps.width, Ps.height), Ms.resize()
        },
        onFrameDrawn: qs => {
          const Ps = () => {
            Ms.Qp && qs()
          };
          return ss.on("afterRender", Ps), () => {
            ss.off("afterRender", Ps)
          }
        }
      }
    }
    var Fs = qs(36286);

    function zs(ss, Ms) {
      let {
        width: Fs,
        height: zs,
        colouring: Xs
      } = Ms;
      const ds = "normals" === Xs,
        os = "depth" === Xs;
      return new Promise((Ms => {
        try {
          const Bs = (0, Ys.h)();
          if (Bs.OX.dO) return "screenshot" !== ss || null !== Xs ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Ms()) : void(0, gs.f)(vs(Bs), Fs, zs).finally(Ms);
          const Os = Bs.OX.engine,
            is = Bs.OX.kN(),
            Ds = Fs,
            ts = zs;
          Promise.all([Promise.all([qs.e(315), qs.e(316), qs.e(292)]).then((() => qs(67260))), Promise.all([qs.e(291), qs.e(290), qs.e(315), qs.e(316), qs.e(313), qs.e(317), qs.e(320), qs.e(663), qs.e(297)]).then((() => qs(67264))), Promise.all([qs.e(291), qs.e(290), qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(325), qs.e(299)]).then((() => qs(67273))), qs.e(704).then((() => qs(67276))), Promise.all([qs.e(290), qs.e(286)]).then((() => qs(40063))), qs.e(314).then((() => qs(67280))), qs.e(295).then((() => qs(67285)))]).then((Ys => {
            const {
              CreateScreenshotUsingRenderTarget: gs
            } = Ys[1], {
              ShaderMaterial: vs
            } = Ys[2], {
              ShaderLanguage: Fs
            } = Ys[3], {
              uB: zs
            } = Ys[4], {
              registerDevtoolsShader: Xs
            } = Ys[6], Bs = Fs.GLSL, Gs = new Map, Zs = is.meshes.filter((ss => ss.material));
            let Us = !1,
              Qs = null;

            function Ws() {
              var ss;
              Us && (Us = !1, (0, Ps.g)(is.meshes, !1)), null === (ss = Qs) || void 0 === ss || ss(), Qs = null, Zs.forEach((ss => {
                const Ms = Gs.get(ss);
                Ms && (ss.material = Ms)
              }))
            }
            if (ds) {
              const ss = [],
                Ms = [];
              Zs.forEach((qs => {
                const Ps = qs.name.toLowerCase(),
                  as = qs.mw().boundingBox.center,
                  Ys = is.activeCamera.position.subtract(as).length();
                Ps.includes("sky") || Ps.includes("background") || Ps.includes("environment") || Ys > 1e3 ? Ms.push(qs) : ss.push(qs)
              })), Xs("devtoolsNormal", Bs);
              const qs = new vs("normalMaterial", is, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Bs
              });
              Xs("devtoolsWhite", Bs);
              const Ps = new vs("whiteMaterial", is, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Bs
              });
              ss.forEach((ss => {
                Gs.set(ss, ss.material), ss.material = qs
              })), Ms.forEach((ss => {
                Gs.set(ss, ss.material), ss.material = Ps
              }))
            } else if (os) {
              Xs("devtoolsDepth", Bs);
              const ss = is.activeCamera.position;
              let Ms = 0,
                qs = 1 / 0;
              Zs.forEach((Ps => {
                const as = Ps.name.toLowerCase();
                if (as.includes("sky") || as.includes("background") || as.includes("environment")) return;
                const Ys = Ps.mw().boundingBox.center,
                  bs = zs.TransformCoordinates(Ys, Ps.getWorldMatrix()),
                  gs = ss.subtract(bs).length();
                gs > 1e3 || (Ms = Math.max(Ms, gs), qs = Math.min(qs, gs))
              }));
              const Ps = Ms - qs;
              Ms += .1 * Ps, qs = Math.max(0, qs - .1 * Ps), console.log(`Depth range: min=${qs.toFixed(2)}, max=${Ms.toFixed(2)}, range=${Ps.toFixed(2)}`), Ps < 1 && (Ms = qs + 10);
              const as = new vs("depthMaterial", is, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Bs
              });
              as.setVector3("cameraPosition", ss), as.setFloat("maxDepth", Ms), as.setFloat("minDepth", qs), Zs.forEach((ss => {
                Gs.set(ss, ss.material), ss.material = as
              }))
            }
            if ((0, Ps.g)(is.meshes, !0), Us = !0, "glb" === ss && (Qs = (0, as.d)(is.meshes)), "screenshot" === ss) {
              let ss = `bloxd-screenshot-${Ds}x${ts}-${Date.now()}.png`;
              ds ? ss = `bloxd-screenshot-normals-${Ds}x${ts}-${Date.now()}.png` : os && (ss = `bloxd-screenshot-depth-${Ds}x${ts}-${Date.now()}.png`), gs(Os, is.activeCamera, {
                width: Ds,
                height: ts
              }, (function(qs) {
                Ws(), fetch(qs).then((function(ss) {
                  return ss.blob()
                })).then((function(qs) {
                  (0, bs.downloadBlob)(qs, ss), Ms()
                })).catch((function(ss) {
                  console.error("Error processing screenshot:", ss), Ms()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), Ws(), Ms()
              }))
            } else {
              let ss = "mO";
              ds ? ss = "scene-normals" : os && (ss = "scene-depth"), ds || os ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ss
                  } = await Promise.all([qs.e(291), qs.e(290), qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(322), qs.e(298)]).then((() => qs(43793))), {
                    Color3: Ms
                  } = await Promise.all([qs.e(291), qs.e(294)]).then((() => qs(40192))), Ps = [], as = [];
                  if (Zs.forEach((ss => {
                      const Ms = ss.name.toLowerCase(),
                        qs = ss.mw().boundingBox.center,
                        Ys = is.activeCamera.position.subtract(qs).length();
                      Ms.includes("sky") || Ms.includes("background") || Ms.includes("environment") || Ys > 1e3 ? as.push(ss) : Ps.push(ss)
                    })), ds) Ps.forEach(((qs, Ps) => {
                    const as = qs.getVerticesData("normal");
                    if (as) {
                      const Ys = [];
                      for (let ss = 0; ss < as.length; ss += 3) {
                        const Ms = Math.abs(as[ss]),
                          qs = Math.abs(as[ss + 1]),
                          Ps = Math.abs(as[ss + 2]);
                        Ys.push(Ms, qs, Ps, 1)
                      }
                      qs.setVerticesData("color", Ys);
                      const bs = new ss(`vertexColorMat_${Ps}`, is);
                      bs.disableLighting = !0, bs.emissiveColor = new Ms(1, 1, 1), bs.specularColor = new Ms(0, 0, 0), qs.material = bs
                    }
                  })), as.forEach(((qs, Ps) => {
                    const as = qs.getVerticesData("position");
                    if (as) {
                      const Ys = [],
                        bs = as.length / 3;
                      for (let ss = 0; ss < bs; ss++) Ys.push(1, 1, 1, 1);
                      qs.setVerticesData("color", Ys);
                      const gs = new ss(`whiteMat_${Ps}`, is);
                      gs.disableLighting = !0, gs.emissiveColor = new Ms(1, 1, 1), gs.specularColor = new Ms(0, 0, 0), qs.material = gs
                    }
                  }));
                  else if (os) {
                    const qs = is.activeCamera.position;
                    let as = 0,
                      Ys = 1 / 0;
                    Ps.forEach((ss => {
                      const Ms = ss.mw().boundingBox.center,
                        Ps = zs.TransformCoordinates(Ms, ss.getWorldMatrix()),
                        bs = qs.subtract(Ps).length();
                      as = Math.max(as, bs), Ys = Math.min(Ys, bs)
                    }));
                    const bs = as - Ys;
                    as += .1 * bs, Ys = Math.max(0, Ys - .1 * bs), bs < 1 && (as = Ys + 10), Zs.forEach(((Ps, bs) => {
                      const gs = Ps.name.toLowerCase(),
                        vs = Ps.mw().boundingBox.center,
                        Fs = zs.TransformCoordinates(vs, Ps.getWorldMatrix()),
                        Xs = qs.subtract(Fs).length();
                      if (!(gs.includes("sky") || gs.includes("background") || gs.includes("environment") || Xs > 1e3)) {
                        const qs = 1 - Math.min(Math.max((Xs - Ys) / (as - Ys), 0), 1),
                          gs = new ss(`depthMat_${bs}`, is);
                        gs.diffuseColor = new Ms(qs, qs, qs), gs.specularColor = new Ms(0, 0, 0), Ps.material = gs
                      }
                    }))
                  }
                })().then((() => Promise.all([qs.e(291), qs.e(290), qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(325), qs.e(340), qs.e(663), qs.e(303), qs.e(324), qs.e(289)]).then((() => qs(67292))))).then((Ms => Ms.GLTF2Export.GLBAsync(is, ss))).then((ss => {
                  Ws(), ss.downloadFiles(), Ms()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Ws(), Ms()
                }))
              }), 100) : Promise.all([qs.e(291), qs.e(290), qs.e(315), qs.e(316), qs.e(313), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(325), qs.e(340), qs.e(663), qs.e(303), qs.e(324), qs.e(289)]).then((() => qs(67292))).then((qs => {
                qs.GLTF2Export.GLBAsync(is, ss).then((ss => {
                  Ws(), ss.downloadFiles(), Ms()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), Ws(), Ms()
                }))
              })).catch((ss => {
                console.error("Error importing serializers:", ss), Ws(), Ms()
              }))
            }
          })).catch((ss => {
            console.error("Error downloading the scene:", ss), Ms()
          }))
        } catch (Bs) {
          console.error("Error taking screenshot:", Bs), Ms()
        }
      }))
    }
    const Xs = new class {
      constructor() {
        this.tools = Fs.ALL_DEV_TOOLS
      }
      downloadScene(ss, Ms) {
        return zs(ss, Ms)
      }
      async setAmbientLightIntensity(ss) {
        const {
          Color3: Ms
        } = await Promise.all([qs.e(291), qs.e(294)]).then((() => qs(40192)));
        (0, Ys.h)().OX.kN().ambientColor = Ms.FromArray([ss, ss, ss])
      }
      capturePhoto(ss, Ms, qs) {
        return function(ss, Ms, qs, Ps) {
          return (0, gs.d)(vs(ss), Ms, qs, Ps)
        }((0, Ys.h)(), ss, Ms, qs)
      }
      snapshotNextFrame() {
        return (0, gs.h)(vs((0, Ys.h)()))
      }
    }
  },
  44322: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      f: () => Fs,
      h: () => vs
    });
    var Ps = qs(2126);
    const as = 33177600,
      Ys = 3e4;
    let bs = !1;

    function gs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: gs = 1,
        type: vs = "image/png",
        quality: Fs
      } = Ps;
      return ss.XX() ? bs ? Promise.reject(new Error("A screenshot is already being taken")) : (bs = !0, new Promise(((Ps, zs) => {
        let Xs, ds = 2,
          os = null;
        const Bs = () => {
          var Ms;
          bs = !1, null === (Ms = os) || void 0 === Ms || Ms(), clearTimeout(Xs);
          try {
            ss.restoreSize()
          } catch (qs) {
            console.error("A screenshot couldn't size the canvas back", qs)
          }
        };
        Xs = setTimeout((() => {
          Bs(), zs(new Error("No frame was drawn to capture"))
        }), Ys);
        try {
          const Ps = function(ss, Ms, qs) {
            const Ps = Math.max(1, ss),
              Ys = Math.max(1, Ms),
              bs = Math.min(1, qs / Math.max(Ps, Ys), Math.sqrt(as / (Ps * Ys)));
            return {
              width: Math.max(1, Math.floor(Ps * bs)),
              height: Math.max(1, Math.floor(Ys * bs))
            }
          }(Ms, qs, ss.maxTextureSize);
          ss.resize(Ps.width, Ps.height, gs * Ps.width / Math.max(1, Ms))
        } catch (Os) {
          return Bs(), void zs(Os)
        }
        os = ss.onFrameDrawn((() => {
          if (ds--, ds > 0) return;
          const {
            canvas: Ms
          } = ss, qs = {
            width: Ms.width,
            height: Ms.height
          };
          try {
            "toBlob" in Ms ? Ms.toBlob((ss => {
              ss ? Ps({
                blob: ss,
                ...qs
              }) : zs(new Error("The canvas gave no image"))
            }), vs, Fs) : Ms.convertToBlob({
              type: vs,
              quality: Fs
            }).then((ss => {
              Ps({
                blob: ss,
                ...qs
              })
            }), zs)
          } catch (Os) {
            zs(Os)
          } finally {
            Bs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function vs(ss) {
      return ss.XX() ? new Promise(((Ms, qs) => {
        let Ps;
        const as = ss.onFrameDrawn((() => {
          as(), clearTimeout(Ps), createImageBitmap(ss.canvas).then(Ms, qs)
        }));
        Ps = setTimeout((() => {
          as(), qs(new Error("No frame was drawn to take"))
        }), Ys)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Fs(ss, Ms, qs) {
      try {
        const as = await gs(ss, Ms, qs);
        (0, Ps.d)(as.blob, `bloxd-screenshot-${as.width}x${as.height}-${Date.now()}.png`)
      } catch (as) {
        console.error("Error taking screenshot:", as)
      }
    }
  },
  40477: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Fs,
      g: () => gs,
      k: () => bs
    });
    var Ps = qs(40470),
      as = qs(40479);
    let Ys = 0;

    function bs(ss, Ms) {
      const qs = ss;
      qs._noaFaceGroups = null !== Ms && void 0 !== Ms ? Ms : null, qs._noaFaceEpoch = -1, qs._noaFaceMask = -1, qs._noaFaceCount = -1, qs._noaFaceMaterial = null;
      const Ps = ss.iH;
      Ps && 1 === Ps.length && (Ps[0].indexStart = 0, Ps[0].indexCount = ss.getTotalIndices())
    }

    function gs(ss, Ms) {
      if (Ms) {
        Ys++;
        for (const Ms of ss) {
          const ss = Ms._noaFaceGroups;
          ss && bs(Ms, ss)
        }
      } else Ys = Math.max(0, Ys - 1)
    }

    function vs(ss, Ms, qs) {
      let as = -1,
        Ys = 0;
      for (let bs = 0; bs < Ps.f; bs++) {
        const qs = ss[bs],
          gs = ss[bs + 1];
        gs > qs && Ms & 1 << Ps.c[bs] && (as < 0 && (as = qs), Ys = gs)
      }
      return as < 0 ? (qs[0] = 0, qs[1] = 0, 0) : (qs[0] = as, qs[1] = Ys - as, Ys - as)
    }
    class Fs {
      constructor(ss, Ms) {
        this.bX = ss, this.engine = Ms, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ss, Ms) {
        if (!Ms) return;
        const qs = Ms.getProjectionMatrix().m,
          bs = 0 === Ys && 0 === qs[15],
          gs = Ms.globalPosition,
          {
            engine: Fs
          } = this,
          zs = bs ? (0, as.d)(qs, Fs.getRenderWidth(), Fs.getRenderHeight()) : 0;
        gs.x === this.eyeX && gs.y === this.eyeY && gs.z === this.eyeZ && zs === this.focalPx && bs === this.culling || (this.epoch++, this.eyeX = gs.x, this.eyeY = gs.y, this.eyeZ = gs.z, this.focalPx = zs, this.culling = bs);
        const {
          epoch: Xs,
          range: ds
        } = this, os = this.bX / 2, Bs = os * Math.sqrt(3), Os = ss.data, is = ss.length;
        let Ds = 0;
        for (let Ys = 0; Ys < is; Ys++) {
          const ss = Os[Ys],
            Ms = ss._noaFaceGroups;
          if (Ms && (ss._noaFaceEpoch !== Xs || ss._noaFaceMaterial !== ss.material)) {
            ss._noaFaceEpoch = Xs, ss._noaFaceMaterial = ss.material;
            const qs = ss.iH,
              Ys = qs && 1 === qs.length ? qs[0] : null;
            let Fs = -1;
            if (bs && Ys && (0, Ps.v)(ss.material)) {
              const qs = ss.position,
                Ps = gs.x - qs.x,
                Ys = gs.y - qs.y,
                bs = gs.z - qs.z,
                vs = Ps - os,
                Xs = Ys - os,
                ds = bs - os,
                Os = Math.sqrt(vs * vs + Xs * Xs + ds * ds) + Bs;
              Fs = (0, as.g)(Ms, Ps, Ys, bs, (0, as.e)(Os, zs))
            }
            if (Ys && Fs !== ss._noaFaceMask) {
              ss._noaFaceMask = Fs;
              let qs = 0,
                as = Ms[Ps.f]; - 1 !== Fs && (as = vs(Ms, Fs, ds), qs = ds[0]), ss._noaFaceCount = as, Ys.indexStart = 6 * qs, Ys.indexCount = 6 * as, Ys.setBoundingInfo(ss.mw())
            }
          }
          Ms && 0 === ss._noaFaceCount || (Os[Ds++] = ss)
        }
        ss.length = Ds
      }
    }
  },
  40456: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => vs,
      f: () => gs
    });
    const Ps = new WeakSet;
    let as = 0;
    const Ys = new Set;

    function bs(ss, Ms) {
      ss._data = Ms
    }

    function gs(ss) {
      var Ms, qs;
      (null !== (Ms = null === (qs = ss.getBuffer()) || void 0 === qs ? void 0 : qs.capacity) && void 0 !== Ms ? Ms : 0) > 0 && (Ps.add(ss), 0 === as ? bs(ss, null) : Ys.add(ss))
    }

    function vs(ss) {
      as++;
      for (const qs of function(ss) {
          const Ms = new Set;
          for (const as of ss) {
            const ss = as.geometry;
            for (const as of Object.values(null !== (qs = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== qs ? qs : {})) {
              var qs;
              const ss = as.getWrapperBuffer();
              Ps.has(ss) && Ms.add(ss)
            }
          }
          return Ms
        }(ss)) qs.getData() || Fs(qs), Ys.add(qs);
      let Ms = !0;
      return () => {
        if (Ms && (Ms = !1, as--, 0 === as)) {
          for (const ss of Ys) bs(ss, null);
          Ys.clear()
        }
      }
    }

    function Fs(ss) {
      const Ms = ss.getBuffer();
      if (!Ms || !(Ms.capacity > 0)) return;
      const qs = ss._engine,
        Ps = new Uint8Array(Ms.capacity);
      qs.bindArrayBuffer(Ms), qs._gl.getBufferSubData(qs._gl.ARRAY_BUFFER, 0, Ps), qs._resetVertexBufferBinding(), bs(ss, Ps)
    }
  },
  40470: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      f: () => Ys,
      h: () => vs,
      k: () => Ps,
      n: () => gs,
      r: () => as,
      v: () => Fs
    });
    const Ps = 6,
      as = [0, 2, 4, 1, 3, 5, 0, 2],
      Ys = 6,
      bs = [1, 0, 3, 2, 5, 4];
    for (let zs = Ys; zs < as.length; zs++)
      if (as[zs] !== as[zs - Ys]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const gs = as.length + 1,
      vs = (() => {
        const ss = [];
        for (let Ms = 0; Ms < Ys; Ms++) ss[as[Ms]] = Ms;
        return ss
      })();

    function Fs(ss) {
      return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
    }
  },
  40479: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => vs,
      f: () => zs,
      g: () => Fs,
      j: () => Bs
    });
    var Ps = qs(40470);
    const as = 1 / 16,
      Ys = 1 / 64,
      bs = 2048;
    Ps.k;

    function gs(ss, Ms, qs) {
      return Math.min(Math.abs(ss[0] * Ms), Math.abs(ss[5] * qs)) / 2
    }

    function vs(ss, Ms) {
      return as + Ys * ss * ss / Ms
    }

    function Fs(ss, Ms, qs, as, Ys) {
      const bs = Ps.n;
      return zs(ss[bs], ss[bs + 1], ss[bs + 2], ss[bs + 3], ss[bs + 4], ss[bs + 5], Ms, qs, as, Ys)
    }

    function zs(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
      return (bs <= ss - Fs ? 0 : 1) | (bs >= Ms + Fs ? 0 : 2) | (gs <= qs - Fs ? 0 : 4) | (gs >= Ps + Fs ? 0 : 8) | (vs <= as - Fs ? 0 : 16) | (vs >= Ys + Fs ? 0 : 32)
    }
    const Xs = (() => {
        const ss = [];
        for (let Ms = 0; Ms < Ps.r.length; Ms++) {
          let qs = 0;
          for (let as = Ms + 1; as <= Ps.r.length; as++) {
            const Ys = 1 << Ps.r[as - 1];
            if (qs & Ys) break;
            qs |= Ys, ss.push({
              start: Ms,
              end: as,
              Ea: qs
            })
          }
        }
        return ss
      })(),
      ds = [];

    function os(ss, Ms) {
      const qs = Ps.h[Ms];
      return ss[qs + 1] - ss[qs]
    }

    function Bs(ss, Ms, qs) {
      let as = 0;
      for (let bs = 0; bs < Ps.k; bs++) os(ss, bs) > 0 && (as |= 1 << bs);
      if (0 === (Ms &= as)) return 0;
      if (Ms === as) return qs[0] = 0, qs[1] = ss[Ps.f], 1;
      let Ys = null,
        gs = 1 / 0;
      for (const Fs of function(ss) {
          let Ms = ds[ss];
          if (Ms) return Ms;
          const qs = new Map,
            Ps = (ss, Ms) => {
              const Ps = 4 * ss + Ms.length / 2;
              qs.has(Ps) || qs.set(Ps, {
                Ea: ss,
                windows: Ms
              })
            };
          for (const Ys of Xs)
            if ((Ys.Ea & ss) === ss && Ps(Ys.Ea, [Ys.start, Ys.end]), 0 !== (Ys.Ea & ss))
              for (const Ms of Xs) Ms.start < Ys.end || 0 !== (Ys.Ea & Ms.Ea) || 0 === (Ms.Ea & ss) || ((Ys.Ea | Ms.Ea) & ss) !== ss || Ps(Ys.Ea | Ms.Ea, [Ys.start, Ys.end, Ms.start, Ms.end]);
          const as = [...qs.values()];
          return Ms = as.filter((ss => !as.some((Ms => Ms !== ss && (Ms.Ea & ss.Ea) === Ms.Ea && Ms.windows.length <= ss.windows.length)))), ds[ss] = Ms, Ms
        }(Ms)) {
        let qs = (Fs.windows.length / 2 - 1) * bs;
        const vs = Fs.Ea & ~Ms & as;
        for (let Ms = 0; Ms < Ps.k; Ms++) vs & 1 << Ms && (qs += os(ss, Ms));
        qs < gs && (Ys = Fs, gs = qs)
      }
      const vs = Ys.windows;
      for (let Ps = 0; Ps < vs.length; Ps += 2) {
        const Ms = ss[vs[Ps]];
        qs[Ps] = Ms, qs[Ps + 1] = ss[vs[Ps + 1]] - Ms
      }
      return vs.length / 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);