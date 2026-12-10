export const id = 296;
export const ids = [296];
export const modules = {
  44600: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => EN
    });
    eN(8910);
    var tN = eN(77),
      ON = eN(44605),
      VN = eN(44862),
      uN = eN(44976),
      KN = eN(45022),
      HN = eN(45038),
      FN = eN(41361),
      fN = eN(41252),
      rN = eN(45165),
      dN = eN(45212),
      LN = (eN(45240), eN(423)),
      BN = eN(888),
      jN = eN(1441),
      TN = eN(21),
      hN = eN(5229),
      RN = eN(1797),
      XN = eN(1709),
      YN = eN(8902),
      gN = eN(8917),
      JN = eN(6398),
      iN = eN(40853),
      wN = eN(1521);
    const ZN = 1.2,
      bN = .2,
      GN = new Set(["Escape", "KeyG"]),
      sN = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      cN = "ArrowUp",
      oN = new Set([...Object.keys(sN), cN, "ArrowDown"]),
      yN = 32,
      CN = 1,
      MN = 10,
      DN = "F4",
      pN = "Period",
      vN = Math.PI / 2 - .001,
      IN = Math.PI / 6,
      SN = Math.PI / 6,
      kN = 1.08,
      UN = [{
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
      QN = 24,
      lN = 7,
      xN = 4,
      aN = .01,
      PN = 4;

    function EN(NN) {
      let {
        heatmap: nN,
        scale: eN,
        fullyOpaqueFrom: CN,
        bounds: IN,
        fitBounds: SN,
        schematic: kN,
        controls: UN,
        onStepTime: QN,
        onShowAllTime: lN,
        onTogglePlaying: xN,
        getReadout: PN = null
      } = NN;
      const {
        t: EN
      } = (0, jN.D)(), {
        clientEscMenuOptions: Vn
      } = (0, TN.s)(["clientEscMenuOptions"]), Hn = (0, tN.useRef)(null), Fn = (0, tN.useRef)(null), fn = (0, tN.useRef)(null), rn = (0, hN.e)(Hn), [dn, Ln] = (0, tN.useState)(!1), [Bn, jn] = (0, tN.useState)(!1), [Tn, hn] = (0, tN.useState)(!0), Rn = (0, tN.useRef)(!1), [Xn, Yn] = (0, tN.useState)(!1), gn = Bn || !Tn && Xn, [Jn, wn] = (0, tN.useState)(!1), [Zn, bn] = (0, tN.useState)(!0), [Gn, sn] = (0, tN.useState)(null), cn = IN.min, [yn, Cn] = (0, tN.useState)(cn);
      yn[0] === cn[0] && yn[1] === cn[1] && yn[2] === cn[2] || (Cn(cn), null !== Gn && sn({
        ...Gn,
        position: un(Gn.position, un(yn, Kn(cn, -1)))
      }));
      const Mn = (0, tN.useMemo)((() => function(NN) {
          return [NN.max[0] - NN.min[0] + 1, NN.max[1] - NN.min[1] + 1, NN.max[2] - NN.min[2] + 1]
        }(IN)), [IN]),
        Dn = (0, tN.useMemo)((() => function(NN, nN) {
          const eN = [],
            tN = [];
          for (const [ON, VN] of Object.entries(NN.frequencies)) {
            const NN = Number(ON);
            for (const [ON, uN] of Object.entries(VN)) {
              const VN = Number(ON);
              for (const [ON, KN] of Object.entries(uN)) KN <= 0 || (eN.push(NN - nN[0], VN - nN[1], Number(ON) - nN[2]), tN.push(KN))
            }
          }
          return {
            positions: Int32Array.from(eN),
            values: Float64Array.from(tN),
            count: tN.length
          }
        }(nN, cn)), [nN, cn]),
        pn = ZN * Vn.cameraFOV / 100,
        vn = rn.height > 0 ? rn.width / rn.height : 1,
        In = (0, tN.useMemo)((() => function(NN, nN) {
          return {
            min: [NN.min[0] - nN[0], NN.min[1] - nN[1], NN.min[2] - nN[2]],
            max: [NN.max[0] - nN[0] + 1, NN.max[1] - nN[1] + 1, NN.max[2] - nN[2] + 1]
          }
        }(SN, cn)), [SN, cn]),
        Sn = en(In, vn, pn),
        kn = null !== Gn && void 0 !== Gn ? Gn : Sn,
        Un = (0, tN.useRef)({
          fittedView: Sn,
          fieldOfView: pn,
          mouseSensitivity: Vn.mouseSensitivity,
          canLock: Tn
        });
      Un.current = {
        fittedView: Sn,
        fieldOfView: pn,
        mouseSensitivity: Vn.mouseSensitivity,
        canLock: Tn
      };
      const Qn = (0, tN.useMemo)((() => {
          if (!gn) return null;
          const NN = (NN, eN, tN) => {
              var ON, VN, uN;
              return null !== (ON = null === (VN = nN.frequencies[NN + cn[0]]) || void 0 === VN || null === (uN = VN[eN + cn[1]]) || void 0 === uN ? void 0 : uN[tN + cn[2]]) && void 0 !== ON ? ON : 0
            },
            tN = function(NN, nN, eN, tN) {
              let ON = 0,
                VN = 1 / 0;
              for (const rN of [0, 1, 2]) {
                if (0 === nN[rN]) {
                  if (NN[rN] < 0 || NN[rN] > eN[rN]) return null;
                  continue
                }
                const tN = (0 - NN[rN]) / nN[rN],
                  uN = (eN[rN] - NN[rN]) / nN[rN];
                ON = Math.max(ON, Math.min(tN, uN)), VN = Math.min(VN, Math.max(tN, uN))
              }
              if (ON > VN) return null;
              const uN = [0, 1, 2].map((tN => Math.min(eN[tN] - 1, Math.max(0, Math.floor(NN[tN] + nN[tN] * ON))))),
                KN = [0, 1, 2].map((NN => Math.sign(nN[NN]))),
                HN = [0, 1, 2].map((eN => {
                  if (0 === KN[eN]) return 1 / 0;
                  return ((KN[eN] > 0 ? uN[eN] + 1 : uN[eN]) - NN[eN]) / nN[eN]
                })),
                FN = [0, 1, 2].map((NN => 0 === KN[NN] ? 1 / 0 : Math.abs(1 / nN[NN])));
              let fN = null;
              for (;;) {
                const NN = tN(uN[0], uN[1], uN[2]);
                if (NN >= 1) return uN;
                NN > 0 && (fN = [uN[0], uN[1], uN[2]]);
                const nN = HN[0] < HN[1] ? HN[0] < HN[2] ? 0 : 2 : HN[1] < HN[2] ? 1 : 2;
                if (HN[nN] > VN) return fN;
                if (uN[nN] += KN[nN], HN[nN] += FN[nN], uN[nN] < 0 || uN[nN] >= eN[nN]) return fN
              }
            }(kn.position, Nn(kn), Mn, ((nN, tN, ON) => (0, YN.v)(NN(nN, tN, ON), eN, CN)));
          return null === tN ? null : {
            x: tN[0] + cn[0],
            y: tN[1] + cn[1],
            z: tN[2] + cn[2],
            value: NN(tN[0], tN[1], tN[2])
          }
        }), [gn, nN, cn, kn, Mn, eN, CN]),
        {
          keyHandlers: xn
        } = (0, gN.d)({
          isEnabled: gn,
          claimedKeyCodes: oN,
          qd: NN => {
            sn((nN => function(NN, nN) {
              const eN = [Math.sin(NN.heading), 0, Math.cos(NN.heading)],
                tN = un(un(Kn(eN, nN.forward), Kn(nn(NN.heading), nN.right)), [0, nN.up, 0]);
              return {
                ...NN,
                position: un(NN.position, tN)
              }
            }(null !== nN && void 0 !== nN ? nN : Un.current.fittedView, NN)))
          },
          onZoomChange: wn
        });
      (0, tN.useEffect)((() => {
        const NN = Fn.current;
        if (!NN) return;
        let nN;
        try {
          nN = function(NN, nN) {
            const eN = new ON.b(NN, !0, {
                stencil: !1
              }, !0),
              tN = new VN.e(eN),
              [LN, BN, jN] = YN.H;
            tN.clearColor = new FN.c(LN / 255, BN / 255, jN / 255, 1);
            const TN = new uN.e("Heatmap3DCamera", fN.AB.Zero(), tN);
            TN.fov = nN, TN.minZ = .05;
            const hN = new KN.b("Heatmap3DLight", new fN.AB(.4, 1, -.6), tN);
            hN.diffuse = FN.Color3.White(), hN.groundColor = FN.Color3.Black(), hN.specular = FN.Color3.Black();
            const RN = new HN.StandardMaterial("Heatmap3DCellMaterial", tN);
            RN.diffuseColor = new FN.Color3(.4, .4, .4), RN.emissiveColor = new FN.Color3(.62, .62, .62), RN.specularColor = FN.Color3.Black();
            const XN = (0, rN.b)("Heatmap3DCells", {
              size: 1
            }, tN);
            XN.material = RN, XN.KT = !1, XN.qB = !0, XN.isVisible = !1;
            const gN = (0, rN.b)("Heatmap3DTranslucentCells", {
              size: 1
            }, tN);
            gN.material = RN, gN.hasVertexAlpha = !0, gN.KT = !1, gN.qB = !0, gN.isVisible = !1;
            const JN = new HN.StandardMaterial("Heatmap3DSchematicMaterial", tN);
            JN.diffuseColor = new FN.Color3(.6, .6, .6), JN.emissiveColor = new FN.Color3(.4, .4, .4), JN.specularColor = FN.Color3.Black();
            const iN = (0, rN.b)("Heatmap3DSchematicBlocks", {
              size: 1
            }, tN);
            iN.material = JN, iN.KT = !1, iN.qB = !0, iN.isVisible = !1;
            const wN = (0, dN.b)("Heatmap3DTarget", {
              lines: AN([-.52, -.52, -.52], [.52, .52, .52])
            }, tN);
            return wN.color = new FN.Color3(.06, .14, .23), wN.renderingGroupId = 1, wN.KT = !1, wN.isVisible = !1, {
              engine: eN,
              VT: tN,
              camera: TN,
              cells: XN,
              translucentCells: gN,
              translucent: {
                YT: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: iN,
              targetOutline: wN,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: nN,
              needsRender: !0
            }
          }(NN, Un.current.fieldOfView)
        } catch (eN) {
          return console.error("Failed to start the 3D heatmap", eN), void Ln(!0)
        }
        return fn.current = nN, nN.engine.runRenderLoop((() => {
          const NN = nN.camera;
          NN.fov !== nN.targetFieldOfView && (NN.fov += (nN.targetFieldOfView - NN.fov) * (NN.fov > nN.targetFieldOfView ? .3 : .2), Math.abs(nN.targetFieldOfView - NN.fov) < 5e-4 && (NN.fov = nN.targetFieldOfView), nN.needsRender = !0), nN.needsRender && (nN.VT.render(), nN.needsRender = !nN.VT.isReady() || !nN.engine.areAllEffectsReady())
        })), () => {
          fn.current = null, nN.engine.dispose()
        }
      }), []), (0, tN.useEffect)((() => {
        const NN = Fn.current;
        if (!NN) return;
        const nN = () => {
            Rn.current = !1, jn(document.pointerLockElement === NN)
          },
          eN = () => {
            Rn.current && (Rn.current = !1, hn(!1))
          },
          tN = nN => {
            const eN = !Un.current.canLock && document.activeElement === NN && 0 !== (1 & nN.buttons);
            if (document.pointerLockElement !== NN && !eN) return;
            const tN = Un.current.mouseSensitivity * iN.f;
            sn((NN => function(NN, nN, eN) {
              const tN = 2 * Math.PI;
              return {
                ...NN,
                heading: ((NN.heading + nN) % tN + tN) % tN,
                pitch: Math.max(-vN, Math.min(vN, NN.pitch + eN))
              }
            }(null !== NN && void 0 !== NN ? NN : Un.current.fittedView, nN.movementX * tN, nN.movementY * tN)))
          };
        return document.addEventListener("pointerlockchange", nN), document.addEventListener("pointerlockerror", eN), document.addEventListener("pointermove", tN), () => {
          document.removeEventListener("pointerlockchange", nN), document.removeEventListener("pointerlockerror", eN), document.removeEventListener("pointermove", tN), document.pointerLockElement === NN && (0, JN.b)()
        }
      }), []), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && 0 !== rn.width && 0 !== rn.height && (NN.engine.resize(), NN.needsRender = !0)
      }), [rn.width, rn.height]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && (NN.targetFieldOfView = pn * (Jn ? bN : 1))
      }), [pn, Jn]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && function(NN, nN, eN, tN) {
          const ON = [],
            VN = [],
            uN = [],
            KN = [];
          for (let HN = 0; HN < nN.count; HN++) {
            const NN = nN.values[HN],
              FN = (0, YN.v)(NN, eN, tN);
            if (FN <= 0) continue;
            const [fN, rN, dN] = (0, YN.o)((0, YN.D)(NN, eN)), LN = FN >= 1;
            (LN ? ON : uN).push(nN.positions[3 * HN] + .5, nN.positions[3 * HN + 1] + .5, nN.positions[3 * HN + 2] + .5), (LN ? VN : KN).push(fN / 255, rN / 255, dN / 255, FN)
          }
          zN(NN.cells, Float32Array.from(ON), Float32Array.from(VN), VN.length / 4), NN.translucent = {
            YT: Float32Array.from(uN),
            colours: Float32Array.from(KN),
            count: KN.length / 4
          }, NN.translucentSortedFrom = null, qN(NN), NN.needsRender = !0
        }(NN, Dn, eN, CN)
      }), [Dn, eN, CN]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && function(NN, nN) {
          NN.chunkGridOrigin = nN, NN.chunkGridCentre = null, WN(NN)
        }(NN, IN.min)
      }), [IN]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && function(NN, nN, eN) {
          const tN = [],
            ON = [];
          if (null !== nN) {
            const {
              positions: NN,
              colours: VN,
              count: uN
            } = nN.surface;
            for (let nN = 0; nN < uN; nN++) {
              const uN = [NN[3 * nN], NN[3 * nN + 1], NN[3 * nN + 2]];
              [0, 1, 2].every((NN => uN[NN] >= eN.min[NN] - yN && uN[NN] <= eN.max[NN] + yN)) && (tN.push(uN[0] - eN.min[0] + .5, uN[1] - eN.min[1] + .5, uN[2] - eN.min[2] + .5), ON.push(VN[3 * nN] / 255, VN[3 * nN + 1] / 255, VN[3 * nN + 2] / 255, 1))
            }
          }
          zN(NN.schematicBlocks, Float32Array.from(tN), Float32Array.from(ON), ON.length / 4), NN.needsRender = !0
        }(NN, kN, IN)
      }), [kN, IN]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && null !== NN.chunkGrid && (NN.chunkGrid.isVisible = Zn, NN.needsRender = !0)
      }), [Zn, IN]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && function(NN, nN, eN) {
          const {
            camera: tN
          } = NN;
          tN.position.set(nN.position[0], nN.position[1], nN.position[2]), tN.rotation.set(nN.pitch, nN.heading, 0);
          const ON = (MN + 1) * BN.d.Gr * Math.sqrt(3);
          tN.maxZ = Math.max(ON, Math.hypot(...un(nN.position, Kn(On({
            min: [0, 0, 0],
            max: eN
          }), -1))) + 2 * Math.hypot(...eN)), WN(NN), qN(NN), NN.needsRender = !0
        }(NN, kn, Mn)
      }), [kn, Mn]), (0, tN.useEffect)((() => {
        const NN = fn.current;
        null !== NN && (NN.targetOutline.isVisible = null !== Qn, null !== Qn && NN.targetOutline.position.set(Qn.x - cn[0] + .5, Qn.y - cn[1] + .5, Qn.z - cn[2] + .5), NN.needsRender = !0)
      }), [Qn, cn]);
      return (0, wN.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Hn,
        children: [(0, wN.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: Fn,
          style: {
            width: `${rn.width}px`,
            height: `${rn.height}px`
          },
          tabIndex: 0,
          "aria-label": EN("3D heatmap"),
          onClick: () => {
            const NN = Fn.current;
            if (null === NN) return;
            if (NN.focus({
                preventScroll: !0
              }), Bn || !Tn) return;
            const nN = NN.requestPointerLock();
            nN instanceof Promise ? nN.catch((NN => {
              NN instanceof DOMException && ("WrongDocumentError" === NN.name || "NotSupportedError" === NN.name) && hn(!1)
            })) : Rn.current = !0
          },
          ...xn,
          onKeyDown: NN => {
            if (gn && GN.has(NN.code)) return NN.preventDefault(), void(() => {
              const NN = Fn.current;
              null !== NN && document.pointerLockElement === NN ? (0, JN.b)() : null === NN || void 0 === NN || NN.blur()
            })();
            const nN = sN[NN.code];
            return gn && void 0 !== nN ? (NN.preventDefault(), void QN(nN)) : gn && (0, gN.c)("replayPlayPause", NN.code) && !(0, gN.c)("Zoom", NN.code) ? (NN.preventDefault(), void(NN.repeat || xN())) : gn && NN.code === cN ? (NN.preventDefault(), void lN()) : gn && NN.code === pN ? (NN.preventDefault(), void sn(null)) : gn && NN.code === DN ? (NN.preventDefault(), void bn((NN => !NN))) : void xn.onKeyDown(NN)
          },
          onFocus: () => {
            Yn(!0)
          },
          onBlur: () => {
            Yn(!1), xn.onBlur()
          }
        }), dn && (0, wN.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: EN("3D view isn't available in this browser.")
        }), gn && (0, wN.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, wN.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: kn.position.map(((NN, nN) => (NN + cn[nN]).toFixed(2))).join(" ")
        }), Zn && (0, wN.jsx)(mN, {
          heading: kn.heading,
          pitch: kn.pitch,
          onViewFrom: NN => {
            const nN = Kn(NN, -1),
              eN = 0 === nN[1] ? {
                heading: Math.atan2(nN[0], nN[2]),
                pitch: 0
              } : {
                heading: kn.heading,
                pitch: nN[1] < 0 ? vN : -vN
              };
            sn(en(In, vn, pn, eN))
          },
          onTurn: (NN, nN) => {
            sn((eN => function(NN, nN, eN, tN) {
              return tn(NN, nN, {
                heading: NN.heading + eN * aN,
                pitch: Math.max(-vN, Math.min(vN, NN.pitch + tN * aN))
              })
            }(null !== eN && void 0 !== eN ? eN : Un.current.fittedView, On(In), NN, nN)))
          },
          onFlip: () => {
            sn((NN => function(NN, nN) {
              return tn(NN, nN, {
                heading: NN.heading + Math.PI,
                pitch: -NN.pitch
              })
            }(null !== NN && void 0 !== NN ? NN : Un.current.fittedView, On(In))))
          }
        }), null !== Qn && (0, wN.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === PN ? EN("studio:heatmapBlockReadout", {
            x: Qn.x,
            y: Qn.y,
            z: Qn.z,
            count: (0, LN.I)(Qn.value)
          }) : PN(Qn.x, Qn.y, Qn.z, Qn.value)
        }), (0, wN.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [UN, (0, wN.jsx)(RN.bb, {
            active: null === Gn,
            onClick: () => {
              sn(null)
            },
            children: (0, wN.jsx)(XN.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function mN(NN) {
      let {
        heading: nN,
        pitch: eN,
        onViewFrom: ON,
        onTurn: VN,
        onFlip: uN
      } = NN;
      const {
        t: KN
      } = (0, jN.D)(), HN = (0, tN.useRef)(null), FN = Nn({
        heading: nN,
        pitch: eN
      }), fN = nn(nN), rN = Fn(FN, fN), dN = QN + lN + 2, LN = UN.flatMap((NN => [1, -1].map((nN => {
        const eN = Kn(NN.direction, nN);
        return {
          ...NN,
          sign: nN,
          direction: eN,
          endX: dN + Hn(eN, fN) * QN,
          endY: dN - Hn(eN, rN) * QN,
          depth: Hn(eN, FN)
        }
      })))).sort(((NN, nN) => nN.depth - NN.depth));
      return (0, wN.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * dN,
        height: 2 * dN,
        "aria-hidden": !0,
        onPointerDown: NN => {
          var nN, eN;
          NN.currentTarget.setPointerCapture(NN.pointerId);
          const tN = NN.target,
            ON = tN.getAttribute("data-end");
          HN.current = {
            pointerId: NN.pointerId,
            x: NN.clientX,
            y: NN.clientY,
            travel: 0,
            side: null === ON ? null : null !== (nN = null === (eN = LN[Number(ON)]) || void 0 === eN ? void 0 : eN.direction) && void 0 !== nN ? nN : null,
            isOnMiddle: tN.hasAttribute("data-middle")
          }
        },
        onPointerMove: NN => {
          const nN = HN.current;
          if (null === nN || nN.pointerId !== NN.pointerId) return;
          const eN = NN.clientX - nN.x,
            tN = NN.clientY - nN.y;
          nN.x = NN.clientX, nN.y = NN.clientY, nN.travel += Math.abs(eN) + Math.abs(tN), nN.travel >= PN && VN(eN, tN)
        },
        onPointerUp: NN => {
          const nN = HN.current;
          HN.current = null, null === nN || nN.pointerId !== NN.pointerId || nN.travel >= PN || (null !== nN.side ? ON(nN.side) : nN.isOnMiddle && uN())
        },
        onPointerCancel: () => {
          HN.current = null
        },
        children: [LN.map(((NN, nN) => {
          const eN = NN.sign > 0;
          return (0, wN.jsxs)("g", {
            children: [(0, wN.jsx)("line", {
              x1: dN,
              y1: dN,
              x2: NN.endX,
              y2: NN.endY,
              stroke: NN.colour,
              strokeOpacity: eN ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, wN.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": nN,
              cx: NN.endX,
              cy: NN.endY,
              r: eN ? lN : lN - 1,
              fill: NN.colour,
              fillOpacity: eN ? 1 : .3,
              stroke: NN.colour,
              strokeWidth: eN ? 0 : 1.5,
              children: (0, wN.jsx)("title", {
                children: `${KN("View from")} ${eN?"+":"\u2212"}${NN.name}`
              })
            }), eN && (0, wN.jsx)("text", {
              pointerEvents: "none",
              x: NN.endX,
              y: NN.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: NN.name
            })]
          }, `${eN?"+":"-"}${NN.name}`)
        })), (0, wN.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: dN,
          cy: dN,
          r: xN,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, wN.jsx)("title", {
            children: KN("View from the opposite side")
          })
        })]
      })
    }

    function WN(NN) {
      var nN, eN, tN;
      const {
        chunkGridOrigin: ON,
        camera: VN
      } = NN;
      if (null === ON) return;
      const uN = [VN.position.x, VN.position.y, VN.position.z],
        KN = [0, 2].map((NN => Math.floor((uN[NN] + ON[NN]) / BN.d.Gr))),
        HN = NN.chunkGridCentre;
      if (null !== HN && HN.every(((NN, nN) => NN === KN[nN]))) return;
      const rN = null === (nN = null === (eN = NN.chunkGrid) || void 0 === eN ? void 0 : eN.isVisible) || void 0 === nN || nN;
      null === (tN = NN.chunkGrid) || void 0 === tN || tN.dispose();
      const [LN, jN] = [0, 2].map(((NN, nN) => {
        const eN = [];
        for (let tN = KN[nN] - MN; tN <= KN[nN] + MN + 1; tN++) eN.push(tN * BN.d.Gr - ON[NN]);
        return eN
      })), TN = -ON[1], hN = [];
      for (const FN of jN) hN.push([new fN.AB(LN[0], TN, FN), new fN.AB(LN[LN.length - 1], TN, FN)]);
      for (const FN of LN) hN.push([new fN.AB(FN, TN, jN[0]), new fN.AB(FN, TN, jN[jN.length - 1])]);
      const RN = (0, dN.b)("Heatmap3DChunkGrid", {
        lines: hN
      }, NN.VT);
      RN.color = new FN.Color3(.45, .6, .78), RN.KT = !1, RN.isVisible = rN, NN.chunkGrid = RN, NN.chunkGridCentre = KN, NN.needsRender = !0
    }

    function zN(NN, nN, eN, tN) {
      NN.dtN("matrix", function(NN, nN) {
        const eN = new Float32Array(16 * nN);
        for (let tN = 0; tN < nN; tN++) {
          const nN = 16 * tN;
          eN[nN] = 1, eN[nN + 5] = 1, eN[nN + 10] = 1, eN[nN + 12] = NN[3 * tN], eN[nN + 13] = NN[3 * tN + 1], eN[nN + 14] = NN[3 * tN + 2], eN[nN + 15] = 1
        }
        return eN
      }(nN, tN), 16, !0), NN.dtN("color", eN, 4, !0), NN.isVisible = tN > 0
    }

    function qN(NN) {
      const {
        camera: nN,
        translucent: eN
      } = NN, tN = [nN.position.x, nN.position.y, nN.position.z], ON = NN.translucentSortedFrom;
      if (null !== ON && Math.hypot(tN[0] - ON[0], tN[1] - ON[1], tN[2] - ON[2]) < CN) return;
      NN.translucentSortedFrom = tN;
      const VN = new Float64Array(eN.count),
        uN = new Uint32Array(eN.count);
      for (let FN = 0; FN < eN.count; FN++) {
        const NN = eN.YT[3 * FN] - tN[0],
          nN = eN.YT[3 * FN + 1] - tN[1],
          ON = eN.YT[3 * FN + 2] - tN[2];
        VN[FN] = NN * NN + nN * nN + ON * ON, uN[FN] = FN
      }
      uN.sort(((NN, nN) => VN[nN] - VN[NN]));
      const KN = new Float32Array(3 * eN.count),
        HN = new Float32Array(4 * eN.count);
      uN.forEach(((NN, nN) => {
        KN.set(eN.YT.subarray(3 * NN, 3 * NN + 3), 3 * nN), HN.set(eN.colours.subarray(4 * NN, 4 * NN + 4), 4 * nN)
      })), zN(NN.translucentCells, KN, HN, eN.count), NN.needsRender = !0
    }

    function AN(NN, nN) {
      const eN = (eN, tN, ON) => new fN.AB(0 === eN ? NN[0] : nN[0], 0 === tN ? NN[1] : nN[1], 0 === ON ? NN[2] : nN[2]),
        tN = [];
      for (const ON of [0, 1])
        for (const NN of [0, 1]) tN.push([eN(0, ON, NN), eN(1, ON, NN)], [eN(ON, 0, NN), eN(ON, 1, NN)], [eN(ON, NN, 0), eN(ON, NN, 1)]);
      return tN
    }

    function Nn(NN) {
      return [Math.sin(NN.heading) * Math.cos(NN.pitch), -Math.sin(NN.pitch), Math.cos(NN.heading) * Math.cos(NN.pitch)]
    }

    function nn(NN) {
      return [Math.cos(NN), 0, -Math.sin(NN)]
    }

    function en(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: IN,
        pitch: SN
      };
      const ON = [NN.max[0] - NN.min[0], NN.max[1] - NN.min[1], NN.max[2] - NN.min[2]],
        VN = Nn(tN),
        uN = nn(tN.heading),
        KN = Fn(VN, uN),
        HN = Math.tan(eN / 2),
        FN = HN * nN;
      let fN = 1;
      for (const rN of [-ON[0] / 2, ON[0] / 2])
        for (const NN of [-ON[1] / 2, ON[1] / 2])
          for (const nN of [-ON[2] / 2, ON[2] / 2]) {
            const eN = [rN, NN, nN],
              tN = Hn(eN, VN);
            fN = Math.max(fN, Math.abs(Hn(eN, uN)) / FN - tN, Math.abs(Hn(eN, KN)) / HN - tN)
          }
      return {
        position: un([NN.min[0] + ON[0] / 2, NN.min[1] + ON[1] / 2, NN.min[2] + ON[2] / 2], Kn(VN, -fN * kN)),
        heading: tN.heading,
        pitch: tN.pitch
      }
    }

    function tn(NN, nN, eN) {
      const tN = Vn(NN),
        ON = Vn(eN),
        VN = un(NN.position, Kn(nN, -1)),
        uN = [0, 1, 2].reduce(((NN, nN) => un(NN, Kn(ON[nN], Hn(VN, tN[nN])))), [0, 0, 0]);
      return {
        position: un(nN, uN),
        heading: eN.heading,
        pitch: eN.pitch
      }
    }

    function On(NN) {
      return Kn(un(NN.min, NN.max), .5)
    }

    function Vn(NN) {
      const nN = Nn(NN),
        eN = nn(NN.heading);
      return [nN, eN, Fn(nN, eN)]
    }

    function un(NN, nN) {
      return [NN[0] + nN[0], NN[1] + nN[1], NN[2] + nN[2]]
    }

    function Kn(NN, nN) {
      return [NN[0] * nN, NN[1] * nN, NN[2] * nN]
    }

    function Hn(NN, nN) {
      return NN[0] * nN[0] + NN[1] * nN[1] + NN[2] * nN[2]
    }

    function Fn(NN, nN) {
      return [NN[1] * nN[2] - NN[2] * nN[1], NN[2] * nN[0] - NN[0] * nN[2], NN[0] * nN[1] - NN[1] * nN[0]]
    }
  },
  40853: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => hN,
      D: () => fN,
      E: () => HN,
      F: () => rN,
      c: () => tN,
      f: () => ON,
      i: () => BN,
      m: () => LN,
      o: () => KN,
      s: () => TN,
      w: () => dN,
      y: () => FN
    });
    const tN = Math.PI / 2 - .001,
      ON = .0066 * Math.PI / 180,
      VN = 2 * Math.PI,
      uN = 1e-9;

    function KN(NN, nN) {
      nN.heading = NN.heading, nN.pitch = NN.pitch
    }

    function HN(NN, nN) {
      const eN = nN - NN;
      return eN - VN * Math.floor((eN + Math.PI) / VN)
    }

    function FN(NN, nN, eN) {
      return NN + HN(NN, nN) * eN
    }

    function fN(NN) {
      if (!Number.isFinite(NN)) return NN;
      const nN = NN - VN * Math.floor(NN / VN);
      return nN < VN ? nN : 0
    }

    function rN(NN, nN) {
      return NN + HN(NN, nN)
    }

    function dN(NN) {
      return NN < .5 ? 4 * NN * NN * NN : 1 - (-2 * NN + 2) ** 3 / 2
    }

    function LN(NN) {
      return Math.max(-tN, Math.min(tN, NN))
    }

    function BN(NN, nN, eN) {
      const tN = Math.cos(nN);
      return eN[0] = tN * Math.sin(NN), eN[1] = -Math.sin(nN), eN[2] = tN * Math.cos(NN), eN
    }

    function jN(NN, nN, eN, tN) {
      const ON = Math.sqrt(NN * NN + eN * eN);
      return ON < uN && Math.abs(nN) < uN || (ON >= uN && (tN.heading = Math.atan2(NN, eN)), tN.pitch = LN(Math.atan2(-nN, ON) + 0)), tN
    }

    function TN(NN, nN) {
      return jN(NN[0], NN[1], NN[2], nN)
    }

    function hN(NN, nN, eN) {
      return jN(nN[0] - NN[0], nN[1] - NN[1], nN[2] - NN[2], eN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);