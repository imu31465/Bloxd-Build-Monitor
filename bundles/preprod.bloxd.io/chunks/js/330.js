export const id = 330;
export const ids = [330];
export const modules = {
  43998: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Ok
    });
    Ck(10313);
    var Xk = Ck(62),
      Sk = Ck(44001),
      Tk = Ck(44256),
      wk = Ck(44363),
      ik = Ck(44388),
      Gk = Ck(44392),
      Vk = Ck(44479),
      Yk = Ck(44481),
      dk = Ck(44483),
      uk = Ck(44520),
      Kk = (Ck(44528), Ck(745)),
      Qk = Ck(900),
      Jk = Ck(1510),
      Pk = Ck(21),
      xk = Ck(6367),
      ck = Ck(2007),
      Ak = Ck(1917),
      yk = Ck(10309),
      Uk = Ck(10319),
      Rk = Ck(44534),
      lk = Ck(43094),
      pk = Ck(1402);
    const nk = 1.2,
      fk = .2,
      Zk = new Set(["Escape", "KeyG"]),
      ak = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      qk = "ArrowUp",
      bk = new Set([...Object.keys(ak), qk, "ArrowDown"]),
      rk = 32,
      Mk = 1,
      jk = 10,
      Lk = "F4",
      zk = "Period",
      hk = Math.PI / 2 - .001,
      Dk = Math.PI / 6,
      Ek = Math.PI / 6,
      sk = 1.08,
      Ik = [{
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
      tk = 24,
      Wk = 7,
      Hk = 4,
      vk = .01,
      mk = 4;

    function Ok(kk) {
      let {
        heatmap: ek,
        scale: Ck,
        fullyOpaqueFrom: Mk,
        bounds: Dk,
        fitBounds: Ek,
        schematic: sk,
        controls: Ik,
        onStepTime: tk,
        onShowAllTime: Wk,
        onTogglePlaying: Hk,
        getReadout: mk = null
      } = kk;
      const {
        t: Ok
      } = (0, Jk.D)(), {
        clientEscMenuOptions: Te
      } = (0, Pk.r)(["clientEscMenuOptions"]), Ge = (0, Xk.useRef)(null), Ve = (0, Xk.useRef)(null), Ye = (0, Xk.useRef)(null), de = (0, xk.d)(Ge), [ue, Ke] = (0, Xk.useState)(!1), [Qe, Je] = (0, Xk.useState)(!1), [Pe, xe] = (0, Xk.useState)(!0), ce = (0, Xk.useRef)(!1), [Ae, ye] = (0, Xk.useState)(!1), Ue = Qe || !Pe && Ae, [Re, le] = (0, Xk.useState)(!1), [pe, ne] = (0, Xk.useState)(!0), [fe, Ze] = (0, Xk.useState)(null), ae = Dk.min, [qe, be] = (0, Xk.useState)(ae);
      qe[0] === ae[0] && qe[1] === ae[1] && qe[2] === ae[2] || (be(ae), null !== fe && Ze({
        ...fe,
        position: we(fe.position, we(qe, ie(ae, -1)))
      }));
      const re = (0, Xk.useMemo)((() => function(kk) {
          return [kk.max[0] - kk.min[0] + 1, kk.max[1] - kk.min[1] + 1, kk.max[2] - kk.min[2] + 1]
        }(Dk)), [Dk]),
        Me = (0, Xk.useMemo)((() => function(kk, ek) {
          const Ck = [],
            Xk = [];
          for (const [Sk, Tk] of Object.entries(kk.frequencies)) {
            const kk = Number(Sk);
            for (const [Sk, wk] of Object.entries(Tk)) {
              const Tk = Number(Sk);
              for (const [Sk, ik] of Object.entries(wk)) ik <= 0 || (Ck.push(kk - ek[0], Tk - ek[1], Number(Sk) - ek[2]), Xk.push(ik))
            }
          }
          return {
            positions: Int32Array.from(Ck),
            values: Float64Array.from(Xk),
            count: Xk.length
          }
        }(ek, ae)), [ek, ae]),
        je = nk * Te.cameraFOV / 100,
        Le = de.height > 0 ? de.width / de.height : 1,
        ze = (0, Xk.useMemo)((() => function(kk, ek) {
          return {
            min: [kk.min[0] - ek[0], kk.min[1] - ek[1], kk.min[2] - ek[2]],
            max: [kk.max[0] - ek[0] + 1, kk.max[1] - ek[1] + 1, kk.max[2] - ek[2] + 1]
          }
        }(Ek, ae)), [Ek, ae]),
        he = Xe(ze, Le, je),
        De = null !== fe && void 0 !== fe ? fe : he,
        Ee = (0, Xk.useRef)({
          fittedView: he,
          fieldOfView: je,
          mouseSensitivity: Te.mouseSensitivity,
          canLock: Pe
        });
      Ee.current = {
        fittedView: he,
        fieldOfView: je,
        mouseSensitivity: Te.mouseSensitivity,
        canLock: Pe
      };
      const se = (0, Xk.useMemo)((() => {
          if (!Ue) return null;
          const kk = (kk, Ck, Xk) => {
              var Sk, Tk, wk;
              return null !== (Sk = null === (Tk = ek.frequencies[kk + ae[0]]) || void 0 === Tk || null === (wk = Tk[Ck + ae[1]]) || void 0 === wk ? void 0 : wk[Xk + ae[2]]) && void 0 !== Sk ? Sk : 0
            },
            Xk = function(kk, ek, Ck, Xk) {
              let Sk = 0,
                Tk = 1 / 0;
              for (const dk of [0, 1, 2]) {
                if (0 === ek[dk]) {
                  if (kk[dk] < 0 || kk[dk] > Ck[dk]) return null;
                  continue
                }
                const Xk = (0 - kk[dk]) / ek[dk],
                  wk = (Ck[dk] - kk[dk]) / ek[dk];
                Sk = Math.max(Sk, Math.min(Xk, wk)), Tk = Math.min(Tk, Math.max(Xk, wk))
              }
              if (Sk > Tk) return null;
              const wk = [0, 1, 2].map((Xk => Math.min(Ck[Xk] - 1, Math.max(0, Math.floor(kk[Xk] + ek[Xk] * Sk))))),
                ik = [0, 1, 2].map((kk => Math.sign(ek[kk]))),
                Gk = [0, 1, 2].map((Ck => {
                  if (0 === ik[Ck]) return 1 / 0;
                  return ((ik[Ck] > 0 ? wk[Ck] + 1 : wk[Ck]) - kk[Ck]) / ek[Ck]
                })),
                Vk = [0, 1, 2].map((kk => 0 === ik[kk] ? 1 / 0 : Math.abs(1 / ek[kk])));
              let Yk = null;
              for (;;) {
                const kk = Xk(wk[0], wk[1], wk[2]);
                if (kk >= 1) return wk;
                kk > 0 && (Yk = [wk[0], wk[1], wk[2]]);
                const ek = Gk[0] < Gk[1] ? Gk[0] < Gk[2] ? 0 : 2 : Gk[1] < Gk[2] ? 1 : 2;
                if (Gk[ek] > Tk) return Yk;
                if (wk[ek] += ik[ek], Gk[ek] += Vk[ek], wk[ek] < 0 || wk[ek] >= Ck[ek]) return Yk
              }
            }(De.position, ee(De), re, ((ek, Xk, Sk) => (0, yk.z)(kk(ek, Xk, Sk), Ck, Mk)));
          return null === Xk ? null : {
            x: Xk[0] + ae[0],
            y: Xk[1] + ae[1],
            z: Xk[2] + ae[2],
            value: kk(Xk[0], Xk[1], Xk[2])
          }
        }), [Ue, ek, ae, De, re, Ck, Mk]),
        {
          keyHandlers: Ie
        } = (0, Uk.i)({
          isEnabled: Ue,
          claimedKeyCodes: bk,
          qD: kk => {
            Ze((ek => function(kk, ek) {
              const Ck = [Math.sin(kk.heading), 0, Math.cos(kk.heading)],
                Xk = we(we(ie(Ck, ek.forward), ie(Ce(kk.heading), ek.right)), [0, ek.up, 0]);
              return {
                ...kk,
                position: we(kk.position, Xk)
              }
            }(null !== ek && void 0 !== ek ? ek : Ee.current.fittedView, kk)))
          },
          onZoomChange: le
        });
      (0, Xk.useEffect)((() => {
        const kk = Ve.current;
        if (!kk) return;
        let ek;
        try {
          ek = function(kk, ek) {
            const Ck = new Sk.c(kk, !0, {
                stencil: !1
              }, !0),
              Xk = new Tk.b(Ck),
              [Kk, Qk, Jk] = yk.N;
            Xk.clearColor = new Vk.e(Kk / 255, Qk / 255, Jk / 255, 1);
            const Pk = new wk.b("Heatmap3DCamera", Yk.e.Zero(), Xk);
            Pk.fov = ek, Pk.minZ = .05;
            const xk = new ik.d("Heatmap3DLight", new Yk.e(.4, 1, -.6), Xk);
            xk.diffuse = Vk.b.White(), xk.groundColor = Vk.b.Black(), xk.specular = Vk.b.Black();
            const ck = new Gk.e("Heatmap3DCellMaterial", Xk);
            ck.diffuseColor = new Vk.b(.4, .4, .4), ck.emissiveColor = new Vk.b(.62, .62, .62), ck.specularColor = Vk.b.Black();
            const Ak = (0, dk.e)("Heatmap3DCells", {
              size: 1
            }, Xk);
            Ak.material = ck, Ak.eW = !1, Ak.xW = !0, Ak.isVisible = !1;
            const Uk = (0, dk.e)("Heatmap3DTranslucentCells", {
              size: 1
            }, Xk);
            Uk.material = ck, Uk.hasVertexAlpha = !0, Uk.eW = !1, Uk.xW = !0, Uk.isVisible = !1;
            const Rk = new Gk.e("Heatmap3DSchematicMaterial", Xk);
            Rk.diffuseColor = new Vk.b(.6, .6, .6), Rk.emissiveColor = new Vk.b(.4, .4, .4), Rk.specularColor = Vk.b.Black();
            const lk = (0, dk.e)("Heatmap3DSchematicBlocks", {
              size: 1
            }, Xk);
            lk.material = Rk, lk.eW = !1, lk.xW = !0, lk.isVisible = !1;
            const pk = (0, uk.b)("Heatmap3DTarget", {
              lines: ke([-.52, -.52, -.52], [.52, .52, .52])
            }, Xk);
            return pk.color = new Vk.b(.06, .14, .23), pk.renderingGroupId = 1, pk.eW = !1, pk.isVisible = !1, {
              engine: Ck,
              AS: Xk,
              camera: Pk,
              cells: Ak,
              translucentCells: Uk,
              translucent: {
                dL: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: lk,
              targetOutline: pk,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: ek,
              needsRender: !0
            }
          }(kk, Ee.current.fieldOfView)
        } catch (Ck) {
          return console.error("Failed to start the 3D heatmap", Ck), void Ke(!0)
        }
        return Ye.current = ek, ek.engine.runRenderLoop((() => {
          const kk = ek.camera;
          kk.fov !== ek.targetFieldOfView && (kk.fov += (ek.targetFieldOfView - kk.fov) * (kk.fov > ek.targetFieldOfView ? .3 : .2), Math.abs(ek.targetFieldOfView - kk.fov) < 5e-4 && (kk.fov = ek.targetFieldOfView), ek.needsRender = !0), ek.needsRender && (ek.AS.render(), ek.needsRender = !ek.AS.isReady() || !ek.engine.areAllEffectsReady())
        })), () => {
          Ye.current = null, ek.engine.dispose()
        }
      }), []), (0, Xk.useEffect)((() => {
        const kk = Ve.current;
        if (!kk) return;
        const ek = () => {
            ce.current = !1, Je(document.pointerLockElement === kk)
          },
          Ck = () => {
            ce.current && (ce.current = !1, xe(!1))
          },
          Xk = ek => {
            const Ck = !Ee.current.canLock && document.activeElement === kk && 0 !== (1 & ek.buttons);
            if (document.pointerLockElement !== kk && !Ck) return;
            const Xk = Ee.current.mouseSensitivity * lk.f;
            Ze((kk => function(kk, ek, Ck) {
              const Xk = 2 * Math.PI;
              return {
                ...kk,
                heading: ((kk.heading + ek) % Xk + Xk) % Xk,
                pitch: Math.max(-hk, Math.min(hk, kk.pitch + Ck))
              }
            }(null !== kk && void 0 !== kk ? kk : Ee.current.fittedView, ek.movementX * Xk, ek.movementY * Xk)))
          };
        return document.addEventListener("pointerlockchange", ek), document.addEventListener("pointerlockerror", Ck), document.addEventListener("pointermove", Xk), () => {
          document.removeEventListener("pointerlockchange", ek), document.removeEventListener("pointerlockerror", Ck), document.removeEventListener("pointermove", Xk), document.pointerLockElement === kk && (0, Rk.c)()
        }
      }), []), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && 0 !== de.width && 0 !== de.height && (kk.engine.resize(), kk.needsRender = !0)
      }), [de.width, de.height]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && (kk.targetFieldOfView = je * (Re ? fk : 1))
      }), [je, Re]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && function(kk, ek, Ck, Xk) {
          const Sk = [],
            Tk = [],
            wk = [],
            ik = [];
          for (let Gk = 0; Gk < ek.count; Gk++) {
            const kk = ek.values[Gk],
              Vk = (0, yk.z)(kk, Ck, Xk);
            if (Vk <= 0) continue;
            const [Yk, dk, uk] = (0, yk.q)((0, yk.G)(kk, Ck)), Kk = Vk >= 1;
            (Kk ? Sk : wk).push(ek.positions[3 * Gk] + .5, ek.positions[3 * Gk + 1] + .5, ek.positions[3 * Gk + 2] + .5), (Kk ? Tk : ik).push(Yk / 255, dk / 255, uk / 255, Vk)
          }
          Bk(kk.cells, Float32Array.from(Sk), Float32Array.from(Tk), Tk.length / 4), kk.translucent = {
            dL: Float32Array.from(wk),
            colours: Float32Array.from(ik),
            count: ik.length / 4
          }, kk.translucentSortedFrom = null, Fk(kk), kk.needsRender = !0
        }(kk, Me, Ck, Mk)
      }), [Me, Ck, Mk]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && function(kk, ek) {
          kk.chunkGridOrigin = ek, kk.chunkGridCentre = null, Nk(kk)
        }(kk, Dk.min)
      }), [Dk]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && function(kk, ek, Ck) {
          const Xk = [],
            Sk = [];
          if (null !== ek) {
            const {
              positions: kk,
              colours: Tk,
              count: wk
            } = ek.surface;
            for (let ek = 0; ek < wk; ek++) {
              const wk = [kk[3 * ek], kk[3 * ek + 1], kk[3 * ek + 2]];
              [0, 1, 2].every((kk => wk[kk] >= Ck.min[kk] - rk && wk[kk] <= Ck.max[kk] + rk)) && (Xk.push(wk[0] - Ck.min[0] + .5, wk[1] - Ck.min[1] + .5, wk[2] - Ck.min[2] + .5), Sk.push(Tk[3 * ek] / 255, Tk[3 * ek + 1] / 255, Tk[3 * ek + 2] / 255, 1))
            }
          }
          Bk(kk.schematicBlocks, Float32Array.from(Xk), Float32Array.from(Sk), Sk.length / 4), kk.needsRender = !0
        }(kk, sk, Dk)
      }), [sk, Dk]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && null !== kk.chunkGrid && (kk.chunkGrid.isVisible = pe, kk.needsRender = !0)
      }), [pe, Dk]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && function(kk, ek, Ck) {
          const {
            camera: Xk
          } = kk;
          Xk.position.set(ek.position[0], ek.position[1], ek.position[2]), Xk.rotation.set(ek.pitch, ek.heading, 0);
          const Sk = (jk + 1) * Qk.k.Jd * Math.sqrt(3);
          Xk.maxZ = Math.max(Sk, Math.hypot(...we(ek.position, ie(oe({
            min: [0, 0, 0],
            max: Ck
          }), -1))) + 2 * Math.hypot(...Ck)), Nk(kk), Fk(kk), kk.needsRender = !0
        }(kk, De, re)
      }), [De, re]), (0, Xk.useEffect)((() => {
        const kk = Ye.current;
        null !== kk && (kk.targetOutline.isVisible = null !== se, null !== se && kk.targetOutline.position.set(se.x - ae[0] + .5, se.y - ae[1] + .5, se.z - ae[2] + .5), kk.needsRender = !0)
      }), [se, ae]);
      return (0, pk.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: Ge,
        children: [(0, pk.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          "data-click-sound": "off",
          ref: Ve,
          style: {
            width: `${de.width}px`,
            height: `${de.height}px`
          },
          tabIndex: 0,
          "aria-label": Ok("3D heatmap"),
          onClick: () => {
            const kk = Ve.current;
            if (null === kk) return;
            if (kk.focus({
                preventScroll: !0
              }), Qe || !Pe) return;
            const ek = kk.requestPointerLock();
            ek instanceof Promise ? ek.catch((kk => {
              kk instanceof DOMException && ("WrongDocumentError" === kk.name || "NotSupportedError" === kk.name) && xe(!1)
            })) : ce.current = !0
          },
          ...Ie,
          onKeyDown: kk => {
            if (Ue && Zk.has(kk.code)) return kk.preventDefault(), void(() => {
              const kk = Ve.current;
              null !== kk && document.pointerLockElement === kk ? (0, Rk.c)() : null === kk || void 0 === kk || kk.blur()
            })();
            const ek = ak[kk.code];
            return Ue && void 0 !== ek ? (kk.preventDefault(), void tk(ek)) : Ue && (0, Uk.e)("replayPlayPause", kk.code) && !(0, Uk.e)("Zoom", kk.code) ? (kk.preventDefault(), void(kk.repeat || Hk())) : Ue && kk.code === qk ? (kk.preventDefault(), void Wk()) : Ue && kk.code === zk ? (kk.preventDefault(), void Ze(null)) : Ue && kk.code === Lk ? (kk.preventDefault(), void ne((kk => !kk))) : void Ie.onKeyDown(kk)
          },
          onFocus: () => {
            ye(!0)
          },
          onBlur: () => {
            ye(!1), Ie.onBlur()
          }
        }), ue && (0, pk.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: Ok("3D view isn't available in this browser.")
        }), Ue && (0, pk.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, pk.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: De.position.map(((kk, ek) => (kk + ae[ek]).toFixed(2))).join(" ")
        }), pe && (0, pk.jsx)(gk, {
          heading: De.heading,
          pitch: De.pitch,
          onViewFrom: kk => {
            const ek = ie(kk, -1),
              Ck = 0 === ek[1] ? {
                heading: Math.atan2(ek[0], ek[2]),
                pitch: 0
              } : {
                heading: De.heading,
                pitch: ek[1] < 0 ? hk : -hk
              };
            Ze(Xe(ze, Le, je, Ck))
          },
          onTurn: (kk, ek) => {
            Ze((Ck => function(kk, ek, Ck, Xk) {
              return Se(kk, ek, {
                heading: kk.heading + Ck * vk,
                pitch: Math.max(-hk, Math.min(hk, kk.pitch + Xk * vk))
              })
            }(null !== Ck && void 0 !== Ck ? Ck : Ee.current.fittedView, oe(ze), kk, ek)))
          },
          onFlip: () => {
            Ze((kk => function(kk, ek) {
              return Se(kk, ek, {
                heading: kk.heading + Math.PI,
                pitch: -kk.pitch
              })
            }(null !== kk && void 0 !== kk ? kk : Ee.current.fittedView, oe(ze))))
          }
        }), null !== se && (0, pk.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === mk ? Ok("studio:heatmapBlockReadout", {
            x: se.x,
            y: se.y,
            z: se.z,
            count: (0, Kk.K)(se.value)
          }) : mk(se.x, se.y, se.z, se.value)
        }), (0, pk.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [Ik, (0, pk.jsx)(ck._, {
            active: null === fe,
            onClick: () => {
              Ze(null)
            },
            children: (0, pk.jsx)(Ak.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function gk(kk) {
      let {
        heading: ek,
        pitch: Ck,
        onViewFrom: Sk,
        onTurn: Tk,
        onFlip: wk
      } = kk;
      const {
        t: ik
      } = (0, Jk.D)(), Gk = (0, Xk.useRef)(null), Vk = ee({
        heading: ek,
        pitch: Ck
      }), Yk = Ce(ek), dk = Ve(Vk, Yk), uk = tk + Wk + 2, Kk = Ik.flatMap((kk => [1, -1].map((ek => {
        const Ck = ie(kk.direction, ek);
        return {
          ...kk,
          sign: ek,
          direction: Ck,
          endX: uk + Ge(Ck, Yk) * tk,
          endY: uk - Ge(Ck, dk) * tk,
          depth: Ge(Ck, Vk)
        }
      })))).sort(((kk, ek) => ek.depth - kk.depth));
      return (0, pk.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * uk,
        height: 2 * uk,
        "aria-hidden": !0,
        onPointerDown: kk => {
          var ek, Ck;
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const Xk = kk.target,
            Sk = Xk.getAttribute("data-end");
          Gk.current = {
            pointerId: kk.pointerId,
            x: kk.clientX,
            y: kk.clientY,
            travel: 0,
            side: null === Sk ? null : null !== (ek = null === (Ck = Kk[Number(Sk)]) || void 0 === Ck ? void 0 : Ck.direction) && void 0 !== ek ? ek : null,
            isOnMiddle: Xk.hasAttribute("data-middle")
          }
        },
        onPointerMove: kk => {
          const ek = Gk.current;
          if (null === ek || ek.pointerId !== kk.pointerId) return;
          const Ck = kk.clientX - ek.x,
            Xk = kk.clientY - ek.y;
          ek.x = kk.clientX, ek.y = kk.clientY, ek.travel += Math.abs(Ck) + Math.abs(Xk), ek.travel >= mk && Tk(Ck, Xk)
        },
        onPointerUp: kk => {
          const ek = Gk.current;
          Gk.current = null, null === ek || ek.pointerId !== kk.pointerId || ek.travel >= mk || (null !== ek.side ? Sk(ek.side) : ek.isOnMiddle && wk())
        },
        onPointerCancel: () => {
          Gk.current = null
        },
        children: [Kk.map(((kk, ek) => {
          const Ck = kk.sign > 0;
          return (0, pk.jsxs)("g", {
            children: [(0, pk.jsx)("line", {
              x1: uk,
              y1: uk,
              x2: kk.endX,
              y2: kk.endY,
              stroke: kk.colour,
              strokeOpacity: Ck ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, pk.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": ek,
              cx: kk.endX,
              cy: kk.endY,
              r: Ck ? Wk : Wk - 1,
              fill: kk.colour,
              fillOpacity: Ck ? 1 : .3,
              stroke: kk.colour,
              strokeWidth: Ck ? 0 : 1.5,
              children: (0, pk.jsx)("title", {
                children: `${ik("View from")} ${Ck?"+":"\u2212"}${kk.name}`
              })
            }), Ck && (0, pk.jsx)("text", {
              pointerEvents: "none",
              x: kk.endX,
              y: kk.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: kk.name
            })]
          }, `${Ck?"+":"-"}${kk.name}`)
        })), (0, pk.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: uk,
          cy: uk,
          r: Hk,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, pk.jsx)("title", {
            children: ik("View from the opposite side")
          })
        })]
      })
    }

    function Nk(kk) {
      var ek, Ck, Xk;
      const {
        chunkGridOrigin: Sk,
        camera: Tk
      } = kk;
      if (null === Sk) return;
      const wk = [Tk.position.x, Tk.position.y, Tk.position.z],
        ik = [0, 2].map((kk => Math.floor((wk[kk] + Sk[kk]) / Qk.k.Jd))),
        Gk = kk.chunkGridCentre;
      if (null !== Gk && Gk.every(((kk, ek) => kk === ik[ek]))) return;
      const dk = null === (ek = null === (Ck = kk.chunkGrid) || void 0 === Ck ? void 0 : Ck.isVisible) || void 0 === ek || ek;
      null === (Xk = kk.chunkGrid) || void 0 === Xk || Xk.dispose();
      const [Kk, Jk] = [0, 2].map(((kk, ek) => {
        const Ck = [];
        for (let Xk = ik[ek] - jk; Xk <= ik[ek] + jk + 1; Xk++) Ck.push(Xk * Qk.k.Jd - Sk[kk]);
        return Ck
      })), Pk = -Sk[1], xk = [];
      for (const Vk of Jk) xk.push([new Yk.e(Kk[0], Pk, Vk), new Yk.e(Kk[Kk.length - 1], Pk, Vk)]);
      for (const Vk of Kk) xk.push([new Yk.e(Vk, Pk, Jk[0]), new Yk.e(Vk, Pk, Jk[Jk.length - 1])]);
      const ck = (0, uk.b)("Heatmap3DChunkGrid", {
        lines: xk
      }, kk.AS);
      ck.color = new Vk.b(.45, .6, .78), ck.eW = !1, ck.isVisible = dk, kk.chunkGrid = ck, kk.chunkGridCentre = ik, kk.needsRender = !0
    }

    function Bk(kk, ek, Ck, Xk) {
      kk.cW("matrix", function(kk, ek) {
        const Ck = new Float32Array(16 * ek);
        for (let Xk = 0; Xk < ek; Xk++) {
          const ek = 16 * Xk;
          Ck[ek] = 1, Ck[ek + 5] = 1, Ck[ek + 10] = 1, Ck[ek + 12] = kk[3 * Xk], Ck[ek + 13] = kk[3 * Xk + 1], Ck[ek + 14] = kk[3 * Xk + 2], Ck[ek + 15] = 1
        }
        return Ck
      }(ek, Xk), 16, !0), kk.cW("color", Ck, 4, !0), kk.isVisible = Xk > 0
    }

    function Fk(kk) {
      const {
        camera: ek,
        translucent: Ck
      } = kk, Xk = [ek.position.x, ek.position.y, ek.position.z], Sk = kk.translucentSortedFrom;
      if (null !== Sk && Math.hypot(Xk[0] - Sk[0], Xk[1] - Sk[1], Xk[2] - Sk[2]) < Mk) return;
      kk.translucentSortedFrom = Xk;
      const Tk = new Float64Array(Ck.count),
        wk = new Uint32Array(Ck.count);
      for (let Vk = 0; Vk < Ck.count; Vk++) {
        const kk = Ck.dL[3 * Vk] - Xk[0],
          ek = Ck.dL[3 * Vk + 1] - Xk[1],
          Sk = Ck.dL[3 * Vk + 2] - Xk[2];
        Tk[Vk] = kk * kk + ek * ek + Sk * Sk, wk[Vk] = Vk
      }
      wk.sort(((kk, ek) => Tk[ek] - Tk[kk]));
      const ik = new Float32Array(3 * Ck.count),
        Gk = new Float32Array(4 * Ck.count);
      wk.forEach(((kk, ek) => {
        ik.set(Ck.dL.subarray(3 * kk, 3 * kk + 3), 3 * ek), Gk.set(Ck.colours.subarray(4 * kk, 4 * kk + 4), 4 * ek)
      })), Bk(kk.translucentCells, ik, Gk, Ck.count), kk.needsRender = !0
    }

    function ke(kk, ek) {
      const Ck = (Ck, Xk, Sk) => new Yk.e(0 === Ck ? kk[0] : ek[0], 0 === Xk ? kk[1] : ek[1], 0 === Sk ? kk[2] : ek[2]),
        Xk = [];
      for (const Sk of [0, 1])
        for (const kk of [0, 1]) Xk.push([Ck(0, Sk, kk), Ck(1, Sk, kk)], [Ck(Sk, 0, kk), Ck(Sk, 1, kk)], [Ck(Sk, kk, 0), Ck(Sk, kk, 1)]);
      return Xk
    }

    function ee(kk) {
      return [Math.sin(kk.heading) * Math.cos(kk.pitch), -Math.sin(kk.pitch), Math.cos(kk.heading) * Math.cos(kk.pitch)]
    }

    function Ce(kk) {
      return [Math.cos(kk), 0, -Math.sin(kk)]
    }

    function Xe(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Dk,
        pitch: Ek
      };
      const Sk = [kk.max[0] - kk.min[0], kk.max[1] - kk.min[1], kk.max[2] - kk.min[2]],
        Tk = ee(Xk),
        wk = Ce(Xk.heading),
        ik = Ve(Tk, wk),
        Gk = Math.tan(Ck / 2),
        Vk = Gk * ek;
      let Yk = 1;
      for (const dk of [-Sk[0] / 2, Sk[0] / 2])
        for (const kk of [-Sk[1] / 2, Sk[1] / 2])
          for (const ek of [-Sk[2] / 2, Sk[2] / 2]) {
            const Ck = [dk, kk, ek],
              Xk = Ge(Ck, Tk);
            Yk = Math.max(Yk, Math.abs(Ge(Ck, wk)) / Vk - Xk, Math.abs(Ge(Ck, ik)) / Gk - Xk)
          }
      return {
        position: we([kk.min[0] + Sk[0] / 2, kk.min[1] + Sk[1] / 2, kk.min[2] + Sk[2] / 2], ie(Tk, -Yk * sk)),
        heading: Xk.heading,
        pitch: Xk.pitch
      }
    }

    function Se(kk, ek, Ck) {
      const Xk = Te(kk),
        Sk = Te(Ck),
        Tk = we(kk.position, ie(ek, -1)),
        wk = [0, 1, 2].reduce(((kk, ek) => we(kk, ie(Sk[ek], Ge(Tk, Xk[ek])))), [0, 0, 0]);
      return {
        position: we(ek, wk),
        heading: Ck.heading,
        pitch: Ck.pitch
      }
    }

    function oe(kk) {
      return ie(we(kk.min, kk.max), .5)
    }

    function Te(kk) {
      const ek = ee(kk),
        Ck = Ce(kk.heading);
      return [ek, Ck, Ve(ek, Ck)]
    }

    function we(kk, ek) {
      return [kk[0] + ek[0], kk[1] + ek[1], kk[2] + ek[2]]
    }

    function ie(kk, ek) {
      return [kk[0] * ek, kk[1] * ek, kk[2] * ek]
    }

    function Ge(kk, ek) {
      return kk[0] * ek[0] + kk[1] * ek[1] + kk[2] * ek[2]
    }

    function Ve(kk, ek) {
      return [kk[1] * ek[2] - kk[2] * ek[1], kk[2] * ek[0] - kk[0] * ek[2], kk[0] * ek[1] - kk[1] * ek[0]]
    }
  },
  43094: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      f: () => Sk,
      g: () => uk,
      h: () => dk,
      j: () => ik,
      k: () => Qk,
      n: () => Jk,
      o: () => Vk,
      r: () => Gk,
      u: () => Yk
    });
    const Xk = Math.PI / 2 - .001,
      Sk = .0066 * Math.PI / 180,
      Tk = 2 * Math.PI,
      wk = 1e-9;

    function ik(kk, ek) {
      ek.heading = kk.heading, ek.pitch = kk.pitch
    }

    function Gk(kk, ek) {
      const Ck = ek - kk;
      return Ck - Tk * Math.floor((Ck + Math.PI) / Tk)
    }

    function Vk(kk) {
      if (!Number.isFinite(kk)) return kk;
      const ek = kk - Tk * Math.floor(kk / Tk);
      return ek < Tk ? ek : 0
    }

    function Yk(kk, ek) {
      return kk + Gk(kk, ek)
    }

    function dk(kk) {
      return Math.max(-Xk, Math.min(Xk, kk))
    }

    function uk(kk, ek, Ck) {
      const Xk = Math.cos(ek);
      return Ck[0] = Xk * Math.sin(kk), Ck[1] = -Math.sin(ek), Ck[2] = Xk * Math.cos(kk), Ck
    }

    function Kk(kk, ek, Ck, Xk) {
      const Sk = Math.sqrt(kk * kk + Ck * Ck);
      return Sk < wk && Math.abs(ek) < wk || (Sk >= wk && (Xk.heading = Math.atan2(kk, Ck)), Xk.pitch = dk(Math.atan2(-ek, Sk) + 0)), Xk
    }

    function Qk(kk, ek) {
      return Kk(kk[0], kk[1], kk[2], ek)
    }

    function Jk(kk, ek, Ck) {
      return Kk(ek[0] - kk[0], ek[1] - kk[1], ek[2] - kk[2], Ck)
    }
  },
  44534: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(4728),
      Sk = Ck(4737);

    function Tk() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function wk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tk;
      (0, Sk.q)(Xk.g.PointerLock, Xk.h.Releasing, 0, 0, 0), kk()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);