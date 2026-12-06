export const id = 311;
export const ids = [311];
export const modules = {
  43403: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => ds
    });
    ts(8363);
    var ks = ts(49),
      os = ts(43406),
      Es = ts(43675),
      Ps = ts(43773),
      Os = ts(43803),
      zs = ts(43819),
      hs = ts(40275),
      ps = ts(40163),
      xs = ts(43947),
      Ds = ts(44009),
      qs = (ts(44041), ts(380)),
      fs = ts(831),
      Hs = ts(1428),
      Ts = ts(12),
      Ms = ts(4499),
      ws = ts(1766),
      Xs = ts(1679),
      As = ts(8359),
      Ss = ts(8365),
      us = ts(5878),
      ns = ts(1516);
    const vs = 1.2,
      ls = .2,
      Vs = .0066 * Math.PI / 180,
      Gs = new Set(["Escape", "KeyG"]),
      as = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Fs = "ArrowUp",
      Bs = new Set([...Object.keys(as), Fs, "ArrowDown"]),
      bs = 32,
      cs = 1,
      Ks = 10,
      Rs = "F4",
      Ls = "Period",
      gs = Math.PI / 2 - .001,
      Us = Math.PI / 6,
      ys = Math.PI / 6,
      Ws = 1.08,
      is = [{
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
      rs = 24,
      Zs = 7,
      Qs = 4,
      Is = .01,
      Ys = 4;

    function ds(ss) {
      let {
        heatmap: Cs,
        scale: ts,
        fullyOpaqueFrom: cs,
        bounds: Us,
        fitBounds: ys,
        schematic: Ws,
        controls: is,
        onStepTime: rs,
        onShowAllTime: Zs,
        onTogglePlaying: Qs,
        getReadout: Ys = null
      } = ss;
      const {
        t: ds
      } = (0, Hs.F)(), {
        clientEscMenuOptions: OC
      } = (0, Ts.j)(["clientEscMenuOptions"]), pC = (0, ks.useRef)(null), xC = (0, ks.useRef)(null), DC = (0, ks.useRef)(null), qC = (0, Ms.e)(pC), [fC, HC] = (0, ks.useState)(!1), [TC, MC] = (0, ks.useState)(!1), [wC, XC] = (0, ks.useState)(!0), AC = (0, ks.useRef)(!1), [SC, uC] = (0, ks.useState)(!1), nC = TC || !wC && SC, [vC, lC] = (0, ks.useState)(!1), [VC, GC] = (0, ks.useState)(!0), [aC, FC] = (0, ks.useState)(null), BC = Us.min, [bC, cC] = (0, ks.useState)(BC);
      bC[0] === BC[0] && bC[1] === BC[1] && bC[2] === BC[2] || (cC(BC), null !== aC && FC({
        ...aC,
        position: zC(aC.position, zC(bC, hC(BC, -1)))
      }));
      const KC = (0, ks.useMemo)((() => function(ss) {
          return [ss.max[0] - ss.min[0] + 1, ss.max[1] - ss.min[1] + 1, ss.max[2] - ss.min[2] + 1]
        }(Us)), [Us]),
        RC = (0, ks.useMemo)((() => function(ss, Cs) {
          const ts = [],
            ks = [];
          for (const [os, Es] of Object.entries(ss.frequencies)) {
            const ss = Number(os);
            for (const [os, Ps] of Object.entries(Es)) {
              const Es = Number(os);
              for (const [os, Os] of Object.entries(Ps)) Os <= 0 || (ts.push(ss - Cs[0], Es - Cs[1], Number(os) - Cs[2]), ks.push(Os))
            }
          }
          return {
            positions: Int32Array.from(ts),
            values: Float64Array.from(ks),
            count: ks.length
          }
        }(Cs, BC)), [Cs, BC]),
        LC = vs * OC.cameraFOV / 100,
        gC = qC.height > 0 ? qC.width / qC.height : 1,
        UC = (0, ks.useMemo)((() => function(ss, Cs) {
          return {
            min: [ss.min[0] - Cs[0], ss.min[1] - Cs[1], ss.min[2] - Cs[2]],
            max: [ss.max[0] - Cs[0] + 1, ss.max[1] - Cs[1] + 1, ss.max[2] - Cs[2] + 1]
          }
        }(ys, BC)), [ys, BC]),
        yC = oC(UC, gC, LC),
        WC = null !== aC && void 0 !== aC ? aC : yC,
        iC = (0, ks.useRef)({
          fittedView: yC,
          fieldOfView: LC,
          mouseSensitivity: OC.mouseSensitivity,
          canLock: wC
        });
      iC.current = {
        fittedView: yC,
        fieldOfView: LC,
        mouseSensitivity: OC.mouseSensitivity,
        canLock: wC
      };
      const rC = (0, ks.useMemo)((() => {
          if (!nC) return null;
          const ss = (ss, ts, ks) => {
              var os, Es, Ps;
              return null !== (os = null === (Es = Cs.frequencies[ss + BC[0]]) || void 0 === Es || null === (Ps = Es[ts + BC[1]]) || void 0 === Ps ? void 0 : Ps[ks + BC[2]]) && void 0 !== os ? os : 0
            },
            ks = function(ss, Cs, ts, ks) {
              let os = 0,
                Es = 1 / 0;
              for (const xs of [0, 1, 2]) {
                if (0 === Cs[xs]) {
                  if (ss[xs] < 0 || ss[xs] > ts[xs]) return null;
                  continue
                }
                const ks = (0 - ss[xs]) / Cs[xs],
                  Ps = (ts[xs] - ss[xs]) / Cs[xs];
                os = Math.max(os, Math.min(ks, Ps)), Es = Math.min(Es, Math.max(ks, Ps))
              }
              if (os > Es) return null;
              const Ps = [0, 1, 2].map((ks => Math.min(ts[ks] - 1, Math.max(0, Math.floor(ss[ks] + Cs[ks] * os))))),
                Os = [0, 1, 2].map((ss => Math.sign(Cs[ss]))),
                zs = [0, 1, 2].map((ts => {
                  if (0 === Os[ts]) return 1 / 0;
                  return ((Os[ts] > 0 ? Ps[ts] + 1 : Ps[ts]) - ss[ts]) / Cs[ts]
                })),
                hs = [0, 1, 2].map((ss => 0 === Os[ss] ? 1 / 0 : Math.abs(1 / Cs[ss])));
              let ps = null;
              for (;;) {
                const ss = ks(Ps[0], Ps[1], Ps[2]);
                if (ss >= 1) return Ps;
                ss > 0 && (ps = [Ps[0], Ps[1], Ps[2]]);
                const Cs = zs[0] < zs[1] ? zs[0] < zs[2] ? 0 : 2 : zs[1] < zs[2] ? 1 : 2;
                if (zs[Cs] > Es) return ps;
                if (Ps[Cs] += Os[Cs], zs[Cs] += hs[Cs], Ps[Cs] < 0 || Ps[Cs] >= ts[Cs]) return ps
              }
            }(WC.position, tC(WC), KC, ((Cs, ks, os) => (0, As.y)(ss(Cs, ks, os), ts, cs)));
          return null === ks ? null : {
            x: ks[0] + BC[0],
            y: ks[1] + BC[1],
            z: ks[2] + BC[2],
            value: ss(ks[0], ks[1], ks[2])
          }
        }), [nC, Cs, BC, WC, KC, ts, cs]),
        {
          keyHandlers: ZC
        } = (0, Ss.c)({
          isEnabled: nC,
          claimedKeyCodes: Bs,
          Pq: ss => {
            FC((Cs => function(ss, Cs) {
              const ts = [Math.sin(ss.heading), 0, Math.cos(ss.heading)],
                ks = zC(zC(hC(ts, Cs.forward), hC(kC(ss.heading), Cs.right)), [0, Cs.up, 0]);
              return {
                ...ss,
                position: zC(ss.position, ks)
              }
            }(null !== Cs && void 0 !== Cs ? Cs : iC.current.fittedView, ss)))
          },
          onZoomChange: lC
        });
      (0, ks.useEffect)((() => {
        const ss = xC.current;
        if (!ss) return;
        let Cs;
        try {
          Cs = function(ss, Cs) {
            const ts = new os.d(ss, !0, {
                stencil: !1
              }, !0),
              ks = new Es.e(ts),
              [qs, fs, Hs] = As.U;
            ks.clearColor = new hs.d(qs / 255, fs / 255, Hs / 255, 1);
            const Ts = new Ps.b("Heatmap3DCamera", ps.pH.Zero(), ks);
            Ts.fov = Cs, Ts.minZ = .05;
            const Ms = new Os.d("Heatmap3DLight", new ps.pH(.4, 1, -.6), ks);
            Ms.diffuse = hs.Color3.White(), Ms.groundColor = hs.Color3.Black(), Ms.specular = hs.Color3.Black();
            const ws = new zs.StandardMaterial("Heatmap3DCellMaterial", ks);
            ws.diffuseColor = new hs.Color3(.4, .4, .4), ws.emissiveColor = new hs.Color3(.62, .62, .62), ws.specularColor = hs.Color3.Black();
            const Xs = (0, xs.c)("Heatmap3DCells", {
              size: 1
            }, ks);
            Xs.material = ws, Xs.TT = !1, Xs.hH = !0, Xs.isVisible = !1;
            const Ss = (0, xs.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, ks);
            Ss.material = ws, Ss.hasVertexAlpha = !0, Ss.TT = !1, Ss.hH = !0, Ss.isVisible = !1;
            const us = new zs.StandardMaterial("Heatmap3DSchematicMaterial", ks);
            us.diffuseColor = new hs.Color3(.6, .6, .6), us.emissiveColor = new hs.Color3(.4, .4, .4), us.specularColor = hs.Color3.Black();
            const ns = (0, xs.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, ks);
            ns.material = us, ns.TT = !1, ns.hH = !0, ns.isVisible = !1;
            const vs = (0, Ds.c)("Heatmap3DTarget", {
              lines: CC([-.52, -.52, -.52], [.52, .52, .52])
            }, ks);
            return vs.color = new hs.Color3(.06, .14, .23), vs.renderingGroupId = 1, vs.TT = !1, vs.isVisible = !1, {
              engine: ts,
              fT: ks,
              camera: Ts,
              cells: Xs,
              translucentCells: Ss,
              translucent: {
                FT: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ns,
              targetOutline: vs,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Cs,
              needsRender: !0
            }
          }(ss, iC.current.fieldOfView)
        } catch (ts) {
          return console.error("Failed to start the 3D heatmap", ts), void HC(!0)
        }
        return DC.current = Cs, Cs.engine.runRenderLoop((() => {
          const ss = Cs.camera;
          ss.fov !== Cs.targetFieldOfView && (ss.fov += (Cs.targetFieldOfView - ss.fov) * (ss.fov > Cs.targetFieldOfView ? .3 : .2), Math.abs(Cs.targetFieldOfView - ss.fov) < 5e-4 && (ss.fov = Cs.targetFieldOfView), Cs.needsRender = !0), Cs.needsRender && (Cs.fT.render(), Cs.needsRender = !Cs.fT.isReady() || !Cs.engine.areAllEffectsReady())
        })), () => {
          DC.current = null, Cs.engine.dispose()
        }
      }), []), (0, ks.useEffect)((() => {
        const ss = xC.current;
        if (!ss) return;
        const Cs = () => {
            AC.current = !1, MC(document.pointerLockElement === ss)
          },
          ts = () => {
            AC.current && (AC.current = !1, XC(!1))
          },
          ks = Cs => {
            const ts = !iC.current.canLock && document.activeElement === ss && 0 !== (1 & Cs.buttons);
            if (document.pointerLockElement !== ss && !ts) return;
            const ks = iC.current.mouseSensitivity * Vs;
            FC((ss => function(ss, Cs, ts) {
              const ks = 2 * Math.PI;
              return {
                ...ss,
                heading: ((ss.heading + Cs) % ks + ks) % ks,
                pitch: Math.max(-gs, Math.min(gs, ss.pitch + ts))
              }
            }(null !== ss && void 0 !== ss ? ss : iC.current.fittedView, Cs.movementX * ks, Cs.movementY * ks)))
          };
        return document.addEventListener("pointerlockchange", Cs), document.addEventListener("pointerlockerror", ts), document.addEventListener("pointermove", ks), () => {
          document.removeEventListener("pointerlockchange", Cs), document.removeEventListener("pointerlockerror", ts), document.removeEventListener("pointermove", ks), document.pointerLockElement === ss && (0, us.d)()
        }
      }), []), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && 0 !== qC.width && 0 !== qC.height && (ss.engine.resize(), ss.needsRender = !0)
      }), [qC.width, qC.height]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && (ss.targetFieldOfView = LC * (vC ? ls : 1))
      }), [LC, vC]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && function(ss, Cs, ts, ks) {
          const os = [],
            Es = [],
            Ps = [],
            Os = [];
          for (let zs = 0; zs < Cs.count; zs++) {
            const ss = Cs.values[zs],
              hs = (0, As.y)(ss, ts, ks);
            if (hs <= 0) continue;
            const [ps, xs, Ds] = (0, As.q)((0, As.K)(ss, ts)), qs = hs >= 1;
            (qs ? os : Ps).push(Cs.positions[3 * zs] + .5, Cs.positions[3 * zs + 1] + .5, Cs.positions[3 * zs + 2] + .5), (qs ? Es : Os).push(ps / 255, xs / 255, Ds / 255, hs)
          }
          ms(ss.cells, Float32Array.from(os), Float32Array.from(Es), Es.length / 4), ss.translucent = {
            FT: Float32Array.from(Ps),
            colours: Float32Array.from(Os),
            count: Os.length / 4
          }, ss.translucentSortedFrom = null, sC(ss), ss.needsRender = !0
        }(ss, RC, ts, cs)
      }), [RC, ts, cs]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && function(ss, Cs) {
          ss.chunkGridOrigin = Cs, ss.chunkGridCentre = null, Ns(ss)
        }(ss, Us.min)
      }), [Us]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && function(ss, Cs, ts) {
          const ks = [],
            os = [];
          if (null !== Cs) {
            const {
              positions: ss,
              colours: Es,
              count: Ps
            } = Cs.surface;
            for (let Cs = 0; Cs < Ps; Cs++) {
              const Ps = [ss[3 * Cs], ss[3 * Cs + 1], ss[3 * Cs + 2]];
              [0, 1, 2].every((ss => Ps[ss] >= ts.min[ss] - bs && Ps[ss] <= ts.max[ss] + bs)) && (ks.push(Ps[0] - ts.min[0] + .5, Ps[1] - ts.min[1] + .5, Ps[2] - ts.min[2] + .5), os.push(Es[3 * Cs] / 255, Es[3 * Cs + 1] / 255, Es[3 * Cs + 2] / 255, 1))
            }
          }
          ms(ss.schematicBlocks, Float32Array.from(ks), Float32Array.from(os), os.length / 4), ss.needsRender = !0
        }(ss, Ws, Us)
      }), [Ws, Us]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && null !== ss.chunkGrid && (ss.chunkGrid.isVisible = VC, ss.needsRender = !0)
      }), [VC, Us]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && function(ss, Cs, ts) {
          const {
            camera: ks
          } = ss;
          ks.position.set(Cs.position[0], Cs.position[1], Cs.position[2]), ks.rotation.set(Cs.pitch, Cs.heading, 0);
          const os = (Ks + 1) * fs.f.Zx * Math.sqrt(3);
          ks.maxZ = Math.max(os, Math.hypot(...zC(Cs.position, hC(PC({
            min: [0, 0, 0],
            max: ts
          }), -1))) + 2 * Math.hypot(...ts)), Ns(ss), sC(ss), ss.needsRender = !0
        }(ss, WC, KC)
      }), [WC, KC]), (0, ks.useEffect)((() => {
        const ss = DC.current;
        null !== ss && (ss.targetOutline.isVisible = null !== rC, null !== rC && ss.targetOutline.position.set(rC.x - BC[0] + .5, rC.y - BC[1] + .5, rC.z - BC[2] + .5), ss.needsRender = !0)
      }), [rC, BC]);
      return (0, ns.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: pC,
        children: [(0, ns.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: xC,
          style: {
            width: `${qC.width}px`,
            height: `${qC.height}px`
          },
          tabIndex: 0,
          "aria-label": ds("3D heatmap"),
          onClick: () => {
            const ss = xC.current;
            if (null === ss) return;
            if (ss.focus({
                preventScroll: !0
              }), TC || !wC) return;
            const Cs = ss.requestPointerLock();
            Cs instanceof Promise ? Cs.catch((ss => {
              ss instanceof DOMException && ("WrongDocumentError" === ss.name || "NotSupportedError" === ss.name) && XC(!1)
            })) : AC.current = !0
          },
          ...ZC,
          onKeyDown: ss => {
            if (nC && Gs.has(ss.code)) return ss.preventDefault(), void(() => {
              const ss = xC.current;
              null !== ss && document.pointerLockElement === ss ? (0, us.d)() : null === ss || void 0 === ss || ss.blur()
            })();
            const Cs = as[ss.code];
            return nC && void 0 !== Cs ? (ss.preventDefault(), void rs(Cs)) : nC && (0, Ss.b)("replayPlayPause", ss.code) && !(0, Ss.b)("Zoom", ss.code) ? (ss.preventDefault(), void(ss.repeat || Qs())) : nC && ss.code === Fs ? (ss.preventDefault(), void Zs()) : nC && ss.code === Ls ? (ss.preventDefault(), void FC(null)) : nC && ss.code === Rs ? (ss.preventDefault(), void GC((ss => !ss))) : void ZC.onKeyDown(ss)
          },
          onFocus: () => {
            uC(!0)
          },
          onBlur: () => {
            uC(!1), ZC.onBlur()
          }
        }), fC && (0, ns.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: ds("3D view isn't available in this browser.")
        }), nC && (0, ns.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, ns.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: WC.position.map(((ss, Cs) => (ss + BC[Cs]).toFixed(2))).join(" ")
        }), VC && (0, ns.jsx)(es, {
          heading: WC.heading,
          pitch: WC.pitch,
          onViewFrom: ss => {
            const Cs = hC(ss, -1),
              ts = 0 === Cs[1] ? {
                heading: Math.atan2(Cs[0], Cs[2]),
                pitch: 0
              } : {
                heading: WC.heading,
                pitch: Cs[1] < 0 ? gs : -gs
              };
            FC(oC(UC, gC, LC, ts))
          },
          onTurn: (ss, Cs) => {
            FC((ts => function(ss, Cs, ts, ks) {
              return EC(ss, Cs, {
                heading: ss.heading + ts * Is,
                pitch: Math.max(-gs, Math.min(gs, ss.pitch + ks * Is))
              })
            }(null !== ts && void 0 !== ts ? ts : iC.current.fittedView, PC(UC), ss, Cs)))
          },
          onFlip: () => {
            FC((ss => function(ss, Cs) {
              return EC(ss, Cs, {
                heading: ss.heading + Math.PI,
                pitch: -ss.pitch
              })
            }(null !== ss && void 0 !== ss ? ss : iC.current.fittedView, PC(UC))))
          }
        }), null !== rC && (0, ns.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Ys ? ds("studio:heatmapBlockReadout", {
            x: rC.x,
            y: rC.y,
            z: rC.z,
            count: (0, qs.J)(rC.value)
          }) : Ys(rC.x, rC.y, rC.z, rC.value)
        }), (0, ns.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [is, (0, ns.jsx)(ws.P, {
            active: null === aC,
            onClick: () => {
              FC(null)
            },
            children: (0, ns.jsx)(Xs.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function es(ss) {
      let {
        heading: Cs,
        pitch: ts,
        onViewFrom: os,
        onTurn: Es,
        onFlip: Ps
      } = ss;
      const {
        t: Os
      } = (0, Hs.F)(), zs = (0, ks.useRef)(null), hs = tC({
        heading: Cs,
        pitch: ts
      }), ps = kC(Cs), xs = xC(hs, ps), Ds = rs + Zs + 2, qs = is.flatMap((ss => [1, -1].map((Cs => {
        const ts = hC(ss.direction, Cs);
        return {
          ...ss,
          sign: Cs,
          direction: ts,
          endX: Ds + pC(ts, ps) * rs,
          endY: Ds - pC(ts, xs) * rs,
          depth: pC(ts, hs)
        }
      })))).sort(((ss, Cs) => Cs.depth - ss.depth));
      return (0, ns.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Ds,
        height: 2 * Ds,
        "aria-hidden": !0,
        onPointerDown: ss => {
          var Cs, ts;
          ss.currentTarget.setPointerCapture(ss.pointerId);
          const ks = ss.target,
            os = ks.getAttribute("data-end");
          zs.current = {
            pointerId: ss.pointerId,
            x: ss.clientX,
            y: ss.clientY,
            travel: 0,
            side: null === os ? null : null !== (Cs = null === (ts = qs[Number(os)]) || void 0 === ts ? void 0 : ts.direction) && void 0 !== Cs ? Cs : null,
            isOnMiddle: ks.hasAttribute("data-middle")
          }
        },
        onPointerMove: ss => {
          const Cs = zs.current;
          if (null === Cs || Cs.pointerId !== ss.pointerId) return;
          const ts = ss.clientX - Cs.x,
            ks = ss.clientY - Cs.y;
          Cs.x = ss.clientX, Cs.y = ss.clientY, Cs.travel += Math.abs(ts) + Math.abs(ks), Cs.travel >= Ys && Es(ts, ks)
        },
        onPointerUp: ss => {
          const Cs = zs.current;
          zs.current = null, null === Cs || Cs.pointerId !== ss.pointerId || Cs.travel >= Ys || (null !== Cs.side ? os(Cs.side) : Cs.isOnMiddle && Ps())
        },
        onPointerCancel: () => {
          zs.current = null
        },
        children: [qs.map(((ss, Cs) => {
          const ts = ss.sign > 0;
          return (0, ns.jsxs)("g", {
            children: [(0, ns.jsx)("line", {
              x1: Ds,
              y1: Ds,
              x2: ss.endX,
              y2: ss.endY,
              stroke: ss.colour,
              strokeOpacity: ts ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, ns.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Cs,
              cx: ss.endX,
              cy: ss.endY,
              r: ts ? Zs : Zs - 1,
              fill: ss.colour,
              fillOpacity: ts ? 1 : .3,
              stroke: ss.colour,
              strokeWidth: ts ? 0 : 1.5,
              children: (0, ns.jsx)("title", {
                children: `${Os("View from")} ${ts?"+":"\u2212"}${ss.name}`
              })
            }), ts && (0, ns.jsx)("text", {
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
          }, `${ts?"+":"-"}${ss.name}`)
        })), (0, ns.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Ds,
          cy: Ds,
          r: Qs,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, ns.jsx)("title", {
            children: Os("View from the opposite side")
          })
        })]
      })
    }

    function Ns(ss) {
      var Cs, ts, ks;
      const {
        chunkGridOrigin: os,
        camera: Es
      } = ss;
      if (null === os) return;
      const Ps = [Es.position.x, Es.position.y, Es.position.z],
        Os = [0, 2].map((ss => Math.floor((Ps[ss] + os[ss]) / fs.f.Zx))),
        zs = ss.chunkGridCentre;
      if (null !== zs && zs.every(((ss, Cs) => ss === Os[Cs]))) return;
      const xs = null === (Cs = null === (ts = ss.chunkGrid) || void 0 === ts ? void 0 : ts.isVisible) || void 0 === Cs || Cs;
      null === (ks = ss.chunkGrid) || void 0 === ks || ks.dispose();
      const [qs, Hs] = [0, 2].map(((ss, Cs) => {
        const ts = [];
        for (let ks = Os[Cs] - Ks; ks <= Os[Cs] + Ks + 1; ks++) ts.push(ks * fs.f.Zx - os[ss]);
        return ts
      })), Ts = -os[1], Ms = [];
      for (const hs of Hs) Ms.push([new ps.pH(qs[0], Ts, hs), new ps.pH(qs[qs.length - 1], Ts, hs)]);
      for (const hs of qs) Ms.push([new ps.pH(hs, Ts, Hs[0]), new ps.pH(hs, Ts, Hs[Hs.length - 1])]);
      const ws = (0, Ds.c)("Heatmap3DChunkGrid", {
        lines: Ms
      }, ss.fT);
      ws.color = new hs.Color3(.45, .6, .78), ws.TT = !1, ws.isVisible = xs, ss.chunkGrid = ws, ss.chunkGridCentre = Os, ss.needsRender = !0
    }

    function ms(ss, Cs, ts, ks) {
      ss.vks("matrix", function(ss, Cs) {
        const ts = new Float32Array(16 * Cs);
        for (let ks = 0; ks < Cs; ks++) {
          const Cs = 16 * ks;
          ts[Cs] = 1, ts[Cs + 5] = 1, ts[Cs + 10] = 1, ts[Cs + 12] = ss[3 * ks], ts[Cs + 13] = ss[3 * ks + 1], ts[Cs + 14] = ss[3 * ks + 2], ts[Cs + 15] = 1
        }
        return ts
      }(Cs, ks), 16, !0), ss.vks("color", ts, 4, !0), ss.isVisible = ks > 0
    }

    function sC(ss) {
      const {
        camera: Cs,
        translucent: ts
      } = ss, ks = [Cs.position.x, Cs.position.y, Cs.position.z], os = ss.translucentSortedFrom;
      if (null !== os && Math.hypot(ks[0] - os[0], ks[1] - os[1], ks[2] - os[2]) < cs) return;
      ss.translucentSortedFrom = ks;
      const Es = new Float64Array(ts.count),
        Ps = new Uint32Array(ts.count);
      for (let hs = 0; hs < ts.count; hs++) {
        const ss = ts.FT[3 * hs] - ks[0],
          Cs = ts.FT[3 * hs + 1] - ks[1],
          os = ts.FT[3 * hs + 2] - ks[2];
        Es[hs] = ss * ss + Cs * Cs + os * os, Ps[hs] = hs
      }
      Ps.sort(((ss, Cs) => Es[Cs] - Es[ss]));
      const Os = new Float32Array(3 * ts.count),
        zs = new Float32Array(4 * ts.count);
      Ps.forEach(((ss, Cs) => {
        Os.set(ts.FT.subarray(3 * ss, 3 * ss + 3), 3 * Cs), zs.set(ts.colours.subarray(4 * ss, 4 * ss + 4), 4 * Cs)
      })), ms(ss.translucentCells, Os, zs, ts.count), ss.needsRender = !0
    }

    function CC(ss, Cs) {
      const ts = (ts, ks, os) => new ps.pH(0 === ts ? ss[0] : Cs[0], 0 === ks ? ss[1] : Cs[1], 0 === os ? ss[2] : Cs[2]),
        ks = [];
      for (const os of [0, 1])
        for (const ss of [0, 1]) ks.push([ts(0, os, ss), ts(1, os, ss)], [ts(os, 0, ss), ts(os, 1, ss)], [ts(os, ss, 0), ts(os, ss, 1)]);
      return ks
    }

    function tC(ss) {
      return [Math.sin(ss.heading) * Math.cos(ss.pitch), -Math.sin(ss.pitch), Math.cos(ss.heading) * Math.cos(ss.pitch)]
    }

    function kC(ss) {
      return [Math.cos(ss), 0, -Math.sin(ss)]
    }

    function oC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Us,
        pitch: ys
      };
      const os = [ss.max[0] - ss.min[0], ss.max[1] - ss.min[1], ss.max[2] - ss.min[2]],
        Es = tC(ks),
        Ps = kC(ks.heading),
        Os = xC(Es, Ps),
        zs = Math.tan(ts / 2),
        hs = zs * Cs;
      let ps = 1;
      for (const xs of [-os[0] / 2, os[0] / 2])
        for (const ss of [-os[1] / 2, os[1] / 2])
          for (const Cs of [-os[2] / 2, os[2] / 2]) {
            const ts = [xs, ss, Cs],
              ks = pC(ts, Es);
            ps = Math.max(ps, Math.abs(pC(ts, Ps)) / hs - ks, Math.abs(pC(ts, Os)) / zs - ks)
          }
      return {
        position: zC([ss.min[0] + os[0] / 2, ss.min[1] + os[1] / 2, ss.min[2] + os[2] / 2], hC(Es, -ps * Ws)),
        heading: ks.heading,
        pitch: ks.pitch
      }
    }

    function EC(ss, Cs, ts) {
      const ks = OC(ss),
        os = OC(ts),
        Es = zC(ss.position, hC(Cs, -1)),
        Ps = [0, 1, 2].reduce(((ss, Cs) => zC(ss, hC(os[Cs], pC(Es, ks[Cs])))), [0, 0, 0]);
      return {
        position: zC(Cs, Ps),
        heading: ts.heading,
        pitch: ts.pitch
      }
    }

    function PC(ss) {
      return hC(zC(ss.min, ss.max), .5)
    }

    function OC(ss) {
      const Cs = tC(ss),
        ts = kC(ss.heading);
      return [Cs, ts, xC(Cs, ts)]
    }

    function zC(ss, Cs) {
      return [ss[0] + Cs[0], ss[1] + Cs[1], ss[2] + Cs[2]]
    }

    function hC(ss, Cs) {
      return [ss[0] * Cs, ss[1] * Cs, ss[2] * Cs]
    }

    function pC(ss, Cs) {
      return ss[0] * Cs[0] + ss[1] * Cs[1] + ss[2] * Cs[2]
    }

    function xC(ss, Cs) {
      return [ss[1] * Cs[2] - ss[2] * Cs[1], ss[2] * Cs[0] - ss[0] * Cs[2], ss[0] * Cs[1] - ss[1] * Cs[0]]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);