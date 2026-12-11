export const id = 298;
export const ids = [298];
export const modules = {
  41338: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => cE
    });
    Hx(8823);
    var Kx = Hx(76),
      rx = Hx(41346),
      vx = Hx(41626),
      Bx = Hx(41770),
      ox = Hx(41821),
      fx = Hx(41837),
      cx = Hx(41937),
      Tx = Hx(41945),
      px = Hx(41527),
      hx = Hx(41593),
      Px = Hx(41949),
      Zx = Hx(41955),
      jx = Hx(41962);

    function Yx(xx) {
      let Ex = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const Hx = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        Kx = [],
        rx = xx.width || xx.size || 1,
        vx = xx.height || xx.size || 1,
        Bx = xx.depth || xx.size || 1,
        ox = xx.wrap || !1;
      let fx = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
        cx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
      fx = (fx + 4) % 4, cx = (cx + 4) % 4;
      let Tx = [2, 0, 3, 1][fx],
        Px = [2, 0, 1, 3][cx],
        Yx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (ox) {
        Ex = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Yx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let xx = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          Hx = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const Kx = [17, 18, 19, 16],
          rx = [22, 23, 20, 21];
        for (; Tx > 0;) xx.unshift(xx.pop()), Kx.unshift(Kx.pop()), Tx--;
        for (; Px > 0;) Hx.unshift(Hx.pop()), rx.unshift(rx.pop()), Px--;
        xx = xx.flat(), Hx = Hx.flat(), Yx = Yx.concat(xx).concat(Hx), Ex.push(Kx[0], Kx[2], Kx[3], Kx[0], Kx[1], Kx[2]), Ex.push(rx[0], rx[2], rx[3], rx[0], rx[1], rx[2])
      }
      const Sx = [rx / 2, vx / 2, Bx / 2],
        dx = Yx.reduce(((xx, Ex, Hx) => xx.concat(Ex * Sx[Hx % 3])), []),
        Gx = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || Zx.e.DEFAULTSIDE,
        ux = xx.faceUV || new Array(6),
        ax = xx.faceColors,
        Rx = [];
      for (let Zx = 0; Zx < 6; Zx++) void 0 === ux[Zx] && (ux[Zx] = new px.o(0, 0, 1, 1)), ax && void 0 === ax[Zx] && (ax[Zx] = new hx.h(1, 1, 1, 1));
      for (let px = 0; px < 6; px++)
        if (Kx.push(ux[px].z, jx.d ? 1 - ux[px].w : ux[px].w), Kx.push(ux[px].x, jx.d ? 1 - ux[px].w : ux[px].w), Kx.push(ux[px].x, jx.d ? 1 - ux[px].y : ux[px].y), Kx.push(ux[px].z, jx.d ? 1 - ux[px].y : ux[px].y), ax)
          for (let xx = 0; xx < 4; xx++) Rx.push(ax[px].r, ax[px].g, ax[px].b, ax[px].a);
      Zx.e._ComputeSides(Gx, dx, Ex, Hx, Kx, xx.frontUVs, xx.backUVs);
      const tx = new Zx.e;
      if (tx.indices = Ex, tx.positions = dx, tx.normals = Hx, tx.uvs = Kx, ax) {
        const xx = Gx === Zx.e.DOUBLESIDE ? Rx.concat(Rx) : Rx;
        tx.colors = xx
      }
      return tx
    }

    function Sx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kx = new Px.e(xx, Hx);
      Ex.sideOrientation = Px.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
      return Yx(Ex).applyToMesh(Kx, Ex.updatable), Kx
    }
    let dx = !1;
    dx || (dx = !0, Zx.e.CreateBox = Yx, Px.e.CreateBox = function(xx, Ex) {
      return Sx(xx, {
        size: Ex,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var Gx = Hx(41978),
      ux = Hx(41691),
      ax = Hx(41392);

    function Rx(xx) {
      const Ex = [],
        Hx = [],
        Kx = xx.lines,
        rx = xx.colors,
        vx = [];
      let Bx = 0;
      for (let fx = 0; fx < Kx.length; fx++) {
        const xx = Kx[fx];
        for (let Kx = 0; Kx < xx.length; Kx++) {
          const {
            x: ox,
            y: cx,
            z: Tx
          } = xx[Kx];
          if (Hx.push(ox, cx, Tx), rx) {
            const xx = rx[fx],
              {
                r: Ex,
                g: Hx,
                b: Bx,
                a: ox
              } = xx[Kx];
            vx.push(Ex, Hx, Bx, ox)
          }
          Kx > 0 && (Ex.push(Bx - 1), Ex.push(Bx)), Bx++
        }
      }
      const ox = new Zx.e;
      return ox.indices = Ex, ox.positions = Hx, rx && (ox.colors = vx), ox
    }

    function tx(xx) {
      const Ex = xx.dashSize || 3,
        Hx = xx.gapSize || 1,
        Kx = xx.dashNb || 200,
        rx = xx.points,
        vx = [],
        Bx = [],
        ox = px.m.Zero();
      let fx, cx, Tx, hx = 0,
        Px = 0;
      for (Tx = 0; Tx < rx.length - 1; Tx++) rx[Tx + 1].subtractToRef(rx[Tx], ox), hx += ox.length();
      const jx = hx / Kx,
        Yx = Ex * jx / (Ex + Hx);
      for (Tx = 0; Tx < rx.length - 1; Tx++) {
        rx[Tx + 1].subtractToRef(rx[Tx], ox), fx = Math.floor(ox.length() / jx), ox.normalize();
        for (let xx = 0; xx < fx; xx++) cx = jx * xx, vx.push(rx[Tx].x + cx * ox.x, rx[Tx].y + cx * ox.y, rx[Tx].z + cx * ox.z), vx.push(rx[Tx].x + (cx + Yx) * ox.x, rx[Tx].y + (cx + Yx) * ox.y, rx[Tx].z + (cx + Yx) * ox.z), Bx.push(Px, Px + 1), Px += 2
      }
      const Sx = new Zx.e;
      return Sx.positions = vx, Sx.indices = Bx, Sx
    }

    function Ax(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kx = Ex.instance,
        rx = Ex.lines,
        vx = Ex.colors;
      if (Kx) {
        const xx = Kx.getVerticesData(ux.m.PositionKind);
        let Ex, Hx;
        vx && (Ex = Kx.getVerticesData(ux.m.ColorKind));
        let Bx = 0,
          ox = 0;
        for (let Kx = 0; Kx < rx.length; Kx++) {
          const fx = rx[Kx];
          for (let rx = 0; rx < fx.length; rx++) xx[Bx] = fx[rx].x, xx[Bx + 1] = fx[rx].y, xx[Bx + 2] = fx[rx].z, vx && Ex && (Hx = vx[Kx], Ex[ox] = Hx[rx].r, Ex[ox + 1] = Hx[rx].g, Ex[ox + 2] = Hx[rx].b, Ex[ox + 3] = Hx[rx].a, ox += 4), Bx += 3
        }
        return Kx.updateVerticesData(ux.m.PositionKind, xx, !1, !1), vx && Ex && Kx.updateVerticesData(ux.m.ColorKind, Ex, !1, !1), Kx.refreshBoundingInfo(), Kx
      }
      const Bx = !!vx,
        ox = new Gx.d(xx, Hx, null, void 0, void 0, Bx, Ex.useVertexAlpha, Ex.material);
      return Rx(Ex).applyToMesh(ox, Ex.updatable), ox
    }

    function bx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kx = Ex.colors ? [Ex.colors] : null;
      return Ax(xx, {
        lines: [Ex.points],
        updatable: Ex.updatable,
        instance: Ex.instance,
        colors: Kx,
        useVertexAlpha: Ex.useVertexAlpha,
        material: Ex.material
      }, Hx)
    }

    function Qx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Kx = Ex.points,
        rx = Ex.instance,
        vx = Ex.gapSize || 1,
        Bx = Ex.dashSize || 3;
      if (rx) {
        const xx = xx => {
          const Ex = px.m.Zero(),
            Hx = xx.length / 6;
          let vx, Bx, ox, fx, cx = 0,
            Tx = 0;
          for (ox = 0; ox < Kx.length - 1; ox++) Kx[ox + 1].subtractToRef(Kx[ox], Ex), cx += Ex.length();
          const hx = cx / Hx,
            Px = rx._creationDataStorage.dashSize,
            Zx = Px * hx / (Px + rx._creationDataStorage.gapSize);
          for (ox = 0; ox < Kx.length - 1; ox++)
            for (Kx[ox + 1].subtractToRef(Kx[ox], Ex), vx = Math.floor(Ex.length() / hx), Ex.normalize(), fx = 0; fx < vx && Tx < xx.length;) Bx = hx * fx, xx[Tx] = Kx[ox].x + Bx * Ex.x, xx[Tx + 1] = Kx[ox].y + Bx * Ex.y, xx[Tx + 2] = Kx[ox].z + Bx * Ex.z, xx[Tx + 3] = Kx[ox].x + (Bx + Zx) * Ex.x, xx[Tx + 4] = Kx[ox].y + (Bx + Zx) * Ex.y, xx[Tx + 5] = Kx[ox].z + (Bx + Zx) * Ex.z, Tx += 6, fx++;
          for (; Tx < xx.length;) xx[Tx] = Kx[ox].x, xx[Tx + 1] = Kx[ox].y, xx[Tx + 2] = Kx[ox].z, Tx += 3
        };
        return (Ex.dashNb || Ex.dashSize || Ex.gapSize || Ex.useVertexAlpha || Ex.material) && ax.d.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), rx.updateMeshPositions(xx, !1), rx
      }
      const ox = new Gx.d(xx, Hx, null, void 0, void 0, void 0, Ex.useVertexAlpha, Ex.material);
      return tx(Ex).applyToMesh(ox, Ex.updatable), ox._creationDataStorage = new Px.j, ox._creationDataStorage.dashSize = Bx, ox._creationDataStorage.gapSize = vx, ox
    }
    let nx = !1;
    nx || (nx = !0, Zx.e.CreateLineSystem = Rx, Zx.e.CreateDashedLines = tx, Px.e.CreateLines = function(xx, Ex) {
      return bx(xx, {
        points: Ex,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, Px.e.CreateDashedLines = function(xx, Ex, Hx, Kx, rx) {
      return Qx(xx, {
        points: Ex,
        dashSize: Hx,
        gapSize: Kx,
        dashNb: rx,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    Hx(41986);
    var wx = Hx(444),
      Dx = Hx(873),
      Fx = Hx(1391),
      Xx = Hx(25),
      qx = Hx(5231),
      gx = Hx(1772),
      Vx = Hx(1700),
      Ix = Hx(8817),
      lx = Hx(8827),
      yx = Hx(41989),
      Ux = Hx(40747),
      kx = Hx(1482);
    const Mx = 1.2,
      Jx = .2,
      ex = new Set(["Escape", "KeyG"]),
      mx = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      Lx = "ArrowUp",
      Ox = new Set([...Object.keys(mx), Lx, "ArrowDown"]),
      Wx = 32,
      ix = 1,
      zx = 10,
      Nx = "F4",
      Cx = "Period",
      sx = Math.PI / 2 - .001,
      xE = Math.PI / 6,
      EE = Math.PI / 6,
      HE = 1.08,
      KE = [{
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
      rE = 24,
      vE = 7,
      BE = 4,
      oE = .01,
      fE = 4;

    function cE(xx) {
      let {
        heatmap: Ex,
        scale: Hx,
        fullyOpaqueFrom: px,
        bounds: hx,
        fitBounds: Px,
        schematic: Zx,
        controls: jx,
        onStepTime: Yx,
        onShowAllTime: dx,
        onTogglePlaying: Gx,
        getReadout: ux = null
      } = xx;
      const {
        t: ax
      } = (0, Fx.J)(), {
        clientEscMenuOptions: Rx
      } = (0, Xx.j)(["clientEscMenuOptions"]), tx = (0, Kx.useRef)(null), bx = (0, Kx.useRef)(null), Qx = (0, Kx.useRef)(null), nx = (0, qx.d)(tx), [ix, xE] = (0, Kx.useState)(!1), [EE, HE] = (0, Kx.useState)(!1), [KE, rE] = (0, Kx.useState)(!0), vE = (0, Kx.useRef)(!1), [BE, fE] = (0, Kx.useState)(!1), cE = EE || !KE && BE, [uE, tE] = (0, Kx.useState)(!1), [AE, bE] = (0, Kx.useState)(!0), [QE, nE] = (0, Kx.useState)(null), wE = hx.min, [DE, FE] = (0, Kx.useState)(wE);
      DE[0] === wE[0] && DE[1] === wE[1] && DE[2] === wE[2] || (FE(wE), null !== QE && nE({
        ...QE,
        position: aE(QE.position, aE(DE, RE(wE, -1)))
      }));
      const XE = (0, Kx.useMemo)((() => function(xx) {
          return [xx.max[0] - xx.min[0] + 1, xx.max[1] - xx.min[1] + 1, xx.max[2] - xx.min[2] + 1]
        }(hx)), [hx]),
        qE = (0, Kx.useMemo)((() => function(xx, Ex) {
          const Hx = [],
            Kx = [];
          for (const [rx, vx] of Object.entries(xx.frequencies)) {
            const xx = Number(rx);
            for (const [rx, Bx] of Object.entries(vx)) {
              const vx = Number(rx);
              for (const [rx, ox] of Object.entries(Bx)) ox <= 0 || (Hx.push(xx - Ex[0], vx - Ex[1], Number(rx) - Ex[2]), Kx.push(ox))
            }
          }
          return {
            positions: Int32Array.from(Hx),
            values: Float64Array.from(Kx),
            count: Kx.length
          }
        }(Ex, wE)), [Ex, wE]),
        gE = Mx * Rx.cameraFOV / 100,
        VE = nx.height > 0 ? nx.width / nx.height : 1,
        IE = (0, Kx.useMemo)((() => function(xx, Ex) {
          return {
            min: [xx.min[0] - Ex[0], xx.min[1] - Ex[1], xx.min[2] - Ex[2]],
            max: [xx.max[0] - Ex[0] + 1, xx.max[1] - Ex[1] + 1, xx.max[2] - Ex[2] + 1]
          }
        }(Px, wE)), [Px, wE]),
        lE = SE(IE, VE, gE),
        yE = null !== QE && void 0 !== QE ? QE : lE,
        UE = (0, Kx.useRef)({
          fittedView: lE,
          fieldOfView: gE,
          mouseSensitivity: Rx.mouseSensitivity,
          canLock: KE
        });
      UE.current = {
        fittedView: lE,
        fieldOfView: gE,
        mouseSensitivity: Rx.mouseSensitivity,
        canLock: KE
      };
      const kE = (0, Kx.useMemo)((() => {
          if (!cE) return null;
          const xx = (xx, Hx, Kx) => {
              var rx, vx, Bx;
              return null !== (rx = null === (vx = Ex.frequencies[xx + wE[0]]) || void 0 === vx || null === (Bx = vx[Hx + wE[1]]) || void 0 === Bx ? void 0 : Bx[Kx + wE[2]]) && void 0 !== rx ? rx : 0
            },
            Kx = function(xx, Ex, Hx, Kx) {
              let rx = 0,
                vx = 1 / 0;
              for (const px of [0, 1, 2]) {
                if (0 === Ex[px]) {
                  if (xx[px] < 0 || xx[px] > Hx[px]) return null;
                  continue
                }
                const Kx = (0 - xx[px]) / Ex[px],
                  Bx = (Hx[px] - xx[px]) / Ex[px];
                rx = Math.max(rx, Math.min(Kx, Bx)), vx = Math.min(vx, Math.max(Kx, Bx))
              }
              if (rx > vx) return null;
              const Bx = [0, 1, 2].map((Kx => Math.min(Hx[Kx] - 1, Math.max(0, Math.floor(xx[Kx] + Ex[Kx] * rx))))),
                ox = [0, 1, 2].map((xx => Math.sign(Ex[xx]))),
                fx = [0, 1, 2].map((Hx => {
                  if (0 === ox[Hx]) return 1 / 0;
                  return ((ox[Hx] > 0 ? Bx[Hx] + 1 : Bx[Hx]) - xx[Hx]) / Ex[Hx]
                })),
                cx = [0, 1, 2].map((xx => 0 === ox[xx] ? 1 / 0 : Math.abs(1 / Ex[xx])));
              let Tx = null;
              for (;;) {
                const xx = Kx(Bx[0], Bx[1], Bx[2]);
                if (xx >= 1) return Bx;
                xx > 0 && (Tx = [Bx[0], Bx[1], Bx[2]]);
                const Ex = fx[0] < fx[1] ? fx[0] < fx[2] ? 0 : 2 : fx[1] < fx[2] ? 1 : 2;
                if (fx[Ex] > vx) return Tx;
                if (Bx[Ex] += ox[Ex], fx[Ex] += cx[Ex], Bx[Ex] < 0 || Bx[Ex] >= Hx[Ex]) return Tx
              }
            }(yE.position, jE(yE), XE, ((Ex, Kx, rx) => (0, Ix.z)(xx(Ex, Kx, rx), Hx, px)));
          return null === Kx ? null : {
            x: Kx[0] + wE[0],
            y: Kx[1] + wE[1],
            z: Kx[2] + wE[2],
            value: xx(Kx[0], Kx[1], Kx[2])
          }
        }), [cE, Ex, wE, yE, XE, Hx, px]),
        {
          keyHandlers: ME
        } = (0, lx.e)({
          isEnabled: cE,
          claimedKeyCodes: Ox,
          AZ: xx => {
            nE((Ex => function(xx, Ex) {
              const Hx = [Math.sin(xx.heading), 0, Math.cos(xx.heading)],
                Kx = aE(aE(RE(Hx, Ex.forward), RE(YE(xx.heading), Ex.right)), [0, Ex.up, 0]);
              return {
                ...xx,
                position: aE(xx.position, Kx)
              }
            }(null !== Ex && void 0 !== Ex ? Ex : UE.current.fittedView, xx)))
          },
          onZoomChange: tE
        });
      (0, Kx.useEffect)((() => {
        const xx = bx.current;
        if (!xx) return;
        let Ex;
        try {
          Ex = function(xx, Ex) {
            const Hx = new rx.d(xx, !0, {
                stencil: !1
              }, !0),
              Kx = new vx.c(Hx),
              [px, hx, Px] = Ix.T;
            Kx.clearColor = new cx.h(px / 255, hx / 255, Px / 255, 1);
            const Zx = new Bx.b("Heatmap3DCamera", Tx.l.Zero(), Kx);
            Zx.fov = Ex, Zx.minZ = .05;
            const jx = new ox.b("Heatmap3DLight", new Tx.l(.4, 1, -.6), Kx);
            jx.diffuse = cx.e.White(), jx.groundColor = cx.e.Black(), jx.specular = cx.e.Black();
            const Yx = new fx.e("Heatmap3DCellMaterial", Kx);
            Yx.diffuseColor = new cx.e(.4, .4, .4), Yx.emissiveColor = new cx.e(.62, .62, .62), Yx.specularColor = cx.e.Black();
            const dx = Sx("Heatmap3DCells", {
              size: 1
            }, Kx);
            dx.material = Yx, dx.KJ = !1, dx.PJ = !0, dx.isVisible = !1;
            const Gx = Sx("Heatmap3DTranslucentCells", {
              size: 1
            }, Kx);
            Gx.material = Yx, Gx.hasVertexAlpha = !0, Gx.KJ = !1, Gx.PJ = !0, Gx.isVisible = !1;
            const ux = new fx.e("Heatmap3DSchematicMaterial", Kx);
            ux.diffuseColor = new cx.e(.6, .6, .6), ux.emissiveColor = new cx.e(.4, .4, .4), ux.specularColor = cx.e.Black();
            const ax = Sx("Heatmap3DSchematicBlocks", {
              size: 1
            }, Kx);
            ax.material = ux, ax.KJ = !1, ax.PJ = !0, ax.isVisible = !1;
            const Rx = Ax("Heatmap3DTarget", {
              lines: ZE([-.52, -.52, -.52], [.52, .52, .52])
            }, Kx);
            return Rx.color = new cx.e(.06, .14, .23), Rx.renderingGroupId = 1, Rx.KJ = !1, Rx.isVisible = !1, {
              engine: Hx,
              xx: Kx,
              camera: Zx,
              cells: dx,
              translucentCells: Gx,
              translucent: {
                aP: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: ax,
              targetOutline: Rx,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: Ex,
              needsRender: !0
            }
          }(xx, UE.current.fieldOfView)
        } catch (Hx) {
          return console.error("Failed to start the 3D heatmap", Hx), void xE(!0)
        }
        return Qx.current = Ex, Ex.engine.runRenderLoop((() => {
          const xx = Ex.camera;
          xx.fov !== Ex.targetFieldOfView && (xx.fov += (Ex.targetFieldOfView - xx.fov) * (xx.fov > Ex.targetFieldOfView ? .3 : .2), Math.abs(Ex.targetFieldOfView - xx.fov) < 5e-4 && (xx.fov = Ex.targetFieldOfView), Ex.needsRender = !0), Ex.needsRender && (Ex.xx.render(), Ex.needsRender = !Ex.xx.isReady() || !Ex.engine.areAllEffectsReady())
        })), () => {
          Qx.current = null, Ex.engine.dispose()
        }
      }), []), (0, Kx.useEffect)((() => {
        const xx = bx.current;
        if (!xx) return;
        const Ex = () => {
            vE.current = !1, HE(document.pointerLockElement === xx)
          },
          Hx = () => {
            vE.current && (vE.current = !1, rE(!1))
          },
          Kx = Ex => {
            const Hx = !UE.current.canLock && document.activeElement === xx && 0 !== (1 & Ex.buttons);
            if (document.pointerLockElement !== xx && !Hx) return;
            const Kx = UE.current.mouseSensitivity * Ux.g;
            nE((xx => function(xx, Ex, Hx) {
              const Kx = 2 * Math.PI;
              return {
                ...xx,
                heading: ((xx.heading + Ex) % Kx + Kx) % Kx,
                pitch: Math.max(-sx, Math.min(sx, xx.pitch + Hx))
              }
            }(null !== xx && void 0 !== xx ? xx : UE.current.fittedView, Ex.movementX * Kx, Ex.movementY * Kx)))
          };
        return document.addEventListener("pointerlockchange", Ex), document.addEventListener("pointerlockerror", Hx), document.addEventListener("pointermove", Kx), () => {
          document.removeEventListener("pointerlockchange", Ex), document.removeEventListener("pointerlockerror", Hx), document.removeEventListener("pointermove", Kx), document.pointerLockElement === xx && (0, yx.c)()
        }
      }), []), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && 0 !== nx.width && 0 !== nx.height && (xx.engine.resize(), xx.needsRender = !0)
      }), [nx.width, nx.height]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && (xx.targetFieldOfView = gE * (uE ? Jx : 1))
      }), [gE, uE]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && function(xx, Ex, Hx, Kx) {
          const rx = [],
            vx = [],
            Bx = [],
            ox = [];
          for (let fx = 0; fx < Ex.count; fx++) {
            const xx = Ex.values[fx],
              cx = (0, Ix.z)(xx, Hx, Kx);
            if (cx <= 0) continue;
            const [Tx, px, hx] = (0, Ix.q)((0, Ix.N)(xx, Hx)), Px = cx >= 1;
            (Px ? rx : Bx).push(Ex.positions[3 * fx] + .5, Ex.positions[3 * fx + 1] + .5, Ex.positions[3 * fx + 2] + .5), (Px ? vx : ox).push(Tx / 255, px / 255, hx / 255, cx)
          }
          hE(xx.cells, Float32Array.from(rx), Float32Array.from(vx), vx.length / 4), xx.translucent = {
            aP: Float32Array.from(Bx),
            colours: Float32Array.from(ox),
            count: ox.length / 4
          }, xx.translucentSortedFrom = null, PE(xx), xx.needsRender = !0
        }(xx, qE, Hx, px)
      }), [qE, Hx, px]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && function(xx, Ex) {
          xx.chunkGridOrigin = Ex, xx.chunkGridCentre = null, pE(xx)
        }(xx, hx.min)
      }), [hx]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && function(xx, Ex, Hx) {
          const Kx = [],
            rx = [];
          if (null !== Ex) {
            const {
              positions: xx,
              colours: vx,
              count: Bx
            } = Ex.surface;
            for (let Ex = 0; Ex < Bx; Ex++) {
              const Bx = [xx[3 * Ex], xx[3 * Ex + 1], xx[3 * Ex + 2]];
              [0, 1, 2].every((xx => Bx[xx] >= Hx.min[xx] - Wx && Bx[xx] <= Hx.max[xx] + Wx)) && (Kx.push(Bx[0] - Hx.min[0] + .5, Bx[1] - Hx.min[1] + .5, Bx[2] - Hx.min[2] + .5), rx.push(vx[3 * Ex] / 255, vx[3 * Ex + 1] / 255, vx[3 * Ex + 2] / 255, 1))
            }
          }
          hE(xx.schematicBlocks, Float32Array.from(Kx), Float32Array.from(rx), rx.length / 4), xx.needsRender = !0
        }(xx, Zx, hx)
      }), [Zx, hx]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && null !== xx.chunkGrid && (xx.chunkGrid.isVisible = AE, xx.needsRender = !0)
      }), [AE, hx]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && function(xx, Ex, Hx) {
          const {
            camera: Kx
          } = xx;
          Kx.position.set(Ex.position[0], Ex.position[1], Ex.position[2]), Kx.rotation.set(Ex.pitch, Ex.heading, 0);
          const rx = (zx + 1) * Dx.f.lp * Math.sqrt(3);
          Kx.maxZ = Math.max(rx, Math.hypot(...aE(Ex.position, RE(GE({
            min: [0, 0, 0],
            max: Hx
          }), -1))) + 2 * Math.hypot(...Hx)), pE(xx), PE(xx), xx.needsRender = !0
        }(xx, yE, XE)
      }), [yE, XE]), (0, Kx.useEffect)((() => {
        const xx = Qx.current;
        null !== xx && (xx.targetOutline.isVisible = null !== kE, null !== kE && xx.targetOutline.position.set(kE.x - wE[0] + .5, kE.y - wE[1] + .5, kE.z - wE[2] + .5), xx.needsRender = !0)
      }), [kE, wE]);
      return (0, kx.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: tx,
        children: [(0, kx.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: bx,
          style: {
            width: `${nx.width}px`,
            height: `${nx.height}px`
          },
          tabIndex: 0,
          "aria-label": ax("3D heatmap"),
          onClick: () => {
            const xx = bx.current;
            if (null === xx) return;
            if (xx.focus({
                preventScroll: !0
              }), EE || !KE) return;
            const Ex = xx.requestPointerLock();
            Ex instanceof Promise ? Ex.catch((xx => {
              xx instanceof DOMException && ("WrongDocumentError" === xx.name || "NotSupportedError" === xx.name) && rE(!1)
            })) : vE.current = !0
          },
          ...ME,
          onKeyDown: xx => {
            if (cE && ex.has(xx.code)) return xx.preventDefault(), void(() => {
              const xx = bx.current;
              null !== xx && document.pointerLockElement === xx ? (0, yx.c)() : null === xx || void 0 === xx || xx.blur()
            })();
            const Ex = mx[xx.code];
            return cE && void 0 !== Ex ? (xx.preventDefault(), void Yx(Ex)) : cE && (0, lx.d)("replayPlayPause", xx.code) && !(0, lx.d)("Zoom", xx.code) ? (xx.preventDefault(), void(xx.repeat || Gx())) : cE && xx.code === Lx ? (xx.preventDefault(), void dx()) : cE && xx.code === Cx ? (xx.preventDefault(), void nE(null)) : cE && xx.code === Nx ? (xx.preventDefault(), void bE((xx => !xx))) : void ME.onKeyDown(xx)
          },
          onFocus: () => {
            fE(!0)
          },
          onBlur: () => {
            fE(!1), ME.onBlur()
          }
        }), ix && (0, kx.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: ax("3D view isn't available in this browser.")
        }), cE && (0, kx.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, kx.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: yE.position.map(((xx, Ex) => (xx + wE[Ex]).toFixed(2))).join(" ")
        }), AE && (0, kx.jsx)(TE, {
          heading: yE.heading,
          pitch: yE.pitch,
          onViewFrom: xx => {
            const Ex = RE(xx, -1),
              Hx = 0 === Ex[1] ? {
                heading: Math.atan2(Ex[0], Ex[2]),
                pitch: 0
              } : {
                heading: yE.heading,
                pitch: Ex[1] < 0 ? sx : -sx
              };
            nE(SE(IE, VE, gE, Hx))
          },
          onTurn: (xx, Ex) => {
            nE((Hx => function(xx, Ex, Hx, Kx) {
              return dE(xx, Ex, {
                heading: xx.heading + Hx * oE,
                pitch: Math.max(-sx, Math.min(sx, xx.pitch + Kx * oE))
              })
            }(null !== Hx && void 0 !== Hx ? Hx : UE.current.fittedView, GE(IE), xx, Ex)))
          },
          onFlip: () => {
            nE((xx => function(xx, Ex) {
              return dE(xx, Ex, {
                heading: xx.heading + Math.PI,
                pitch: -xx.pitch
              })
            }(null !== xx && void 0 !== xx ? xx : UE.current.fittedView, GE(IE))))
          }
        }), null !== kE && (0, kx.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === ux ? ax("studio:heatmapBlockReadout", {
            x: kE.x,
            y: kE.y,
            z: kE.z,
            count: (0, wx.L)(kE.value)
          }) : ux(kE.x, kE.y, kE.z, kE.value)
        }), (0, kx.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [jx, (0, kx.jsx)(gx.ab, {
            active: null === QE,
            onClick: () => {
              nE(null)
            },
            children: (0, kx.jsx)(Vx.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function TE(xx) {
      let {
        heading: Ex,
        pitch: Hx,
        onViewFrom: rx,
        onTurn: vx,
        onFlip: Bx
      } = xx;
      const {
        t: ox
      } = (0, Fx.J)(), fx = (0, Kx.useRef)(null), cx = jE({
        heading: Ex,
        pitch: Hx
      }), Tx = YE(Ex), px = AE(cx, Tx), hx = rE + vE + 2, Px = KE.flatMap((xx => [1, -1].map((Ex => {
        const Hx = RE(xx.direction, Ex);
        return {
          ...xx,
          sign: Ex,
          direction: Hx,
          endX: hx + tE(Hx, Tx) * rE,
          endY: hx - tE(Hx, px) * rE,
          depth: tE(Hx, cx)
        }
      })))).sort(((xx, Ex) => Ex.depth - xx.depth));
      return (0, kx.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * hx,
        height: 2 * hx,
        "aria-hidden": !0,
        onPointerDown: xx => {
          var Ex, Hx;
          xx.currentTarget.setPointerCapture(xx.pointerId);
          const Kx = xx.target,
            rx = Kx.getAttribute("data-end");
          fx.current = {
            pointerId: xx.pointerId,
            x: xx.clientX,
            y: xx.clientY,
            travel: 0,
            side: null === rx ? null : null !== (Ex = null === (Hx = Px[Number(rx)]) || void 0 === Hx ? void 0 : Hx.direction) && void 0 !== Ex ? Ex : null,
            isOnMiddle: Kx.hasAttribute("data-middle")
          }
        },
        onPointerMove: xx => {
          const Ex = fx.current;
          if (null === Ex || Ex.pointerId !== xx.pointerId) return;
          const Hx = xx.clientX - Ex.x,
            Kx = xx.clientY - Ex.y;
          Ex.x = xx.clientX, Ex.y = xx.clientY, Ex.travel += Math.abs(Hx) + Math.abs(Kx), Ex.travel >= fE && vx(Hx, Kx)
        },
        onPointerUp: xx => {
          const Ex = fx.current;
          fx.current = null, null === Ex || Ex.pointerId !== xx.pointerId || Ex.travel >= fE || (null !== Ex.side ? rx(Ex.side) : Ex.isOnMiddle && Bx())
        },
        onPointerCancel: () => {
          fx.current = null
        },
        children: [Px.map(((xx, Ex) => {
          const Hx = xx.sign > 0;
          return (0, kx.jsxs)("g", {
            children: [(0, kx.jsx)("line", {
              x1: hx,
              y1: hx,
              x2: xx.endX,
              y2: xx.endY,
              stroke: xx.colour,
              strokeOpacity: Hx ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, kx.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": Ex,
              cx: xx.endX,
              cy: xx.endY,
              r: Hx ? vE : vE - 1,
              fill: xx.colour,
              fillOpacity: Hx ? 1 : .3,
              stroke: xx.colour,
              strokeWidth: Hx ? 0 : 1.5,
              children: (0, kx.jsx)("title", {
                children: `${ox("View from")} ${Hx?"+":"\u2212"}${xx.name}`
              })
            }), Hx && (0, kx.jsx)("text", {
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
          }, `${Hx?"+":"-"}${xx.name}`)
        })), (0, kx.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: hx,
          cy: hx,
          r: BE,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, kx.jsx)("title", {
            children: ox("View from the opposite side")
          })
        })]
      })
    }

    function pE(xx) {
      var Ex, Hx, Kx;
      const {
        chunkGridOrigin: rx,
        camera: vx
      } = xx;
      if (null === rx) return;
      const Bx = [vx.position.x, vx.position.y, vx.position.z],
        ox = [0, 2].map((xx => Math.floor((Bx[xx] + rx[xx]) / Dx.f.lp))),
        fx = xx.chunkGridCentre;
      if (null !== fx && fx.every(((xx, Ex) => xx === ox[Ex]))) return;
      const px = null === (Ex = null === (Hx = xx.chunkGrid) || void 0 === Hx ? void 0 : Hx.isVisible) || void 0 === Ex || Ex;
      null === (Kx = xx.chunkGrid) || void 0 === Kx || Kx.dispose();
      const [hx, Px] = [0, 2].map(((xx, Ex) => {
        const Hx = [];
        for (let Kx = ox[Ex] - zx; Kx <= ox[Ex] + zx + 1; Kx++) Hx.push(Kx * Dx.f.lp - rx[xx]);
        return Hx
      })), Zx = -rx[1], jx = [];
      for (const cx of Px) jx.push([new Tx.l(hx[0], Zx, cx), new Tx.l(hx[hx.length - 1], Zx, cx)]);
      for (const cx of hx) jx.push([new Tx.l(cx, Zx, Px[0]), new Tx.l(cx, Zx, Px[Px.length - 1])]);
      const Yx = Ax("Heatmap3DChunkGrid", {
        lines: jx
      }, xx.xx);
      Yx.color = new cx.e(.45, .6, .78), Yx.KJ = !1, Yx.isVisible = px, xx.chunkGrid = Yx, xx.chunkGridCentre = ox, xx.needsRender = !0
    }

    function hE(xx, Ex, Hx, Kx) {
      xx.RJ("matrix", function(xx, Ex) {
        const Hx = new Float32Array(16 * Ex);
        for (let Kx = 0; Kx < Ex; Kx++) {
          const Ex = 16 * Kx;
          Hx[Ex] = 1, Hx[Ex + 5] = 1, Hx[Ex + 10] = 1, Hx[Ex + 12] = xx[3 * Kx], Hx[Ex + 13] = xx[3 * Kx + 1], Hx[Ex + 14] = xx[3 * Kx + 2], Hx[Ex + 15] = 1
        }
        return Hx
      }(Ex, Kx), 16, !0), xx.RJ("color", Hx, 4, !0), xx.isVisible = Kx > 0
    }

    function PE(xx) {
      const {
        camera: Ex,
        translucent: Hx
      } = xx, Kx = [Ex.position.x, Ex.position.y, Ex.position.z], rx = xx.translucentSortedFrom;
      if (null !== rx && Math.hypot(Kx[0] - rx[0], Kx[1] - rx[1], Kx[2] - rx[2]) < ix) return;
      xx.translucentSortedFrom = Kx;
      const vx = new Float64Array(Hx.count),
        Bx = new Uint32Array(Hx.count);
      for (let cx = 0; cx < Hx.count; cx++) {
        const xx = Hx.aP[3 * cx] - Kx[0],
          Ex = Hx.aP[3 * cx + 1] - Kx[1],
          rx = Hx.aP[3 * cx + 2] - Kx[2];
        vx[cx] = xx * xx + Ex * Ex + rx * rx, Bx[cx] = cx
      }
      Bx.sort(((xx, Ex) => vx[Ex] - vx[xx]));
      const ox = new Float32Array(3 * Hx.count),
        fx = new Float32Array(4 * Hx.count);
      Bx.forEach(((xx, Ex) => {
        ox.set(Hx.aP.subarray(3 * xx, 3 * xx + 3), 3 * Ex), fx.set(Hx.colours.subarray(4 * xx, 4 * xx + 4), 4 * Ex)
      })), hE(xx.translucentCells, ox, fx, Hx.count), xx.needsRender = !0
    }

    function ZE(xx, Ex) {
      const Hx = (Hx, Kx, rx) => new Tx.l(0 === Hx ? xx[0] : Ex[0], 0 === Kx ? xx[1] : Ex[1], 0 === rx ? xx[2] : Ex[2]),
        Kx = [];
      for (const rx of [0, 1])
        for (const xx of [0, 1]) Kx.push([Hx(0, rx, xx), Hx(1, rx, xx)], [Hx(rx, 0, xx), Hx(rx, 1, xx)], [Hx(rx, xx, 0), Hx(rx, xx, 1)]);
      return Kx
    }

    function jE(xx) {
      return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
    }

    function YE(xx) {
      return [Math.cos(xx), 0, -Math.sin(xx)]
    }

    function SE(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: xE,
        pitch: EE
      };
      const rx = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
        vx = jE(Kx),
        Bx = YE(Kx.heading),
        ox = AE(vx, Bx),
        fx = Math.tan(Hx / 2),
        cx = fx * Ex;
      let Tx = 1;
      for (const px of [-rx[0] / 2, rx[0] / 2])
        for (const xx of [-rx[1] / 2, rx[1] / 2])
          for (const Ex of [-rx[2] / 2, rx[2] / 2]) {
            const Hx = [px, xx, Ex],
              Kx = tE(Hx, vx);
            Tx = Math.max(Tx, Math.abs(tE(Hx, Bx)) / cx - Kx, Math.abs(tE(Hx, ox)) / fx - Kx)
          }
      return {
        position: aE([xx.min[0] + rx[0] / 2, xx.min[1] + rx[1] / 2, xx.min[2] + rx[2] / 2], RE(vx, -Tx * HE)),
        heading: Kx.heading,
        pitch: Kx.pitch
      }
    }

    function dE(xx, Ex, Hx) {
      const Kx = uE(xx),
        rx = uE(Hx),
        vx = aE(xx.position, RE(Ex, -1)),
        Bx = [0, 1, 2].reduce(((xx, Ex) => aE(xx, RE(rx[Ex], tE(vx, Kx[Ex])))), [0, 0, 0]);
      return {
        position: aE(Ex, Bx),
        heading: Hx.heading,
        pitch: Hx.pitch
      }
    }

    function GE(xx) {
      return RE(aE(xx.min, xx.max), .5)
    }

    function uE(xx) {
      const Ex = jE(xx),
        Hx = YE(xx.heading);
      return [Ex, Hx, AE(Ex, Hx)]
    }

    function aE(xx, Ex) {
      return [xx[0] + Ex[0], xx[1] + Ex[1], xx[2] + Ex[2]]
    }

    function RE(xx, Ex) {
      return [xx[0] * Ex, xx[1] * Ex, xx[2] * Ex]
    }

    function tE(xx, Ex) {
      return xx[0] * Ex[0] + xx[1] * Ex[1] + xx[2] * Ex[2]
    }

    function AE(xx, Ex) {
      return [xx[1] * Ex[2] - xx[2] * Ex[1], xx[2] * Ex[0] - xx[0] * Ex[2], xx[0] * Ex[1] - xx[1] * Ex[0]]
    }
  },
  40747: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => Tx,
      c: () => Kx,
      g: () => rx,
      k: () => hx,
      n: () => px,
      q: () => ox,
      t: () => Zx,
      u: () => jx,
      v: () => cx,
      z: () => fx
    });
    const Kx = Math.PI / 2 - .001,
      rx = .0066 * Math.PI / 180,
      vx = 2 * Math.PI,
      Bx = 1e-9;

    function ox(xx, Ex) {
      Ex.heading = xx.heading, Ex.pitch = xx.pitch
    }

    function fx(xx, Ex) {
      const Hx = Ex - xx;
      return Hx - vx * Math.floor((Hx + Math.PI) / vx)
    }

    function cx(xx) {
      if (!Number.isFinite(xx)) return xx;
      const Ex = xx - vx * Math.floor(xx / vx);
      return Ex < vx ? Ex : 0
    }

    function Tx(xx, Ex) {
      return xx + fx(xx, Ex)
    }

    function px(xx) {
      return Math.max(-Kx, Math.min(Kx, xx))
    }

    function hx(xx, Ex, Hx) {
      const Kx = Math.cos(Ex);
      return Hx[0] = Kx * Math.sin(xx), Hx[1] = -Math.sin(Ex), Hx[2] = Kx * Math.cos(xx), Hx
    }

    function Px(xx, Ex, Hx, Kx) {
      const rx = Math.sqrt(xx * xx + Hx * Hx);
      return rx < Bx && Math.abs(Ex) < Bx || (rx >= Bx && (Kx.heading = Math.atan2(xx, Hx)), Kx.pitch = px(Math.atan2(-Ex, rx) + 0)), Kx
    }

    function Zx(xx, Ex) {
      return Px(xx[0], xx[1], xx[2], Ex)
    }

    function jx(xx, Ex, Hx) {
      return Px(Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2], Hx)
    }
  },
  41989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(3998),
      rx = Hx(4003);

    function vx() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function Bx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
      (0, rx.r)(Kx.g.PointerLock, Kx.k.Releasing, 0, 0, 0), xx()
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);