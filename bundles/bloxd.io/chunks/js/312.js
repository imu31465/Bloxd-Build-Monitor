export const id = 312;
export const ids = [312];
export const modules = {
  43545: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Ms
    });
    xs(8201);
    var fs = xs(66),
      Bs = xs(43550),
      Gs = xs(43812),
      Ys = xs(43921),
      Xs = xs(43965),
      rs = xs(43983),
      Es = xs(40387),
      qs = xs(40271),
      Ns = xs(44132),
      Ks = xs(44199),
      ws = (xs(44231), xs(439)),
      Ls = xs(856),
      Vs = xs(1418),
      Fs = xs(16),
      is = xs(4454),
      Os = xs(1774),
      ps = xs(1676),
      us = xs(8198),
      gs = xs(8203),
      es = xs(5843),
      Rs = xs(1518);
    const Ss = 1.2,
      bs = .2,
      Ws = .0066 * Math.PI / 180,
      cs = new Set(["Escape", "KeyG"]),
      Hs = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      vs = "ArrowUp",
      Us = new Set([...Object.keys(Hs), vs, "ArrowDown"]),
      Ts = 32,
      ys = 1,
      Zs = 10,
      Cs = "F4",
      As = "Period",
      zs = Math.PI / 2 - .001,
      as = Math.PI / 6,
      ls = Math.PI / 6,
      os = 1.08,
      ms = [{
        name: "X",
        direction: [1, 0, 0],
        colour: "#e5534b"
      }, {
        name: "Y",
        direction: [0, 1, 0],
        colour: "#57ab5a"
      }, {
        name: "Z",
        direction: [0, 0, 1],
        colour: "#539bf5"
      }],
      Is = 24,
      Qs = 7,
      ks = 4,
      Ps = .01,
      ns = 4;

    function Ms(ss) {
      let {
        heatmap: ds,
        scale: xs,
        fullyOpaqueFrom: ys,
        bounds: as,
        fitBounds: ls,
        schematic: os,
        controls: ms,
        onStepTime: Is,
        onShowAllTime: Qs,
        onTogglePlaying: ks,
        getReadout: ns = null
      } = ss;
      const {
        t: Ms
      } = (0, Vs.I)(), {
        clientEscMenuOptions: Gj
      } = (0, Fs.o)(["clientEscMenuOptions"]), rj = (0, fs.useRef)(null), Ej = (0, fs.useRef)(null), qj = (0, fs.useRef)(null), Nj = (0, is.b)(rj), [Kj, wj] = (0, fs.useState)(!1), [Lj, Vj] = (0, fs.useState)(!1), [Fj, ij] = (0, fs.useState)(!0), Oj = (0, fs.useRef)(!1), [pj, uj] = (0, fs.useState)(!1), gj = Lj || !Fj && pj, [ej, Rj] = (0, fs.useState)(!1), [Sj, bj] = (0, fs.useState)(!0), [Wj, cj] = (0, fs.useState)(null), Hj = as.min, [vj, Uj] = (0, fs.useState)(Hj);
      vj[0] === Hj[0] && vj[1] === Hj[1] && vj[2] === Hj[2] || (Uj(Hj), null !== Wj && cj({
        ...Wj,
        position: Yj(Wj.position, Yj(vj, Xj(Hj, -1)))
      }));
      const Tj = (0, fs.useMemo)((() => function(ss) {
          return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
        }(as)), [as]),
        yj = (0, fs.useMemo)((() => function(ss, ds) {
          const xs = [],
            fs = [];
          for (const [Bs, Gs] of Object.entries(ss.frequencies)) {
            const ss = Number(Bs);
            for (const [Bs, Ys] of Object.entries(Gs)) {
              const Gs = Number(Bs);
              for (const [Bs, Xs] of Object.entries(Ys)) Xs <= 0 || (xs.push(ss - ds[0], Gs - ds[1], Number(Bs) - ds[2]), fs.push(Xs))
            }
          }
          return {
            positions: Int32Array.from(xs),
            values: Float64Array.from(fs),
            count: fs.length
          }
        }(ds, Hj)), [ds, Hj]),
        Zj = Ss * Gj.cameraFOV / 100,
        Cj = Nj.height > 0 ? Nj.width / Nj.height : 1,
        Aj = (0, fs.useMemo)((() => function(ss, ds) {
          return {
            min: [ss.min[0] - ds[0], ss.min[1] - ds[1], ss.min[2] - ds[2]],
            max: [ss.max[0] - ds[0] + 1, ss.max[1] - ds[1] + 1, ss.max[2] - ds[2] + 1]
          }
        }(ls, Hj)), [ls, Hj]),
        zj = fj(Aj, Cj, Zj),
        aj = null !== Wj && void 0 !== Wj ? Wj : zj,
        lj = (0, fs.useRef)({
          fittedView: zj,
          fieldOfView: Zj,
          mouseSensitivity: Gj.mouseSensitivity,
          canLock: Fj
        });
      lj.current = {
        fittedView: zj,
        fieldOfView: Zj,
        mouseSensitivity: Gj.mouseSensitivity,
        canLock: Fj
      };
      const oj = (0, fs.useMemo)((() => {
          if (!gj) return null;
          const ss = (ss, xs, fs) => {
              var Bs, Gs, Ys;
              return null !== (Bs = null === (Gs = ds.frequencies[ss + Hj[0]]) || void 0 === Gs || null === (Ys = Gs[xs + Hj[1]]) || void 0 === Ys ? void 0 : Ys[fs + Hj[2]]) && void 0 !== Bs ? Bs : 0
            },
            fs = function(ss, ds, xs, fs) {
              let Bs = 0,
                Gs = 1 / 0;
              for (const Ns of [0, 1, 2]) {
                if (0 === ds[Ns]) {
                  if (ss[Ns] < 0 || ss[Ns] > xs[Ns]) return null;
                  continue
                }
                const fs = (0 - ss[Ns]) / ds[Ns],
                  Ys = (xs[Ns] - ss[Ns]) / ds[Ns];
                Bs = Math.max(Bs, Math.min(fs, Ys)), Gs = Math.min(Gs, Math.max(fs, Ys))
              }
              if (Bs > Gs) return null;
              const Ys = [0, 1, 2].map((fs => Math.min(xs[fs] - 1, Math.max(0, Math.floor(ss[fs] + ds[fs] * Bs))))),
                Xs = [0, 1, 2].map((ss => Math.sign(ds[ss]))),
                rs = [0, 1, 2].map((xs => {
                  if (0 === Xs[xs]) return 1 / 0;
                  return ((Xs[xs] > 0 ? Ys[xs] + 1 : Ys[xs]) - ss[xs]) / ds[xs]
                })),
                Es = [0, 1, 2].map((ss => 0 === Xs[ss] ? 1 / 0 : Math.abs(1 / ds[ss])));
              let qs = null;
              for (;;) {
                const ss = fs(Ys[0], Ys[1], Ys[2]);
                if (ss >= 1) return Ys;
                ss > 0 && (qs = [Ys[0], Ys[1], Ys[2]]);
                const ds = rs[0] < rs[1] ? rs[0] < rs[2] ? 0 : 2 : rs[1] < rs[2] ? 1 : 2;
                if (rs[ds] > Gs) return qs;
                if (Ys[ds] += Xs[ds], rs[ds] += Es[ds], Ys[ds] < 0 || Ys[ds] >= xs[ds]) return qs
              }
            }(aj.position, dj(aj), Tj, ((ds, fs, Bs) => (0, us.w)(ss(ds, fs, Bs), xs, ys)));
          return null === fs ? null : {
            x: fs[0] + Hj[0],
            y: fs[1] + Hj[1],
            z: fs[2] + Hj[2],
            value: ss(fs[0], fs[1], fs[2])
          }
        }), [gj, ds, Hj, aj, Tj, xs, ys]),
        {
          keyHandlers: mj
        } = (0, gs.d)({
          isEnabled: gj,
          claimedKeyCodes: Us,
          nq: ss => {
            cj((ds => function(ss, ds) {
              const xs = [Math.sin(ss.heading), 0, Math.cos(ss.heading)],
                fs = Yj(Yj(Xj(xs, ds.forward), Xj(xj(ss.heading), ds.right)), [0, ds.up, 0]);
              return {
                ...ss,
                position: Yj(ss.position, fs)
              }
            }(null !== ds && void 0 !== ds ? ds : lj.current.fittedView, ss)))
          },
          onZoomChange: Rj
        });
      (0, fs.useEffect)((() => {
        const ss = Ej.current;
        if (!ss) return;
        let ds;
        try {
          ds = function(ss, ds) {
            const xs = new Bs.b(ss, !0, {
                stencil: !1
              }, !0),
              fs = new Gs.d(xs),
              [ws, Ls, Vs] = us.S;
            fs.clearColor = new Es.b(ws / 255, Ls / 255, Vs / 255, 1);
            const Fs = new Ys.c("Heatmap3DCamera", qs.kK.Zero(), fs);
            Fs.fov = ds, Fs.minZ = .05;
            const is = new Xs.e("Heatmap3DLight", new qs.kK(.4, 1, -.6), fs);
            is.diffuse = Es.Color3.White(), is.groundColor = Es.Color3.Black(), is.specular = Es.Color3.Black();
            const Os = new rs.StandardMaterial("Heatmap3DCellMaterial", fs);
            Os.diffuseColor = new Es.Color3(.4, .4, .4), Os.emissiveColor = new Es.Color3(.62, .62, .62), Os.specularColor = Es.Color3.Black();
            const ps = (0, Ns.e)("Heatmap3DCells", {
              size: 1
            }, fs);
            ps.material = Os, ps.jL = !1, ps.QK = !0, ps.isVisible = !1;
            const gs = (0, Ns.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, fs);
            gs.material = Os, gs.hasVertexAlpha = !0, gs.jL = !1, gs.QK = !0, gs.isVisible = !1;
            const es = new rs.StandardMaterial("Heatmap3DSchematicMaterial", fs);
            es.diffuseColor = new Es.Color3(.6, .6, .6), es.emissiveColor = new Es.Color3(.4, .4, .4), es.specularColor = Es.Color3.Black();
            const Rs = (0, Ns.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, fs);
            Rs.material = es, Rs.jL = !1, Rs.QK = !0, Rs.isVisible = !1;
            const Ss = (0, Ks.d)("Heatmap3DTarget", {
              lines: jj([-.52, -.52, -.52], [.52, .52, .52])
            }, fs);
            return Ss.color = new Es.Color3(.06, .14, .23), Ss.renderingGroupId = 1, Ss.jL = !1, Ss.isVisible = !1, {
              engine: xs,
              Dw: fs,
              camera: Fs,
              cells: ps,
              translucentCells: gs,
              translucent: {
                wL: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Rs,
              targetOutline: Ss,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ds,
              needsRender: !0
            }
          }(ss, lj.current.fieldOfView)
        } catch (xs) {
          return console.error("Failed to start the 3D heatmap", xs), void wj(!0)
        }
        return qj.current = ds, ds.engine.runRenderLoop((() => {
          const ss = ds.camera;
          ss.fov !== ds.targetFieldOfView && (ss.fov += (ds.targetFieldOfView - ss.fov) * (ss.fov > ds.targetFieldOfView ? .3 : .2), Math.abs(ds.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = ds.targetFieldOfView), ds.needsRender = !0), ds.needsRender && (ds.Dw.render(), ds.needsRender = !ds.Dw.isReady() || !ds.engine.areAllEffectsReady())
        })), () => {
          qj.current = null, ds.engine.dispose()
        }
      }), []), (0, fs.useEffect)((() => {
        const ss = Ej.current;
        if (!ss) return;
        const ds = () => {
            Oj.current = !1, Vj(document.pointerLockElement === ss)
          },
          xs = () => {
            Oj.current && (Oj.current = !1, ij(!1))
          },
          fs = ds => {
            const xs = !lj.current.canLock && document.activeElement === ss && 0 !== (1 & ds.buttons);
            if (document.pointerLockElement !== ss && !xs) return;
            const fs = lj.current.mouseSensitivity * Ws;
            cj((ss => function(ss, ds, xs) {
              const fs = 2 * Math.PI;
              return {
                ...ss,
                heading: ((ss.heading + ds) % fs + fs) % fs,
                pitch: Math.max(-zs, Math.min(zs, ss.pitch + xs))
              }
            }(null !== ss && void 0 !== ss ? ss : lj.current.fittedView, ds.movementX * fs, ds.movementY * fs)))
          };
        return document.addEventListener("pointerlockchange", ds), document.addEventListener("pointerlockerror", xs), document.addEventListener("pointermove", fs), () => {
          document.removeEventListener("pointerlockchange", ds), document.removeEventListener("pointerlockerror", xs), document.removeEventListener("pointermove", fs), document.pointerLockElement === ss && (0, es.e)()
        }
      }), []), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && 0 !== Nj.width && 0 !== Nj.height && (ss.engine.resize(), ss.needsRender = !0)
      }), [Nj.width, Nj.height]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && (ss.targetFieldOfView = Zj * (ej ? bs : 1))
      }), [Zj, ej]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && function(ss, ds, xs, fs) {
          const Bs = [],
            Gs = [],
            Ys = [],
            Xs = [];
          for (let rs = 0; rs < ds.count; rs++) {
            const ss = ds.values[rs],
              Es = (0, us.w)(ss, xs, fs);
            if (Es <= 0) continue;
            const [qs, Ns, Ks] = (0, us.n)((0, us.J)(ss, xs)), ws = Es >= 1;
            (ws ? Bs : Ys).push(ds.positions[3 * rs] + .5, ds.positions[3 * rs + 1] + .5, ds.positions[3 * rs + 2] + .5), (ws ? Gs : Xs).push(qs / 255, Ns / 255, Ks / 255, Es)
          }
          Ds(ss.cells, Float32Array.from(Bs), Float32Array.from(Gs), Gs.length / 4), ss.translucent = {
            wL: Float32Array.from(Ys),
            colours: Float32Array.from(Xs),
            count: Xs.length / 4
          }, ss.translucentSortedFrom = null, sj(ss), ss.needsRender = !0
        }(ss, yj, xs, ys)
      }), [yj, xs, ys]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && function(ss, ds) {
          ss.chunkGridOrigin = ds, ss.chunkGridCentre = null, hs(ss)
        }(ss, as.min)
      }), [as]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && function(ss, ds, xs) {
          const fs = [],
            Bs = [];
          if (null !== ds) {
            const {
              positions: ss,
              colours: Gs,
              count: Ys
            } = ds.surface;
            for (let ds = 0; ds < Ys; ds++) {
              const Ys = [ss[3 * ds], ss[3 * ds + 1], ss[3 * ds + 2]];
              [0, 1, 2].every((ss => Ys[ss] >= xs.min[ss] - Ts && Ys[ss] <= xs.max[ss] + Ts)) && (fs.push(Ys[0] - xs.min[0] + .5, Ys[1] - xs.min[1] + .5, Ys[2] - xs.min[2] + .5), Bs.push(Gs[3 * ds] / 255, Gs[3 * ds + 1] / 255, Gs[3 * ds + 2] / 255, 1))
            }
          }
          Ds(ss.schematicBlocks, Float32Array.from(fs), Float32Array.from(Bs), Bs.length / 4), ss.needsRender = !0
        }(ss, os, as)
      }), [os, as]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = Sj, ss.needsRender = !0)
      }), [Sj, as]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && function(ss, ds, xs) {
          const {
            camera: fs
          } = ss;
          fs.position.set(ds.position[0], ds.position[1], ds.position[2]), fs.rotation.set(ds.pitch, ds.heading, 0);
          const Bs = (Zs + 1) * Ls.e.SE * Math.sqrt(3);
          fs.maxZ = Math.max(Bs, Math.hypot(...Yj(ds.position, Xj(Bj({
            min: [0, 0, 0],
            max: xs
          }), -1))) + 2 * Math.hypot(...xs)), hs(ss), sj(ss), ss.needsRender = !0
        }(ss, aj, Tj)
      }), [aj, Tj]), (0, fs.useEffect)((() => {
        const ss = qj.current;
        null !== ss && (ss.targetOutline.isVisible = null !== oj, null !== oj && ss.targetOutline.position.set(oj.x - Hj[0] + .5, oj.y - Hj[1] + .5, oj.z - Hj[2] + .5), ss.needsRender = !0)
      }), [oj, Hj]);
      return (0, Rs.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: rj,
        children: [(0, Rs.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Ej,
          style: {
            width: `${Nj.width}px`,
            height: `${Nj.height}px`
          },
          tabIndex: 0,
          "aria-label": Ms("3D heatmap"),
          onClick: () => {
            const ss = Ej.current;
            if (null === ss) return;
            if (ss.focus({
                preventScroll: !0
              }), Lj || !Fj) return;
            const ds = ss.requestPointerLock();
            ds instanceof Promise ? ds.catch((ss => {
              ss instanceof DOMException && ("WrongDocumentError" === ss.name || "NotSupportedError" === ss.name) && ij(!1)
            })) : Oj.current = !0
          },
          ...mj,
          onKeyDown: ss => {
            if (gj && cs.has(ss.code)) return ss.preventDefault(), void(() => {
              const ss = Ej.current;
              null !== ss && document.pointerLockElement === ss ? (0, es.e)() : null === ss || void 0 === ss || ss.blur()
            })();
            const ds = Hs[ss.code];
            return gj && void 0 !== ds ? (ss.preventDefault(), void Is(ds)) : gj && (0, gs.c)("replayPlayPause", ss.code) && !(0, gs.c)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || ks())) : gj && ss.code === vs ? (ss.preventDefault(), void Qs()) : gj && ss.code === As ? (ss.preventDefault(), void cj(null)) : gj && ss.code === Cs ? (ss.preventDefault(), void bj((ss => !ss))) : void mj.onKeyDown(ss)
          },
          onFocus: () => {
            uj(!0)
          },
          onBlur: () => {
            uj(!1), mj.onBlur()
          }
        }), Kj && (0, Rs.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Ms("3D view isn't available in this browser.")
        }), gj && (0, Rs.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Rs.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: aj.position.map(((ss, ds) => (ss + Hj[ds]).toFixed(2))).join(" ")
        }), Sj && (0, Rs.jsx)(ts, {
          heading: aj.heading,
          pitch: aj.pitch,
          onViewFrom: ss => {
            const ds = Xj(ss, -1),
              xs = 0 === ds[1] ? {
                heading: Math.atan2(ds[0], ds[2]),
                pitch: 0
              } : {
                heading: aj.heading,
                pitch: ds[1] < 0 ? zs : -zs
              };
            cj(fj(Aj, Cj, Zj, xs))
          },
          onTurn: (ss, ds) => {
            cj((xs => function(ss, ds, xs, fs) {
              return Jj(ss, ds, {
                heading: ss.heading + xs * Ps,
                pitch: Math.max(-zs, Math.min(zs, ss.pitch + fs * Ps))
              })
            }(null !== xs && void 0 !== xs ? xs : lj.current.fittedView, Bj(Aj), ss, ds)))
          },
          onFlip: () => {
            cj((ss => function(ss, ds) {
              return Jj(ss, ds, {
                heading: ss.heading + Math.PI,
                pitch: -ss.pitch
              })
            }(null !== ss && void 0 !== ss ? ss : lj.current.fittedView, Bj(Aj))))
          }
        }), null !== oj && (0, Rs.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === ns ? Ms("studio:heatmapBlockReadout", {
            x: oj.x,
            y: oj.y,
            z: oj.z,
            count: (0, ws.M)(oj.value)
          }) : ns(oj.x, oj.y, oj.z, oj.value)
        }), (0, Rs.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [ms, (0, Rs.jsx)(Os.Z, {
            active: null === Wj,
            onClick: () => {
              cj(null)
            },
            children: (0, Rs.jsx)(ps.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function ts(ss) {
      let {
        heading: ds,
        pitch: xs,
        onViewFrom: Bs,
        onTurn: Gs,
        onFlip: Ys
      } = ss;
      const {
        t: Xs
      } = (0, Vs.I)(), rs = (0, fs.useRef)(null), Es = dj({
        heading: ds,
        pitch: xs
      }), qs = xj(ds), Ns = Ej(Es, qs), Ks = Is + Qs + 2, ws = ms.flatMap((ss => [1, -1].map((ds => {
        const xs = Xj(ss.direction, ds);
        return {
          ...ss,
          sign: ds,
          direction: xs,
          endX: Ks + rj(xs, qs) * Is,
          endY: Ks - rj(xs, Ns) * Is,
          depth: rj(xs, Es)
        }
      })))).sort(((ss, ds) => ds.depth - ss.depth));
      return (0, Rs.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Ks,
        height: 2 * Ks,
        "aria-hidden": !0,
        onPointerDown: ss => {
          var ds, xs;
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const fs = ss.target,
            Bs = fs.getAttribute("data-end");
          rs.current = {
            pointerId: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY,
            travel: 0,
            side: null === Bs ? null : null !== (ds = null === (xs = ws[Number(Bs)]) || void 0 === xs ? void 0 : xs.direction) && void 0 !== ds ? ds : null,
            isOnMiddle: fs.hasAttribute("data-middle")
          }
        },
        onPointerMove: ss => {
          const ds = rs.current;
          if (null === ds || ds.pointerId !== ss.pointerId) return;
          const xs = ss.clientX - ds.x,
            fs = ss.clientY - ds.y;
          ds.x = ss.clientX, ds.y = ss.clientY, ds.travel += Math.abs(xs) + Math.abs(fs), ds.travel >= ns && Gs(xs, fs)
        },
        onPointerUp: ss => {
          const ds = rs.current;
          rs.current = null, null === ds || ds.pointerId !== ss.pointerId || ds.travel >= ns || (null !== ds.side ? Bs(ds.side) : ds.isOnMiddle && Ys())
        },
        onPointerCancel: () => {
          rs.current = null
        },
        children: [ws.map(((ss, ds) => {
          const xs = ss.sign > 0;
          return (0, Rs.jsxs)("g", {
            children: [(0, Rs.jsx)("line", {
              x1: Ks,
              y1: Ks,
              x2: ss.endX,
              y2: ss.endY,
              stroke: ss.colour,
              strokeOpacity: xs ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Rs.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ds,
              cx: ss.endX,
              cy: ss.endY,
              r: xs ? Qs : Qs - 1,
              fill: ss.colour,
              fillOpacity: xs ? 1 : .3,
              stroke: ss.colour,
              strokeWidth: xs ? 0 : 1.5,
              children: (0, Rs.jsx)("title", {
                children: `${Xs("View from")} ${xs?"+":"\u2212"}${ss.name}`
              })
            }), xs && (0, Rs.jsx)("text", {
              pointerEvents: "none",
              x: ss.endX,
              y: ss.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: ss.name
            })]
          }, `${xs?"+":"-"}${ss.name}`)
        })), (0, Rs.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Ks,
          cy: Ks,
          r: ks,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Rs.jsx)("title", {
            children: Xs("View from the opposite side")
          })
        })]
      })
    }

    function hs(ss) {
      var ds, xs, fs;
      const {
        chunkGridOrigin: Bs,
        camera: Gs
      } = ss;
      if (null === Bs) return;
      const Ys = [Gs.position.x, Gs.position.y, Gs.position.z],
        Xs = [0, 2].map((ss => Math.floor((Ys[ss] + Bs[ss]) / Ls.e.SE))),
        rs = ss.chunkGridCentre;
      if (null !== rs && rs.every(((ss, ds) => ss === Xs[ds]))) return;
      const Ns = null === (ds = null === (xs = ss.chunkGrid) || void 0 === xs ? void 0 : xs.isVisible) || void 0 === ds || ds;
      null === (fs = ss.chunkGrid) || void 0 === fs || fs.dispose();
      const [ws, Vs] = [0, 2].map(((ss, ds) => {
        const xs = [];
        for (let fs = Xs[ds] - Zs; fs <= Xs[ds] + Zs + 1; fs++) xs.push(fs * Ls.e.SE - Bs[ss]);
        return xs
      })), Fs = -Bs[1], is = [];
      for (const Es of Vs) is.push([new qs.kK(ws[0], Fs, Es), new qs.kK(ws[ws.length - 1], Fs, Es)]);
      for (const Es of ws) is.push([new qs.kK(Es, Fs, Vs[0]), new qs.kK(Es, Fs, Vs[Vs.length - 1])]);
      const Os = (0, Ks.d)("Heatmap3DChunkGrid", {
        lines: is
      }, ss.Dw);
      Os.color = new Es.Color3(.45, .6, .78), Os.jL = !1, Os.isVisible = Ns, ss.chunkGrid = Os, ss.chunkGridCentre = Xs, ss.needsRender = !0
    }

    function Ds(ss, ds, xs, fs) {
      ss.sfs("matrix", function(ss, ds) {
        const xs = new Float32Array(16 * ds);
        for (let fs = 0; fs < ds; fs++) {
          const ds = 16 * fs;
          xs[ds] = 1, xs[ds + 5] = 1, xs[ds + 10] = 1, xs[ds + 12] = ss[3 * fs], xs[ds + 13] = ss[3 * fs + 1], xs[ds + 14] = ss[3 * fs + 2], xs[ds + 15] = 1
        }
        return xs
      }(ds, fs), 16, !0), ss.sfs("color", xs, 4, !0), ss.isVisible = fs > 0
    }

    function sj(ss) {
      const {
        camera: ds,
        translucent: xs
      } = ss, fs = [ds.position.x, ds.position.y, ds.position.z], Bs = ss.translucentSortedFrom;
      if (null !== Bs && Math.hypot(fs[0] - Bs[0], fs[1] - Bs[1], fs[2] - Bs[2]) < ys) return;
      ss.translucentSortedFrom = fs;
      const Gs = new Float64Array(xs.count),
        Ys = new Uint32Array(xs.count);
      for (let Es = 0; Es < xs.count; Es++) {
        const ss = xs.wL[3 * Es] - fs[0],
          ds = xs.wL[3 * Es + 1] - fs[1],
          Bs = xs.wL[3 * Es + 2] - fs[2];
        Gs[Es] = ss * ss + ds * ds + Bs * Bs, Ys[Es] = Es
      }
      Ys.sort(((ss, ds) => Gs[ds] - Gs[ss]));
      const Xs = new Float32Array(3 * xs.count),
        rs = new Float32Array(4 * xs.count);
      Ys.forEach(((ss, ds) => {
        Xs.set(xs.wL.subarray(3 * ss, 3 * ss + 3), 3 * ds), rs.set(xs.colours.subarray(4 * ss, 4 * ss + 4), 4 * ds)
      })), Ds(ss.translucentCells, Xs, rs, xs.count), ss.needsRender = !0
    }

    function jj(ss, ds) {
      const xs = (xs, fs, Bs) => new qs.kK(0 === xs ? ss[0] : ds[0], 0 === fs ? ss[1] : ds[1], 0 === Bs ? ss[2] : ds[2]),
        fs = [];
      for (const Bs of [0, 1])
        for (const ss of [0, 1]) fs.push([xs(0, Bs, ss), xs(1, Bs, ss)], [xs(Bs, 0, ss), xs(Bs, 1, ss)], [xs(Bs, ss, 0), xs(Bs, ss, 1)]);
      return fs
    }

    function dj(ss) {
      return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
    }

    function xj(ss) {
      return [Math.cos(ss), 0, -Math.sin(ss)]
    }

    function fj(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: as,
        pitch: ls
      };
      const Bs = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
        Gs = dj(fs),
        Ys = xj(fs.heading),
        Xs = Ej(Gs, Ys),
        rs = Math.tan(xs / 2),
        Es = rs * ds;
      let qs = 1;
      for (const Ns of [-Bs[0] / 2, Bs[0] / 2])
        for (const ss of [-Bs[1] / 2, Bs[1] / 2])
          for (const ds of [-Bs[2] / 2, Bs[2] / 2]) {
            const xs = [Ns, ss, ds],
              fs = rj(xs, Gs);
            qs = Math.max(qs, Math.abs(rj(xs, Ys)) / Es - fs, Math.abs(rj(xs, Xs)) / rs - fs)
          }
      return {
        position: Yj([ss.min[0] + Bs[0] / 2, ss.min[1] + Bs[1] / 2, ss.min[2] + Bs[2] / 2], Xj(Gs, -qs * os)),
        heading: fs.heading,
        pitch: fs.pitch
      }
    }

    function Jj(ss, ds, xs) {
      const fs = Gj(ss),
        Bs = Gj(xs),
        Gs = Yj(ss.position, Xj(ds, -1)),
        Ys = [0, 1, 2].reduce(((ss, ds) => Yj(ss, Xj(Bs[ds], rj(Gs, fs[ds])))), [0, 0, 0]);
      return {
        position: Yj(ds, Ys),
        heading: xs.heading,
        pitch: xs.pitch
      }
    }

    function Bj(ss) {
      return Xj(Yj(ss.min, ss.max), .5)
    }

    function Gj(ss) {
      const ds = dj(ss),
        xs = xj(ss.heading);
      return [ds, xs, Ej(ds, xs)]
    }

    function Yj(ss, ds) {
      return [ss[0] + ds[0], ss[1] + ds[1], ss[2] + ds[2]]
    }

    function Xj(ss, ds) {
      return [ss[0] * ds, ss[1] * ds, ss[2] * ds]
    }

    function rj(ss, ds) {
      return ss[0] * ds[0] + ss[1] * ds[1] + ss[2] * ds[2]
    }

    function Ej(ss, ds) {
      return [ss[1] * ds[2] - ss[2] * ds[1], ss[2] * ds[0] - ss[0] * ds[2], ss[0] * ds[1] - ss[1] * ds[0]]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);