export const id = 289;
export const ids = [289];
export const modules = {
  43950: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => rx
    });
    gx(8526);
    var Zx = gx(74),
      Px = gx(43953),
      Ux = gx(44206),
      bx = gx(44310),
      Fx = gx(44353),
      fx = gx(44367),
      zx = gx(40777),
      kx = gx(40660),
      sx = gx(44506),
      ax = gx(44557),
      wx = (gx(44574), gx(462)),
      Nx = gx(909),
      lx = gx(1429),
      Ix = gx(24),
      cx = gx(4833),
      vx = gx(1770),
      dx = gx(1693),
      Yx = gx(8522),
      qx = gx(8530),
      hx = gx(6007),
      nx = gx(40247),
      ox = gx(1526);
    const Lx = 1.2,
      Tx = .2,
      Cx = new Set(["Escape", "KeyG"]),
      Hx = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Bx = "ArrowUp",
      ex = new Set([...Object.keys(Hx), Bx, "ArrowDown"]),
      Xx = 32,
      yx = 1,
      Dx = 10,
      Jx = "F4",
      Qx = "Period",
      Kx = Math.PI / 2 - .001,
      Wx = Math.PI / 6,
      tx = Math.PI / 6,
      Ox = 1.08,
      Vx = [{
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
      Mx = 24,
      Gx = 7,
      Sx = 4,
      ux = .01,
      ix = 4;

    function rx(xx) {
      let {
        heatmap: px,
        scale: gx,
        fullyOpaqueFrom: yx,
        bounds: Wx,
        fitBounds: tx,
        schematic: Ox,
        controls: Vx,
        onStepTime: Mx,
        onShowAllTime: Gx,
        onTogglePlaying: Sx,
        getReadout: ix = null
      } = xx;
      const {
        t: rx
      } = (0, lx.D)(), {
        clientEscMenuOptions: Up
      } = (0, Ix.p)(["clientEscMenuOptions"]), fp = (0, Zx.useRef)(null), zp = (0, Zx.useRef)(null), kp = (0, Zx.useRef)(null), sp = (0, cx.c)(fp), [ap, wp] = (0, Zx.useState)(!1), [Np, lp] = (0, Zx.useState)(!1), [Ip, cp] = (0, Zx.useState)(!0), vp = (0, Zx.useRef)(!1), [dp, Yp] = (0, Zx.useState)(!1), qp = Np || !Ip && dp, [hp, np] = (0, Zx.useState)(!1), [op, Lp] = (0, Zx.useState)(!0), [Tp, Cp] = (0, Zx.useState)(null), Hp = Wx.min, [Bp, ep] = (0, Zx.useState)(Hp);
      Bp[0] === Hp[0] && Bp[1] === Hp[1] && Bp[2] === Hp[2] || (ep(Hp), null !== Tp && Cp({
        ...Tp,
        position: bp(Tp.position, bp(Bp, Fp(Hp, -1)))
      }));
      const Xp = (0, Zx.useMemo)((() => function(xx) {
          return [xx.max[0] - xx.min[0] + 1, xx.max[1] - xx.min[1] + 1, xx.max[2] - xx.min[2] + 1]
        }(Wx)), [Wx]),
        yp = (0, Zx.useMemo)((() => function(xx, px) {
          const gx = [],
            Zx = [];
          for (const [Px, Ux] of Object.entries(xx.frequencies)) {
            const xx = Number(Px);
            for (const [Px, bx] of Object.entries(Ux)) {
              const Ux = Number(Px);
              for (const [Px, Fx] of Object.entries(bx)) Fx <= 0 || (gx.push(xx - px[0], Ux - px[1], Number(Px) - px[2]), Zx.push(Fx))
            }
          }
          return {
            positions: Int32Array.from(gx),
            values: Float64Array.from(Zx),
            count: Zx.length
          }
        }(px, Hp)), [px, Hp]),
        Dp = Lx * Up.cameraFOV / 100,
        Jp = sp.height > 0 ? sp.width / sp.height : 1,
        Qp = (0, Zx.useMemo)((() => function(xx, px) {
          return {
            min: [xx.min[0] - px[0], xx.min[1] - px[1], xx.min[2] - px[2]],
            max: [xx.max[0] - px[0] + 1, xx.max[1] - px[1] + 1, xx.max[2] - px[2] + 1]
          }
        }(tx, Hp)), [tx, Hp]),
        Kp = gp(Qp, Jp, Dp),
        Wp = null !== Tp && void 0 !== Tp ? Tp : Kp,
        tp = (0, Zx.useRef)({
          fittedView: Kp,
          fieldOfView: Dp,
          mouseSensitivity: Up.mouseSensitivity,
          canLock: Ip
        });
      tp.current = {
        fittedView: Kp,
        fieldOfView: Dp,
        mouseSensitivity: Up.mouseSensitivity,
        canLock: Ip
      };
      const Op = (0, Zx.useMemo)((() => {
          if (!qp) return null;
          const xx = (xx, gx, Zx) => {
              var Px, Ux, bx;
              return null !== (Px = null === (Ux = px.frequencies[xx + Hp[0]]) || void 0 === Ux || null === (bx = Ux[gx + Hp[1]]) || void 0 === bx ? void 0 : bx[Zx + Hp[2]]) && void 0 !== Px ? Px : 0
            },
            Zx = function(xx, px, gx, Zx) {
              let Px = 0,
                Ux = 1 / 0;
              for (const sx of [0, 1, 2]) {
                if (0 === px[sx]) {
                  if (xx[sx] < 0 || xx[sx] > gx[sx]) return null;
                  continue
                }
                const Zx = (0 - xx[sx]) / px[sx],
                  bx = (gx[sx] - xx[sx]) / px[sx];
                Px = Math.max(Px, Math.min(Zx, bx)), Ux = Math.min(Ux, Math.max(Zx, bx))
              }
              if (Px > Ux) return null;
              const bx = [0, 1, 2].map((Zx => Math.min(gx[Zx] - 1, Math.max(0, Math.floor(xx[Zx] + px[Zx] * Px))))),
                Fx = [0, 1, 2].map((xx => Math.sign(px[xx]))),
                fx = [0, 1, 2].map((gx => {
                  if (0 === Fx[gx]) return 1 / 0;
                  return ((Fx[gx] > 0 ? bx[gx] + 1 : bx[gx]) - xx[gx]) / px[gx]
                })),
                zx = [0, 1, 2].map((xx => 0 === Fx[xx] ? 1 / 0 : Math.abs(1 / px[xx])));
              let kx = null;
              for (;;) {
                const xx = Zx(bx[0], bx[1], bx[2]);
                if (xx >= 1) return bx;
                xx > 0 && (kx = [bx[0], bx[1], bx[2]]);
                const px = fx[0] < fx[1] ? fx[0] < fx[2] ? 0 : 2 : fx[1] < fx[2] ? 1 : 2;
                if (fx[px] > Ux) return kx;
                if (bx[px] += Fx[px], fx[px] += zx[px], bx[px] < 0 || bx[px] >= gx[px]) return kx
              }
            }(Wp.position, xp(Wp), Xp, ((px, Zx, Px) => (0, Yx.v)(xx(px, Zx, Px), gx, yx)));
          return null === Zx ? null : {
            x: Zx[0] + Hp[0],
            y: Zx[1] + Hp[1],
            z: Zx[2] + Hp[2],
            value: xx(Zx[0], Zx[1], Zx[2])
          }
        }), [qp, px, Hp, Wp, Xp, gx, yx]),
        {
          keyHandlers: Vp
        } = (0, qx.f)({
          isEnabled: qp,
          claimedKeyCodes: ex,
          ma: xx => {
            Cp((px => function(xx, px) {
              const gx = [Math.sin(xx.heading), 0, Math.cos(xx.heading)],
                Zx = bp(bp(Fp(gx, px.forward), Fp(pp(xx.heading), px.right)), [0, px.up, 0]);
              return {
                ...xx,
                position: bp(xx.position, Zx)
              }
            }(null !== px && void 0 !== px ? px : tp.current.fittedView, xx)))
          },
          onZoomChange: np
        });
      (0, Zx.useEffect)((() => {
        const xx = zp.current;
        if (!xx) return;
        let px;
        try {
          px = function(xx, px) {
            const gx = new Px.c(xx, !0, {
                stencil: !1
              }, !0),
              Zx = new Ux.c(gx),
              [wx, Nx, lx] = Yx.O;
            Zx.clearColor = new zx.b(wx / 255, Nx / 255, lx / 255, 1);
            const Ix = new bx.e("Heatmap3DCamera", kx.rN.Zero(), Zx);
            Ix.fov = px, Ix.minZ = .05;
            const cx = new Fx.d("Heatmap3DLight", new kx.rN(.4, 1, -.6), Zx);
            cx.diffuse = zx.Color3.White(), cx.groundColor = zx.Color3.Black(), cx.specular = zx.Color3.Black();
            const vx = new fx.StandardMaterial("Heatmap3DCellMaterial", Zx);
            vx.diffuseColor = new zx.Color3(.4, .4, .4), vx.emissiveColor = new zx.Color3(.62, .62, .62), vx.specularColor = zx.Color3.Black();
            const dx = (0, sx.c)("Heatmap3DCells", {
              size: 1
            }, Zx);
            dx.material = vx, dx.xI = !1, dx.iN = !0, dx.isVisible = !1;
            const qx = (0, sx.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, Zx);
            qx.material = vx, qx.hasVertexAlpha = !0, qx.xI = !1, qx.iN = !0, qx.isVisible = !1;
            const hx = new fx.StandardMaterial("Heatmap3DSchematicMaterial", Zx);
            hx.diffuseColor = new zx.Color3(.6, .6, .6), hx.emissiveColor = new zx.Color3(.4, .4, .4), hx.specularColor = zx.Color3.Black();
            const nx = (0, sx.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Zx);
            nx.material = hx, nx.xI = !1, nx.iN = !0, nx.isVisible = !1;
            const ox = (0, ax.b)("Heatmap3DTarget", {
              lines: Ax([-.52, -.52, -.52], [.52, .52, .52])
            }, Zx);
            return ox.color = new zx.Color3(.06, .14, .23), ox.renderingGroupId = 1, ox.xI = !1, ox.isVisible = !1, {
              engine: gx,
              Rl: Zx,
              camera: Ix,
              cells: dx,
              translucentCells: qx,
              translucent: {
                NI: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: nx,
              targetOutline: ox,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: px,
              needsRender: !0
            }
          }(xx, tp.current.fieldOfView)
        } catch (gx) {
          return console.error("Failed to start the 3D heatmap", gx), void wp(!0)
        }
        return kp.current = px, px.engine.runRenderLoop((() => {
          const xx = px.camera;
          xx.fov !== px.targetFieldOfView && (xx.fov += (px.targetFieldOfView - xx.fov) * (xx.fov > px.targetFieldOfView ? .3 : .2), Math.abs(px.targetFieldOfView - xx.fov) < 5e-4 && (xx.fov = px.targetFieldOfView), px.needsRender = !0), px.needsRender && (px.Rl.render(), px.needsRender = !px.Rl.isReady() || !px.engine.areAllEffectsReady())
        })), () => {
          kp.current = null, px.engine.dispose()
        }
      }), []), (0, Zx.useEffect)((() => {
        const xx = zp.current;
        if (!xx) return;
        const px = () => {
            vp.current = !1, lp(document.pointerLockElement === xx)
          },
          gx = () => {
            vp.current && (vp.current = !1, cp(!1))
          },
          Zx = px => {
            const gx = !tp.current.canLock && document.activeElement === xx && 0 !== (1 & px.buttons);
            if (document.pointerLockElement !== xx && !gx) return;
            const Zx = tp.current.mouseSensitivity * nx.g;
            Cp((xx => function(xx, px, gx) {
              const Zx = 2 * Math.PI;
              return {
                ...xx,
                heading: ((xx.heading + px) % Zx + Zx) % Zx,
                pitch: Math.max(-Kx, Math.min(Kx, xx.pitch + gx))
              }
            }(null !== xx && void 0 !== xx ? xx : tp.current.fittedView, px.movementX * Zx, px.movementY * Zx)))
          };
        return document.addEventListener("pointerlockchange", px), document.addEventListener("pointerlockerror", gx), document.addEventListener("pointermove", Zx), () => {
          document.removeEventListener("pointerlockchange", px), document.removeEventListener("pointerlockerror", gx), document.removeEventListener("pointermove", Zx), document.pointerLockElement === xx && (0, hx.b)()
        }
      }), []), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && 0 !== sp.width && 0 !== sp.height && (xx.engine.resize(), xx.needsRender = !0)
      }), [sp.width, sp.height]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && (xx.targetFieldOfView = Dp * (hp ? Tx : 1))
      }), [Dp, hp]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && function(xx, px, gx, Zx) {
          const Px = [],
            Ux = [],
            bx = [],
            Fx = [];
          for (let fx = 0; fx < px.count; fx++) {
            const xx = px.values[fx],
              zx = (0, Yx.v)(xx, gx, Zx);
            if (zx <= 0) continue;
            const [kx, sx, ax] = (0, Yx.o)((0, Yx.F)(xx, gx)), wx = zx >= 1;
            (wx ? Px : bx).push(px.positions[3 * fx] + .5, px.positions[3 * fx + 1] + .5, px.positions[3 * fx + 2] + .5), (wx ? Ux : Fx).push(kx / 255, sx / 255, ax / 255, zx)
          }
          jx(xx.cells, Float32Array.from(Px), Float32Array.from(Ux), Ux.length / 4), xx.translucent = {
            NI: Float32Array.from(bx),
            colours: Float32Array.from(Fx),
            count: Fx.length / 4
          }, xx.translucentSortedFrom = null, Rx(xx), xx.needsRender = !0
        }(xx, yp, gx, yx)
      }), [yp, gx, yx]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && function(xx, px) {
          xx.chunkGridOrigin = px, xx.chunkGridCentre = null, Ex(xx)
        }(xx, Wx.min)
      }), [Wx]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && function(xx, px, gx) {
          const Zx = [],
            Px = [];
          if (null !== px) {
            const {
              positions: xx,
              colours: Ux,
              count: bx
            } = px.surface;
            for (let px = 0; px < bx; px++) {
              const bx = [xx[3 * px], xx[3 * px + 1], xx[3 * px + 2]];
              [0, 1, 2].every((xx => bx[xx] >= gx.min[xx] - Xx && bx[xx] <= gx.max[xx] + Xx)) && (Zx.push(bx[0] - gx.min[0] + .5, bx[1] - gx.min[1] + .5, bx[2] - gx.min[2] + .5), Px.push(Ux[3 * px] / 255, Ux[3 * px + 1] / 255, Ux[3 * px + 2] / 255, 1))
            }
          }
          jx(xx.schematicBlocks, Float32Array.from(Zx), Float32Array.from(Px), Px.length / 4), xx.needsRender = !0
        }(xx, Ox, Wx)
      }), [Ox, Wx]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && null !== xx.chunkGrid && (xx.chunkGrid.isVisible = op, xx.needsRender = !0)
      }), [op, Wx]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && function(xx, px, gx) {
          const {
            camera: Zx
          } = xx;
          Zx.position.set(px.position[0], px.position[1], px.position[2]), Zx.rotation.set(px.pitch, px.heading, 0);
          const Px = (Dx + 1) * Nx.f.Is * Math.sqrt(3);
          Zx.maxZ = Math.max(Px, Math.hypot(...bp(px.position, Fp(Pp({
            min: [0, 0, 0],
            max: gx
          }), -1))) + 2 * Math.hypot(...gx)), Ex(xx), Rx(xx), xx.needsRender = !0
        }(xx, Wp, Xp)
      }), [Wp, Xp]), (0, Zx.useEffect)((() => {
        const xx = kp.current;
        null !== xx && (xx.targetOutline.isVisible = null !== Op, null !== Op && xx.targetOutline.position.set(Op.x - Hp[0] + .5, Op.y - Hp[1] + .5, Op.z - Hp[2] + .5), xx.needsRender = !0)
      }), [Op, Hp]);
      return (0, ox.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: fp,
        children: [(0, ox.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: zp,
          style: {
            width: `${sp.width}px`,
            height: `${sp.height}px`
          },
          tabIndex: 0,
          "aria-label": rx("3D heatmap"),
          onClick: () => {
            const xx = zp.current;
            if (null === xx) return;
            if (xx.focus({
                preventScroll: !0
              }), Np || !Ip) return;
            const px = xx.requestPointerLock();
            px instanceof Promise ? px.catch((xx => {
              xx instanceof DOMException && ("WrongDocumentError" === xx.name || "NotSupportedError" === xx.name) && cp(!1)
            })) : vp.current = !0
          },
          ...Vp,
          onKeyDown: xx => {
            if (qp && Cx.has(xx.code)) return xx.preventDefault(), void(() => {
              const xx = zp.current;
              null !== xx && document.pointerLockElement === xx ? (0, hx.b)() : null === xx || void 0 === xx || xx.blur()
            })();
            const px = Hx[xx.code];
            return qp && void 0 !== px ? (xx.preventDefault(), void Mx(px)) : qp && (0, qx.c)("replayPlayPause", xx.code) && !(0, qx.c)("Zoom", xx.code) ? (xx.preventDefault(), void(xx.repeat || Sx())) : qp && xx.code === Bx ? (xx.preventDefault(), void Gx()) : qp && xx.code === Qx ? (xx.preventDefault(), void Cp(null)) : qp && xx.code === Jx ? (xx.preventDefault(), void Lp((xx => !xx))) : void Vp.onKeyDown(xx)
          },
          onFocus: () => {
            Yp(!0)
          },
          onBlur: () => {
            Yp(!1), Vp.onBlur()
          }
        }), ap && (0, ox.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: rx("3D view isn't available in this browser.")
        }), qp && (0, ox.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, ox.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: Wp.position.map(((xx, px) => (xx + Hp[px]).toFixed(2))).join(" ")
        }), op && (0, ox.jsx)(mx, {
          heading: Wp.heading,
          pitch: Wp.pitch,
          onViewFrom: xx => {
            const px = Fp(xx, -1),
              gx = 0 === px[1] ? {
                heading: Math.atan2(px[0], px[2]),
                pitch: 0
              } : {
                heading: Wp.heading,
                pitch: px[1] < 0 ? Kx : -Kx
              };
            Cp(gp(Qp, Jp, Dp, gx))
          },
          onTurn: (xx, px) => {
            Cp((gx => function(xx, px, gx, Zx) {
              return Zp(xx, px, {
                heading: xx.heading + gx * ux,
                pitch: Math.max(-Kx, Math.min(Kx, xx.pitch + Zx * ux))
              })
            }(null !== gx && void 0 !== gx ? gx : tp.current.fittedView, Pp(Qp), xx, px)))
          },
          onFlip: () => {
            Cp((xx => function(xx, px) {
              return Zp(xx, px, {
                heading: xx.heading + Math.PI,
                pitch: -xx.pitch
              })
            }(null !== xx && void 0 !== xx ? xx : tp.current.fittedView, Pp(Qp))))
          }
        }), null !== Op && (0, ox.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === ix ? rx("studio:heatmapBlockReadout", {
            x: Op.x,
            y: Op.y,
            z: Op.z,
            count: (0, wx.S)(Op.value)
          }) : ix(Op.x, Op.y, Op.z, Op.value)
        }), (0, ox.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Vx, (0, ox.jsx)(vx.S, {
            active: null === Tp,
            onClick: () => {
              Cp(null)
            },
            children: (0, ox.jsx)(dx.b, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function mx(xx) {
      let {
        heading: px,
        pitch: gx,
        onViewFrom: Px,
        onTurn: Ux,
        onFlip: bx
      } = xx;
      const {
        t: Fx
      } = (0, lx.D)(), fx = (0, Zx.useRef)(null), zx = xp({
        heading: px,
        pitch: gx
      }), kx = pp(px), sx = zp(zx, kx), ax = Mx + Gx + 2, wx = Vx.flatMap((xx => [1, -1].map((px => {
        const gx = Fp(xx.direction, px);
        return {
          ...xx,
          sign: px,
          direction: gx,
          endX: ax + fp(gx, kx) * Mx,
          endY: ax - fp(gx, sx) * Mx,
          depth: fp(gx, zx)
        }
      })))).sort(((xx, px) => px.depth - xx.depth));
      return (0, ox.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ax,
        height: 2 * ax,
        "aria-hidden": !0,
        onPointerDown: xx => {
          var px, gx;
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const Zx = xx.target,
            Px = Zx.getAttribute("data-end");
          fx.current = {
            pointerId: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY,
            travel: 0,
            side: null === Px ? null : null !== (px = null === (gx = wx[Number(Px)]) || void 0 === gx ? void 0 : gx.direction) && void 0 !== px ? px : null,
            isOnMiddle: Zx.hasAttribute("data-middle")
          }
        },
        onPointerMove: xx => {
          const px = fx.current;
          if (null === px || px.pointerId !== xx.pointerId) return;
          const gx = xx.clientX - px.x,
            Zx = xx.clientY - px.y;
          px.x = xx.clientX, px.y = xx.clientY, px.travel += Math.abs(gx) + Math.abs(Zx), px.travel >= ix && Ux(gx, Zx)
        },
        onPointerUp: xx => {
          const px = fx.current;
          fx.current = null, null === px || px.pointerId !== xx.pointerId || px.travel >= ix || (null !== px.side ? Px(px.side) : px.isOnMiddle && bx())
        },
        onPointerCancel: () => {
          fx.current = null
        },
        children: [wx.map(((xx, px) => {
          const gx = xx.sign > 0;
          return (0, ox.jsxs)("g", {
            children: [(0, ox.jsx)("line", {
              x1: ax,
              y1: ax,
              x2: xx.endX,
              y2: xx.endY,
              stroke: xx.colour,
              strokeOpacity: gx ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, ox.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": px,
              cx: xx.endX,
              cy: xx.endY,
              r: gx ? Gx : Gx - 1,
              fill: xx.colour,
              fillOpacity: gx ? 1 : .3,
              stroke: xx.colour,
              strokeWidth: gx ? 0 : 1.5,
              children: (0, ox.jsx)("title", {
                children: `${Fx("View from")} ${gx?"+":"\u2212"}${xx.name}`
              })
            }), gx && (0, ox.jsx)("text", {
              pointerEvents: "none",
              x: xx.endX,
              y: xx.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: xx.name
            })]
          }, `${gx?"+":"-"}${xx.name}`)
        })), (0, ox.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ax,
          cy: ax,
          r: Sx,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, ox.jsx)("title", {
            children: Fx("View from the opposite side")
          })
        })]
      })
    }

    function Ex(xx) {
      var px, gx, Zx;
      const {
        chunkGridOrigin: Px,
        camera: Ux
      } = xx;
      if (null === Px) return;
      const bx = [Ux.position.x, Ux.position.y, Ux.position.z],
        Fx = [0, 2].map((xx => Math.floor((bx[xx] + Px[xx]) / Nx.f.Is))),
        fx = xx.chunkGridCentre;
      if (null !== fx && fx.every(((xx, px) => xx === Fx[px]))) return;
      const sx = null === (px = null === (gx = xx.chunkGrid) || void 0 === gx ? void 0 : gx.isVisible) || void 0 === px || px;
      null === (Zx = xx.chunkGrid) || void 0 === Zx || Zx.dispose();
      const [wx, lx] = [0, 2].map(((xx, px) => {
        const gx = [];
        for (let Zx = Fx[px] - Dx; Zx <= Fx[px] + Dx + 1; Zx++) gx.push(Zx * Nx.f.Is - Px[xx]);
        return gx
      })), Ix = -Px[1], cx = [];
      for (const zx of lx) cx.push([new kx.rN(wx[0], Ix, zx), new kx.rN(wx[wx.length - 1], Ix, zx)]);
      for (const zx of wx) cx.push([new kx.rN(zx, Ix, lx[0]), new kx.rN(zx, Ix, lx[lx.length - 1])]);
      const vx = (0, ax.b)("Heatmap3DChunkGrid", {
        lines: cx
      }, xx.Rl);
      vx.color = new zx.Color3(.45, .6, .78), vx.xI = !1, vx.isVisible = sx, xx.chunkGrid = vx, xx.chunkGridCentre = Fx, xx.needsRender = !0
    }

    function jx(xx, px, gx, Zx) {
      xx.Mgx("matrix", function(xx, px) {
        const gx = new Float32Array(16 * px);
        for (let Zx = 0; Zx < px; Zx++) {
          const px = 16 * Zx;
          gx[px] = 1, gx[px + 5] = 1, gx[px + 10] = 1, gx[px + 12] = xx[3 * Zx], gx[px + 13] = xx[3 * Zx + 1], gx[px + 14] = xx[3 * Zx + 2], gx[px + 15] = 1
        }
        return gx
      }(px, Zx), 16, !0), xx.Mgx("color", gx, 4, !0), xx.isVisible = Zx > 0
    }

    function Rx(xx) {
      const {
        camera: px,
        translucent: gx
      } = xx, Zx = [px.position.x, px.position.y, px.position.z], Px = xx.translucentSortedFrom;
      if (null !== Px && Math.hypot(Zx[0] - Px[0], Zx[1] - Px[1], Zx[2] - Px[2]) < yx) return;
      xx.translucentSortedFrom = Zx;
      const Ux = new Float64Array(gx.count),
        bx = new Uint32Array(gx.count);
      for (let zx = 0; zx < gx.count; zx++) {
        const xx = gx.NI[3 * zx] - Zx[0],
          px = gx.NI[3 * zx + 1] - Zx[1],
          Px = gx.NI[3 * zx + 2] - Zx[2];
        Ux[zx] = xx * xx + px * px + Px * Px, bx[zx] = zx
      }
      bx.sort(((xx, px) => Ux[px] - Ux[xx]));
      const Fx = new Float32Array(3 * gx.count),
        fx = new Float32Array(4 * gx.count);
      bx.forEach(((xx, px) => {
        Fx.set(gx.NI.subarray(3 * xx, 3 * xx + 3), 3 * px), fx.set(gx.colours.subarray(4 * xx, 4 * xx + 4), 4 * px)
      })), jx(xx.translucentCells, Fx, fx, gx.count), xx.needsRender = !0
    }

    function Ax(xx, px) {
      const gx = (gx, Zx, Px) => new kx.rN(0 === gx ? xx[0] : px[0], 0 === Zx ? xx[1] : px[1], 0 === Px ? xx[2] : px[2]),
        Zx = [];
      for (const Px of [0, 1])
        for (const xx of [0, 1]) Zx.push([gx(0, Px, xx), gx(1, Px, xx)], [gx(Px, 0, xx), gx(Px, 1, xx)], [gx(Px, xx, 0), gx(Px, xx, 1)]);
      return Zx
    }

    function xp(xx) {
      return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
    }

    function pp(xx) {
      return [Math.cos(xx), 0, -Math.sin(xx)]
    }

    function gp(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Wx,
        pitch: tx
      };
      const Px = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
        Ux = xp(Zx),
        bx = pp(Zx.heading),
        Fx = zp(Ux, bx),
        fx = Math.tan(gx / 2),
        zx = fx * px;
      let kx = 1;
      for (const sx of [-Px[0] / 2, Px[0] / 2])
        for (const xx of [-Px[1] / 2, Px[1] / 2])
          for (const px of [-Px[2] / 2, Px[2] / 2]) {
            const gx = [sx, xx, px],
              Zx = fp(gx, Ux);
            kx = Math.max(kx, Math.abs(fp(gx, bx)) / zx - Zx, Math.abs(fp(gx, Fx)) / fx - Zx)
          }
      return {
        position: bp([xx.min[0] + Px[0] / 2, xx.min[1] + Px[1] / 2, xx.min[2] + Px[2] / 2], Fp(Ux, -kx * Ox)),
        heading: Zx.heading,
        pitch: Zx.pitch
      }
    }

    function Zp(xx, px, gx) {
      const Zx = Up(xx),
        Px = Up(gx),
        Ux = bp(xx.position, Fp(px, -1)),
        bx = [0, 1, 2].reduce(((xx, px) => bp(xx, Fp(Px[px], fp(Ux, Zx[px])))), [0, 0, 0]);
      return {
        position: bp(px, bx),
        heading: gx.heading,
        pitch: gx.pitch
      }
    }

    function Pp(xx) {
      return Fp(bp(xx.min, xx.max), .5)
    }

    function Up(xx) {
      const px = xp(xx),
        gx = pp(xx.heading);
      return [px, gx, zp(px, gx)]
    }

    function bp(xx, px) {
      return [xx[0] + px[0], xx[1] + px[1], xx[2] + px[2]]
    }

    function Fp(xx, px) {
      return [xx[0] * px, xx[1] * px, xx[2] * px]
    }

    function fp(xx, px) {
      return xx[0] * px[0] + xx[1] * px[1] + xx[2] * px[2]
    }

    function zp(xx, px) {
      return [xx[1] * px[2] - xx[2] * px[1], xx[2] * px[0] - xx[0] * px[2], xx[0] * px[1] - xx[1] * px[0]]
    }
  },
  40247: (xx, px, gx) => {
    gx.d(px, {
      A: () => cx,
      C: () => kx,
      G: () => fx,
      H: () => sx,
      d: () => Zx,
      g: () => Px,
      k: () => Nx,
      l: () => wx,
      o: () => Fx,
      r: () => Ix,
      u: () => ax,
      y: () => zx
    });
    const Zx = Math.PI / 2 - .001,
      Px = .0066 * Math.PI / 180,
      Ux = 2 * Math.PI,
      bx = 1e-9;

    function Fx(xx, px) {
      px.heading = xx.heading, px.pitch = xx.pitch
    }

    function fx(xx, px) {
      const gx = px - xx;
      return gx - Ux * Math.floor((gx + Math.PI) / Ux)
    }

    function zx(xx, px, gx) {
      return xx + fx(xx, px) * gx
    }

    function kx(xx) {
      if (!Number.isFinite(xx)) return xx;
      const px = xx - Ux * Math.floor(xx / Ux);
      return px < Ux ? px : 0
    }

    function sx(xx, px) {
      return xx + fx(xx, px)
    }

    function ax(xx) {
      return xx < .5 ? 4 * xx * xx * xx : 1 - (-2 * xx + 2) ** 3 / 2
    }

    function wx(xx) {
      return Math.max(-Zx, Math.min(Zx, xx))
    }

    function Nx(xx, px, gx) {
      const Zx = Math.cos(px);
      return gx[0] = Zx * Math.sin(xx), gx[1] = -Math.sin(px), gx[2] = Zx * Math.cos(xx), gx
    }

    function lx(xx, px, gx, Zx) {
      const Px = Math.sqrt(xx * xx + gx * gx);
      return Px < bx && Math.abs(px) < bx || (Px >= bx && (Zx.heading = Math.atan2(xx, gx)), Zx.pitch = wx(Math.atan2(-px, Px) + 0)), Zx
    }

    function Ix(xx, px) {
      return lx(xx[0], xx[1], xx[2], px)
    }

    function cx(xx, px, gx) {
      return lx(px[0] - xx[0], px[1] - xx[1], px[2] - xx[2], gx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);