export const id = 286;
export const ids = [286];
export const modules = {
  41637: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Lt
    });
    bt(7396);
    var dt = bt(44),
      qt = bt(41641),
      Kt = bt(41896),
      Wt = bt(42017),
      Dt = bt(42063),
      Qt = bt(42075),
      Ct = bt(38660),
      Jt = bt(38543),
      Vt = bt(42215),
      pt = bt(42281),
      It = (bt(42303), bt(1246)),
      Tt = bt(182),
      nt = bt(1204),
      ot = bt(16),
      rt = bt(3886),
      it = bt(1545),
      Rt = bt(1434),
      zt = bt(7393),
      lt = bt(7403),
      Bt = bt(5195),
      Yt = bt(1317);
    const Nt = 1.2,
      vt = .2,
      Ot = .0066 * Math.PI / 180,
      St = new Set(["Escape", "KeyG"]),
      Mt = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Ht = "ArrowUp",
      ct = new Set([...Object.keys(Mt), Ht, "ArrowDown"]),
      st = 32,
      mt = 1,
      et = 10,
      Ut = "F4",
      Gt = "Period",
      xt = Math.PI / 2 - .001,
      ht = Math.PI / 6,
      Zt = Math.PI / 6,
      Pt = 1.08,
      ut = [{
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
      gt = 24,
      Xt = 7,
      Et = 4,
      Ft = .01,
      yt = 4;

    function Lt(tt) {
      let {
        heatmap: jt,
        scale: bt,
        fullyOpaqueFrom: mt,
        bounds: ht,
        fitBounds: Zt,
        schematic: Pt,
        controls: ut,
        onStepTime: gt,
        onShowAllTime: Xt,
        onTogglePlaying: Et,
        getReadout: yt = null
      } = tt;
      const {
        t: Lt
      } = (0, nt.J)(), {
        clientEscMenuOptions: Wj
      } = (0, ot.m)(["clientEscMenuOptions"]), Qj = (0, dt.useRef)(null), Cj = (0, dt.useRef)(null), Jj = (0, dt.useRef)(null), Vj = (0, rt.c)(Qj), [pj, Ij] = (0, dt.useState)(!1), [Tj, nj] = (0, dt.useState)(!1), [oj, rj] = (0, dt.useState)(!0), ij = (0, dt.useRef)(!1), [Rj, zj] = (0, dt.useState)(!1), lj = Tj || !oj && Rj, [Bj, Yj] = (0, dt.useState)(!1), [Nj, vj] = (0, dt.useState)(!0), [Oj, Sj] = (0, dt.useState)(null), Mj = ht.min, [Hj, cj] = (0, dt.useState)(Mj);
      Hj[0] === Mj[0] && Hj[1] === Mj[1] && Hj[2] === Mj[2] || (cj(Mj), null !== Oj && Sj({
        ...Oj,
        position: Dj(Oj.position, Dj(Hj, aj(Mj, -1)))
      }));
      const sj = (0, dt.useMemo)((() => function(tt) {
          return [tt.max[0] - tt.min[0] + 1, tt.max[1] - tt.min[1] + 1, tt.max[2] - tt.min[2] + 1]
        }(ht)), [ht]),
        mj = (0, dt.useMemo)((() => function(tt, jt) {
          const bt = [],
            dt = [];
          for (const [qt, Kt] of Object.entries(tt.frequencies)) {
            const tt = Number(qt);
            for (const [qt, Wt] of Object.entries(Kt)) {
              const Kt = Number(qt);
              for (const [qt, Dt] of Object.entries(Wt)) Dt <= 0 || (bt.push(tt - jt[0], Kt - jt[1], Number(qt) - jt[2]), dt.push(Dt))
            }
          }
          return {
            positions: Int32Array.from(bt),
            values: Float64Array.from(dt),
            count: dt.length
          }
        }(jt, Mj)), [jt, Mj]),
        ej = Nt * Wj.cameraFOV / 100,
        Uj = Vj.height > 0 ? Vj.width / Vj.height : 1,
        Gj = (0, dt.useMemo)((() => function(tt, jt) {
          return {
            min: [tt.min[0] - jt[0], tt.min[1] - jt[1], tt.min[2] - jt[2]],
            max: [tt.max[0] - jt[0] + 1, tt.max[1] - jt[1] + 1, tt.max[2] - jt[2] + 1]
          }
        }(Zt, Mj)), [Zt, Mj]),
        xj = dj(Gj, Uj, ej),
        hj = null !== Oj && void 0 !== Oj ? Oj : xj,
        Zj = (0, dt.useRef)({
          fittedView: xj,
          fieldOfView: ej,
          mouseSensitivity: Wj.mouseSensitivity,
          canLock: oj
        });
      Zj.current = {
        fittedView: xj,
        fieldOfView: ej,
        mouseSensitivity: Wj.mouseSensitivity,
        canLock: oj
      };
      const Pj = (0, dt.useMemo)((() => {
          if (!lj) return null;
          const tt = (tt, bt, dt) => {
              var qt, Kt, Wt;
              return null !== (qt = null === (Kt = jt.frequencies[tt + Mj[0]]) || void 0 === Kt || null === (Wt = Kt[bt + Mj[1]]) || void 0 === Wt ? void 0 : Wt[dt + Mj[2]]) && void 0 !== qt ? qt : 0
            },
            dt = function(tt, jt, bt, dt) {
              let qt = 0,
                Kt = 1 / 0;
              for (const Vt of [0, 1, 2]) {
                if (0 === jt[Vt]) {
                  if (tt[Vt] < 0 || tt[Vt] > bt[Vt]) return null;
                  continue
                }
                const dt = (0 - tt[Vt]) / jt[Vt],
                  Wt = (bt[Vt] - tt[Vt]) / jt[Vt];
                qt = Math.max(qt, Math.min(dt, Wt)), Kt = Math.min(Kt, Math.max(dt, Wt))
              }
              if (qt > Kt) return null;
              const Wt = [0, 1, 2].map((dt => Math.min(bt[dt] - 1, Math.max(0, Math.floor(tt[dt] + jt[dt] * qt))))),
                Dt = [0, 1, 2].map((tt => Math.sign(jt[tt]))),
                Qt = [0, 1, 2].map((bt => {
                  if (0 === Dt[bt]) return 1 / 0;
                  return ((Dt[bt] > 0 ? Wt[bt] + 1 : Wt[bt]) - tt[bt]) / jt[bt]
                })),
                Ct = [0, 1, 2].map((tt => 0 === Dt[tt] ? 1 / 0 : Math.abs(1 / jt[tt])));
              let Jt = null;
              for (;;) {
                const tt = dt(Wt[0], Wt[1], Wt[2]);
                if (tt >= 1) return Wt;
                tt > 0 && (Jt = [Wt[0], Wt[1], Wt[2]]);
                const jt = Qt[0] < Qt[1] ? Qt[0] < Qt[2] ? 0 : 2 : Qt[1] < Qt[2] ? 1 : 2;
                if (Qt[jt] > Kt) return Jt;
                if (Wt[jt] += Dt[jt], Qt[jt] += Ct[jt], Wt[jt] < 0 || Wt[jt] >= bt[jt]) return Jt
              }
            }(hj.position, jj(hj), sj, ((jt, dt, qt) => (0, zt.D)(tt(jt, dt, qt), bt, mt)));
          return null === dt ? null : {
            x: dt[0] + Mj[0],
            y: dt[1] + Mj[1],
            z: dt[2] + Mj[2],
            value: tt(dt[0], dt[1], dt[2])
          }
        }), [lj, jt, Mj, hj, sj, bt, mt]),
        {
          keyHandlers: uj
        } = (0, lt.d)({
          isEnabled: lj,
          claimedKeyCodes: ct,
          HV: tt => {
            Sj((jt => function(tt, jt) {
              const bt = [Math.sin(tt.heading), 0, Math.cos(tt.heading)],
                dt = Dj(Dj(aj(bt, jt.forward), aj(bj(tt.heading), jt.right)), [0, jt.up, 0]);
              return {
                ...tt,
                position: Dj(tt.position, dt)
              }
            }(null !== jt && void 0 !== jt ? jt : Zj.current.fittedView, tt)))
          },
          onZoomChange: Yj
        });
      (0, dt.useEffect)((() => {
        const tt = Cj.current;
        if (!tt) return;
        let jt;
        try {
          jt = function(tt, jt) {
            const bt = new qt.c(tt, !0, {
                stencil: !1
              }, !0),
              dt = new Kt.c(bt),
              [It, Tt, nt] = zt.R;
            dt.clearColor = new Ct.d(It / 255, Tt / 255, nt / 255, 1);
            const ot = new Wt.d("Heatmap3DCamera", Jt.sI.Zero(), dt);
            ot.fov = jt, ot.minZ = .05;
            const rt = new Dt.c("Heatmap3DLight", new Jt.sI(.4, 1, -.6), dt);
            rt.diffuse = Ct.Color3.White(), rt.groundColor = Ct.Color3.Black(), rt.specular = Ct.Color3.Black();
            const it = new Qt.StandardMaterial("Heatmap3DCellMaterial", dt);
            it.diffuseColor = new Ct.Color3(.4, .4, .4), it.emissiveColor = new Ct.Color3(.62, .62, .62), it.specularColor = Ct.Color3.Black();
            const Rt = (0, Vt.c)("Heatmap3DCells", {
              size: 1
            }, dt);
            Rt.material = it, Rt.ZT = !1, Rt.cI = !0, Rt.isVisible = !1;
            const lt = (0, Vt.c)("Heatmap3DTranslucentCells", {
              size: 1
            }, dt);
            lt.material = it, lt.hasVertexAlpha = !0, lt.ZT = !1, lt.cI = !0, lt.isVisible = !1;
            const Bt = new Qt.StandardMaterial("Heatmap3DSchematicMaterial", dt);
            Bt.diffuseColor = new Ct.Color3(.6, .6, .6), Bt.emissiveColor = new Ct.Color3(.4, .4, .4), Bt.specularColor = Ct.Color3.Black();
            const Yt = (0, Vt.c)("Heatmap3DSchematicBlocks", {
              size: 1
            }, dt);
            Yt.material = Bt, Yt.ZT = !1, Yt.cI = !0, Yt.isVisible = !1;
            const Nt = (0, pt.b)("Heatmap3DTarget", {
              lines: tj([-.52, -.52, -.52], [.52, .52, .52])
            }, dt);
            return Nt.color = new Ct.Color3(.06, .14, .23), Nt.renderingGroupId = 1, Nt.ZT = !1, Nt.isVisible = !1, {
              engine: bt,
              xT: dt,
              camera: ot,
              cells: Rt,
              translucentCells: lt,
              translucent: {
                jn: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: Yt,
              targetOutline: Nt,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: jt,
              needsRender: !0
            }
          }(tt, Zj.current.fieldOfView)
        } catch (bt) {
          return console.error("Failed to start the 3D heatmap", bt), void Ij(!0)
        }
        return Jj.current = jt, jt.engine.runRenderLoop((() => {
          const tt = jt.camera;
          tt.fov !== jt.targetFieldOfView && (tt.fov += (jt.targetFieldOfView - tt.fov) * (tt.fov > jt.targetFieldOfView ? .3 : .2), Math.abs(jt.targetFieldOfView - tt.fov) < 5e-4 && (tt.fov = jt.targetFieldOfView), jt.needsRender = !0), jt.needsRender && (jt.xT.render(), jt.needsRender = !jt.xT.isReady() || !jt.engine.areAllEffectsReady())
        })), () => {
          Jj.current = null, jt.engine.dispose()
        }
      }), []), (0, dt.useEffect)((() => {
        const tt = Cj.current;
        if (!tt) return;
        const jt = () => {
            ij.current = !1, nj(document.pointerLockElement === tt)
          },
          bt = () => {
            ij.current && (ij.current = !1, rj(!1))
          },
          dt = jt => {
            const bt = !Zj.current.canLock && document.activeElement === tt && 0 !== (1 & jt.buttons);
            if (document.pointerLockElement !== tt && !bt) return;
            const dt = Zj.current.mouseSensitivity * Ot;
            Sj((tt => function(tt, jt, bt) {
              const dt = 2 * Math.PI;
              return {
                ...tt,
                heading: ((tt.heading + jt) % dt + dt) % dt,
                pitch: Math.max(-xt, Math.min(xt, tt.pitch + bt))
              }
            }(null !== tt && void 0 !== tt ? tt : Zj.current.fittedView, jt.movementX * dt, jt.movementY * dt)))
          };
        return document.addEventListener("pointerlockchange", jt), document.addEventListener("pointerlockerror", bt), document.addEventListener("pointermove", dt), () => {
          document.removeEventListener("pointerlockchange", jt), document.removeEventListener("pointerlockerror", bt), document.removeEventListener("pointermove", dt), document.pointerLockElement === tt && (0, Bt.b)()
        }
      }), []), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && 0 !== Vj.width && 0 !== Vj.height && (tt.engine.resize(), tt.needsRender = !0)
      }), [Vj.width, Vj.height]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && (tt.targetFieldOfView = ej * (Bj ? vt : 1))
      }), [ej, Bj]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && function(tt, jt, bt, dt) {
          const qt = [],
            Kt = [],
            Wt = [],
            Dt = [];
          for (let Qt = 0; Qt < jt.count; Qt++) {
            const tt = jt.values[Qt],
              Ct = (0, zt.D)(tt, bt, dt);
            if (Ct <= 0) continue;
            const [Jt, Vt, pt] = (0, zt.r)((0, zt.I)(tt, bt)), It = Ct >= 1;
            (It ? qt : Wt).push(jt.positions[3 * Qt] + .5, jt.positions[3 * Qt + 1] + .5, jt.positions[3 * Qt + 2] + .5), (It ? Kt : Dt).push(Jt / 255, Vt / 255, pt / 255, Ct)
          }
          wt(tt.cells, Float32Array.from(qt), Float32Array.from(Kt), Kt.length / 4), tt.translucent = {
            jn: Float32Array.from(Wt),
            colours: Float32Array.from(Dt),
            count: Dt.length / 4
          }, tt.translucentSortedFrom = null, At(tt), tt.needsRender = !0
        }(tt, mj, bt, mt)
      }), [mj, bt, mt]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && function(tt, jt) {
          tt.chunkGridOrigin = jt, tt.chunkGridCentre = null, ft(tt)
        }(tt, ht.min)
      }), [ht]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && function(tt, jt, bt) {
          const dt = [],
            qt = [];
          if (null !== jt) {
            const {
              positions: tt,
              colours: Kt,
              count: Wt
            } = jt.surface;
            for (let jt = 0; jt < Wt; jt++) {
              const Wt = [tt[3 * jt], tt[3 * jt + 1], tt[3 * jt + 2]];
              [0, 1, 2].every((tt => Wt[tt] >= bt.min[tt] - st && Wt[tt] <= bt.max[tt] + st)) && (dt.push(Wt[0] - bt.min[0] + .5, Wt[1] - bt.min[1] + .5, Wt[2] - bt.min[2] + .5), qt.push(Kt[3 * jt] / 255, Kt[3 * jt + 1] / 255, Kt[3 * jt + 2] / 255, 1))
            }
          }
          wt(tt.schematicBlocks, Float32Array.from(dt), Float32Array.from(qt), qt.length / 4), tt.needsRender = !0
        }(tt, Pt, ht)
      }), [Pt, ht]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && null !== tt.chunkGrid && (tt.chunkGrid.isVisible = Nj, tt.needsRender = !0)
      }), [Nj, ht]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && function(tt, jt, bt) {
          const {
            camera: dt
          } = tt;
          dt.position.set(jt.position[0], jt.position[1], jt.position[2]), dt.rotation.set(jt.pitch, jt.heading, 0);
          const qt = (et + 1) * Tt.e.VJ * Math.sqrt(3);
          dt.maxZ = Math.max(qt, Math.hypot(...Dj(jt.position, aj(Kj({
            min: [0, 0, 0],
            max: bt
          }), -1))) + 2 * Math.hypot(...bt)), ft(tt), At(tt), tt.needsRender = !0
        }(tt, hj, sj)
      }), [hj, sj]), (0, dt.useEffect)((() => {
        const tt = Jj.current;
        null !== tt && (tt.targetOutline.isVisible = null !== Pj, null !== Pj && tt.targetOutline.position.set(Pj.x - Mj[0] + .5, Pj.y - Mj[1] + .5, Pj.z - Mj[2] + .5), tt.needsRender = !0)
      }), [Pj, Mj]);
      return (0, Yt.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Qj,
        children: [(0, Yt.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Cj,
          style: {
            width: `${Vj.width}px`,
            height: `${Vj.height}px`
          },
          tabIndex: 0,
          "aria-label": Lt("3D heatmap"),
          onClick: () => {
            const tt = Cj.current;
            if (null === tt) return;
            if (tt.focus({
                preventScroll: !0
              }), Tj || !oj) return;
            const jt = tt.requestPointerLock();
            jt instanceof Promise ? jt.catch((tt => {
              tt instanceof DOMException && ("WrongDocumentError" === tt.name || "NotSupportedError" === tt.name) && rj(!1)
            })) : ij.current = !0
          },
          ...uj,
          onKeyDown: tt => {
            if (lj && St.has(tt.code)) return tt.preventDefault(), void(() => {
              const tt = Cj.current;
              null !== tt && document.pointerLockElement === tt ? (0, Bt.b)() : null === tt || void 0 === tt || tt.blur()
            })();
            const jt = Mt[tt.code];
            return lj && void 0 !== jt ? (tt.preventDefault(), void gt(jt)) : lj && (0, lt.c)("replayPlayPause", tt.code) && !(0, lt.c)("Zoom", tt.code) ? (tt.preventDefault(), void(tt.repeat || Et())) : lj && tt.code === Ht ? (tt.preventDefault(), void Xt()) : lj && tt.code === Gt ? (tt.preventDefault(), void Sj(null)) : lj && tt.code === Ut ? (tt.preventDefault(), void vj((tt => !tt))) : void uj.onKeyDown(tt)
          },
          onFocus: () => {
            zj(!0)
          },
          onBlur: () => {
            zj(!1), uj.onBlur()
          }
        }), pj && (0, Yt.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Lt("3D view isn't available in this browser.")
        }), lj && (0, Yt.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, Yt.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: hj.position.map(((tt, jt) => (tt + Mj[jt]).toFixed(2))).join(" ")
        }), Nj && (0, Yt.jsx)(kt, {
          heading: hj.heading,
          pitch: hj.pitch,
          onViewFrom: tt => {
            const jt = aj(tt, -1),
              bt = 0 === jt[1] ? {
                heading: Math.atan2(jt[0], jt[2]),
                pitch: 0
              } : {
                heading: hj.heading,
                pitch: jt[1] < 0 ? xt : -xt
              };
            Sj(dj(Gj, Uj, ej, bt))
          },
          onTurn: (tt, jt) => {
            Sj((bt => function(tt, jt, bt, dt) {
              return qj(tt, jt, {
                heading: tt.heading + bt * Ft,
                pitch: Math.max(-xt, Math.min(xt, tt.pitch + dt * Ft))
              })
            }(null !== bt && void 0 !== bt ? bt : Zj.current.fittedView, Kj(Gj), tt, jt)))
          },
          onFlip: () => {
            Sj((tt => function(tt, jt) {
              return qj(tt, jt, {
                heading: tt.heading + Math.PI,
                pitch: -tt.pitch
              })
            }(null !== tt && void 0 !== tt ? tt : Zj.current.fittedView, Kj(Gj))))
          }
        }), null !== Pj && (0, Yt.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === yt ? Lt("studio:heatmapBlockReadout", {
            x: Pj.x,
            y: Pj.y,
            z: Pj.z,
            count: (0, It.N)(Pj.value)
          }) : yt(Pj.x, Pj.y, Pj.z, Pj.value)
        }), (0, Yt.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [ut, (0, Yt.jsx)(it.P, {
            active: null === Oj,
            onClick: () => {
              Sj(null)
            },
            children: (0, Yt.jsx)(Rt.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function kt(tt) {
      let {
        heading: jt,
        pitch: bt,
        onViewFrom: qt,
        onTurn: Kt,
        onFlip: Wt
      } = tt;
      const {
        t: Dt
      } = (0, nt.J)(), Qt = (0, dt.useRef)(null), Ct = jj({
        heading: jt,
        pitch: bt
      }), Jt = bj(jt), Vt = Cj(Ct, Jt), pt = gt + Xt + 2, It = ut.flatMap((tt => [1, -1].map((jt => {
        const bt = aj(tt.direction, jt);
        return {
          ...tt,
          sign: jt,
          direction: bt,
          endX: pt + Qj(bt, Jt) * gt,
          endY: pt - Qj(bt, Vt) * gt,
          depth: Qj(bt, Ct)
        }
      })))).sort(((tt, jt) => jt.depth - tt.depth));
      return (0, Yt.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * pt,
        height: 2 * pt,
        "aria-hidden": !0,
        onPointerDown: tt => {
          var jt, bt;
          tt.currentTarget.setPointerCapture(tt.pointerId);
          const dt = tt.target,
            qt = dt.getAttribute("data-end");
          Qt.current = {
            pointerId: tt.pointerId,
            x: tt.clientX,
            y: tt.clientY,
            travel: 0,
            side: null === qt ? null : null !== (jt = null === (bt = It[Number(qt)]) || void 0 === bt ? void 0 : bt.direction) && void 0 !== jt ? jt : null,
            isOnMiddle: dt.hasAttribute("data-middle")
          }
        },
        onPointerMove: tt => {
          const jt = Qt.current;
          if (null === jt || jt.pointerId !== tt.pointerId) return;
          const bt = tt.clientX - jt.x,
            dt = tt.clientY - jt.y;
          jt.x = tt.clientX, jt.y = tt.clientY, jt.travel += Math.abs(bt) + Math.abs(dt), jt.travel >= yt && Kt(bt, dt)
        },
        onPointerUp: tt => {
          const jt = Qt.current;
          Qt.current = null, null === jt || jt.pointerId !== tt.pointerId || jt.travel >= yt || (null !== jt.side ? qt(jt.side) : jt.isOnMiddle && Wt())
        },
        onPointerCancel: () => {
          Qt.current = null
        },
        children: [It.map(((tt, jt) => {
          const bt = tt.sign > 0;
          return (0, Yt.jsxs)("g", {
            children: [(0, Yt.jsx)("line", {
              x1: pt,
              y1: pt,
              x2: tt.endX,
              y2: tt.endY,
              stroke: tt.colour,
              strokeOpacity: bt ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, Yt.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": jt,
              cx: tt.endX,
              cy: tt.endY,
              r: bt ? Xt : Xt - 1,
              fill: tt.colour,
              fillOpacity: bt ? 1 : .3,
              stroke: tt.colour,
              strokeWidth: bt ? 0 : 1.5,
              children: (0, Yt.jsx)("title", {
                children: `${Dt("View from")} ${bt?"+":"\u2212"}${tt.name}`
              })
            }), bt && (0, Yt.jsx)("text", {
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
          }, `${bt?"+":"-"}${tt.name}`)
        })), (0, Yt.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: pt,
          cy: pt,
          r: Et,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, Yt.jsx)("title", {
            children: Dt("View from the opposite side")
          })
        })]
      })
    }

    function ft(tt) {
      var jt, bt, dt;
      const {
        chunkGridOrigin: qt,
        camera: Kt
      } = tt;
      if (null === qt) return;
      const Wt = [Kt.position.x, Kt.position.y, Kt.position.z],
        Dt = [0, 2].map((tt => Math.floor((Wt[tt] + qt[tt]) / Tt.e.VJ))),
        Qt = tt.chunkGridCentre;
      if (null !== Qt && Qt.every(((tt, jt) => tt === Dt[jt]))) return;
      const Vt = null === (jt = null === (bt = tt.chunkGrid) || void 0 === bt ? void 0 : bt.isVisible) || void 0 === jt || jt;
      null === (dt = tt.chunkGrid) || void 0 === dt || dt.dispose();
      const [It, nt] = [0, 2].map(((tt, jt) => {
        const bt = [];
        for (let dt = Dt[jt] - et; dt <= Dt[jt] + et + 1; dt++) bt.push(dt * Tt.e.VJ - qt[tt]);
        return bt
      })), ot = -qt[1], rt = [];
      for (const Ct of nt) rt.push([new Jt.sI(It[0], ot, Ct), new Jt.sI(It[It.length - 1], ot, Ct)]);
      for (const Ct of It) rt.push([new Jt.sI(Ct, ot, nt[0]), new Jt.sI(Ct, ot, nt[nt.length - 1])]);
      const it = (0, pt.b)("Heatmap3DChunkGrid", {
        lines: rt
      }, tt.xT);
      it.color = new Ct.Color3(.45, .6, .78), it.ZT = !1, it.isVisible = Vt, tt.chunkGrid = it, tt.chunkGridCentre = Dt, tt.needsRender = !0
    }

    function wt(tt, jt, bt, dt) {
      tt.njt("matrix", function(tt, jt) {
        const bt = new Float32Array(16 * jt);
        for (let dt = 0; dt < jt; dt++) {
          const jt = 16 * dt;
          bt[jt] = 1, bt[jt + 5] = 1, bt[jt + 10] = 1, bt[jt + 12] = tt[3 * dt], bt[jt + 13] = tt[3 * dt + 1], bt[jt + 14] = tt[3 * dt + 2], bt[jt + 15] = 1
        }
        return bt
      }(jt, dt), 16, !0), tt.njt("color", bt, 4, !0), tt.isVisible = dt > 0
    }

    function At(tt) {
      const {
        camera: jt,
        translucent: bt
      } = tt, dt = [jt.position.x, jt.position.y, jt.position.z], qt = tt.translucentSortedFrom;
      if (null !== qt && Math.hypot(dt[0] - qt[0], dt[1] - qt[1], dt[2] - qt[2]) < mt) return;
      tt.translucentSortedFrom = dt;
      const Kt = new Float64Array(bt.count),
        Wt = new Uint32Array(bt.count);
      for (let Ct = 0; Ct < bt.count; Ct++) {
        const tt = bt.jn[3 * Ct] - dt[0],
          jt = bt.jn[3 * Ct + 1] - dt[1],
          qt = bt.jn[3 * Ct + 2] - dt[2];
        Kt[Ct] = tt * tt + jt * jt + qt * qt, Wt[Ct] = Ct
      }
      Wt.sort(((tt, jt) => Kt[jt] - Kt[tt]));
      const Dt = new Float32Array(3 * bt.count),
        Qt = new Float32Array(4 * bt.count);
      Wt.forEach(((tt, jt) => {
        Dt.set(bt.jn.subarray(3 * tt, 3 * tt + 3), 3 * jt), Qt.set(bt.colours.subarray(4 * tt, 4 * tt + 4), 4 * jt)
      })), wt(tt.translucentCells, Dt, Qt, bt.count), tt.needsRender = !0
    }

    function tj(tt, jt) {
      const bt = (bt, dt, qt) => new Jt.sI(0 === bt ? tt[0] : jt[0], 0 === dt ? tt[1] : jt[1], 0 === qt ? tt[2] : jt[2]),
        dt = [];
      for (const qt of [0, 1])
        for (const tt of [0, 1]) dt.push([bt(0, qt, tt), bt(1, qt, tt)], [bt(qt, 0, tt), bt(qt, 1, tt)], [bt(qt, tt, 0), bt(qt, tt, 1)]);
      return dt
    }

    function jj(tt) {
      return [Math.sin(tt.heading) * Math.cos(tt.pitch), -Math.sin(tt.pitch), Math.cos(tt.heading) * Math.cos(tt.pitch)]
    }

    function bj(tt) {
      return [Math.cos(tt), 0, -Math.sin(tt)]
    }

    function dj(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: ht,
        pitch: Zt
      };
      const qt = [tt.max[0] - tt.min[0], tt.max[1] - tt.min[1], tt.max[2] - tt.min[2]],
        Kt = jj(dt),
        Wt = bj(dt.heading),
        Dt = Cj(Kt, Wt),
        Qt = Math.tan(bt / 2),
        Ct = Qt * jt;
      let Jt = 1;
      for (const Vt of [-qt[0] / 2, qt[0] / 2])
        for (const tt of [-qt[1] / 2, qt[1] / 2])
          for (const jt of [-qt[2] / 2, qt[2] / 2]) {
            const bt = [Vt, tt, jt],
              dt = Qj(bt, Kt);
            Jt = Math.max(Jt, Math.abs(Qj(bt, Wt)) / Ct - dt, Math.abs(Qj(bt, Dt)) / Qt - dt)
          }
      return {
        position: Dj([tt.min[0] + qt[0] / 2, tt.min[1] + qt[1] / 2, tt.min[2] + qt[2] / 2], aj(Kt, -Jt * Pt)),
        heading: dt.heading,
        pitch: dt.pitch
      }
    }

    function qj(tt, jt, bt) {
      const dt = Wj(tt),
        qt = Wj(bt),
        Kt = Dj(tt.position, aj(jt, -1)),
        Wt = [0, 1, 2].reduce(((tt, jt) => Dj(tt, aj(qt[jt], Qj(Kt, dt[jt])))), [0, 0, 0]);
      return {
        position: Dj(jt, Wt),
        heading: bt.heading,
        pitch: bt.pitch
      }
    }

    function Kj(tt) {
      return aj(Dj(tt.min, tt.max), .5)
    }

    function Wj(tt) {
      const jt = jj(tt),
        bt = bj(tt.heading);
      return [jt, bt, Cj(jt, bt)]
    }

    function Dj(tt, jt) {
      return [tt[0] + jt[0], tt[1] + jt[1], tt[2] + jt[2]]
    }

    function aj(tt, jt) {
      return [tt[0] * jt, tt[1] * jt, tt[2] * jt]
    }

    function Qj(tt, jt) {
      return tt[0] * jt[0] + tt[1] * jt[1] + tt[2] * jt[2]
    }

    function Cj(tt, jt) {
      return [tt[1] * jt[2] - tt[2] * jt[1], tt[2] * jt[0] - tt[0] * jt[2], tt[0] * jt[1] - tt[1] * jt[0]]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);