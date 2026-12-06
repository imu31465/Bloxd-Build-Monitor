export const id = 296;
export const ids = [296];
export const modules = {
  44593: (ss, Cs, ts) => {
    ts.d(Cs, {
      noaDevTools: () => xs
    });
    var ks = ts(40514),
      os = ts(40500),
      Es = ts(2808),
      Ps = ts(2083),
      Os = ts(44378);

    function zs(ss) {
      const {
        CD: Cs
      } = ss, ts = Cs.engine, ks = {
        width: ts.getRenderWidth(),
        height: ts.getRenderHeight()
      };
      return {
        canvas: ts.getRenderingCanvas(),
        maxTextureSize: ts.getCaps().maxTextureSize,
        Nx: () => !ss.tD,
        resize: (ss, Cs) => {
          ts.setSize(ss, Cs)
        },
        restoreSize: () => {
          ts.setSize(ks.width, ks.height), Cs.resize()
        },
        onFrameDrawn: ts => {
          const ks = () => {
            Cs.YB && ts()
          };
          return ss.on("afterRender", ks), () => {
            ss.off("afterRender", ks)
          }
        }
      }
    }
    var hs = ts(36361);

    function ps(ss, Cs) {
      let {
        width: hs,
        height: ps,
        colouring: xs
      } = Cs;
      const Ds = "normals" === xs,
        qs = "depth" === xs;
      return new Promise((Cs => {
        try {
          const fs = (0, Es.e)();
          if (fs.CD.aH) return "screenshot" !== ss || null !== xs ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Cs()) : void(0, Os.h)(zs(fs), hs, ps).finally(Cs);
          const Hs = fs.CD.engine,
            Ts = fs.CD.JY(),
            Ms = hs,
            ws = ps;
          Promise.all([Promise.all([ts.e(315), ts.e(316), ts.e(292)]).then((() => ts(67141))), Promise.all([ts.e(291), ts.e(290), ts.e(315), ts.e(316), ts.e(313), ts.e(317), ts.e(320), ts.e(663), ts.e(297)]).then((() => ts(67145))), Promise.all([ts.e(291), ts.e(290), ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(325), ts.e(299)]).then((() => ts(67151))), ts.e(704).then((() => ts(67158))), Promise.all([ts.e(290), ts.e(286)]).then((() => ts(40163))), ts.e(314).then((() => ts(67160))), ts.e(295).then((() => ts(67169)))]).then((Es => {
            const {
              CreateScreenshotUsingRenderTarget: Os
            } = Es[1], {
              ShaderMaterial: zs
            } = Es[2], {
              ShaderLanguage: hs
            } = Es[3], {
              pH: ps
            } = Es[4], {
              registerDevtoolsShader: xs
            } = Es[6], fs = hs.GLSL, Xs = new Map, As = Ts.meshes.filter((ss => ss.material));
            let Ss = !1,
              us = null;

            function ns() {
              var ss;
              Ss && (Ss = !1, (0, ks.e)(Ts.meshes, !1)), null === (ss = us) || void 0 === ss || ss(), us = null, As.forEach((ss => {
                const Cs = Xs.get(ss);
                Cs && (ss.material = Cs)
              }))
            }
            if (Ds) {
              const ss = [],
                Cs = [];
              As.forEach((ts => {
                const ks = ts.name.toLowerCase(),
                  os = ts.P_().boundingBox.center,
                  Es = Ts.activeCamera.position.subtract(os).length();
                ks.includes("sky") || ks.includes("background") || ks.includes("environment") || Es > 1e3 ? Cs.push(ts) : ss.push(ts)
              })), xs("devtoolsNormal", fs);
              const ts = new zs("normalMaterial", Ts, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: fs
              });
              xs("devtoolsWhite", fs);
              const ks = new zs("whiteMaterial", Ts, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: fs
              });
              ss.forEach((ss => {
                Xs.set(ss, ss.material), ss.material = ts
              })), Cs.forEach((ss => {
                Xs.set(ss, ss.material), ss.material = ks
              }))
            } else if (qs) {
              xs("devtoolsDepth", fs);
              const ss = Ts.activeCamera.position;
              let Cs = 0,
                ts = 1 / 0;
              As.forEach((ks => {
                const os = ks.name.toLowerCase();
                if (os.includes("sky") || os.includes("background") || os.includes("environment")) return;
                const Es = ks.P_().boundingBox.center,
                  Ps = ps.TransformCoordinates(Es, ks.getWorldMatrix()),
                  Os = ss.subtract(Ps).length();
                Os > 1e3 || (Cs = Math.max(Cs, Os), ts = Math.min(ts, Os))
              }));
              const ks = Cs - ts;
              Cs += .1 * ks, ts = Math.max(0, ts - .1 * ks), console.log(`Depth range: min=${ts.toFixed(2)}, max=${Cs.toFixed(2)}, range=${ks.toFixed(2)}`), ks < 1 && (Cs = ts + 10);
              const os = new zs("depthMaterial", Ts, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: fs
              });
              os.setVector3("cameraPosition", ss), os.setFloat("maxDepth", Cs), os.setFloat("minDepth", ts), As.forEach((ss => {
                Xs.set(ss, ss.material), ss.material = os
              }))
            }
            if ((0, ks.e)(Ts.meshes, !0), Ss = !0, "glb" === ss && (us = (0, os.b)(Ts.meshes)), "screenshot" === ss) {
              let ss = `bloxd-screenshot-${Ms}x${ws}-${Date.now()}.png`;
              Ds ? ss = `bloxd-screenshot-normals-${Ms}x${ws}-${Date.now()}.png` : qs && (ss = `bloxd-screenshot-depth-${Ms}x${ws}-${Date.now()}.png`), Os(Hs, Ts.activeCamera, {
                width: Ms,
                height: ws
              }, (function(ts) {
                ns(), fetch(ts).then((function(ss) {
                  return ss.blob()
                })).then((function(ts) {
                  (0, Ps.downloadBlob)(ts, ss), Cs()
                })).catch((function(ss) {
                  console.error("Error processing screenshot:", ss), Cs()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), ns(), Cs()
              }))
            } else {
              let ss = "fT";
              Ds ? ss = "scene-normals" : qs && (ss = "scene-depth"), Ds || qs ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: ss
                  } = await Promise.all([ts.e(291), ts.e(290), ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(322), ts.e(298)]).then((() => ts(43819))), {
                    Color3: Cs
                  } = await Promise.all([ts.e(291), ts.e(294)]).then((() => ts(40275))), ks = [], os = [];
                  if (As.forEach((ss => {
                      const Cs = ss.name.toLowerCase(),
                        ts = ss.P_().boundingBox.center,
                        Es = Ts.activeCamera.position.subtract(ts).length();
                      Cs.includes("sky") || Cs.includes("background") || Cs.includes("environment") || Es > 1e3 ? os.push(ss) : ks.push(ss)
                    })), Ds) ks.forEach(((ts, ks) => {
                    const os = ts.getVerticesData("normal");
                    if (os) {
                      const Es = [];
                      for (let ss = 0; ss < os.length; ss += 3) {
                        const Cs = Math.abs(os[ss]),
                          ts = Math.abs(os[ss + 1]),
                          ks = Math.abs(os[ss + 2]);
                        Es.push(Cs, ts, ks, 1)
                      }
                      ts.setVerticesData("color", Es);
                      const Ps = new ss(`vertexColorMat_${ks}`, Ts);
                      Ps.disableLighting = !0, Ps.emissiveColor = new Cs(1, 1, 1), Ps.specularColor = new Cs(0, 0, 0), ts.material = Ps
                    }
                  })), os.forEach(((ts, ks) => {
                    const os = ts.getVerticesData("position");
                    if (os) {
                      const Es = [],
                        Ps = os.length / 3;
                      for (let ss = 0; ss < Ps; ss++) Es.push(1, 1, 1, 1);
                      ts.setVerticesData("color", Es);
                      const Os = new ss(`whiteMat_${ks}`, Ts);
                      Os.disableLighting = !0, Os.emissiveColor = new Cs(1, 1, 1), Os.specularColor = new Cs(0, 0, 0), ts.material = Os
                    }
                  }));
                  else if (qs) {
                    const ts = Ts.activeCamera.position;
                    let os = 0,
                      Es = 1 / 0;
                    ks.forEach((ss => {
                      const Cs = ss.P_().boundingBox.center,
                        ks = ps.TransformCoordinates(Cs, ss.getWorldMatrix()),
                        Ps = ts.subtract(ks).length();
                      os = Math.max(os, Ps), Es = Math.min(Es, Ps)
                    }));
                    const Ps = os - Es;
                    os += .1 * Ps, Es = Math.max(0, Es - .1 * Ps), Ps < 1 && (os = Es + 10), As.forEach(((ks, Ps) => {
                      const Os = ks.name.toLowerCase(),
                        zs = ks.P_().boundingBox.center,
                        hs = ps.TransformCoordinates(zs, ks.getWorldMatrix()),
                        xs = ts.subtract(hs).length();
                      if (!(Os.includes("sky") || Os.includes("background") || Os.includes("environment") || xs > 1e3)) {
                        const ts = 1 - Math.min(Math.max((xs - Es) / (os - Es), 0), 1),
                          Os = new ss(`depthMat_${Ps}`, Ts);
                        Os.diffuseColor = new Cs(ts, ts, ts), Os.specularColor = new Cs(0, 0, 0), ks.material = Os
                      }
                    }))
                  }
                })().then((() => Promise.all([ts.e(291), ts.e(290), ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(663), ts.e(303), ts.e(324), ts.e(289)]).then((() => ts(67174))))).then((Cs => Cs.GLTF2Export.GLBAsync(Ts, ss))).then((ss => {
                  ns(), ss.downloadFiles(), Cs()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), ns(), Cs()
                }))
              }), 100) : Promise.all([ts.e(291), ts.e(290), ts.e(315), ts.e(316), ts.e(313), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(325), ts.e(340), ts.e(663), ts.e(303), ts.e(324), ts.e(289)]).then((() => ts(67174))).then((ts => {
                ts.GLTF2Export.GLBAsync(Ts, ss).then((ss => {
                  ns(), ss.downloadFiles(), Cs()
                })).catch((ss => {
                  console.error("Error exporting GLB:", ss), ns(), Cs()
                }))
              })).catch((ss => {
                console.error("Error importing serializers:", ss), ns(), Cs()
              }))
            }
          })).catch((ss => {
            console.error("Error downloading the scene:", ss), Cs()
          }))
        } catch (fs) {
          console.error("Error taking screenshot:", fs), Cs()
        }
      }))
    }
    const xs = new class {
      constructor() {
        this.tools = hs.ALL_DEV_TOOLS
      }
      downloadScene(ss, Cs) {
        return ps(ss, Cs)
      }
      async setAmbientLightIntensity(ss) {
        const {
          Color3: Cs
        } = await Promise.all([ts.e(291), ts.e(294)]).then((() => ts(40275)));
        (0, Es.e)().CD.JY().ambientColor = Cs.FromArray([ss, ss, ss])
      }
      capturePhoto(ss, Cs, ts) {
        return function(ss, Cs, ts, ks) {
          return (0, Os.e)(zs(ss), Cs, ts, ks)
        }((0, Es.e)(), ss, Cs, ts)
      }
      snapshotNextFrame() {
        return (0, Os.k)(zs((0, Es.e)()))
      }
    }
  },
  44378: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      h: () => hs,
      k: () => zs
    });
    var ks = ts(2097);
    const os = 33177600,
      Es = 3e4;
    let Ps = !1;

    function Os(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Os = 1,
        type: zs = "image/png",
        quality: hs
      } = ks;
      return ss.Nx() ? Ps ? Promise.reject(new Error("A screenshot is already being taken")) : (Ps = !0, new Promise(((ks, ps) => {
        let xs, Ds = 2,
          qs = null;
        const fs = () => {
          var Cs;
          Ps = !1, null === (Cs = qs) || void 0 === Cs || Cs(), clearTimeout(xs);
          try {
            ss.restoreSize()
          } catch (ts) {
            console.error("A screenshot couldn't size the canvas back", ts)
          }
        };
        xs = setTimeout((() => {
          fs(), ps(new Error("No frame was drawn to capture"))
        }), Es);
        try {
          const ks = function(ss, Cs, ts) {
            const ks = Math.max(1, ss),
              Es = Math.max(1, Cs),
              Ps = Math.min(1, ts / Math.max(ks, Es), Math.sqrt(os / (ks * Es)));
            return {
              width: Math.max(1, Math.floor(ks * Ps)),
              height: Math.max(1, Math.floor(Es * Ps))
            }
          }(Cs, ts, ss.maxTextureSize);
          ss.resize(ks.width, ks.height, Os * ks.width / Math.max(1, Cs))
        } catch (Hs) {
          return fs(), void ps(Hs)
        }
        qs = ss.onFrameDrawn((() => {
          if (Ds--, Ds > 0) return;
          const {
            canvas: Cs
          } = ss, ts = {
            width: Cs.width,
            height: Cs.height
          };
          try {
            "toBlob" in Cs ? Cs.toBlob((ss => {
              ss ? ks({
                blob: ss,
                ...ts
              }) : ps(new Error("The canvas gave no image"))
            }), zs, hs) : Cs.convertToBlob({
              type: zs,
              quality: hs
            }).then((ss => {
              ks({
                blob: ss,
                ...ts
              })
            }), ps)
          } catch (Hs) {
            ps(Hs)
          } finally {
            fs()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function zs(ss) {
      return ss.Nx() ? new Promise(((Cs, ts) => {
        let ks;
        const os = ss.onFrameDrawn((() => {
          os(), clearTimeout(ks), createImageBitmap(ss.canvas).then(Cs, ts)
        }));
        ks = setTimeout((() => {
          os(), ts(new Error("No frame was drawn to take"))
        }), Es)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function hs(ss, Cs, ts) {
      try {
        const os = await Os(ss, Cs, ts);
        (0, ks.c)(os.blob, `bloxd-screenshot-${os.width}x${os.height}-${Date.now()}.png`)
      } catch (os) {
        console.error("Error taking screenshot:", os)
      }
    }
  },
  40514: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      e: () => Os,
      f: () => Ps
    });
    var ks = ts(40506),
      os = ts(40519);
    let Es = 0;

    function Ps(ss, Cs) {
      const ts = ss;
      ts._noaFaceGroups = null !== Cs && void 0 !== Cs ? Cs : null, ts._noaFaceEpoch = -1, ts._noaFaceMask = -1, ts._noaFaceCount = -1, ts._noaFaceMaterial = null;
      const ks = ss.sK;
      ks && 1 === ks.length && (ks[0].indexStart = 0, ks[0].indexCount = ss.getTotalIndices())
    }

    function Os(ss, Cs) {
      if (Cs) {
        Es++;
        for (const Cs of ss) {
          const ss = Cs._noaFaceGroups;
          ss && Ps(Cs, ss)
        }
      } else Es = Math.max(0, Es - 1)
    }

    function zs(ss, Cs, ts) {
      let os = -1,
        Es = 0;
      for (let Ps = 0; Ps < ks.d; Ps++) {
        const ts = ss[Ps],
          Os = ss[Ps + 1];
        Os > ts && Cs & 1 << ks.b[Ps] && (os < 0 && (os = ts), Es = Os)
      }
      return os < 0 ? (ts[0] = 0, ts[1] = 0, 0) : (ts[0] = os, ts[1] = Es - os, Es - os)
    }
    class hs {
      constructor(ss, Cs) {
        this.Zx = ss, this.engine = Cs, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(ss, Cs) {
        if (!Cs) return;
        const ts = Cs.getProjectionMatrix().m,
          Ps = 0 === Es && 0 === ts[15],
          Os = Cs.globalPosition,
          {
            engine: hs
          } = this,
          ps = Ps ? (0, os.d)(ts, hs.getRenderWidth(), hs.getRenderHeight()) : 0;
        Os.x === this.eyeX && Os.y === this.eyeY && Os.z === this.eyeZ && ps === this.focalPx && Ps === this.culling || (this.epoch++, this.eyeX = Os.x, this.eyeY = Os.y, this.eyeZ = Os.z, this.focalPx = ps, this.culling = Ps);
        const {
          epoch: xs,
          range: Ds
        } = this, qs = this.Zx / 2, fs = qs * Math.sqrt(3), Hs = ss.data, Ts = ss.length;
        let Ms = 0;
        for (let Es = 0; Es < Ts; Es++) {
          const ss = Hs[Es],
            Cs = ss._noaFaceGroups;
          if (Cs && (ss._noaFaceEpoch !== xs || ss._noaFaceMaterial !== ss.material)) {
            ss._noaFaceEpoch = xs, ss._noaFaceMaterial = ss.material;
            const ts = ss.sK,
              Es = ts && 1 === ts.length ? ts[0] : null;
            let hs = -1;
            if (Ps && Es && (0, ks.l)(ss.material)) {
              const ts = ss.position,
                ks = Os.x - ts.x,
                Es = Os.y - ts.y,
                Ps = Os.z - ts.z,
                zs = ks - qs,
                xs = Es - qs,
                Ds = Ps - qs,
                Hs = Math.sqrt(zs * zs + xs * xs + Ds * Ds) + fs;
              hs = (0, os.k)(Cs, ks, Es, Ps, (0, os.e)(Hs, ps))
            }
            if (Es && hs !== ss._noaFaceMask) {
              ss._noaFaceMask = hs;
              let ts = 0,
                os = Cs[ks.d]; - 1 !== hs && (os = zs(Cs, hs, Ds), ts = Ds[0]), ss._noaFaceCount = os, Es.indexStart = 6 * ts, Es.indexCount = 6 * os, Es.setBoundingInfo(ss.P_())
            }
          }
          Cs && 0 === ss._noaFaceCount || (Hs[Ms++] = ss)
        }
        ss.length = Ms
      }
    }
  },
  40500: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      e: () => Os
    });
    const ks = new WeakSet;
    let os = 0;
    const Es = new Set;

    function Ps(ss, Cs) {
      ss._data = Cs
    }

    function Os(ss) {
      var Cs, ts;
      (null !== (Cs = null === (ts = ss.getBuffer()) || void 0 === ts ? void 0 : ts.capacity) && void 0 !== Cs ? Cs : 0) > 0 && (ks.add(ss), 0 === os ? Ps(ss, null) : Es.add(ss))
    }

    function zs(ss) {
      os++;
      for (const ts of function(ss) {
          const Cs = new Set;
          for (const os of ss) {
            const ss = os.geometry;
            for (const os of Object.values(null !== (ts = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== ts ? ts : {})) {
              var ts;
              const ss = os.getWrapperBuffer();
              ks.has(ss) && Cs.add(ss)
            }
          }
          return Cs
        }(ss)) ts.getData() || hs(ts), Es.add(ts);
      let Cs = !0;
      return () => {
        if (Cs && (Cs = !1, os--, 0 === os)) {
          for (const ss of Es) Ps(ss, null);
          Es.clear()
        }
      }
    }

    function hs(ss) {
      const Cs = ss.getBuffer();
      if (!Cs || !(Cs.capacity > 0)) return;
      const ts = ss._engine,
        ks = new Uint8Array(Cs.capacity);
      ts.bindArrayBuffer(Cs), ts._gl.getBufferSubData(ts._gl.ARRAY_BUFFER, 0, ks), ts._resetVertexBufferBinding(), Ps(ss, ks)
    }
  },
  40506: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      d: () => Es,
      e: () => zs,
      g: () => ks,
      j: () => Os,
      k: () => os,
      l: () => hs
    });
    const ks = 6,
      os = [0, 2, 4, 1, 3, 5, 0, 2],
      Es = 6,
      Ps = [1, 0, 3, 2, 5, 4];
    for (let ps = Es; ps < os.length; ps++)
      if (os[ps] !== os[ps - Es]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Os = os.length + 1,
      zs = (() => {
        const ss = [];
        for (let Cs = 0; Cs < Es; Cs++) ss[os[Cs]] = Cs;
        return ss
      })();

    function hs(ss) {
      return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
    }
  },
  40519: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      g: () => ps,
      k: () => hs,
      n: () => fs
    });
    var ks = ts(40506);
    const os = 1 / 16,
      Es = 1 / 64,
      Ps = 2048;
    ks.g;

    function Os(ss, Cs, ts) {
      return Math.min(Math.abs(ss[0] * Cs), Math.abs(ss[5] * ts)) / 2
    }

    function zs(ss, Cs) {
      return os + Es * ss * ss / Cs
    }

    function hs(ss, Cs, ts, os, Es) {
      const Ps = ks.j;
      return ps(ss[Ps], ss[Ps + 1], ss[Ps + 2], ss[Ps + 3], ss[Ps + 4], ss[Ps + 5], Cs, ts, os, Es)
    }

    function ps(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
      return (Ps <= ss - hs ? 0 : 1) | (Ps >= Cs + hs ? 0 : 2) | (Os <= ts - hs ? 0 : 4) | (Os >= ks + hs ? 0 : 8) | (zs <= os - hs ? 0 : 16) | (zs >= Es + hs ? 0 : 32)
    }
    const xs = (() => {
        const ss = [];
        for (let Cs = 0; Cs < ks.k.length; Cs++) {
          let ts = 0;
          for (let os = Cs + 1; os <= ks.k.length; os++) {
            const Es = 1 << ks.k[os - 1];
            if (ts & Es) break;
            ts |= Es, ss.push({
              start: Cs,
              end: os,
              Jo: ts
            })
          }
        }
        return ss
      })(),
      Ds = [];

    function qs(ss, Cs) {
      const ts = ks.e[Cs];
      return ss[ts + 1] - ss[ts]
    }

    function fs(ss, Cs, ts) {
      let os = 0;
      for (let Ps = 0; Ps < ks.g; Ps++) qs(ss, Ps) > 0 && (os |= 1 << Ps);
      if (0 === (Cs &= os)) return 0;
      if (Cs === os) return ts[0] = 0, ts[1] = ss[ks.d], 1;
      let Es = null,
        Os = 1 / 0;
      for (const hs of function(ss) {
          let Cs = Ds[ss];
          if (Cs) return Cs;
          const ts = new Map,
            ks = (ss, Cs) => {
              const ks = 4 * ss + Cs.length / 2;
              ts.has(ks) || ts.set(ks, {
                Jo: ss,
                windows: Cs
              })
            };
          for (const Es of xs)
            if ((Es.Jo & ss) === ss && ks(Es.Jo, [Es.start, Es.end]), 0 !== (Es.Jo & ss))
              for (const Cs of xs) Cs.start < Es.end || 0 !== (Es.Jo & Cs.Jo) || 0 === (Cs.Jo & ss) || ((Es.Jo | Cs.Jo) & ss) !== ss || ks(Es.Jo | Cs.Jo, [Es.start, Es.end, Cs.start, Cs.end]);
          const os = [...ts.values()];
          return Cs = os.filter((ss => !os.some((Cs => Cs !== ss && (Cs.Jo & ss.Jo) === Cs.Jo && Cs.windows.length <= ss.windows.length)))), Ds[ss] = Cs, Cs
        }(Cs)) {
        let ts = (hs.windows.length / 2 - 1) * Ps;
        const zs = hs.Jo & ~Cs & os;
        for (let Cs = 0; Cs < ks.g; Cs++) zs & 1 << Cs && (ts += qs(ss, Cs));
        ts < Os && (Es = hs, Os = ts)
      }
      const zs = Es.windows;
      for (let ks = 0; ks < zs.length; ks += 2) {
        const Cs = ss[zs[ks]];
        ts[ks] = Cs, ts[ks + 1] = ss[zs[ks + 1]] - Cs
      }
      return zs.length / 2
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);