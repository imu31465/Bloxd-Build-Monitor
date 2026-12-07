export const id = 303;
export const ids = [303];
export const modules = {
  45126: (xx, px, gx) => {
    gx.d(px, {
      noaDevTools: () => sx
    });
    var Zx = gx(41069),
      Px = gx(41047),
      Ux = gx(3009),
      bx = gx(2157),
      Fx = gx(44910);

    function fx(xx) {
      const {
        Ts: px
      } = xx, gx = px.engine, Zx = {
        width: gx.getRenderWidth(),
        height: gx.getRenderHeight()
      };
      return {
        canvas: gx.getRenderingCanvas(),
        maxTextureSize: gx.getCaps().maxTextureSize,
        qs: () => !xx.Cs,
        resize: (xx, px) => {
          gx.setSize(xx, px)
        },
        restoreSize: () => {
          gx.setSize(Zx.width, Zx.height), px.resize()
        },
        onFrameDrawn: gx => {
          const Zx = () => {
            px.WH && gx()
          };
          return xx.on("afterRender", Zx), () => {
            xx.off("afterRender", Zx)
          }
        }
      }
    }
    var zx = gx(36796);

    function kx(xx, px) {
      let {
        width: zx,
        height: kx,
        colouring: sx
      } = px;
      const ax = "normals" === sx,
        wx = "depth" === sx;
      return new Promise((px => {
        try {
          const Nx = (0, Ux.g)();
          if (Nx.Ts.al) return "screenshot" !== xx || null !== sx ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void px()) : void(0, Fx.h)(fx(Nx), zx, kx).finally(px);
          const lx = Nx.Ts.engine,
            Ix = Nx.Ts.pG(),
            cx = zx,
            vx = kx;
          Promise.all([Promise.all([gx.e(322), gx.e(323), gx.e(299)]).then((() => gx(67602))), Promise.all([gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(320), gx.e(324), gx.e(327), gx.e(671), gx.e(304)]).then((() => gx(67610))), Promise.all([gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(332), gx.e(306)]).then((() => gx(67616))), gx.e(712).then((() => gx(67618))), Promise.all([gx.e(297), gx.e(293)]).then((() => gx(40660))), gx.e(321).then((() => gx(67621))), gx.e(302).then((() => gx(67623)))]).then((Ux => {
            const {
              CreateScreenshotUsingRenderTarget: Fx
            } = Ux[1], {
              ShaderMaterial: fx
            } = Ux[2], {
              ShaderLanguage: zx
            } = Ux[3], {
              rN: kx
            } = Ux[4], {
              registerDevtoolsShader: sx
            } = Ux[6], Nx = zx.GLSL, dx = new Map, Yx = Ix.meshes.filter((xx => xx.material));
            let qx = !1,
              hx = null;

            function nx() {
              var xx;
              qx && (qx = !1, (0, Zx.c)(Ix.meshes, !1)), null === (xx = hx) || void 0 === xx || xx(), hx = null, Yx.forEach((xx => {
                const px = dx.get(xx);
                px && (xx.material = px)
              }))
            }
            if (ax) {
              const xx = [],
                px = [];
              Yx.forEach((gx => {
                const Zx = gx.name.toLowerCase(),
                  Px = gx.Wm().boundingBox.center,
                  Ux = Ix.activeCamera.position.subtract(Px).length();
                Zx.includes("sky") || Zx.includes("background") || Zx.includes("environment") || Ux > 1e3 ? px.push(gx) : xx.push(gx)
              })), sx("devtoolsNormal", Nx);
              const gx = new fx("normalMaterial", Ix, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Nx
              });
              sx("devtoolsWhite", Nx);
              const Zx = new fx("whiteMaterial", Ix, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Nx
              });
              xx.forEach((xx => {
                dx.set(xx, xx.material), xx.material = gx
              })), px.forEach((xx => {
                dx.set(xx, xx.material), xx.material = Zx
              }))
            } else if (wx) {
              sx("devtoolsDepth", Nx);
              const xx = Ix.activeCamera.position;
              let px = 0,
                gx = 1 / 0;
              Yx.forEach((Zx => {
                const Px = Zx.name.toLowerCase();
                if (Px.includes("sky") || Px.includes("background") || Px.includes("environment")) return;
                const Ux = Zx.Wm().boundingBox.center,
                  bx = kx.TransformCoordinates(Ux, Zx.getWorldMatrix()),
                  Fx = xx.subtract(bx).length();
                Fx > 1e3 || (px = Math.max(px, Fx), gx = Math.min(gx, Fx))
              }));
              const Zx = px - gx;
              px += .1 * Zx, gx = Math.max(0, gx - .1 * Zx), console.log(`Depth range: min=${gx.toFixed(2)}, max=${px.toFixed(2)}, range=${Zx.toFixed(2)}`), Zx < 1 && (px = gx + 10);
              const Px = new fx("depthMaterial", Ix, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Nx
              });
              Px.setVector3("cameraPosition", xx), Px.setFloat("maxDepth", px), Px.setFloat("minDepth", gx), Yx.forEach((xx => {
                dx.set(xx, xx.material), xx.material = Px
              }))
            }
            if ((0, Zx.c)(Ix.meshes, !0), qx = !0, "glb" === xx && (hx = (0, Px.d)(Ix.meshes)), "screenshot" === xx) {
              let xx = `bloxd-screenshot-${cx}x${vx}-${Date.now()}.png`;
              ax ? xx = `bloxd-screenshot-normals-${cx}x${vx}-${Date.now()}.png` : wx && (xx = `bloxd-screenshot-depth-${cx}x${vx}-${Date.now()}.png`), Fx(lx, Ix.activeCamera, {
                width: cx,
                height: vx
              }, (function(gx) {
                nx(), fetch(gx).then((function(xx) {
                  return xx.blob()
                })).then((function(gx) {
                  (0, bx.downloadBlob)(gx, xx), px()
                })).catch((function(xx) {
                  console.error("Error processing screenshot:", xx), px()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), nx(), px()
              }))
            } else {
              let xx = "Rl";
              ax ? xx = "scene-normals" : wx && (xx = "scene-depth"), ax || wx ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: xx
                  } = await Promise.all([gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(329), gx.e(305)]).then((() => gx(44367))), {
                    Color3: px
                  } = await Promise.all([gx.e(298), gx.e(301)]).then((() => gx(40777))), Zx = [], Px = [];
                  if (Yx.forEach((xx => {
                      const px = xx.name.toLowerCase(),
                        gx = xx.Wm().boundingBox.center,
                        Ux = Ix.activeCamera.position.subtract(gx).length();
                      px.includes("sky") || px.includes("background") || px.includes("environment") || Ux > 1e3 ? Px.push(xx) : Zx.push(xx)
                    })), ax) Zx.forEach(((gx, Zx) => {
                    const Px = gx.getVerticesData("normal");
                    if (Px) {
                      const Ux = [];
                      for (let xx = 0; xx < Px.length; xx += 3) {
                        const px = Math.abs(Px[xx]),
                          gx = Math.abs(Px[xx + 1]),
                          Zx = Math.abs(Px[xx + 2]);
                        Ux.push(px, gx, Zx, 1)
                      }
                      gx.setVerticesData("color", Ux);
                      const bx = new xx(`vertexColorMat_${Zx}`, Ix);
                      bx.disableLighting = !0, bx.emissiveColor = new px(1, 1, 1), bx.specularColor = new px(0, 0, 0), gx.material = bx
                    }
                  })), Px.forEach(((gx, Zx) => {
                    const Px = gx.getVerticesData("position");
                    if (Px) {
                      const Ux = [],
                        bx = Px.length / 3;
                      for (let xx = 0; xx < bx; xx++) Ux.push(1, 1, 1, 1);
                      gx.setVerticesData("color", Ux);
                      const Fx = new xx(`whiteMat_${Zx}`, Ix);
                      Fx.disableLighting = !0, Fx.emissiveColor = new px(1, 1, 1), Fx.specularColor = new px(0, 0, 0), gx.material = Fx
                    }
                  }));
                  else if (wx) {
                    const gx = Ix.activeCamera.position;
                    let Px = 0,
                      Ux = 1 / 0;
                    Zx.forEach((xx => {
                      const px = xx.Wm().boundingBox.center,
                        Zx = kx.TransformCoordinates(px, xx.getWorldMatrix()),
                        bx = gx.subtract(Zx).length();
                      Px = Math.max(Px, bx), Ux = Math.min(Ux, bx)
                    }));
                    const bx = Px - Ux;
                    Px += .1 * bx, Ux = Math.max(0, Ux - .1 * bx), bx < 1 && (Px = Ux + 10), Yx.forEach(((Zx, bx) => {
                      const Fx = Zx.name.toLowerCase(),
                        fx = Zx.Wm().boundingBox.center,
                        zx = kx.TransformCoordinates(fx, Zx.getWorldMatrix()),
                        sx = gx.subtract(zx).length();
                      if (!(Fx.includes("sky") || Fx.includes("background") || Fx.includes("environment") || sx > 1e3)) {
                        const gx = 1 - Math.min(Math.max((sx - Ux) / (Px - Ux), 0), 1),
                          Fx = new xx(`depthMat_${bx}`, Ix);
                        Fx.diffuseColor = new px(gx, gx, gx), Fx.specularColor = new px(0, 0, 0), Zx.material = Fx
                      }
                    }))
                  }
                })().then((() => Promise.all([gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(671), gx.e(311), gx.e(331), gx.e(296)]).then((() => gx(67630))))).then((px => px.GLTF2Export.GLBAsync(Ix, xx))).then((xx => {
                  nx(), xx.downloadFiles(), px()
                })).catch((xx => {
                  console.error("Error exporting GLB:", xx), nx(), px()
                }))
              }), 100) : Promise.all([gx.e(298), gx.e(297), gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(671), gx.e(311), gx.e(331), gx.e(296)]).then((() => gx(67630))).then((gx => {
                gx.GLTF2Export.GLBAsync(Ix, xx).then((xx => {
                  nx(), xx.downloadFiles(), px()
                })).catch((xx => {
                  console.error("Error exporting GLB:", xx), nx(), px()
                }))
              })).catch((xx => {
                console.error("Error importing serializers:", xx), nx(), px()
              }))
            }
          })).catch((xx => {
            console.error("Error downloading the scene:", xx), px()
          }))
        } catch (Nx) {
          console.error("Error taking screenshot:", Nx), px()
        }
      }))
    }
    const sx = new class {
      constructor() {
        this.tools = zx.ALL_DEV_TOOLS
      }
      downloadScene(xx, px) {
        return kx(xx, px)
      }
      async setAmbientLightIntensity(xx) {
        const {
          Color3: px
        } = await Promise.all([gx.e(298), gx.e(301)]).then((() => gx(40777)));
        (0, Ux.g)().Ts.pG().ambientColor = px.FromArray([xx, xx, xx])
      }
      capturePhoto(xx, px, gx) {
        return function(xx, px, gx, Zx) {
          return (0, Fx.d)(fx(xx), px, gx, Zx)
        }((0, Ux.g)(), xx, px, gx)
      }
      snapshotNextFrame() {
        return (0, Fx.l)(fx((0, Ux.g)()))
      }
    }
  },
  44910: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      h: () => zx,
      l: () => fx
    });
    var Zx = gx(2176);
    const Px = 33177600,
      Ux = 3e4;
    let bx = !1;

    function Fx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: Fx = 1,
        type: fx = "image/png",
        quality: zx
      } = Zx;
      return xx.qs() ? bx ? Promise.reject(new Error("A screenshot is already being taken")) : (bx = !0, new Promise(((Zx, kx) => {
        let sx, ax = 2,
          wx = null;
        const Nx = () => {
          var px;
          bx = !1, null === (px = wx) || void 0 === px || px(), clearTimeout(sx);
          try {
            xx.restoreSize()
          } catch (gx) {
            console.error("A screenshot couldn't size the canvas back", gx)
          }
        };
        sx = setTimeout((() => {
          Nx(), kx(new Error("No frame was drawn to capture"))
        }), Ux);
        try {
          const Zx = function(xx, px, gx) {
            const Zx = Math.max(1, xx),
              Ux = Math.max(1, px),
              bx = Math.min(1, gx / Math.max(Zx, Ux), Math.sqrt(Px / (Zx * Ux)));
            return {
              width: Math.max(1, Math.floor(Zx * bx)),
              height: Math.max(1, Math.floor(Ux * bx))
            }
          }(px, gx, xx.maxTextureSize);
          xx.resize(Zx.width, Zx.height, Fx * Zx.width / Math.max(1, px))
        } catch (lx) {
          return Nx(), void kx(lx)
        }
        wx = xx.onFrameDrawn((() => {
          if (ax--, ax > 0) return;
          const {
            canvas: px
          } = xx, gx = {
            width: px.width,
            height: px.height
          };
          try {
            "toBlob" in px ? px.toBlob((xx => {
              xx ? Zx({
                blob: xx,
                ...gx
              }) : kx(new Error("The canvas gave no image"))
            }), fx, zx) : px.convertToBlob({
              type: fx,
              quality: zx
            }).then((xx => {
              Zx({
                blob: xx,
                ...gx
              })
            }), kx)
          } catch (lx) {
            kx(lx)
          } finally {
            Nx()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function fx(xx) {
      return xx.qs() ? new Promise(((px, gx) => {
        let Zx;
        const Px = xx.onFrameDrawn((() => {
          Px(), clearTimeout(Zx), createImageBitmap(xx.canvas).then(px, gx)
        }));
        Zx = setTimeout((() => {
          Px(), gx(new Error("No frame was drawn to take"))
        }), Ux)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function zx(xx, px, gx) {
      try {
        const Px = await Fx(xx, px, gx);
        (0, Zx.d)(Px.blob, `bloxd-screenshot-${Px.width}x${Px.height}-${Date.now()}.png`)
      } catch (Px) {
        console.error("Error taking screenshot:", Px)
      }
    }
  },
  41069: (xx, px, gx) => {
    gx.d(px, {
      b: () => zx,
      c: () => Fx,
      d: () => bx
    });
    var Zx = gx(41060),
      Px = gx(41076);
    let Ux = 0;

    function bx(xx, px) {
      const gx = xx;
      gx._noaFaceGroups = null !== px && void 0 !== px ? px : null, gx._noaFaceEpoch = -1, gx._noaFaceMask = -1, gx._noaFaceCount = -1, gx._noaFaceMaterial = null;
      const Zx = xx.iH;
      Zx && 1 === Zx.length && (Zx[0].indexStart = 0, Zx[0].indexCount = xx.getTotalIndices())
    }

    function Fx(xx, px) {
      if (px) {
        Ux++;
        for (const px of xx) {
          const xx = px._noaFaceGroups;
          xx && bx(px, xx)
        }
      } else Ux = Math.max(0, Ux - 1)
    }

    function fx(xx, px, gx) {
      let Px = -1,
        Ux = 0;
      for (let bx = 0; bx < Zx.f; bx++) {
        const gx = xx[bx],
          Fx = xx[bx + 1];
        Fx > gx && px & 1 << Zx.d[bx] && (Px < 0 && (Px = gx), Ux = Fx)
      }
      return Px < 0 ? (gx[0] = 0, gx[1] = 0, 0) : (gx[0] = Px, gx[1] = Ux - Px, Ux - Px)
    }
    class zx {
      constructor(xx, px) {
        this.Is = xx, this.engine = px, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(xx, px) {
        if (!px) return;
        const gx = px.getProjectionMatrix().m,
          bx = 0 === Ux && 0 === gx[15],
          Fx = px.globalPosition,
          {
            engine: zx
          } = this,
          kx = bx ? (0, Px.b)(gx, zx.getRenderWidth(), zx.getRenderHeight()) : 0;
        Fx.x === this.eyeX && Fx.y === this.eyeY && Fx.z === this.eyeZ && kx === this.focalPx && bx === this.culling || (this.epoch++, this.eyeX = Fx.x, this.eyeY = Fx.y, this.eyeZ = Fx.z, this.focalPx = kx, this.culling = bx);
        const {
          epoch: sx,
          range: ax
        } = this, wx = this.Is / 2, Nx = wx * Math.sqrt(3), lx = xx.data, Ix = xx.length;
        let cx = 0;
        for (let Ux = 0; Ux < Ix; Ux++) {
          const xx = lx[Ux],
            px = xx._noaFaceGroups;
          if (px && (xx._noaFaceEpoch !== sx || xx._noaFaceMaterial !== xx.material)) {
            xx._noaFaceEpoch = sx, xx._noaFaceMaterial = xx.material;
            const gx = xx.iH,
              Ux = gx && 1 === gx.length ? gx[0] : null;
            let zx = -1;
            if (bx && Ux && (0, Zx.s)(xx.material)) {
              const gx = xx.position,
                Zx = Fx.x - gx.x,
                Ux = Fx.y - gx.y,
                bx = Fx.z - gx.z,
                fx = Zx - wx,
                sx = Ux - wx,
                ax = bx - wx,
                lx = Math.sqrt(fx * fx + sx * sx + ax * ax) + Nx;
              zx = (0, Px.m)(px, Zx, Ux, bx, (0, Px.f)(lx, kx))
            }
            if (Ux && zx !== xx._noaFaceMask) {
              xx._noaFaceMask = zx;
              let gx = 0,
                Px = px[Zx.f]; - 1 !== zx && (Px = fx(px, zx, ax), gx = ax[0]), xx._noaFaceCount = Px, Ux.indexStart = 6 * gx, Ux.indexCount = 6 * Px, Ux.setBoundingInfo(xx.Wm())
            }
          }
          px && 0 === xx._noaFaceCount || (lx[cx++] = xx)
        }
        xx.length = cx
      }
    }
  },
  41047: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      h: () => Fx
    });
    const Zx = new WeakSet;
    let Px = 0;
    const Ux = new Set;

    function bx(xx, px) {
      xx._data = px
    }

    function Fx(xx) {
      var px, gx;
      (null !== (px = null === (gx = xx.getBuffer()) || void 0 === gx ? void 0 : gx.capacity) && void 0 !== px ? px : 0) > 0 && (Zx.add(xx), 0 === Px ? bx(xx, null) : Ux.add(xx))
    }

    function fx(xx) {
      Px++;
      for (const gx of function(xx) {
          const px = new Set;
          for (const Px of xx) {
            const xx = Px.geometry;
            for (const Px of Object.values(null !== (gx = null === xx || void 0 === xx ? void 0 : xx.getVertexBuffers()) && void 0 !== gx ? gx : {})) {
              var gx;
              const xx = Px.getWrapperBuffer();
              Zx.has(xx) && px.add(xx)
            }
          }
          return px
        }(xx)) gx.getData() || zx(gx), Ux.add(gx);
      let px = !0;
      return () => {
        if (px && (px = !1, Px--, 0 === Px)) {
          for (const xx of Ux) bx(xx, null);
          Ux.clear()
        }
      }
    }

    function zx(xx) {
      const px = xx.getBuffer();
      if (!px || !(px.capacity > 0)) return;
      const gx = xx._engine,
        Zx = new Uint8Array(px.capacity);
      gx.bindArrayBuffer(px), gx._gl.getBufferSubData(gx._gl.ARRAY_BUFFER, 0, Zx), gx._resetVertexBufferBinding(), bx(xx, Zx)
    }
  },
  41060: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux,
      h: () => fx,
      l: () => Zx,
      n: () => Fx,
      o: () => Px,
      s: () => zx
    });
    const Zx = 6,
      Px = [0, 2, 4, 1, 3, 5, 0, 2],
      Ux = 6,
      bx = [1, 0, 3, 2, 5, 4];
    for (let kx = Ux; kx < Px.length; kx++)
      if (Px[kx] !== Px[kx - Ux]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const Fx = Px.length + 1,
      fx = (() => {
        const xx = [];
        for (let px = 0; px < Ux; px++) xx[Px[px]] = px;
        return xx
      })();

    function zx(xx) {
      return !!xx && xx.backFaceCulling && (0 === xx.transparencyMode || 1 === xx.transparencyMode)
    }
  },
  41076: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      f: () => fx,
      i: () => kx,
      m: () => zx,
      p: () => Nx
    });
    var Zx = gx(41060);
    const Px = 1 / 16,
      Ux = 1 / 64,
      bx = 2048;
    Zx.l;

    function Fx(xx, px, gx) {
      return Math.min(Math.abs(xx[0] * px), Math.abs(xx[5] * gx)) / 2
    }

    function fx(xx, px) {
      return Px + Ux * xx * xx / px
    }

    function zx(xx, px, gx, Px, Ux) {
      const bx = Zx.n;
      return kx(xx[bx], xx[bx + 1], xx[bx + 2], xx[bx + 3], xx[bx + 4], xx[bx + 5], px, gx, Px, Ux)
    }

    function kx(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx) {
      return (bx <= xx - zx ? 0 : 1) | (bx >= px + zx ? 0 : 2) | (Fx <= gx - zx ? 0 : 4) | (Fx >= Zx + zx ? 0 : 8) | (fx <= Px - zx ? 0 : 16) | (fx >= Ux + zx ? 0 : 32)
    }
    const sx = (() => {
        const xx = [];
        for (let px = 0; px < Zx.o.length; px++) {
          let gx = 0;
          for (let Px = px + 1; Px <= Zx.o.length; Px++) {
            const Ux = 1 << Zx.o[Px - 1];
            if (gx & Ux) break;
            gx |= Ux, xx.push({
              start: px,
              end: Px,
              Gg: gx
            })
          }
        }
        return xx
      })(),
      ax = [];

    function wx(xx, px) {
      const gx = Zx.h[px];
      return xx[gx + 1] - xx[gx]
    }

    function Nx(xx, px, gx) {
      let Px = 0;
      for (let bx = 0; bx < Zx.l; bx++) wx(xx, bx) > 0 && (Px |= 1 << bx);
      if (0 === (px &= Px)) return 0;
      if (px === Px) return gx[0] = 0, gx[1] = xx[Zx.f], 1;
      let Ux = null,
        Fx = 1 / 0;
      for (const zx of function(xx) {
          let px = ax[xx];
          if (px) return px;
          const gx = new Map,
            Zx = (xx, px) => {
              const Zx = 4 * xx + px.length / 2;
              gx.has(Zx) || gx.set(Zx, {
                Gg: xx,
                windows: px
              })
            };
          for (const Ux of sx)
            if ((Ux.Gg & xx) === xx && Zx(Ux.Gg, [Ux.start, Ux.end]), 0 !== (Ux.Gg & xx))
              for (const px of sx) px.start < Ux.end || 0 !== (Ux.Gg & px.Gg) || 0 === (px.Gg & xx) || ((Ux.Gg | px.Gg) & xx) !== xx || Zx(Ux.Gg | px.Gg, [Ux.start, Ux.end, px.start, px.end]);
          const Px = [...gx.values()];
          return px = Px.filter((xx => !Px.some((px => px !== xx && (px.Gg & xx.Gg) === px.Gg && px.windows.length <= xx.windows.length)))), ax[xx] = px, px
        }(px)) {
        let gx = (zx.windows.length / 2 - 1) * bx;
        const fx = zx.Gg & ~px & Px;
        for (let px = 0; px < Zx.l; px++) fx & 1 << px && (gx += wx(xx, px));
        gx < Fx && (Ux = zx, Fx = gx)
      }
      const fx = Ux.windows;
      for (let Zx = 0; Zx < fx.length; Zx += 2) {
        const px = xx[fx[Zx]];
        gx[Zx] = px, gx[Zx + 1] = xx[fx[Zx + 1]] - px
      }
      return fx.length / 2
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);