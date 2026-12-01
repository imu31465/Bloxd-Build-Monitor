export const id = 284;
export const ids = [284];
export const modules = {
  43656: (rr, Lr, tr) => {
    tr.d(Lr, {
      noaDevTools: () => Nr
    });
    var pr = tr(39693),
      sr = tr(39677),
      Kr = tr(2600),
      Cr = tr(1995),
      br = tr(43582);

    function kr(rr) {
      const {
        PN: Lr
      } = rr, tr = Lr.engine, pr = {
        width: tr.getRenderWidth(),
        height: tr.getRenderHeight()
      };
      return {
        canvas: tr.getRenderingCanvas(),
        maxTextureSize: tr.getCaps().maxTextureSize,
        DN: () => !rr.oN,
        resize: (rr, Lr) => {
          tr.setSize(rr, Lr)
        },
        restoreSize: () => {
          tr.setSize(pr.width, pr.height), Lr.resize()
        },
        onFrameDrawn: tr => {
          const pr = () => {
            Lr.JY && tr()
          };
          return rr.on("afterRender", pr), () => {
            rr.off("afterRender", pr)
          }
        }
      }
    }
    var Sr = tr(35808);

    function Rr(rr, Lr) {
      let {
        width: Sr,
        height: Rr,
        colouring: Nr
      } = Lr;
      const yr = "normals" === Nr,
        qr = "depth" === Nr;
      return new Promise((Lr => {
        try {
          const Br = (0, Kr.g)();
          if (Br.PN.ja) return "screenshot" !== rr || null !== Nr ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void Lr()) : void(0, br.f)(kr(Br), Sr, Rr).finally(Lr);
          const ar = Br.PN.engine,
            er = Br.PN.rM(),
            Zr = Sr,
            vr = Rr;
          Promise.all([Promise.all([tr.e(303), tr.e(304), tr.e(280)]).then((() => tr(65488))), Promise.all([tr.e(279), tr.e(278), tr.e(303), tr.e(304), tr.e(301), tr.e(305), tr.e(308), tr.e(645), tr.e(285)]).then((() => tr(65495))), Promise.all([tr.e(279), tr.e(278), tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(313), tr.e(287)]).then((() => tr(65501))), tr.e(686).then((() => tr(65508))), Promise.all([tr.e(278), tr.e(274)]).then((() => tr(39277))), tr.e(302).then((() => tr(65512))), tr.e(283).then((() => tr(65515)))]).then((Kr => {
            const {
              CreateScreenshotUsingRenderTarget: br
            } = Kr[1], {
              ShaderMaterial: kr
            } = Kr[2], {
              ShaderLanguage: Sr
            } = Kr[3], {
              ra: Rr
            } = Kr[4], {
              registerDevtoolsShader: Nr
            } = Kr[6], Br = Sr.GLSL, wr = new Map, xr = er.meshes.filter((rr => rr.material));
            let jr = !1,
              gr = null;

            function cr() {
              var rr;
              jr && (jr = !1, (0, pr.i)(er.meshes, !1)), null === (rr = gr) || void 0 === rr || rr(), gr = null, xr.forEach((rr => {
                const Lr = wr.get(rr);
                Lr && (rr.material = Lr)
              }))
            }
            if (yr) {
              const rr = [],
                Lr = [];
              xr.forEach((tr => {
                const pr = tr.name.toLowerCase(),
                  sr = tr.YG().boundingBox.center,
                  Kr = er.activeCamera.position.subtract(sr).length();
                pr.includes("sky") || pr.includes("background") || pr.includes("environment") || Kr > 1e3 ? Lr.push(tr) : rr.push(tr)
              })), Nr("devtoolsNormal", Br);
              const tr = new kr("normalMaterial", er, "devtoolsNormal", {
                attributes: ["position", "normal"],
                uniforms: ["worldViewProjection", "world"],
                shaderLanguage: Br
              });
              Nr("devtoolsWhite", Br);
              const pr = new kr("whiteMaterial", er, "devtoolsWhite", {
                attributes: ["position"],
                uniforms: ["worldViewProjection"],
                shaderLanguage: Br
              });
              rr.forEach((rr => {
                wr.set(rr, rr.material), rr.material = tr
              })), Lr.forEach((rr => {
                wr.set(rr, rr.material), rr.material = pr
              }))
            } else if (qr) {
              Nr("devtoolsDepth", Br);
              const rr = er.activeCamera.position;
              let Lr = 0,
                tr = 1 / 0;
              xr.forEach((pr => {
                const sr = pr.name.toLowerCase();
                if (sr.includes("sky") || sr.includes("background") || sr.includes("environment")) return;
                const Kr = pr.YG().boundingBox.center,
                  Cr = Rr.TransformCoordinates(Kr, pr.getWorldMatrix()),
                  br = rr.subtract(Cr).length();
                br > 1e3 || (Lr = Math.max(Lr, br), tr = Math.min(tr, br))
              }));
              const pr = Lr - tr;
              Lr += .1 * pr, tr = Math.max(0, tr - .1 * pr), console.log(`Depth range: min=${tr.toFixed(2)}, max=${Lr.toFixed(2)}, range=${pr.toFixed(2)}`), pr < 1 && (Lr = tr + 10);
              const sr = new kr("depthMaterial", er, "devtoolsDepth", {
                attributes: ["position"],
                uniforms: ["worldViewProjection", "world", "cameraPosition", "maxDepth", "minDepth"],
                shaderLanguage: Br
              });
              sr.setVector3("cameraPosition", rr), sr.setFloat("maxDepth", Lr), sr.setFloat("minDepth", tr), xr.forEach((rr => {
                wr.set(rr, rr.material), rr.material = sr
              }))
            }
            if ((0, pr.i)(er.meshes, !0), jr = !0, "glb" === rr && (gr = (0, sr.d)(er.meshes)), "screenshot" === rr) {
              let rr = `bloxd-screenshot-${Zr}x${vr}-${Date.now()}.png`;
              yr ? rr = `bloxd-screenshot-normals-${Zr}x${vr}-${Date.now()}.png` : qr && (rr = `bloxd-screenshot-depth-${Zr}x${vr}-${Date.now()}.png`), br(ar, er.activeCamera, {
                width: Zr,
                height: vr
              }, (function(tr) {
                cr(), fetch(tr).then((function(rr) {
                  return rr.blob()
                })).then((function(tr) {
                  (0, Cr.downloadBlob)(tr, rr), Lr()
                })).catch((function(rr) {
                  console.error("Error processing screenshot:", rr), Lr()
                }))
              }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
                console.error("Screenshot timed out"), cr(), Lr()
              }))
            } else {
              let rr = "Se";
              yr ? rr = "scene-normals" : qr && (rr = "scene-depth"), yr || qr ? setTimeout((() => {
                (async function() {
                  const {
                    StandardMaterial: rr
                  } = await Promise.all([tr.e(279), tr.e(278), tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(310), tr.e(286)]).then((() => tr(43050))), {
                    Color3: Lr
                  } = await Promise.all([tr.e(279), tr.e(282)]).then((() => tr(39402))), pr = [], sr = [];
                  if (xr.forEach((rr => {
                      const Lr = rr.name.toLowerCase(),
                        tr = rr.YG().boundingBox.center,
                        Kr = er.activeCamera.position.subtract(tr).length();
                      Lr.includes("sky") || Lr.includes("background") || Lr.includes("environment") || Kr > 1e3 ? sr.push(rr) : pr.push(rr)
                    })), yr) pr.forEach(((tr, pr) => {
                    const sr = tr.getVerticesData("normal");
                    if (sr) {
                      const Kr = [];
                      for (let rr = 0; rr < sr.length; rr += 3) {
                        const Lr = Math.abs(sr[rr]),
                          tr = Math.abs(sr[rr + 1]),
                          pr = Math.abs(sr[rr + 2]);
                        Kr.push(Lr, tr, pr, 1)
                      }
                      tr.setVerticesData("color", Kr);
                      const Cr = new rr(`vertexColorMat_${pr}`, er);
                      Cr.disableLighting = !0, Cr.emissiveColor = new Lr(1, 1, 1), Cr.specularColor = new Lr(0, 0, 0), tr.material = Cr
                    }
                  })), sr.forEach(((tr, pr) => {
                    const sr = tr.getVerticesData("position");
                    if (sr) {
                      const Kr = [],
                        Cr = sr.length / 3;
                      for (let rr = 0; rr < Cr; rr++) Kr.push(1, 1, 1, 1);
                      tr.setVerticesData("color", Kr);
                      const br = new rr(`whiteMat_${pr}`, er);
                      br.disableLighting = !0, br.emissiveColor = new Lr(1, 1, 1), br.specularColor = new Lr(0, 0, 0), tr.material = br
                    }
                  }));
                  else if (qr) {
                    const tr = er.activeCamera.position;
                    let sr = 0,
                      Kr = 1 / 0;
                    pr.forEach((rr => {
                      const Lr = rr.YG().boundingBox.center,
                        pr = Rr.TransformCoordinates(Lr, rr.getWorldMatrix()),
                        Cr = tr.subtract(pr).length();
                      sr = Math.max(sr, Cr), Kr = Math.min(Kr, Cr)
                    }));
                    const Cr = sr - Kr;
                    sr += .1 * Cr, Kr = Math.max(0, Kr - .1 * Cr), Cr < 1 && (sr = Kr + 10), xr.forEach(((pr, Cr) => {
                      const br = pr.name.toLowerCase(),
                        kr = pr.YG().boundingBox.center,
                        Sr = Rr.TransformCoordinates(kr, pr.getWorldMatrix()),
                        Nr = tr.subtract(Sr).length();
                      if (!(br.includes("sky") || br.includes("background") || br.includes("environment") || Nr > 1e3)) {
                        const tr = 1 - Math.min(Math.max((Nr - Kr) / (sr - Kr), 0), 1),
                          br = new rr(`depthMat_${Cr}`, er);
                        br.diffuseColor = new Lr(tr, tr, tr), br.specularColor = new Lr(0, 0, 0), pr.material = br
                      }
                    }))
                  }
                })().then((() => Promise.all([tr.e(279), tr.e(278), tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(645), tr.e(291), tr.e(312), tr.e(277)]).then((() => tr(65518))))).then((Lr => Lr.GLTF2Export.GLBAsync(er, rr))).then((rr => {
                  cr(), rr.downloadFiles(), Lr()
                })).catch((rr => {
                  console.error("Error exporting GLB:", rr), cr(), Lr()
                }))
              }), 100) : Promise.all([tr.e(279), tr.e(278), tr.e(303), tr.e(304), tr.e(301), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(313), tr.e(323), tr.e(645), tr.e(291), tr.e(312), tr.e(277)]).then((() => tr(65518))).then((tr => {
                tr.GLTF2Export.GLBAsync(er, rr).then((rr => {
                  cr(), rr.downloadFiles(), Lr()
                })).catch((rr => {
                  console.error("Error exporting GLB:", rr), cr(), Lr()
                }))
              })).catch((rr => {
                console.error("Error importing serializers:", rr), cr(), Lr()
              }))
            }
          })).catch((rr => {
            console.error("Error downloading the scene:", rr), Lr()
          }))
        } catch (Br) {
          console.error("Error taking screenshot:", Br), Lr()
        }
      }))
    }
    const Nr = new class {
      constructor() {
        this.tools = Sr.ALL_DEV_TOOLS
      }
      downloadScene(rr, Lr) {
        return Rr(rr, Lr)
      }
      async setAmbientLightIntensity(rr) {
        const {
          Color3: Lr
        } = await Promise.all([tr.e(279), tr.e(282)]).then((() => tr(39402)));
        (0, Kr.g)().PN.rM().ambientColor = Lr.FromArray([rr, rr, rr])
      }
      capturePhoto(rr, Lr, tr) {
        return function(rr, Lr, tr, pr) {
          return (0, br.c)(kr(rr), Lr, tr, pr)
        }((0, Kr.g)(), rr, Lr, tr)
      }
      snapshotNextFrame() {
        return (0, br.i)(kr((0, Kr.g)()))
      }
    }
  },
  43582: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Sr,
      i: () => kr
    });
    var pr = tr(2017);
    const sr = 33177600,
      Kr = 3e4;
    let Cr = !1;

    function br(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: br = 1,
        type: kr = "image/png",
        quality: Sr
      } = pr;
      return rr.DN() ? Cr ? Promise.reject(new Error("A screenshot is already being taken")) : (Cr = !0, new Promise(((pr, Rr) => {
        let Nr, yr = 2,
          qr = null;
        const Br = () => {
          var Lr;
          Cr = !1, null === (Lr = qr) || void 0 === Lr || Lr(), clearTimeout(Nr);
          try {
            rr.restoreSize()
          } catch (tr) {
            console.error("A screenshot couldn't size the canvas back", tr)
          }
        };
        Nr = setTimeout((() => {
          Br(), Rr(new Error("No frame was drawn to capture"))
        }), Kr);
        try {
          const pr = function(rr, Lr, tr) {
            const pr = Math.max(1, rr),
              Kr = Math.max(1, Lr),
              Cr = Math.min(1, tr / Math.max(pr, Kr), Math.sqrt(sr / (pr * Kr)));
            return {
              width: Math.max(1, Math.floor(pr * Cr)),
              height: Math.max(1, Math.floor(Kr * Cr))
            }
          }(Lr, tr, rr.maxTextureSize);
          rr.resize(pr.width, pr.height, br * pr.width / Math.max(1, Lr))
        } catch (ar) {
          return Br(), void Rr(ar)
        }
        qr = rr.onFrameDrawn((() => {
          if (yr--, yr > 0) return;
          const {
            canvas: Lr
          } = rr, tr = {
            width: Lr.width,
            height: Lr.height
          };
          try {
            "toBlob" in Lr ? Lr.toBlob((rr => {
              rr ? pr({
                blob: rr,
                ...tr
              }) : Rr(new Error("The canvas gave no image"))
            }), kr, Sr) : Lr.convertToBlob({
              type: kr,
              quality: Sr
            }).then((rr => {
              pr({
                blob: rr,
                ...tr
              })
            }), Rr)
          } catch (ar) {
            Rr(ar)
          } finally {
            Br()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }

    function kr(rr) {
      return rr.DN() ? new Promise(((Lr, tr) => {
        let pr;
        const sr = rr.onFrameDrawn((() => {
          sr(), clearTimeout(pr), createImageBitmap(rr.canvas).then(Lr, tr)
        }));
        pr = setTimeout((() => {
          sr(), tr(new Error("No frame was drawn to take"))
        }), Kr)
      })) : Promise.reject(new Error("No game is drawing"))
    }
    async function Sr(rr, Lr, tr) {
      try {
        const sr = await br(rr, Lr, tr);
        (0, pr.b)(sr.blob, `bloxd-screenshot-${sr.width}x${sr.height}-${Date.now()}.png`)
      } catch (sr) {
        console.error("Error taking screenshot:", sr)
      }
    }
  },
  39693: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Sr,
      i: () => br,
      j: () => Cr
    });
    var pr = tr(39691),
      sr = tr(39696);
    let Kr = 0;

    function Cr(rr, Lr) {
      const tr = rr;
      tr._noaFaceGroups = null !== Lr && void 0 !== Lr ? Lr : null, tr._noaFaceEpoch = -1, tr._noaFaceMask = -1, tr._noaFaceCount = -1, tr._noaFaceMaterial = null;
      const pr = rr.hY;
      pr && 1 === pr.length && (pr[0].indexStart = 0, pr[0].indexCount = rr.getTotalIndices())
    }

    function br(rr, Lr) {
      if (Lr) {
        Kr++;
        for (const Lr of rr) {
          const rr = Lr._noaFaceGroups;
          rr && Cr(Lr, rr)
        }
      } else Kr = Math.max(0, Kr - 1)
    }

    function kr(rr, Lr, tr) {
      let sr = -1,
        Kr = 0;
      for (let Cr = 0; Cr < pr.c; Cr++) {
        const tr = rr[Cr],
          br = rr[Cr + 1];
        br > tr && Lr & 1 << pr.b[Cr] && (sr < 0 && (sr = tr), Kr = br)
      }
      return sr < 0 ? (tr[0] = 0, tr[1] = 0, 0) : (tr[0] = sr, tr[1] = Kr - sr, Kr - sr)
    }
    class Sr {
      constructor(rr, Lr) {
        this.EN = rr, this.engine = Lr, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
      }
      apply(rr, Lr) {
        if (!Lr) return;
        const tr = Lr.getProjectionMatrix().m,
          Cr = 0 === Kr && 0 === tr[15],
          br = Lr.globalPosition,
          {
            engine: Sr
          } = this,
          Rr = Cr ? (0, sr.d)(tr, Sr.getRenderWidth(), Sr.getRenderHeight()) : 0;
        br.x === this.eyeX && br.y === this.eyeY && br.z === this.eyeZ && Rr === this.focalPx && Cr === this.culling || (this.epoch++, this.eyeX = br.x, this.eyeY = br.y, this.eyeZ = br.z, this.focalPx = Rr, this.culling = Cr);
        const {
          epoch: Nr,
          range: yr
        } = this, qr = this.EN / 2, Br = qr * Math.sqrt(3), ar = rr.data, er = rr.length;
        let Zr = 0;
        for (let Kr = 0; Kr < er; Kr++) {
          const rr = ar[Kr],
            Lr = rr._noaFaceGroups;
          if (Lr && (rr._noaFaceEpoch !== Nr || rr._noaFaceMaterial !== rr.material)) {
            rr._noaFaceEpoch = Nr, rr._noaFaceMaterial = rr.material;
            const tr = rr.hY,
              Kr = tr && 1 === tr.length ? tr[0] : null;
            let Sr = -1;
            if (Cr && Kr && (0, pr.u)(rr.material)) {
              const tr = rr.position,
                pr = br.x - tr.x,
                Kr = br.y - tr.y,
                Cr = br.z - tr.z,
                kr = pr - qr,
                Nr = Kr - qr,
                yr = Cr - qr,
                ar = Math.sqrt(kr * kr + Nr * Nr + yr * yr) + Br;
              Sr = (0, sr.m)(Lr, pr, Kr, Cr, (0, sr.h)(ar, Rr))
            }
            if (Kr && Sr !== rr._noaFaceMask) {
              rr._noaFaceMask = Sr;
              let tr = 0,
                sr = Lr[pr.c]; - 1 !== Sr && (sr = kr(Lr, Sr, yr), tr = yr[0]), rr._noaFaceCount = sr, Kr.indexStart = 6 * tr, Kr.indexCount = 6 * sr, Kr.setBoundingInfo(rr.YG())
            }
          }
          Lr && 0 === rr._noaFaceCount || (ar[Zr++] = rr)
        }
        rr.length = Zr
      }
    }
  },
  39677: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      h: () => br
    });
    const pr = new WeakSet;
    let sr = 0;
    const Kr = new Set;

    function Cr(rr, Lr) {
      rr._data = Lr
    }

    function br(rr) {
      var Lr, tr;
      (null !== (Lr = null === (tr = rr.getBuffer()) || void 0 === tr ? void 0 : tr.Ky) && void 0 !== Lr ? Lr : 0) > 0 && (pr.add(rr), 0 === sr ? Cr(rr, null) : Kr.add(rr))
    }

    function kr(rr) {
      sr++;
      for (const tr of function(rr) {
          const Lr = new Set;
          for (const sr of rr) {
            const rr = sr.geometry;
            for (const sr of Object.values(null !== (tr = null === rr || void 0 === rr ? void 0 : rr.getVertexBuffers()) && void 0 !== tr ? tr : {})) {
              var tr;
              const rr = sr.getWrapperBuffer();
              pr.has(rr) && Lr.add(rr)
            }
          }
          return Lr
        }(rr)) tr.getData() || Sr(tr), Kr.add(tr);
      let Lr = !0;
      return () => {
        if (Lr && (Lr = !1, sr--, 0 === sr)) {
          for (const rr of Kr) Cr(rr, null);
          Kr.clear()
        }
      }
    }

    function Sr(rr) {
      const Lr = rr.getBuffer();
      if (!Lr || !(Lr.Ky > 0)) return;
      const tr = rr._engine,
        pr = new Uint8Array(Lr.Ky);
      tr.bindArrayBuffer(Lr), tr._gl.getBufferSubData(tr._gl.ARRAY_BUFFER, 0, pr), tr._resetVertexBufferBinding(), Cr(rr, pr)
    }
  },
  39691: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      c: () => Kr,
      g: () => kr,
      k: () => pr,
      n: () => br,
      r: () => sr,
      u: () => Sr
    });
    const pr = 6,
      sr = [0, 2, 4, 1, 3, 5, 0, 2],
      Kr = 6,
      Cr = [1, 0, 3, 2, 5, 4];
    for (let Rr = Kr; Rr < sr.length; Rr++)
      if (sr[Rr] !== sr[Rr - Kr]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
    const br = sr.length + 1,
      kr = (() => {
        const rr = [];
        for (let Lr = 0; Lr < Kr; Lr++) rr[sr[Lr]] = Lr;
        return rr
      })();

    function Sr(rr) {
      return !!rr && rr.backFaceCulling && (0 === rr.transparencyMode || 1 === rr.transparencyMode)
    }
  },
  39696: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => kr,
      i: () => Rr,
      m: () => Sr,
      q: () => Br
    });
    var pr = tr(39691);
    const sr = 1 / 16,
      Kr = 1 / 64,
      Cr = 2048;
    pr.k;

    function br(rr, Lr, tr) {
      return Math.min(Math.abs(rr[0] * Lr), Math.abs(rr[5] * tr)) / 2
    }

    function kr(rr, Lr) {
      return sr + Kr * rr * rr / Lr
    }

    function Sr(rr, Lr, tr, sr, Kr) {
      const Cr = pr.n;
      return Rr(rr[Cr], rr[Cr + 1], rr[Cr + 2], rr[Cr + 3], rr[Cr + 4], rr[Cr + 5], Lr, tr, sr, Kr)
    }

    function Rr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
      return (Cr <= rr - Sr ? 0 : 1) | (Cr >= Lr + Sr ? 0 : 2) | (br <= tr - Sr ? 0 : 4) | (br >= pr + Sr ? 0 : 8) | (kr <= sr - Sr ? 0 : 16) | (kr >= Kr + Sr ? 0 : 32)
    }
    const Nr = (() => {
        const rr = [];
        for (let Lr = 0; Lr < pr.r.length; Lr++) {
          let tr = 0;
          for (let sr = Lr + 1; sr <= pr.r.length; sr++) {
            const Kr = 1 << pr.r[sr - 1];
            if (tr & Kr) break;
            tr |= Kr, rr.push({
              start: Lr,
              end: sr,
              Lr: tr
            })
          }
        }
        return rr
      })(),
      yr = [];

    function qr(rr, Lr) {
      const tr = pr.g[Lr];
      return rr[tr + 1] - rr[tr]
    }

    function Br(rr, Lr, tr) {
      let sr = 0;
      for (let Cr = 0; Cr < pr.k; Cr++) qr(rr, Cr) > 0 && (sr |= 1 << Cr);
      if (0 === (Lr &= sr)) return 0;
      if (Lr === sr) return tr[0] = 0, tr[1] = rr[pr.c], 1;
      let Kr = null,
        br = 1 / 0;
      for (const Sr of function(rr) {
          let Lr = yr[rr];
          if (Lr) return Lr;
          const tr = new Map,
            pr = (rr, Lr) => {
              const pr = 4 * rr + Lr.length / 2;
              tr.has(pr) || tr.set(pr, {
                Lr: rr,
                windows: Lr
              })
            };
          for (const Kr of Nr)
            if ((Kr.Lr & rr) === rr && pr(Kr.Lr, [Kr.start, Kr.end]), 0 !== (Kr.Lr & rr))
              for (const Lr of Nr) Lr.start < Kr.end || 0 !== (Kr.Lr & Lr.Lr) || 0 === (Lr.Lr & rr) || ((Kr.Lr | Lr.Lr) & rr) !== rr || pr(Kr.Lr | Lr.Lr, [Kr.start, Kr.end, Lr.start, Lr.end]);
          const sr = [...tr.values()];
          return Lr = sr.filter((rr => !sr.some((Lr => Lr !== rr && (Lr.Lr & rr.Lr) === Lr.Lr && Lr.windows.length <= rr.windows.length)))), yr[rr] = Lr, Lr
        }(Lr)) {
        let tr = (Sr.windows.length / 2 - 1) * Cr;
        const kr = Sr.Lr & ~Lr & sr;
        for (let Lr = 0; Lr < pr.k; Lr++) kr & 1 << Lr && (tr += qr(rr, Lr));
        tr < br && (Kr = Sr, br = tr)
      }
      const kr = Kr.windows;
      for (let pr = 0; pr < kr.length; pr += 2) {
        const Lr = rr[kr[pr]];
        tr[pr] = Lr, tr[pr + 1] = rr[kr[pr + 1]] - Lr
      }
      return kr.length / 2
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);