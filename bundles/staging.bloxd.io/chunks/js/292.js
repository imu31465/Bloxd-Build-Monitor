export const id = 292;
export const ids = [292];
export const modules = {
  42525: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => Zx
    });
    Ox(7772);
    var rx = Ox(64),
      Kx = Ox(42528),
      hx = Ox(42841),
      cx = Ox(42973),
      Jx = Ox(43009),
      tx = Ox(43021),
      Sx = Ox(39549),
      Dx = Ox(39424),
      ox = Ox(43148),
      ix = Ox(43201),
      Xx = (Ox(43233), Ox(1399)),
      Ix = Ox(212),
      jx = Ox(1360),
      Nx = Ox(17),
      Ax = Ox(4104),
      fx = Ox(1778),
      Tx = Ox(1641),
      ax = Ox(7763),
      Px = Ox(7776),
      zx = Ox(5540),
      Wx = Ox(1484);
    const Yx = 1.2,
      Fx = .2,
      ux = .0066 * Math.PI / 180,
      dx = new Set(["Escape", "KeyG"]),
      Gx = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      bx = "ArrowUp",
      Mx = new Set([...Object.keys(Gx), bx, "ArrowDown"]),
      Qx = 32,
      mx = 1,
      sx = 10,
      nx = "F4",
      lx = "Period",
      ex = Math.PI / 2 - .001,
      px = Math.PI / 6,
      Ex = Math.PI / 6,
      Rx = 1.08,
      Ux = [{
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
      qx = 24,
      Lx = 7,
      Vx = 4,
      wx = .01,
      Bx = 4;

    function Zx(xx) {
      let {
        heatmap: Hx,
        scale: Ox,
        fullyOpaqueFrom: mx,
        bounds: px,
        fitBounds: Ex,
        schematic: Rx,
        controls: Ux,
        onStepTime: qx,
        onShowAllTime: Lx,
        onTogglePlaying: Vx,
        getReadout: Bx = null
      } = xx;
      const {
        t: Zx
      } = (0, jx.D)(), {
        clientEscMenuOptions: hH
      } = (0, Nx.k)(["clientEscMenuOptions"]), tH = (0, rx.useRef)(null), SH = (0, rx.useRef)(null), DH = (0, rx.useRef)(null), oH = (0, Ax.c)(tH), [iH, XH] = (0, rx.useState)(!1), [IH, jH] = (0, rx.useState)(!1), [NH, AH] = (0, rx.useState)(!0), fH = (0, rx.useRef)(!1), [TH, aH] = (0, rx.useState)(!1), PH = IH || !NH && TH, [zH, WH] = (0, rx.useState)(!1), [YH, FH] = (0, rx.useState)(!0), [uH, dH] = (0, rx.useState)(null), GH = px.min, [bH, MH] = (0, rx.useState)(GH);
      bH[0] === GH[0] && bH[1] === GH[1] && bH[2] === GH[2] || (MH(GH), null !== uH && dH({
        ...uH,
        position: cH(uH.position, cH(bH, JH(GH, -1)))
      }));
      const QH = (0, rx.useMemo)((() => function(xx) {
          return [xx.max[0] - xx.min[0] + 1, xx.max[1] - xx.min[1] + 1, xx.max[2] - xx.min[2] + 1]
        }(px)), [px]),
        mH = (0, rx.useMemo)((() => function(xx, Hx) {
          const Ox = [],
            rx = [];
          for (const [Kx, hx] of Object.entries(xx.frequencies)) {
            const xx = Number(Kx);
            for (const [Kx, cx] of Object.entries(hx)) {
              const hx = Number(Kx);
              for (const [Kx, Jx] of Object.entries(cx)) Jx <= 0 || (Ox.push(xx - Hx[0], hx - Hx[1], Number(Kx) - Hx[2]), rx.push(Jx))
            }
          }
          return {
            positions: Int32Array.from(Ox),
            values: Float64Array.from(rx),
            count: rx.length
          }
        }(Hx, GH)), [Hx, GH]),
        sH = Yx * hH.cameraFOV / 100,
        nH = oH.height > 0 ? oH.width / oH.height : 1,
        lH = (0, rx.useMemo)((() => function(xx, Hx) {
          return {
            min: [xx.min[0] - Hx[0], xx.min[1] - Hx[1], xx.min[2] - Hx[2]],
            max: [xx.max[0] - Hx[0] + 1, xx.max[1] - Hx[1] + 1, xx.max[2] - Hx[2] + 1]
          }
        }(Ex, GH)), [Ex, GH]),
        eH = OH(lH, nH, sH),
        pH = null !== uH && void 0 !== uH ? uH : eH,
        EH = (0, rx.useRef)({
          fittedView: eH,
          fieldOfView: sH,
          mouseSensitivity: hH.mouseSensitivity,
          canLock: NH
        });
      EH.current = {
        fittedView: eH,
        fieldOfView: sH,
        mouseSensitivity: hH.mouseSensitivity,
        canLock: NH
      };
      const RH = (0, rx.useMemo)((() => {
          if (!PH) return null;
          const xx = (xx, Ox, rx) => {
              var Kx, hx, cx;
              return null !== (Kx = null === (hx = Hx.frequencies[xx + GH[0]]) || void 0 === hx || null === (cx = hx[Ox + GH[1]]) || void 0 === cx ? void 0 : cx[rx + GH[2]]) && void 0 !== Kx ? Kx : 0
            },
            rx = function(xx, Hx, Ox, rx) {
              let Kx = 0,
                hx = 1 / 0;
              for (const ox of [0, 1, 2]) {
                if (0 === Hx[ox]) {
                  if (xx[ox] < 0 || xx[ox] > Ox[ox]) return null;
                  continue
                }
                const rx = (0 - xx[ox]) / Hx[ox],
                  cx = (Ox[ox] - xx[ox]) / Hx[ox];
                Kx = Math.max(Kx, Math.min(rx, cx)), hx = Math.min(hx, Math.max(rx, cx))
              }
              if (Kx > hx) return null;
              const cx = [0, 1, 2].map((rx => Math.min(Ox[rx] - 1, Math.max(0, Math.floor(xx[rx] + Hx[rx] * Kx))))),
                Jx = [0, 1, 2].map((xx => Math.sign(Hx[xx]))),
                tx = [0, 1, 2].map((Ox => {
                  if (0 === Jx[Ox]) return 1 / 0;
                  return ((Jx[Ox] > 0 ? cx[Ox] + 1 : cx[Ox]) - xx[Ox]) / Hx[Ox]
                })),
                Sx = [0, 1, 2].map((xx => 0 === Jx[xx] ? 1 / 0 : Math.abs(1 / Hx[xx])));
              let Dx = null;
              for (;;) {
                const xx = rx(cx[0], cx[1], cx[2]);
                if (xx >= 1) return cx;
                xx > 0 && (Dx = [cx[0], cx[1], cx[2]]);
                const Hx = tx[0] < tx[1] ? tx[0] < tx[2] ? 0 : 2 : tx[1] < tx[2] ? 1 : 2;
                if (tx[Hx] > hx) return Dx;
                if (cx[Hx] += Jx[Hx], tx[Hx] += Sx[Hx], cx[Hx] < 0 || cx[Hx] >= Ox[Hx]) return Dx
              }
            }(pH.position, xH(pH), QH, ((Hx, rx, Kx) => (0, ax.s)(xx(Hx, rx, Kx), Ox, mx)));
          return null === rx ? null : {
            x: rx[0] + GH[0],
            y: rx[1] + GH[1],
            z: rx[2] + GH[2],
            value: xx(rx[0], rx[1], rx[2])
          }
        }), [PH, Hx, GH, pH, QH, Ox, mx]),
        {
          keyHandlers: UH
        } = (0, Px.i)({
          isEnabled: PH,
          claimedKeyCodes: Mx,
          JX: xx => {
            dH((Hx => function(xx, Hx) {
              const Ox = [Math.sin(xx.heading), 0, Math.cos(xx.heading)],
                rx = cH(cH(JH(Ox, Hx.forward), JH(HH(xx.heading), Hx.right)), [0, Hx.up, 0]);
              return {
                ...xx,
                position: cH(xx.position, rx)
              }
            }(null !== Hx && void 0 !== Hx ? Hx : EH.current.fittedView, xx)))
          },
          onZoomChange: WH
        });
      (0, rx.useEffect)((() => {
        const xx = SH.current;
        if (!xx) return;
        let Hx;
        try {
          Hx = function(xx, Hx) {
            const Ox = new Kx.e(xx, !0, {
                stencil: !1
              }, !0),
              rx = new hx.c(Ox),
              [Xx, Ix, jx] = ax.I;
            rx.clearColor = new Sx.e(Xx / 255, Ix / 255, jx / 255, 1);
            const Nx = new cx.b("Heatmap3DCamera", Dx.hj.Zero(), rx);
            Nx.fov = Hx, Nx.minZ = .05;
            const Ax = new Jx.e("Heatmap3DLight", new Dx.hj(.4, 1, -.6), rx);
            Ax.diffuse = Sx.Color3.White(), Ax.groundColor = Sx.Color3.Black(), Ax.specular = Sx.Color3.Black();
            const fx = new tx.StandardMaterial("Heatmap3DCellMaterial", rx);
            fx.diffuseColor = new Sx.Color3(.4, .4, .4), fx.emissiveColor = new Sx.Color3(.62, .62, .62), fx.specularColor = Sx.Color3.Black();
            const Tx = (0, ox.d)("Heatmap3DCells", {
              size: 1
            }, rx);
            Tx.material = fx, Tx.XN = !1, Tx.Kj = !0, Tx.isVisible = !1;
            const Px = (0, ox.d)("Heatmap3DTranslucentCells", {
              size: 1
            }, rx);
            Px.material = fx, Px.hasVertexAlpha = !0, Px.XN = !1, Px.Kj = !0, Px.isVisible = !1;
            const zx = new tx.StandardMaterial("Heatmap3DSchematicMaterial", rx);
            zx.diffuseColor = new Sx.Color3(.6, .6, .6), zx.emissiveColor = new Sx.Color3(.4, .4, .4), zx.specularColor = Sx.Color3.Black();
            const Wx = (0, ox.d)("Heatmap3DSchematicBlocks", {
              size: 1
            }, rx);
            Wx.material = zx, Wx.XN = !1, Wx.Kj = !0, Wx.isVisible = !1;
            const Yx = (0, ix.d)("Heatmap3DTarget", {
              lines: vx([-.52, -.52, -.52], [.52, .52, .52])
            }, rx);
            return Yx.color = new Sx.Color3(.06, .14, .23), Yx.renderingGroupId = 1, Yx.XN = !1, Yx.isVisible = !1, {
              engine: Ox,
              oN: rx,
              camera: Nx,
              cells: Tx,
              translucentCells: Px,
              translucent: {
                WN: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Wx,
              targetOutline: Yx,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Hx,
              needsRender: !0
            }
          }(xx, EH.current.fieldOfView)
        } catch (Ox) {
          return console.error("Failed to start the 3D heatmap", Ox), void XH(!0)
        }
        return DH.current = Hx, Hx.engine.runRenderLoop((() => {
          const xx = Hx.camera;
          xx.fov !== Hx.targetFieldOfView && (xx.fov += (Hx.targetFieldOfView - xx.fov) * (xx.fov > Hx.targetFieldOfView ? .3 : .2), Math.abs(Hx.targetFieldOfView - xx.fov) < 5e-4 && (xx.fov = Hx.targetFieldOfView), Hx.needsRender = !0), Hx.needsRender && (Hx.oN.render(), Hx.needsRender = !Hx.oN.isReady() || !Hx.engine.areAllEffectsReady())
        })), () => {
          DH.current = null, Hx.engine.dispose()
        }
      }), []), (0, rx.useEffect)((() => {
        const xx = SH.current;
        if (!xx) return;
        const Hx = () => {
            fH.current = !1, jH(document.pointerLockElement === xx)
          },
          Ox = () => {
            fH.current && (fH.current = !1, AH(!1))
          },
          rx = Hx => {
            const Ox = !EH.current.canLock && document.activeElement === xx && 0 !== (1 & Hx.buttons);
            if (document.pointerLockElement !== xx && !Ox) return;
            const rx = EH.current.mouseSensitivity * ux;
            dH((xx => function(xx, Hx, Ox) {
              const rx = 2 * Math.PI;
              return {
                ...xx,
                heading: ((xx.heading + Hx) % rx + rx) % rx,
                pitch: Math.max(-ex, Math.min(ex, xx.pitch + Ox))
              }
            }(null !== xx && void 0 !== xx ? xx : EH.current.fittedView, Hx.movementX * rx, Hx.movementY * rx)))
          };
        return document.addEventListener("pointerlockchange", Hx), document.addEventListener("pointerlockerror", Ox), document.addEventListener("pointermove", rx), () => {
          document.removeEventListener("pointerlockchange", Hx), document.removeEventListener("pointerlockerror", Ox), document.removeEventListener("pointermove", rx), document.pointerLockElement === xx && (0, zx.c)()
        }
      }), []), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && 0 !== oH.width && 0 !== oH.height && (xx.engine.resize(), xx.needsRender = !0)
      }), [oH.width, oH.height]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && (xx.targetFieldOfView = sH * (zH ? Fx : 1))
      }), [sH, zH]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && function(xx, Hx, Ox, rx) {
          const Kx = [],
            hx = [],
            cx = [],
            Jx = [];
          for (let tx = 0; tx < Hx.count; tx++) {
            const xx = Hx.values[tx],
              Sx = (0, ax.s)(xx, Ox, rx);
            if (Sx <= 0) continue;
            const [Dx, ox, ix] = (0, ax.k)((0, ax.B)(xx, Ox)), Xx = Sx >= 1;
            (Xx ? Kx : cx).push(Hx.positions[3 * tx] + .5, Hx.positions[3 * tx + 1] + .5, Hx.positions[3 * tx + 2] + .5), (Xx ? hx : Jx).push(Dx / 255, ox / 255, ix / 255, Sx)
          }
          kx(xx.cells, Float32Array.from(Kx), Float32Array.from(hx), hx.length / 4), xx.translucent = {
            WN: Float32Array.from(cx),
            colours: Float32Array.from(Jx),
            count: Jx.length / 4
          }, xx.translucentSortedFrom = null, yx(xx), xx.needsRender = !0
        }(xx, mH, Ox, mx)
      }), [mH, Ox, mx]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && function(xx, Hx) {
          xx.chunkGridOrigin = Hx, xx.chunkGridCentre = null, Cx(xx)
        }(xx, px.min)
      }), [px]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && function(xx, Hx, Ox) {
          const rx = [],
            Kx = [];
          if (null !== Hx) {
            const {
              positions: xx,
              colours: hx,
              count: cx
            } = Hx.surface;
            for (let Hx = 0; Hx < cx; Hx++) {
              const cx = [xx[3 * Hx], xx[3 * Hx + 1], xx[3 * Hx + 2]];
              [0, 1, 2].every((xx => cx[xx] >= Ox.min[xx] - Qx && cx[xx] <= Ox.max[xx] + Qx)) && (rx.push(cx[0] - Ox.min[0] + .5, cx[1] - Ox.min[1] + .5, cx[2] - Ox.min[2] + .5), Kx.push(hx[3 * Hx] / 255, hx[3 * Hx + 1] / 255, hx[3 * Hx + 2] / 255, 1))
            }
          }
          kx(xx.schematicBlocks, Float32Array.from(rx), Float32Array.from(Kx), Kx.length / 4), xx.needsRender = !0
        }(xx, Rx, px)
      }), [Rx, px]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && null !== xx.chunkGrid && (xx.chunkGrid.isVisible = YH, xx.needsRender = !0)
      }), [YH, px]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && function(xx, Hx, Ox) {
          const {
            camera: rx
          } = xx;
          rx.position.set(Hx.position[0], Hx.position[1], Hx.position[2]), rx.rotation.set(Hx.pitch, Hx.heading, 0);
          const Kx = (sx + 1) * Ix.i.Ro * Math.sqrt(3);
          rx.maxZ = Math.max(Kx, Math.hypot(...cH(Hx.position, JH(KH({
            min: [0, 0, 0],
            max: Ox
          }), -1))) + 2 * Math.hypot(...Ox)), Cx(xx), yx(xx), xx.needsRender = !0
        }(xx, pH, QH)
      }), [pH, QH]), (0, rx.useEffect)((() => {
        const xx = DH.current;
        null !== xx && (xx.targetOutline.isVisible = null !== RH, null !== RH && xx.targetOutline.position.set(RH.x - GH[0] + .5, RH.y - GH[1] + .5, RH.z - GH[2] + .5), xx.needsRender = !0)
      }), [RH, GH]);
      return (0, Wx.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: tH,
        children: [(0, Wx.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: SH,
          style: {
            width: `${oH.width}px`,
            height: `${oH.height}px`
          },
          tabIndex: 0,
          "aria-label": Zx("3D heatmap"),
          onClick: () => {
            const xx = SH.current;
            if (null === xx) return;
            if (xx.focus({
                preventScroll: !0
              }), IH || !NH) return;
            const Hx = xx.requestPointerLock();
            Hx instanceof Promise ? Hx.catch((xx => {
              xx instanceof DOMException && ("WrongDocumentError" === xx.name || "NotSupportedError" === xx.name) && AH(!1)
            })) : fH.current = !0
          },
          ...UH,
          onKeyDown: xx => {
            if (PH && dx.has(xx.code)) return xx.preventDefault(), void(() => {
              const xx = SH.current;
              null !== xx && document.pointerLockElement === xx ? (0, zx.c)() : null === xx || void 0 === xx || xx.blur()
            })();
            const Hx = Gx[xx.code];
            return PH && void 0 !== Hx ? (xx.preventDefault(), void qx(Hx)) : PH && (0, Px.e)("replayPlayPause", xx.code) && !(0, Px.e)("Zoom", xx.code) ? (xx.preventDefault(), void(xx.repeat || Vx())) : PH && xx.code === bx ? (xx.preventDefault(), void Lx()) : PH && xx.code === lx ? (xx.preventDefault(), void dH(null)) : PH && xx.code === nx ? (xx.preventDefault(), void FH((xx => !xx))) : void UH.onKeyDown(xx)
          },
          onFocus: () => {
            aH(!0)
          },
          onBlur: () => {
            aH(!1), UH.onBlur()
          }
        }), iH && (0, Wx.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Zx("3D view isn't available in this browser.")
        }), PH && (0, Wx.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Wx.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: pH.position.map(((xx, Hx) => (xx + GH[Hx]).toFixed(2))).join(" ")
        }), YH && (0, Wx.jsx)(gx, {
          heading: pH.heading,
          pitch: pH.pitch,
          onViewFrom: xx => {
            const Hx = JH(xx, -1),
              Ox = 0 === Hx[1] ? {
                heading: Math.atan2(Hx[0], Hx[2]),
                pitch: 0
              } : {
                heading: pH.heading,
                pitch: Hx[1] < 0 ? ex : -ex
              };
            dH(OH(lH, nH, sH, Ox))
          },
          onTurn: (xx, Hx) => {
            dH((Ox => function(xx, Hx, Ox, rx) {
              return rH(xx, Hx, {
                heading: xx.heading + Ox * wx,
                pitch: Math.max(-ex, Math.min(ex, xx.pitch + rx * wx))
              })
            }(null !== Ox && void 0 !== Ox ? Ox : EH.current.fittedView, KH(lH), xx, Hx)))
          },
          onFlip: () => {
            dH((xx => function(xx, Hx) {
              return rH(xx, Hx, {
                heading: xx.heading + Math.PI,
                pitch: -xx.pitch
              })
            }(null !== xx && void 0 !== xx ? xx : EH.current.fittedView, KH(lH))))
          }
        }), null !== RH && (0, Wx.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === Bx ? Zx("studio:heatmapBlockReadout", {
            x: RH.x,
            y: RH.y,
            z: RH.z,
            count: (0, Xx.N)(RH.value)
          }) : Bx(RH.x, RH.y, RH.z, RH.value)
        }), (0, Wx.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Ux, (0, Wx.jsx)(fx.R, {
            active: null === uH,
            onClick: () => {
              dH(null)
            },
            children: (0, Wx.jsx)(Tx.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function gx(xx) {
      let {
        heading: Hx,
        pitch: Ox,
        onViewFrom: Kx,
        onTurn: hx,
        onFlip: cx
      } = xx;
      const {
        t: Jx
      } = (0, jx.D)(), tx = (0, rx.useRef)(null), Sx = xH({
        heading: Hx,
        pitch: Ox
      }), Dx = HH(Hx), ox = SH(Sx, Dx), ix = qx + Lx + 2, Xx = Ux.flatMap((xx => [1, -1].map((Hx => {
        const Ox = JH(xx.direction, Hx);
        return {
          ...xx,
          sign: Hx,
          direction: Ox,
          endX: ix + tH(Ox, Dx) * qx,
          endY: ix - tH(Ox, ox) * qx,
          depth: tH(Ox, Sx)
        }
      })))).sort(((xx, Hx) => Hx.depth - xx.depth));
      return (0, Wx.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * ix,
        height: 2 * ix,
        "aria-hidden": !0,
        onPointerDown: xx => {
          var Hx, Ox;
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const rx = xx.target,
            Kx = rx.getAttribute("data-end");
          tx.current = {
            pointerId: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY,
            travel: 0,
            side: null === Kx ? null : null !== (Hx = null === (Ox = Xx[Number(Kx)]) || void 0 === Ox ? void 0 : Ox.direction) && void 0 !== Hx ? Hx : null,
            isOnMiddle: rx.hasAttribute("data-middle")
          }
        },
        onPointerMove: xx => {
          const Hx = tx.current;
          if (null === Hx || Hx.pointerId !== xx.pointerId) return;
          const Ox = xx.clientX - Hx.x,
            rx = xx.clientY - Hx.y;
          Hx.x = xx.clientX, Hx.y = xx.clientY, Hx.travel += Math.abs(Ox) + Math.abs(rx), Hx.travel >= Bx && hx(Ox, rx)
        },
        onPointerUp: xx => {
          const Hx = tx.current;
          tx.current = null, null === Hx || Hx.pointerId !== xx.pointerId || Hx.travel >= Bx || (null !== Hx.side ? Kx(Hx.side) : Hx.isOnMiddle && cx())
        },
        onPointerCancel: () => {
          tx.current = null
        },
        children: [Xx.map(((xx, Hx) => {
          const Ox = xx.sign > 0;
          return (0, Wx.jsxs)("g", {
            children: [(0, Wx.jsx)("line", {
              x1: ix,
              y1: ix,
              x2: xx.endX,
              y2: xx.endY,
              stroke: xx.colour,
              strokeOpacity: Ox ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Wx.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Hx,
              cx: xx.endX,
              cy: xx.endY,
              r: Ox ? Lx : Lx - 1,
              fill: xx.colour,
              fillOpacity: Ox ? 1 : .3,
              stroke: xx.colour,
              strokeWidth: Ox ? 0 : 1.5,
              children: (0, Wx.jsx)("title", {
                children: `${Jx("View from")} ${Ox?"+":"\u2212"}${xx.name}`
              })
            }), Ox && (0, Wx.jsx)("text", {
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
          }, `${Ox?"+":"-"}${xx.name}`)
        })), (0, Wx.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: ix,
          cy: ix,
          r: Vx,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Wx.jsx)("title", {
            children: Jx("View from the opposite side")
          })
        })]
      })
    }

    function Cx(xx) {
      var Hx, Ox, rx;
      const {
        chunkGridOrigin: Kx,
        camera: hx
      } = xx;
      if (null === Kx) return;
      const cx = [hx.position.x, hx.position.y, hx.position.z],
        Jx = [0, 2].map((xx => Math.floor((cx[xx] + Kx[xx]) / Ix.i.Ro))),
        tx = xx.chunkGridCentre;
      if (null !== tx && tx.every(((xx, Hx) => xx === Jx[Hx]))) return;
      const ox = null === (Hx = null === (Ox = xx.chunkGrid) || void 0 === Ox ? void 0 : Ox.isVisible) || void 0 === Hx || Hx;
      null === (rx = xx.chunkGrid) || void 0 === rx || rx.dispose();
      const [Xx, jx] = [0, 2].map(((xx, Hx) => {
        const Ox = [];
        for (let rx = Jx[Hx] - sx; rx <= Jx[Hx] + sx + 1; rx++) Ox.push(rx * Ix.i.Ro - Kx[xx]);
        return Ox
      })), Nx = -Kx[1], Ax = [];
      for (const Sx of jx) Ax.push([new Dx.hj(Xx[0], Nx, Sx), new Dx.hj(Xx[Xx.length - 1], Nx, Sx)]);
      for (const Sx of Xx) Ax.push([new Dx.hj(Sx, Nx, jx[0]), new Dx.hj(Sx, Nx, jx[jx.length - 1])]);
      const fx = (0, ix.d)("Heatmap3DChunkGrid", {
        lines: Ax
      }, xx.oN);
      fx.color = new Sx.Color3(.45, .6, .78), fx.XN = !1, fx.isVisible = ox, xx.chunkGrid = fx, xx.chunkGridCentre = Jx, xx.needsRender = !0
    }

    function kx(xx, Hx, Ox, rx) {
      xx.RHx("matrix", function(xx, Hx) {
        const Ox = new Float32Array(16 * Hx);
        for (let rx = 0; rx < Hx; rx++) {
          const Hx = 16 * rx;
          Ox[Hx] = 1, Ox[Hx + 5] = 1, Ox[Hx + 10] = 1, Ox[Hx + 12] = xx[3 * rx], Ox[Hx + 13] = xx[3 * rx + 1], Ox[Hx + 14] = xx[3 * rx + 2], Ox[Hx + 15] = 1
        }
        return Ox
      }(Hx, rx), 16, !0), xx.RHx("color", Ox, 4, !0), xx.isVisible = rx > 0
    }

    function yx(xx) {
      const {
        camera: Hx,
        translucent: Ox
      } = xx, rx = [Hx.position.x, Hx.position.y, Hx.position.z], Kx = xx.translucentSortedFrom;
      if (null !== Kx && Math.hypot(rx[0] - Kx[0], rx[1] - Kx[1], rx[2] - Kx[2]) < mx) return;
      xx.translucentSortedFrom = rx;
      const hx = new Float64Array(Ox.count),
        cx = new Uint32Array(Ox.count);
      for (let Sx = 0; Sx < Ox.count; Sx++) {
        const xx = Ox.WN[3 * Sx] - rx[0],
          Hx = Ox.WN[3 * Sx + 1] - rx[1],
          Kx = Ox.WN[3 * Sx + 2] - rx[2];
        hx[Sx] = xx * xx + Hx * Hx + Kx * Kx, cx[Sx] = Sx
      }
      cx.sort(((xx, Hx) => hx[Hx] - hx[xx]));
      const Jx = new Float32Array(3 * Ox.count),
        tx = new Float32Array(4 * Ox.count);
      cx.forEach(((xx, Hx) => {
        Jx.set(Ox.WN.subarray(3 * xx, 3 * xx + 3), 3 * Hx), tx.set(Ox.colours.subarray(4 * xx, 4 * xx + 4), 4 * Hx)
      })), kx(xx.translucentCells, Jx, tx, Ox.count), xx.needsRender = !0
    }

    function vx(xx, Hx) {
      const Ox = (Ox, rx, Kx) => new Dx.hj(0 === Ox ? xx[0] : Hx[0], 0 === rx ? xx[1] : Hx[1], 0 === Kx ? xx[2] : Hx[2]),
        rx = [];
      for (const Kx of [0, 1])
        for (const xx of [0, 1]) rx.push([Ox(0, Kx, xx), Ox(1, Kx, xx)], [Ox(Kx, 0, xx), Ox(Kx, 1, xx)], [Ox(Kx, xx, 0), Ox(Kx, xx, 1)]);
      return rx
    }

    function xH(xx) {
      return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
    }

    function HH(xx) {
      return [Math.cos(xx), 0, -Math.sin(xx)]
    }

    function OH(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: px,
        pitch: Ex
      };
      const Kx = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
        hx = xH(rx),
        cx = HH(rx.heading),
        Jx = SH(hx, cx),
        tx = Math.tan(Ox / 2),
        Sx = tx * Hx;
      let Dx = 1;
      for (const ox of [-Kx[0] / 2, Kx[0] / 2])
        for (const xx of [-Kx[1] / 2, Kx[1] / 2])
          for (const Hx of [-Kx[2] / 2, Kx[2] / 2]) {
            const Ox = [ox, xx, Hx],
              rx = tH(Ox, hx);
            Dx = Math.max(Dx, Math.abs(tH(Ox, cx)) / Sx - rx, Math.abs(tH(Ox, Jx)) / tx - rx)
          }
      return {
        position: cH([xx.min[0] + Kx[0] / 2, xx.min[1] + Kx[1] / 2, xx.min[2] + Kx[2] / 2], JH(hx, -Dx * Rx)),
        heading: rx.heading,
        pitch: rx.pitch
      }
    }

    function rH(xx, Hx, Ox) {
      const rx = hH(xx),
        Kx = hH(Ox),
        hx = cH(xx.position, JH(Hx, -1)),
        cx = [0, 1, 2].reduce(((xx, Hx) => cH(xx, JH(Kx[Hx], tH(hx, rx[Hx])))), [0, 0, 0]);
      return {
        position: cH(Hx, cx),
        heading: Ox.heading,
        pitch: Ox.pitch
      }
    }

    function KH(xx) {
      return JH(cH(xx.min, xx.max), .5)
    }

    function hH(xx) {
      const Hx = xH(xx),
        Ox = HH(xx.heading);
      return [Hx, Ox, SH(Hx, Ox)]
    }

    function cH(xx, Hx) {
      return [xx[0] + Hx[0], xx[1] + Hx[1], xx[2] + Hx[2]]
    }

    function JH(xx, Hx) {
      return [xx[0] * Hx, xx[1] * Hx, xx[2] * Hx]
    }

    function tH(xx, Hx) {
      return xx[0] * Hx[0] + xx[1] * Hx[1] + xx[2] * Hx[2]
    }

    function SH(xx, Hx) {
      return [xx[1] * Hx[2] - xx[2] * Hx[1], xx[2] * Hx[0] - xx[0] * Hx[2], xx[0] * Hx[1] - xx[1] * Hx[0]]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);