export const id = 296;
export const ids = [296];
export const modules = {
  44663: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => ct
    });
    ht(8822);
    var Lt = ht(64),
      Rt = ht(44670),
      At = ht(44918),
      bt = ht(45033),
      Ut = ht(45076),
      Gt = ht(45088),
      et = ht(41327),
      kt = ht(41223),
      mt = ht(45238),
      Tt = ht(45300),
      Ot = (ht(45324), ht(417)),
      rt = ht(864),
      ft = ht(1418),
      Kt = ht(22),
      it = ht(5143),
      qt = ht(1762),
      ot = ht(1679),
      It = ht(8820),
      Qt = ht(8825),
      Yt = ht(6335),
      Bt = ht(40837),
      Dt = ht(1504);
    const Mt = 1.2,
      Ct = .2,
      jt = new Set(["Escape", "KeyG"]),
      lt = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Xt = "ArrowUp",
      st = new Set([...Object.keys(lt), Xt, "ArrowDown"]),
      dt = 32,
      Wt = 1,
      ut = 10,
      Pt = "F4",
      gt = "Period",
      Ft = Math.PI / 2 - .001,
      nt = Math.PI / 6,
      vt = Math.PI / 6,
      Zt = 1.08,
      yt = [{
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
      Nt = 24,
      wt = 7,
      xt = 4,
      Ht = .01,
      Vt = 4;

    function ct(tt) {
      let {
        heatmap: pt,
        scale: ht,
        fullyOpaqueFrom: Wt,
        bounds: nt,
        fitBounds: vt,
        schematic: Zt,
        controls: yt,
        onStepTime: Nt,
        onShowAllTime: wt,
        onTogglePlaying: xt,
        getReadout: Vt = null
      } = tt;
      const {
        t: ct
      } = (0, ft.A)(), {
        clientEscMenuOptions: bp
      } = (0, Kt.l)(["clientEscMenuOptions"]), ep = (0, Lt.useRef)(null), kp = (0, Lt.useRef)(null), mp = (0, Lt.useRef)(null), Tp = (0, it.e)(ep), [Op, rp] = (0, Lt.useState)(!1), [fp, Kp] = (0, Lt.useState)(!1), [ip, qp] = (0, Lt.useState)(!0), op = (0, Lt.useRef)(!1), [Ip, Qp] = (0, Lt.useState)(!1), Yp = fp || !ip && Ip, [Bp, Dp] = (0, Lt.useState)(!1), [Mp, Cp] = (0, Lt.useState)(!0), [jp, lp] = (0, Lt.useState)(null), Xp = nt.min, [sp, dp] = (0, Lt.useState)(Xp);
      sp[0] === Xp[0] && sp[1] === Xp[1] && sp[2] === Xp[2] || (dp(Xp), null !== jp && lp({
        ...jp,
        position: Up(jp.position, Up(sp, Gp(Xp, -1)))
      }));
      const Wp = (0, Lt.useMemo)((() => function(tt) {
          return [tt.max[0] - tt.min[0] + 1, tt.max[1] - tt.min[1] + 1, tt.max[2] - tt.min[2] + 1]
        }(nt)), [nt]),
        Pp = (0, Lt.useMemo)((() => function(tt, pt) {
          const ht = [],
            Lt = [];
          for (const [Rt, At] of Object.entries(tt.frequencies)) {
            const tt = Number(Rt);
            for (const [Rt, bt] of Object.entries(At)) {
              const At = Number(Rt);
              for (const [Rt, Ut] of Object.entries(bt)) Ut <= 0 || (ht.push(tt - pt[0], At - pt[1], Number(Rt) - pt[2]), Lt.push(Ut))
            }
          }
          return {
            positions: Int32Array.from(ht),
            values: Float64Array.from(Lt),
            count: Lt.length
          }
        }(pt, Xp)), [pt, Xp]),
        gp = Mt * bp.cameraFOV / 100,
        Fp = Tp.height > 0 ? Tp.width / Tp.height : 1,
        np = (0, Lt.useMemo)((() => function(tt, pt) {
          return {
            min: [tt.min[0] - pt[0], tt.min[1] - pt[1], tt.min[2] - pt[2]],
            max: [tt.max[0] - pt[0] + 1, tt.max[1] - pt[1] + 1, tt.max[2] - pt[2] + 1]
          }
        }(vt, Xp)), [vt, Xp]),
        vp = Lp(np, Fp, gp),
        Zp = null !== jp && void 0 !== jp ? jp : vp,
        yp = (0, Lt.useRef)({
          fittedView: vp,
          fieldOfView: gp,
          mouseSensitivity: bp.mouseSensitivity,
          canLock: ip
        });
      yp.current = {
        fittedView: vp,
        fieldOfView: gp,
        mouseSensitivity: bp.mouseSensitivity,
        canLock: ip
      };
      const Np = (0, Lt.useMemo)((() => {
          if (!Yp) return null;
          const tt = (tt, ht, Lt) => {
              var Rt, At, bt;
              return null !== (Rt = null === (At = pt.frequencies[tt + Xp[0]]) || void 0 === At || null === (bt = At[ht + Xp[1]]) || void 0 === bt ? void 0 : bt[Lt + Xp[2]]) && void 0 !== Rt ? Rt : 0
            },
            Lt = function(tt, pt, ht, Lt) {
              let Rt = 0,
                At = 1 / 0;
              for (const mt of [0, 1, 2]) {
                if (0 === pt[mt]) {
                  if (tt[mt] < 0 || tt[mt] > ht[mt]) return null;
                  continue
                }
                const Lt = (0 - tt[mt]) / pt[mt],
                  bt = (ht[mt] - tt[mt]) / pt[mt];
                Rt = Math.max(Rt, Math.min(Lt, bt)), At = Math.min(At, Math.max(Lt, bt))
              }
              if (Rt > At) return null;
              const bt = [0, 1, 2].map((Lt => Math.min(ht[Lt] - 1, Math.max(0, Math.floor(tt[Lt] + pt[Lt] * Rt))))),
                Ut = [0, 1, 2].map((tt => Math.sign(pt[tt]))),
                Gt = [0, 1, 2].map((ht => {
                  if (0 === Ut[ht]) return 1 / 0;
                  return ((Ut[ht] > 0 ? bt[ht] + 1 : bt[ht]) - tt[ht]) / pt[ht]
                })),
                et = [0, 1, 2].map((tt => 0 === Ut[tt] ? 1 / 0 : Math.abs(1 / pt[tt])));
              let kt = null;
              for (;;) {
                const tt = Lt(bt[0], bt[1], bt[2]);
                if (tt >= 1) return bt;
                tt > 0 && (kt = [bt[0], bt[1], bt[2]]);
                const pt = Gt[0] < Gt[1] ? Gt[0] < Gt[2] ? 0 : 2 : Gt[1] < Gt[2] ? 1 : 2;
                if (Gt[pt] > At) return kt;
                if (bt[pt] += Ut[pt], Gt[pt] += et[pt], bt[pt] < 0 || bt[pt] >= ht[pt]) return kt
              }
            }(Zp.position, pp(Zp), Wp, ((pt, Lt, Rt) => (0, It.u)(tt(pt, Lt, Rt), ht, Wt)));
          return null === Lt ? null : {
            x: Lt[0] + Xp[0],
            y: Lt[1] + Xp[1],
            z: Lt[2] + Xp[2],
            value: tt(Lt[0], Lt[1], Lt[2])
          }
        }), [Yp, pt, Xp, Zp, Wp, ht, Wt]),
        {
          keyHandlers: wp
        } = (0, Qt.e)({
          isEnabled: Yp,
          claimedKeyCodes: st,
          xT: tt => {
            lp((pt => function(tt, pt) {
              const ht = [Math.sin(tt.heading), 0, Math.cos(tt.heading)],
                Lt = Up(Up(Gp(ht, pt.forward), Gp(hp(tt.heading), pt.right)), [0, pt.up, 0]);
              return {
                ...tt,
                position: Up(tt.position, Lt)
              }
            }(null !== pt && void 0 !== pt ? pt : yp.current.fittedView, tt)))
          },
          onZoomChange: Dp
        });
      (0, Lt.useEffect)((() => {
        const tt = kp.current;
        if (!tt) return;
        let pt;
        try {
          pt = function(tt, pt) {
            const ht = new Rt.c(tt, !0, {
                stencil: !1
              }, !0),
              Lt = new At.c(ht),
              [Ot, rt, ft] = It.J;
            Lt.clearColor = new et.d(Ot / 255, rt / 255, ft / 255, 1);
            const Kt = new bt.b("Heatmap3DCamera", kt.ar.Zero(), Lt);
            Kt.fov = pt, Kt.minZ = .05;
            const it = new Ut.c("Heatmap3DLight", new kt.ar(.4, 1, -.6), Lt);
            it.diffuse = et.Color3.White(), it.groundColor = et.Color3.Black(), it.specular = et.Color3.Black();
            const qt = new Gt.StandardMaterial("Heatmap3DCellMaterial", Lt);
            qt.diffuseColor = new et.Color3(.4, .4, .4), qt.emissiveColor = new et.Color3(.62, .62, .62), qt.specularColor = et.Color3.Black();
            const ot = (0, mt.e)("Heatmap3DCells", {
              size: 1
            }, Lt);
            ot.material = qt, ot.GK = !1, ot.zr = !0, ot.isVisible = !1;
            const Qt = (0, mt.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, Lt);
            Qt.material = qt, Qt.hasVertexAlpha = !0, Qt.GK = !1, Qt.zr = !0, Qt.isVisible = !1;
            const Yt = new Gt.StandardMaterial("Heatmap3DSchematicMaterial", Lt);
            Yt.diffuseColor = new et.Color3(.6, .6, .6), Yt.emissiveColor = new et.Color3(.4, .4, .4), Yt.specularColor = et.Color3.Black();
            const Bt = (0, mt.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Lt);
            Bt.material = Yt, Bt.GK = !1, Bt.zr = !0, Bt.isVisible = !1;
            const Dt = (0, Tt.b)("Heatmap3DTarget", {
              lines: tp([-.52, -.52, -.52], [.52, .52, .52])
            }, Lt);
            return Dt.color = new et.Color3(.06, .14, .23), Dt.renderingGroupId = 1, Dt.GK = !1, Dt.isVisible = !1, {
              engine: ht,
              bK: Lt,
              camera: Kt,
              cells: ot,
              translucentCells: Qt,
              translucent: {
                IK: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Bt,
              targetOutline: Dt,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: pt,
              needsRender: !0
            }
          }(tt, yp.current.fieldOfView)
        } catch (ht) {
          return console.error("Failed to start the 3D heatmap", ht), void rp(!0)
        }
        return mp.current = pt, pt.engine.runRenderLoop((() => {
          const tt = pt.camera;
          tt.fov !== pt.targetFieldOfView && (tt.fov += (pt.targetFieldOfView - tt.fov) * (tt.fov > pt.targetFieldOfView ? .3 : .2), Math.abs(pt.targetFieldOfView - tt.fov) < 5e-4 && (tt.fov = pt.targetFieldOfView), pt.needsRender = !0), pt.needsRender && (pt.bK.render(), pt.needsRender = !pt.bK.isReady() || !pt.engine.areAllEffectsReady())
        })), () => {
          mp.current = null, pt.engine.dispose()
        }
      }), []), (0, Lt.useEffect)((() => {
        const tt = kp.current;
        if (!tt) return;
        const pt = () => {
            op.current = !1, Kp(document.pointerLockElement === tt)
          },
          ht = () => {
            op.current && (op.current = !1, qp(!1))
          },
          Lt = pt => {
            const ht = !yp.current.canLock && document.activeElement === tt && 0 !== (1 & pt.buttons);
            if (document.pointerLockElement !== tt && !ht) return;
            const Lt = yp.current.mouseSensitivity * Bt.d;
            lp((tt => function(tt, pt, ht) {
              const Lt = 2 * Math.PI;
              return {
                ...tt,
                heading: ((tt.heading + pt) % Lt + Lt) % Lt,
                pitch: Math.max(-Ft, Math.min(Ft, tt.pitch + ht))
              }
            }(null !== tt && void 0 !== tt ? tt : yp.current.fittedView, pt.movementX * Lt, pt.movementY * Lt)))
          };
        return document.addEventListener("pointerlockchange", pt), document.addEventListener("pointerlockerror", ht), document.addEventListener("pointermove", Lt), () => {
          document.removeEventListener("pointerlockchange", pt), document.removeEventListener("pointerlockerror", ht), document.removeEventListener("pointermove", Lt), document.pointerLockElement === tt && (0, Yt.c)()
        }
      }), []), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && 0 !== Tp.width && 0 !== Tp.height && (tt.engine.resize(), tt.needsRender = !0)
      }), [Tp.width, Tp.height]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && (tt.targetFieldOfView = gp * (Bp ? Ct : 1))
      }), [gp, Bp]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && function(tt, pt, ht, Lt) {
          const Rt = [],
            At = [],
            bt = [],
            Ut = [];
          for (let Gt = 0; Gt < pt.count; Gt++) {
            const tt = pt.values[Gt],
              et = (0, It.u)(tt, ht, Lt);
            if (et <= 0) continue;
            const [kt, mt, Tt] = (0, It.m)((0, It.C)(tt, ht)), Ot = et >= 1;
            (Ot ? Rt : bt).push(pt.positions[3 * Gt] + .5, pt.positions[3 * Gt + 1] + .5, pt.positions[3 * Gt + 2] + .5), (Ot ? At : Ut).push(kt / 255, mt / 255, Tt / 255, et)
          }
          St(tt.cells, Float32Array.from(Rt), Float32Array.from(At), At.length / 4), tt.translucent = {
            IK: Float32Array.from(bt),
            colours: Float32Array.from(Ut),
            count: Ut.length / 4
          }, tt.translucentSortedFrom = null, Jt(tt), tt.needsRender = !0
        }(tt, Pp, ht, Wt)
      }), [Pp, ht, Wt]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && function(tt, pt) {
          tt.chunkGridOrigin = pt, tt.chunkGridCentre = null, Et(tt)
        }(tt, nt.min)
      }), [nt]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && function(tt, pt, ht) {
          const Lt = [],
            Rt = [];
          if (null !== pt) {
            const {
              positions: tt,
              colours: At,
              count: bt
            } = pt.surface;
            for (let pt = 0; pt < bt; pt++) {
              const bt = [tt[3 * pt], tt[3 * pt + 1], tt[3 * pt + 2]];
              [0, 1, 2].every((tt => bt[tt] >= ht.min[tt] - dt && bt[tt] <= ht.max[tt] + dt)) && (Lt.push(bt[0] - ht.min[0] + .5, bt[1] - ht.min[1] + .5, bt[2] - ht.min[2] + .5), Rt.push(At[3 * pt] / 255, At[3 * pt + 1] / 255, At[3 * pt + 2] / 255, 1))
            }
          }
          St(tt.schematicBlocks, Float32Array.from(Lt), Float32Array.from(Rt), Rt.length / 4), tt.needsRender = !0
        }(tt, Zt, nt)
      }), [Zt, nt]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && null !== tt.chunkGrid && (tt.chunkGrid.isVisible = Mp, tt.needsRender = !0)
      }), [Mp, nt]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && function(tt, pt, ht) {
          const {
            camera: Lt
          } = tt;
          Lt.position.set(pt.position[0], pt.position[1], pt.position[2]), Lt.rotation.set(pt.pitch, pt.heading, 0);
          const Rt = (ut + 1) * rt.e.Bm * Math.sqrt(3);
          Lt.maxZ = Math.max(Rt, Math.hypot(...Up(pt.position, Gp(Ap({
            min: [0, 0, 0],
            max: ht
          }), -1))) + 2 * Math.hypot(...ht)), Et(tt), Jt(tt), tt.needsRender = !0
        }(tt, Zp, Wp)
      }), [Zp, Wp]), (0, Lt.useEffect)((() => {
        const tt = mp.current;
        null !== tt && (tt.targetOutline.isVisible = null !== Np, null !== Np && tt.targetOutline.position.set(Np.x - Xp[0] + .5, Np.y - Xp[1] + .5, Np.z - Xp[2] + .5), tt.needsRender = !0)
      }), [Np, Xp]);
      return (0, Dt.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: ep,
        children: [(0, Dt.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: kp,
          style: {
            width: `${Tp.width}px`,
            height: `${Tp.height}px`
          },
          tabIndex: 0,
          "aria-label": ct("3D heatmap"),
          onClick: () => {
            const tt = kp.current;
            if (null === tt) return;
            if (tt.focus({
                preventScroll: !0
              }), fp || !ip) return;
            const pt = tt.requestPointerLock();
            pt instanceof Promise ? pt.catch((tt => {
              tt instanceof DOMException && ("WrongDocumentError" === tt.name || "NotSupportedError" === tt.name) && qp(!1)
            })) : op.current = !0
          },
          ...wp,
          onKeyDown: tt => {
            if (Yp && jt.has(tt.code)) return tt.preventDefault(), void(() => {
              const tt = kp.current;
              null !== tt && document.pointerLockElement === tt ? (0, Yt.c)() : null === tt || void 0 === tt || tt.blur()
            })();
            const pt = lt[tt.code];
            return Yp && void 0 !== pt ? (tt.preventDefault(), void Nt(pt)) : Yp && (0, Qt.c)("replayPlayPause", tt.code) && !(0, Qt.c)("Zoom", tt.code) ? (tt.preventDefault(), void(tt.repeat || xt())) : Yp && tt.code === Xt ? (tt.preventDefault(), void wt()) : Yp && tt.code === gt ? (tt.preventDefault(), void lp(null)) : Yp && tt.code === Pt ? (tt.preventDefault(), void Cp((tt => !tt))) : void wp.onKeyDown(tt)
          },
          onFocus: () => {
            Qp(!0)
          },
          onBlur: () => {
            Qp(!1), wp.onBlur()
          }
        }), Op && (0, Dt.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: ct("3D view isn't available in this browser.")
        }), Yp && (0, Dt.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Dt.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Zp.position.map(((tt, pt) => (tt + Xp[pt]).toFixed(2))).join(" ")
        }), Mp && (0, Dt.jsx)(zt, {
          heading: Zp.heading,
          pitch: Zp.pitch,
          onViewFrom: tt => {
            const pt = Gp(tt, -1),
              ht = 0 === pt[1] ? {
                heading: Math.atan2(pt[0], pt[2]),
                pitch: 0
              } : {
                heading: Zp.heading,
                pitch: pt[1] < 0 ? Ft : -Ft
              };
            lp(Lp(np, Fp, gp, ht))
          },
          onTurn: (tt, pt) => {
            lp((ht => function(tt, pt, ht, Lt) {
              return Rp(tt, pt, {
                heading: tt.heading + ht * Ht,
                pitch: Math.max(-Ft, Math.min(Ft, tt.pitch + Lt * Ht))
              })
            }(null !== ht && void 0 !== ht ? ht : yp.current.fittedView, Ap(np), tt, pt)))
          },
          onFlip: () => {
            lp((tt => function(tt, pt) {
              return Rp(tt, pt, {
                heading: tt.heading + Math.PI,
                pitch: -tt.pitch
              })
            }(null !== tt && void 0 !== tt ? tt : yp.current.fittedView, Ap(np))))
          }
        }), null !== Np && (0, Dt.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Vt ? ct("studio:heatmapBlockReadout", {
            x: Np.x,
            y: Np.y,
            z: Np.z,
            count: (0, Ot.N)(Np.value)
          }) : Vt(Np.x, Np.y, Np.z, Np.value)
        }), (0, Dt.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [yt, (0, Dt.jsx)(qt.S, {
            active: null === jp,
            onClick: () => {
              lp(null)
            },
            children: (0, Dt.jsx)(ot.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function zt(tt) {
      let {
        heading: pt,
        pitch: ht,
        onViewFrom: Rt,
        onTurn: At,
        onFlip: bt
      } = tt;
      const {
        t: Ut
      } = (0, ft.A)(), Gt = (0, Lt.useRef)(null), et = pp({
        heading: pt,
        pitch: ht
      }), kt = hp(pt), mt = kp(et, kt), Tt = Nt + wt + 2, Ot = yt.flatMap((tt => [1, -1].map((pt => {
        const ht = Gp(tt.direction, pt);
        return {
          ...tt,
          sign: pt,
          direction: ht,
          endX: Tt + ep(ht, kt) * Nt,
          endY: Tt - ep(ht, mt) * Nt,
          depth: ep(ht, et)
        }
      })))).sort(((tt, pt) => pt.depth - tt.depth));
      return (0, Dt.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * Tt,
        height: 2 * Tt,
        "aria-hidden": !0,
        onPointerDown: tt => {
          var pt, ht;
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const Lt = tt.target,
            Rt = Lt.getAttribute("data-end");
          Gt.current = {
            pointerId: tt.pointerId,
            x: tt.clientX,
            y: tt.clientY,
            travel: 0,
            side: null === Rt ? null : null !== (pt = null === (ht = Ot[Number(Rt)]) || void 0 === ht ? void 0 : ht.direction) && void 0 !== pt ? pt : null,
            isOnMiddle: Lt.hasAttribute("data-middle")
          }
        },
        onPointerMove: tt => {
          const pt = Gt.current;
          if (null === pt || pt.pointerId !== tt.pointerId) return;
          const ht = tt.clientX - pt.x,
            Lt = tt.clientY - pt.y;
          pt.x = tt.clientX, pt.y = tt.clientY, pt.travel += Math.abs(ht) + Math.abs(Lt), pt.travel >= Vt && At(ht, Lt)
        },
        onPointerUp: tt => {
          const pt = Gt.current;
          Gt.current = null, null === pt || pt.pointerId !== tt.pointerId || pt.travel >= Vt || (null !== pt.side ? Rt(pt.side) : pt.isOnMiddle && bt())
        },
        onPointerCancel: () => {
          Gt.current = null
        },
        children: [Ot.map(((tt, pt) => {
          const ht = tt.sign > 0;
          return (0, Dt.jsxs)("g", {
            children: [(0, Dt.jsx)("line", {
              x1: Tt,
              y1: Tt,
              x2: tt.endX,
              y2: tt.endY,
              stroke: tt.colour,
              strokeOpacity: ht ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Dt.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": pt,
              cx: tt.endX,
              cy: tt.endY,
              r: ht ? wt : wt - 1,
              fill: tt.colour,
              fillOpacity: ht ? 1 : .3,
              stroke: tt.colour,
              strokeWidth: ht ? 0 : 1.5,
              children: (0, Dt.jsx)("title", {
                children: `${Ut("View from")} ${ht?"+":"\u2212"}${tt.name}`
              })
            }), ht && (0, Dt.jsx)("text", {
              pointerEvents: "none",
              x: tt.endX,
              y: tt.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: tt.name
            })]
          }, `${ht?"+":"-"}${tt.name}`)
        })), (0, Dt.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: Tt,
          cy: Tt,
          r: xt,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Dt.jsx)("title", {
            children: Ut("View from the opposite side")
          })
        })]
      })
    }

    function Et(tt) {
      var pt, ht, Lt;
      const {
        chunkGridOrigin: Rt,
        camera: At
      } = tt;
      if (null === Rt) return;
      const bt = [At.position.x, At.position.y, At.position.z],
        Ut = [0, 2].map((tt => Math.floor((bt[tt] + Rt[tt]) / rt.e.Bm))),
        Gt = tt.chunkGridCentre;
      if (null !== Gt && Gt.every(((tt, pt) => tt === Ut[pt]))) return;
      const mt = null === (pt = null === (ht = tt.chunkGrid) || void 0 === ht ? void 0 : ht.isVisible) || void 0 === pt || pt;
      null === (Lt = tt.chunkGrid) || void 0 === Lt || Lt.dispose();
      const [Ot, ft] = [0, 2].map(((tt, pt) => {
        const ht = [];
        for (let Lt = Ut[pt] - ut; Lt <= Ut[pt] + ut + 1; Lt++) ht.push(Lt * rt.e.Bm - Rt[tt]);
        return ht
      })), Kt = -Rt[1], it = [];
      for (const et of ft) it.push([new kt.ar(Ot[0], Kt, et), new kt.ar(Ot[Ot.length - 1], Kt, et)]);
      for (const et of Ot) it.push([new kt.ar(et, Kt, ft[0]), new kt.ar(et, Kt, ft[ft.length - 1])]);
      const qt = (0, Tt.b)("Heatmap3DChunkGrid", {
        lines: it
      }, tt.bK);
      qt.color = new et.Color3(.45, .6, .78), qt.GK = !1, qt.isVisible = mt, tt.chunkGrid = qt, tt.chunkGridCentre = Ut, tt.needsRender = !0
    }

    function St(tt, pt, ht, Lt) {
      tt.qLt("matrix", function(tt, pt) {
        const ht = new Float32Array(16 * pt);
        for (let Lt = 0; Lt < pt; Lt++) {
          const pt = 16 * Lt;
          ht[pt] = 1, ht[pt + 5] = 1, ht[pt + 10] = 1, ht[pt + 12] = tt[3 * Lt], ht[pt + 13] = tt[3 * Lt + 1], ht[pt + 14] = tt[3 * Lt + 2], ht[pt + 15] = 1
        }
        return ht
      }(pt, Lt), 16, !0), tt.qLt("color", ht, 4, !0), tt.isVisible = Lt > 0
    }

    function Jt(tt) {
      const {
        camera: pt,
        translucent: ht
      } = tt, Lt = [pt.position.x, pt.position.y, pt.position.z], Rt = tt.translucentSortedFrom;
      if (null !== Rt && Math.hypot(Lt[0] - Rt[0], Lt[1] - Rt[1], Lt[2] - Rt[2]) < Wt) return;
      tt.translucentSortedFrom = Lt;
      const At = new Float64Array(ht.count),
        bt = new Uint32Array(ht.count);
      for (let et = 0; et < ht.count; et++) {
        const tt = ht.IK[3 * et] - Lt[0],
          pt = ht.IK[3 * et + 1] - Lt[1],
          Rt = ht.IK[3 * et + 2] - Lt[2];
        At[et] = tt * tt + pt * pt + Rt * Rt, bt[et] = et
      }
      bt.sort(((tt, pt) => At[pt] - At[tt]));
      const Ut = new Float32Array(3 * ht.count),
        Gt = new Float32Array(4 * ht.count);
      bt.forEach(((tt, pt) => {
        Ut.set(ht.IK.subarray(3 * tt, 3 * tt + 3), 3 * pt), Gt.set(ht.colours.subarray(4 * tt, 4 * tt + 4), 4 * pt)
      })), St(tt.translucentCells, Ut, Gt, ht.count), tt.needsRender = !0
    }

    function tp(tt, pt) {
      const ht = (ht, Lt, Rt) => new kt.ar(0 === ht ? tt[0] : pt[0], 0 === Lt ? tt[1] : pt[1], 0 === Rt ? tt[2] : pt[2]),
        Lt = [];
      for (const Rt of [0, 1])
        for (const tt of [0, 1]) Lt.push([ht(0, Rt, tt), ht(1, Rt, tt)], [ht(Rt, 0, tt), ht(Rt, 1, tt)], [ht(Rt, tt, 0), ht(Rt, tt, 1)]);
      return Lt
    }

    function pp(tt) {
      return [Math.sin(tt.heading) * Math.cos(tt.pitch), -Math.sin(tt.pitch), Math.cos(tt.heading) * Math.cos(tt.pitch)]
    }

    function hp(tt) {
      return [Math.cos(tt), 0, -Math.sin(tt)]
    }

    function Lp(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: nt,
        pitch: vt
      };
      const Rt = [tt.max[0] - tt.min[0], tt.max[1] - tt.min[1], tt.max[2] - tt.min[2]],
        At = pp(Lt),
        bt = hp(Lt.heading),
        Ut = kp(At, bt),
        Gt = Math.tan(ht / 2),
        et = Gt * pt;
      let kt = 1;
      for (const mt of [-Rt[0] / 2, Rt[0] / 2])
        for (const tt of [-Rt[1] / 2, Rt[1] / 2])
          for (const pt of [-Rt[2] / 2, Rt[2] / 2]) {
            const ht = [mt, tt, pt],
              Lt = ep(ht, At);
            kt = Math.max(kt, Math.abs(ep(ht, bt)) / et - Lt, Math.abs(ep(ht, Ut)) / Gt - Lt)
          }
      return {
        position: Up([tt.min[0] + Rt[0] / 2, tt.min[1] + Rt[1] / 2, tt.min[2] + Rt[2] / 2], Gp(At, -kt * Zt)),
        heading: Lt.heading,
        pitch: Lt.pitch
      }
    }

    function Rp(tt, pt, ht) {
      const Lt = bp(tt),
        Rt = bp(ht),
        At = Up(tt.position, Gp(pt, -1)),
        bt = [0, 1, 2].reduce(((tt, pt) => Up(tt, Gp(Rt[pt], ep(At, Lt[pt])))), [0, 0, 0]);
      return {
        position: Up(pt, bt),
        heading: ht.heading,
        pitch: ht.pitch
      }
    }

    function Ap(tt) {
      return Gp(Up(tt.min, tt.max), .5)
    }

    function bp(tt) {
      const pt = pp(tt),
        ht = hp(tt.heading);
      return [pt, ht, kp(pt, ht)]
    }

    function Up(tt, pt) {
      return [tt[0] + pt[0], tt[1] + pt[1], tt[2] + pt[2]]
    }

    function Gp(tt, pt) {
      return [tt[0] * pt, tt[1] * pt, tt[2] * pt]
    }

    function ep(tt, pt) {
      return tt[0] * pt[0] + tt[1] * pt[1] + tt[2] * pt[2]
    }

    function kp(tt, pt) {
      return [tt[1] * pt[2] - tt[2] * pt[1], tt[2] * pt[0] - tt[0] * pt[2], tt[0] * pt[1] - tt[1] * pt[0]]
    }
  },
  40837: (tt, pt, ht) => {
    ht.d(pt, {
      C: () => Gt,
      D: () => mt,
      c: () => Lt,
      d: () => Rt,
      h: () => rt,
      j: () => Ot,
      m: () => Ut,
      p: () => Kt,
      s: () => Tt,
      t: () => et,
      v: () => it,
      y: () => kt
    });
    const Lt = Math.PI / 2 - .001,
      Rt = .0066 * Math.PI / 180,
      At = 2 * Math.PI,
      bt = 1e-9;

    function Ut(tt, pt) {
      pt.heading = tt.heading, pt.pitch = tt.pitch
    }

    function Gt(tt, pt) {
      const ht = pt - tt;
      return ht - At * Math.floor((ht + Math.PI) / At)
    }

    function et(tt, pt, ht) {
      return tt + Gt(tt, pt) * ht
    }

    function kt(tt) {
      if (!Number.isFinite(tt)) return tt;
      const pt = tt - At * Math.floor(tt / At);
      return pt < At ? pt : 0
    }

    function mt(tt, pt) {
      return tt + Gt(tt, pt)
    }

    function Tt(tt) {
      return tt < .5 ? 4 * tt * tt * tt : 1 - (-2 * tt + 2) ** 3 / 2
    }

    function Ot(tt) {
      return Math.max(-Lt, Math.min(Lt, tt))
    }

    function rt(tt, pt, ht) {
      const Lt = Math.cos(pt);
      return ht[0] = Lt * Math.sin(tt), ht[1] = -Math.sin(pt), ht[2] = Lt * Math.cos(tt), ht
    }

    function ft(tt, pt, ht, Lt) {
      const Rt = Math.sqrt(tt * tt + ht * ht);
      return Rt < bt && Math.abs(pt) < bt || (Rt >= bt && (Lt.heading = Math.atan2(tt, ht)), Lt.pitch = Ot(Math.atan2(-pt, Rt) + 0)), Lt
    }

    function Kt(tt, pt) {
      return ft(tt[0], tt[1], tt[2], pt)
    }

    function it(tt, pt, ht) {
      return ft(pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2], ht)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);