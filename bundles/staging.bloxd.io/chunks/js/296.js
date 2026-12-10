export const id = 296;
export const ids = [296];
export const modules = {
  44339: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Xs
    });
    Gs(8685);
    var us = Gs(67),
      ns = Gs(44346),
      cs = Gs(44588),
      Es = Gs(44716),
      Ks = Gs(44764),
      bs = Gs(44775),
      os = Gs(41189),
      Zs = Gs(41090),
      Us = Gs(44905),
      Ps = Gs(44952),
      xs = (Gs(44991), Gs(394)),
      qs = Gs(838),
      ks = Gs(1389),
      Qs = Gs(22),
      Ms = Gs(5103),
      ls = Gs(1733),
      Cs = Gs(1656),
      ms = Gs(8676),
      gs = Gs(8689),
      rs = Gs(6240),
      Ds = Gs(40691),
      ys = Gs(1481);
    const Fs = 1.2,
      zs = .2,
      Os = new Set(["Escape", "KeyG"]),
      Is = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      es = "ArrowUp",
      Bs = new Set([...Object.keys(Is), es, "ArrowDown"]),
      Hs = 32,
      Ts = 1,
      hs = 10,
      Ss = "F4",
      ts = "Period",
      Rs = Math.PI / 2 - .001,
      Ws = Math.PI / 6,
      Vs = Math.PI / 6,
      Ls = 1.08,
      ps = [{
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
      vs = 24,
      Ys = 7,
      as = 4,
      fs = .01,
      Ns = 4;

    function Xs(ss) {
      let {
        heatmap: ws,
        scale: Gs,
        fullyOpaqueFrom: Ts,
        bounds: Ws,
        fitBounds: Vs,
        schematic: Ls,
        controls: ps,
        onStepTime: vs,
        onShowAllTime: Ys,
        onTogglePlaying: as,
        getReadout: Ns = null
      } = ss;
      const {
        t: Xs
      } = (0, ks.B)(), {
        clientEscMenuOptions: Kw
      } = (0, Qs.t)(["clientEscMenuOptions"]), ow = (0, us.useRef)(null), Zw = (0, us.useRef)(null), Uw = (0, us.useRef)(null), Pw = (0, Ms.e)(ow), [xw, qw] = (0, us.useState)(!1), [kw, Qw] = (0, us.useState)(!1), [Mw, lw] = (0, us.useState)(!0), Cw = (0, us.useRef)(!1), [mw, gw] = (0, us.useState)(!1), rw = kw || !Mw && mw, [Dw, yw] = (0, us.useState)(!1), [Fw, zw] = (0, us.useState)(!0), [Ow, Iw] = (0, us.useState)(null), ew = Ws.min, [Bw, Hw] = (0, us.useState)(ew);
      Bw[0] === ew[0] && Bw[1] === ew[1] && Bw[2] === ew[2] || (Hw(ew), null !== Ow && Iw({
        ...Ow,
        position: jw(Ow.position, jw(Bw, bw(ew, -1)))
      }));
      const Tw = (0, us.useMemo)((() => function(ss) {
          return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
        }(Ws)), [Ws]),
        hw = (0, us.useMemo)((() => function(ss, ws) {
          const Gs = [],
            us = [];
          for (const [ns, cs] of Object.entries(ss.frequencies)) {
            const ss = Number(ns);
            for (const [ns, Es] of Object.entries(cs)) {
              const cs = Number(ns);
              for (const [ns, Ks] of Object.entries(Es)) Ks <= 0 || (Gs.push(ss - ws[0], cs - ws[1], Number(ns) - ws[2]), us.push(Ks))
            }
          }
          return {
            positions: Int32Array.from(Gs),
            values: Float64Array.from(us),
            count: us.length
          }
        }(ws, ew)), [ws, ew]),
        Sw = Fs * Kw.cameraFOV / 100,
        tw = Pw.height > 0 ? Pw.width / Pw.height : 1,
        Rw = (0, us.useMemo)((() => function(ss, ws) {
          return {
            min: [ss.min[0] - ws[0], ss.min[1] - ws[1], ss.min[2] - ws[2]],
            max: [ss.max[0] - ws[0] + 1, ss.max[1] - ws[1] + 1, ss.max[2] - ws[2] + 1]
          }
        }(Vs, ew)), [Vs, ew]),
        Ww = nw(Rw, tw, Sw),
        Vw = null !== Ow && void 0 !== Ow ? Ow : Ww,
        Lw = (0, us.useRef)({
          fittedView: Ww,
          fieldOfView: Sw,
          mouseSensitivity: Kw.mouseSensitivity,
          canLock: Mw
        });
      Lw.current = {
        fittedView: Ww,
        fieldOfView: Sw,
        mouseSensitivity: Kw.mouseSensitivity,
        canLock: Mw
      };
      const pw = (0, us.useMemo)((() => {
          if (!rw) return null;
          const ss = (ss, Gs, us) => {
              var ns, cs, Es;
              return null !== (ns = null === (cs = ws.frequencies[ss + ew[0]]) || void 0 === cs || null === (Es = cs[Gs + ew[1]]) || void 0 === Es ? void 0 : Es[us + ew[2]]) && void 0 !== ns ? ns : 0
            },
            us = function(ss, ws, Gs, us) {
              let ns = 0,
                cs = 1 / 0;
              for (const Us of [0, 1, 2]) {
                if (0 === ws[Us]) {
                  if (ss[Us] < 0 || ss[Us] > Gs[Us]) return null;
                  continue
                }
                const us = (0 - ss[Us]) / ws[Us],
                  Es = (Gs[Us] - ss[Us]) / ws[Us];
                ns = Math.max(ns, Math.min(us, Es)), cs = Math.min(cs, Math.max(us, Es))
              }
              if (ns > cs) return null;
              const Es = [0, 1, 2].map((us => Math.min(Gs[us] - 1, Math.max(0, Math.floor(ss[us] + ws[us] * ns))))),
                Ks = [0, 1, 2].map((ss => Math.sign(ws[ss]))),
                bs = [0, 1, 2].map((Gs => {
                  if (0 === Ks[Gs]) return 1 / 0;
                  return ((Ks[Gs] > 0 ? Es[Gs] + 1 : Es[Gs]) - ss[Gs]) / ws[Gs]
                })),
                os = [0, 1, 2].map((ss => 0 === Ks[ss] ? 1 / 0 : Math.abs(1 / ws[ss])));
              let Zs = null;
              for (;;) {
                const ss = us(Es[0], Es[1], Es[2]);
                if (ss >= 1) return Es;
                ss > 0 && (Zs = [Es[0], Es[1], Es[2]]);
                const ws = bs[0] < bs[1] ? bs[0] < bs[2] ? 0 : 2 : bs[1] < bs[2] ? 1 : 2;
                if (bs[ws] > cs) return Zs;
                if (Es[ws] += Ks[ws], bs[ws] += os[ws], Es[ws] < 0 || Es[ws] >= Gs[ws]) return Zs
              }
            }(Vw.position, Gw(Vw), Tw, ((ws, us, ns) => (0, ms.y)(ss(ws, us, ns), Gs, Ts)));
          return null === us ? null : {
            x: us[0] + ew[0],
            y: us[1] + ew[1],
            z: us[2] + ew[2],
            value: ss(us[0], us[1], us[2])
          }
        }), [rw, ws, ew, Vw, Tw, Gs, Ts]),
        {
          keyHandlers: vw
        } = (0, gs.i)({
          isEnabled: rw,
          claimedKeyCodes: Bs,
          iZ: ss => {
            Iw((ws => function(ss, ws) {
              const Gs = [Math.sin(ss.heading), 0, Math.cos(ss.heading)],
                us = jw(jw(bw(Gs, ws.forward), bw(uw(ss.heading), ws.right)), [0, ws.up, 0]);
              return {
                ...ss,
                position: jw(ss.position, us)
              }
            }(null !== ws && void 0 !== ws ? ws : Lw.current.fittedView, ss)))
          },
          onZoomChange: yw
        });
      (0, us.useEffect)((() => {
        const ss = Zw.current;
        if (!ss) return;
        let ws;
        try {
          ws = function(ss, ws) {
            const Gs = new ns.d(ss, !0, {
                stencil: !1
              }, !0),
              us = new cs.b(Gs),
              [xs, qs, ks] = ms.U;
            us.clearColor = new os.d(xs / 255, qs / 255, ks / 255, 1);
            const Qs = new Es.b("Heatmap3DCamera", Zs.AP.Zero(), us);
            Qs.fov = ws, Qs.minZ = .05;
            const Ms = new Ks.d("Heatmap3DLight", new Zs.AP(.4, 1, -.6), us);
            Ms.diffuse = os.Color3.White(), Ms.groundColor = os.Color3.Black(), Ms.specular = os.Color3.Black();
            const ls = new bs.StandardMaterial("Heatmap3DCellMaterial", us);
            ls.diffuseColor = new os.Color3(.4, .4, .4), ls.emissiveColor = new os.Color3(.62, .62, .62), ls.specularColor = os.Color3.Black();
            const Cs = (0, Us.e)("Heatmap3DCells", {
              size: 1
            }, us);
            Cs.material = ls, Cs.Pq = !1, Cs.XP = !0, Cs.isVisible = !1;
            const gs = (0, Us.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, us);
            gs.material = ls, gs.hasVertexAlpha = !0, gs.Pq = !1, gs.XP = !0, gs.isVisible = !1;
            const rs = new bs.StandardMaterial("Heatmap3DSchematicMaterial", us);
            rs.diffuseColor = new os.Color3(.6, .6, .6), rs.emissiveColor = new os.Color3(.4, .4, .4), rs.specularColor = os.Color3.Black();
            const Ds = (0, Us.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, us);
            Ds.material = rs, Ds.Pq = !1, Ds.XP = !0, Ds.isVisible = !1;
            const ys = (0, Ps.b)("Heatmap3DTarget", {
              lines: ww([-.52, -.52, -.52], [.52, .52, .52])
            }, us);
            return ys.color = new os.Color3(.06, .14, .23), ys.renderingGroupId = 1, ys.Pq = !1, ys.isVisible = !1, {
              engine: Gs,
              Zq: us,
              camera: Qs,
              cells: Cs,
              translucentCells: gs,
              translucent: {
                Oq: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Ds,
              targetOutline: ys,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ws,
              needsRender: !0
            }
          }(ss, Lw.current.fieldOfView)
        } catch (Gs) {
          return console.error("Failed to start the 3D heatmap", Gs), void qw(!0)
        }
        return Uw.current = ws, ws.engine.runRenderLoop((() => {
          const ss = ws.camera;
          ss.fov !== ws.targetFieldOfView && (ss.fov += (ws.targetFieldOfView - ss.fov) * (ss.fov > ws.targetFieldOfView ? .3 : .2), Math.abs(ws.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = ws.targetFieldOfView), ws.needsRender = !0), ws.needsRender && (ws.Zq.render(), ws.needsRender = !ws.Zq.isReady() || !ws.engine.areAllEffectsReady())
        })), () => {
          Uw.current = null, ws.engine.dispose()
        }
      }), []), (0, us.useEffect)((() => {
        const ss = Zw.current;
        if (!ss) return;
        const ws = () => {
            Cw.current = !1, Qw(document.pointerLockElement === ss)
          },
          Gs = () => {
            Cw.current && (Cw.current = !1, lw(!1))
          },
          us = ws => {
            const Gs = !Lw.current.canLock && document.activeElement === ss && 0 !== (1 & ws.buttons);
            if (document.pointerLockElement !== ss && !Gs) return;
            const us = Lw.current.mouseSensitivity * Ds.g;
            Iw((ss => function(ss, ws, Gs) {
              const us = 2 * Math.PI;
              return {
                ...ss,
                heading: ((ss.heading + ws) % us + us) % us,
                pitch: Math.max(-Rs, Math.min(Rs, ss.pitch + Gs))
              }
            }(null !== ss && void 0 !== ss ? ss : Lw.current.fittedView, ws.movementX * us, ws.movementY * us)))
          };
        return document.addEventListener("pointerlockchange", ws), document.addEventListener("pointerlockerror", Gs), document.addEventListener("pointermove", us), () => {
          document.removeEventListener("pointerlockchange", ws), document.removeEventListener("pointerlockerror", Gs), document.removeEventListener("pointermove", us), document.pointerLockElement === ss && (0, rs.c)()
        }
      }), []), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && 0 !== Pw.width && 0 !== Pw.height && (ss.engine.resize(), ss.needsRender = !0)
      }), [Pw.width, Pw.height]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && (ss.targetFieldOfView = Sw * (Dw ? zs : 1))
      }), [Sw, Dw]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && function(ss, ws, Gs, us) {
          const ns = [],
            cs = [],
            Es = [],
            Ks = [];
          for (let bs = 0; bs < ws.count; bs++) {
            const ss = ws.values[bs],
              os = (0, ms.y)(ss, Gs, us);
            if (os <= 0) continue;
            const [Zs, Us, Ps] = (0, ms.r)((0, ms.M)(ss, Gs)), xs = os >= 1;
            (xs ? ns : Es).push(ws.positions[3 * bs] + .5, ws.positions[3 * bs + 1] + .5, ws.positions[3 * bs + 2] + .5), (xs ? cs : Ks).push(Zs / 255, Us / 255, Ps / 255, os)
          }
          is(ss.cells, Float32Array.from(ns), Float32Array.from(cs), cs.length / 4), ss.translucent = {
            Oq: Float32Array.from(Es),
            colours: Float32Array.from(Ks),
            count: Ks.length / 4
          }, ss.translucentSortedFrom = null, sw(ss), ss.needsRender = !0
        }(ss, hw, Gs, Ts)
      }), [hw, Gs, Ts]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && function(ss, ws) {
          ss.chunkGridOrigin = ws, ss.chunkGridCentre = null, ds(ss)
        }(ss, Ws.min)
      }), [Ws]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && function(ss, ws, Gs) {
          const us = [],
            ns = [];
          if (null !== ws) {
            const {
              positions: ss,
              colours: cs,
              count: Es
            } = ws.surface;
            for (let ws = 0; ws < Es; ws++) {
              const Es = [ss[3 * ws], ss[3 * ws + 1], ss[3 * ws + 2]];
              [0, 1, 2].every((ss => Es[ss] >= Gs.min[ss] - Hs && Es[ss] <= Gs.max[ss] + Hs)) && (us.push(Es[0] - Gs.min[0] + .5, Es[1] - Gs.min[1] + .5, Es[2] - Gs.min[2] + .5), ns.push(cs[3 * ws] / 255, cs[3 * ws + 1] / 255, cs[3 * ws + 2] / 255, 1))
            }
          }
          is(ss.schematicBlocks, Float32Array.from(us), Float32Array.from(ns), ns.length / 4), ss.needsRender = !0
        }(ss, Ls, Ws)
      }), [Ls, Ws]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = Fw, ss.needsRender = !0)
      }), [Fw, Ws]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && function(ss, ws, Gs) {
          const {
            camera: us
          } = ss;
          us.position.set(ws.position[0], ws.position[1], ws.position[2]), us.rotation.set(ws.pitch, ws.heading, 0);
          const ns = (hs + 1) * qs.i.zo * Math.sqrt(3);
          us.maxZ = Math.max(ns, Math.hypot(...jw(ws.position, bw(Jw({
            min: [0, 0, 0],
            max: Gs
          }), -1))) + 2 * Math.hypot(...Gs)), ds(ss), sw(ss), ss.needsRender = !0
        }(ss, Vw, Tw)
      }), [Vw, Tw]), (0, us.useEffect)((() => {
        const ss = Uw.current;
        null !== ss && (ss.targetOutline.isVisible = null !== pw, null !== pw && ss.targetOutline.position.set(pw.x - ew[0] + .5, pw.y - ew[1] + .5, pw.z - ew[2] + .5), ss.needsRender = !0)
      }), [pw, ew]);
      return (0, ys.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: ow,
        children: [(0, ys.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Zw,
          style: {
            width: `${Pw.width}px`,
            height: `${Pw.height}px`
          },
          tabIndex: 0,
          "aria-label": Xs("3D heatmap"),
          onClick: () => {
            const ss = Zw.current;
            if (null === ss) return;
            if (ss.focus({
                preventScroll: !0
              }), kw || !Mw) return;
            const ws = ss.requestPointerLock();
            ws instanceof Promise ? ws.catch((ss => {
              ss instanceof DOMException && ("WrongDocumentError" === ss.name || "NotSupportedError" === ss.name) && lw(!1)
            })) : Cw.current = !0
          },
          ...vw,
          onKeyDown: ss => {
            if (rw && Os.has(ss.code)) return ss.preventDefault(), void(() => {
              const ss = Zw.current;
              null !== ss && document.pointerLockElement === ss ? (0, rs.c)() : null === ss || void 0 === ss || ss.blur()
            })();
            const ws = Is[ss.code];
            return rw && void 0 !== ws ? (ss.preventDefault(), void vs(ws)) : rw && (0, gs.e)("replayPlayPause", ss.code) && !(0, gs.e)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || as())) : rw && ss.code === es ? (ss.preventDefault(), void Ys()) : rw && ss.code === ts ? (ss.preventDefault(), void Iw(null)) : rw && ss.code === Ss ? (ss.preventDefault(), void zw((ss => !ss))) : void vw.onKeyDown(ss)
          },
          onFocus: () => {
            gw(!0)
          },
          onBlur: () => {
            gw(!1), vw.onBlur()
          }
        }), xw && (0, ys.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Xs("3D view isn't available in this browser.")
        }), rw && (0, ys.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, ys.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Vw.position.map(((ss, ws) => (ss + ew[ws]).toFixed(2))).join(" ")
        }), Fw && (0, ys.jsx)(As, {
          heading: Vw.heading,
          pitch: Vw.pitch,
          onViewFrom: ss => {
            const ws = bw(ss, -1),
              Gs = 0 === ws[1] ? {
                heading: Math.atan2(ws[0], ws[2]),
                pitch: 0
              } : {
                heading: Vw.heading,
                pitch: ws[1] < 0 ? Rs : -Rs
              };
            Iw(nw(Rw, tw, Sw, Gs))
          },
          onTurn: (ss, ws) => {
            Iw((Gs => function(ss, ws, Gs, us) {
              return Ew(ss, ws, {
                heading: ss.heading + Gs * fs,
                pitch: Math.max(-Rs, Math.min(Rs, ss.pitch + us * fs))
              })
            }(null !== Gs && void 0 !== Gs ? Gs : Lw.current.fittedView, Jw(Rw), ss, ws)))
          },
          onFlip: () => {
            Iw((ss => function(ss, ws) {
              return Ew(ss, ws, {
                heading: ss.heading + Math.PI,
                pitch: -ss.pitch
              })
            }(null !== ss && void 0 !== ss ? ss : Lw.current.fittedView, Jw(Rw))))
          }
        }), null !== pw && (0, ys.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ns ? Xs("studio:heatmapBlockReadout", {
            x: pw.x,
            y: pw.y,
            z: pw.z,
            count: (0, xs.I)(pw.value)
          }) : Ns(pw.x, pw.y, pw.z, pw.value)
        }), (0, ys.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [ps, (0, ys.jsx)(ls.cb, {
            active: null === Ow,
            onClick: () => {
              Iw(null)
            },
            children: (0, ys.jsx)(Cs.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function As(ss) {
      let {
        heading: ws,
        pitch: Gs,
        onViewFrom: ns,
        onTurn: cs,
        onFlip: Es
      } = ss;
      const {
        t: Ks
      } = (0, ks.B)(), bs = (0, us.useRef)(null), os = Gw({
        heading: ws,
        pitch: Gs
      }), Zs = uw(ws), Us = Zw(os, Zs), Ps = vs + Ys + 2, xs = ps.flatMap((ss => [1, -1].map((ws => {
        const Gs = bw(ss.direction, ws);
        return {
          ...ss,
          sign: ws,
          direction: Gs,
          endX: Ps + ow(Gs, Zs) * vs,
          endY: Ps - ow(Gs, Us) * vs,
          depth: ow(Gs, os)
        }
      })))).sort(((ss, ws) => ws.depth - ss.depth));
      return (0, ys.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Ps,
        height: 2 * Ps,
        "aria-hidden": !0,
        onPointerDown: ss => {
          var ws, Gs;
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const us = ss.target,
            ns = us.getAttribute("data-end");
          bs.current = {
            pointerId: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY,
            travel: 0,
            side: null === ns ? null : null !== (ws = null === (Gs = xs[Number(ns)]) || void 0 === Gs ? void 0 : Gs.direction) && void 0 !== ws ? ws : null,
            isOnMiddle: us.hasAttribute("data-middle")
          }
        },
        onPointerMove: ss => {
          const ws = bs.current;
          if (null === ws || ws.pointerId !== ss.pointerId) return;
          const Gs = ss.clientX - ws.x,
            us = ss.clientY - ws.y;
          ws.x = ss.clientX, ws.y = ss.clientY, ws.travel += Math.abs(Gs) + Math.abs(us), ws.travel >= Ns && cs(Gs, us)
        },
        onPointerUp: ss => {
          const ws = bs.current;
          bs.current = null, null === ws || ws.pointerId !== ss.pointerId || ws.travel >= Ns || (null !== ws.side ? ns(ws.side) : ws.isOnMiddle && Es())
        },
        onPointerCancel: () => {
          bs.current = null
        },
        children: [xs.map(((ss, ws) => {
          const Gs = ss.sign > 0;
          return (0, ys.jsxs)("g", {
            children: [(0, ys.jsx)("line", {
              x1: Ps,
              y1: Ps,
              x2: ss.endX,
              y2: ss.endY,
              stroke: ss.colour,
              strokeOpacity: Gs ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, ys.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ws,
              cx: ss.endX,
              cy: ss.endY,
              r: Gs ? Ys : Ys - 1,
              fill: ss.colour,
              fillOpacity: Gs ? 1 : .3,
              stroke: ss.colour,
              strokeWidth: Gs ? 0 : 1.5,
              children: (0, ys.jsx)("title", {
                children: `${Ks("View from")} ${Gs?"+":"\u2212"}${ss.name}`
              })
            }), Gs && (0, ys.jsx)("text", {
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
          }, `${Gs?"+":"-"}${ss.name}`)
        })), (0, ys.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Ps,
          cy: Ps,
          r: as,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, ys.jsx)("title", {
            children: Ks("View from the opposite side")
          })
        })]
      })
    }

    function ds(ss) {
      var ws, Gs, us;
      const {
        chunkGridOrigin: ns,
        camera: cs
      } = ss;
      if (null === ns) return;
      const Es = [cs.position.x, cs.position.y, cs.position.z],
        Ks = [0, 2].map((ss => Math.floor((Es[ss] + ns[ss]) / qs.i.zo))),
        bs = ss.chunkGridCentre;
      if (null !== bs && bs.every(((ss, ws) => ss === Ks[ws]))) return;
      const Us = null === (ws = null === (Gs = ss.chunkGrid) || void 0 === Gs ? void 0 : Gs.isVisible) || void 0 === ws || ws;
      null === (us = ss.chunkGrid) || void 0 === us || us.dispose();
      const [xs, ks] = [0, 2].map(((ss, ws) => {
        const Gs = [];
        for (let us = Ks[ws] - hs; us <= Ks[ws] + hs + 1; us++) Gs.push(us * qs.i.zo - ns[ss]);
        return Gs
      })), Qs = -ns[1], Ms = [];
      for (const os of ks) Ms.push([new Zs.AP(xs[0], Qs, os), new Zs.AP(xs[xs.length - 1], Qs, os)]);
      for (const os of xs) Ms.push([new Zs.AP(os, Qs, ks[0]), new Zs.AP(os, Qs, ks[ks.length - 1])]);
      const ls = (0, Ps.b)("Heatmap3DChunkGrid", {
        lines: Ms
      }, ss.Zq);
      ls.color = new os.Color3(.45, .6, .78), ls.Pq = !1, ls.isVisible = Us, ss.chunkGrid = ls, ss.chunkGridCentre = Ks, ss.needsRender = !0
    }

    function is(ss, ws, Gs, us) {
      ss.Fus("matrix", function(ss, ws) {
        const Gs = new Float32Array(16 * ws);
        for (let us = 0; us < ws; us++) {
          const ws = 16 * us;
          Gs[ws] = 1, Gs[ws + 5] = 1, Gs[ws + 10] = 1, Gs[ws + 12] = ss[3 * us], Gs[ws + 13] = ss[3 * us + 1], Gs[ws + 14] = ss[3 * us + 2], Gs[ws + 15] = 1
        }
        return Gs
      }(ws, us), 16, !0), ss.Fus("color", Gs, 4, !0), ss.isVisible = us > 0
    }

    function sw(ss) {
      const {
        camera: ws,
        translucent: Gs
      } = ss, us = [ws.position.x, ws.position.y, ws.position.z], ns = ss.translucentSortedFrom;
      if (null !== ns && Math.hypot(us[0] - ns[0], us[1] - ns[1], us[2] - ns[2]) < Ts) return;
      ss.translucentSortedFrom = us;
      const cs = new Float64Array(Gs.count),
        Es = new Uint32Array(Gs.count);
      for (let os = 0; os < Gs.count; os++) {
        const ss = Gs.Oq[3 * os] - us[0],
          ws = Gs.Oq[3 * os + 1] - us[1],
          ns = Gs.Oq[3 * os + 2] - us[2];
        cs[os] = ss * ss + ws * ws + ns * ns, Es[os] = os
      }
      Es.sort(((ss, ws) => cs[ws] - cs[ss]));
      const Ks = new Float32Array(3 * Gs.count),
        bs = new Float32Array(4 * Gs.count);
      Es.forEach(((ss, ws) => {
        Ks.set(Gs.Oq.subarray(3 * ss, 3 * ss + 3), 3 * ws), bs.set(Gs.colours.subarray(4 * ss, 4 * ss + 4), 4 * ws)
      })), is(ss.translucentCells, Ks, bs, Gs.count), ss.needsRender = !0
    }

    function ww(ss, ws) {
      const Gs = (Gs, us, ns) => new Zs.AP(0 === Gs ? ss[0] : ws[0], 0 === us ? ss[1] : ws[1], 0 === ns ? ss[2] : ws[2]),
        us = [];
      for (const ns of [0, 1])
        for (const ss of [0, 1]) us.push([Gs(0, ns, ss), Gs(1, ns, ss)], [Gs(ns, 0, ss), Gs(ns, 1, ss)], [Gs(ns, ss, 0), Gs(ns, ss, 1)]);
      return us
    }

    function Gw(ss) {
      return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
    }

    function uw(ss) {
      return [Math.cos(ss), 0, -Math.sin(ss)]
    }

    function nw(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Ws,
        pitch: Vs
      };
      const ns = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
        cs = Gw(us),
        Es = uw(us.heading),
        Ks = Zw(cs, Es),
        bs = Math.tan(Gs / 2),
        os = bs * ws;
      let Zs = 1;
      for (const Us of [-ns[0] / 2, ns[0] / 2])
        for (const ss of [-ns[1] / 2, ns[1] / 2])
          for (const ws of [-ns[2] / 2, ns[2] / 2]) {
            const Gs = [Us, ss, ws],
              us = ow(Gs, cs);
            Zs = Math.max(Zs, Math.abs(ow(Gs, Es)) / os - us, Math.abs(ow(Gs, Ks)) / bs - us)
          }
      return {
        position: jw([ss.min[0] + ns[0] / 2, ss.min[1] + ns[1] / 2, ss.min[2] + ns[2] / 2], bw(cs, -Zs * Ls)),
        heading: us.heading,
        pitch: us.pitch
      }
    }

    function Ew(ss, ws, Gs) {
      const us = Kw(ss),
        ns = Kw(Gs),
        cs = jw(ss.position, bw(ws, -1)),
        Es = [0, 1, 2].reduce(((ss, ws) => jw(ss, bw(ns[ws], ow(cs, us[ws])))), [0, 0, 0]);
      return {
        position: jw(ws, Es),
        heading: Gs.heading,
        pitch: Gs.pitch
      }
    }

    function Jw(ss) {
      return bw(jw(ss.min, ss.max), .5)
    }

    function Kw(ss) {
      const ws = Gw(ss),
        Gs = uw(ss.heading);
      return [ws, Gs, Zw(ws, Gs)]
    }

    function jw(ss, ws) {
      return [ss[0] + ws[0], ss[1] + ws[1], ss[2] + ws[2]]
    }

    function bw(ss, ws) {
      return [ss[0] * ws, ss[1] * ws, ss[2] * ws]
    }

    function ow(ss, ws) {
      return ss[0] * ws[0] + ss[1] * ws[1] + ss[2] * ws[2]
    }

    function Zw(ss, ws) {
      return [ss[1] * ws[2] - ss[2] * ws[1], ss[2] * ws[0] - ss[0] * ws[2], ss[0] * ws[1] - ss[1] * ws[0]]
    }
  },
  40691: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => os,
      C: () => Ms,
      D: () => Zs,
      H: () => bs,
      L: () => Us,
      c: () => us,
      g: () => ns,
      j: () => qs,
      n: () => xs,
      r: () => Ks,
      v: () => Qs,
      w: () => Ps
    });
    const us = Math.PI / 2 - .001,
      ns = .0066 * Math.PI / 180,
      cs = 2 * Math.PI,
      Es = 1e-9;

    function Ks(ss, ws) {
      ws.heading = ss.heading, ws.pitch = ss.pitch
    }

    function bs(ss, ws) {
      const Gs = ws - ss;
      return Gs - cs * Math.floor((Gs + Math.PI) / cs)
    }

    function os(ss, ws, Gs) {
      return ss + bs(ss, ws) * Gs
    }

    function Zs(ss) {
      if (!Number.isFinite(ss)) return ss;
      const ws = ss - cs * Math.floor(ss / cs);
      return ws < cs ? ws : 0
    }

    function Us(ss, ws) {
      return ss + bs(ss, ws)
    }

    function Ps(ss) {
      return ss < .5 ? 4 * ss * ss * ss : 1 - (-2 * ss + 2) ** 3 / 2
    }

    function xs(ss) {
      return Math.max(-us, Math.min(us, ss))
    }

    function qs(ss, ws, Gs) {
      const us = Math.cos(ws);
      return Gs[0] = us * Math.sin(ss), Gs[1] = -Math.sin(ws), Gs[2] = us * Math.cos(ss), Gs
    }

    function ks(ss, ws, Gs, us) {
      const ns = Math.sqrt(ss * ss + Gs * Gs);
      return ns < Es && Math.abs(ws) < Es || (ns >= Es && (us.heading = Math.atan2(ss, Gs)), us.pitch = xs(Math.atan2(-ws, ns) + 0)), us
    }

    function Qs(ss, ws) {
      return ks(ss[0], ss[1], ss[2], ws)
    }

    function Ms(ss, ws, Gs) {
      return ks(ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2], Gs)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);