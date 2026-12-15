export const id = 313;
export const ids = [313];
export const modules = {
  42041: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Hy
    });
    EO(8942);
    var kO = EO(58),
      LO = EO(42043),
      zO = EO(42346),
      nO = EO(42478),
      dO = EO(42522),
      BO = EO(42529),
      HO = EO(42645),
      QO = EO(42652),
      hO = EO(42213),
      VO = EO(42297),
      tO = EO(42660),
      gO = EO(42672),
      wO = EO(42690);

    function bO(OO) {
      let yO = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const EO = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        kO = [],
        LO = OO.width || OO.size || 1,
        zO = OO.height || OO.size || 1,
        nO = OO.depth || OO.size || 1,
        dO = OO.wrap || !1;
      let BO = void 0 === OO.topBaseAt ? 1 : OO.topBaseAt,
        HO = void 0 === OO.bottomBaseAt ? 0 : OO.bottomBaseAt;
      BO = (BO + 4) % 4, HO = (HO + 4) % 4;
      let QO = [2, 0, 3, 1][BO],
        tO = [2, 0, 1, 3][HO],
        bO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (dO) {
        yO = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], bO = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let OO = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          EO = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const kO = [17, 18, 19, 16],
          LO = [22, 23, 20, 21];
        for (; QO > 0;) OO.unshift(OO.pop()), kO.unshift(kO.pop()), QO--;
        for (; tO > 0;) EO.unshift(EO.pop()), LO.unshift(LO.pop()), tO--;
        OO = OO.flat(), EO = EO.flat(), bO = bO.concat(OO).concat(EO), yO.push(kO[0], kO[2], kO[3], kO[0], kO[1], kO[2]), yO.push(LO[0], LO[2], LO[3], LO[0], LO[1], LO[2])
      }
      const DO = [LO / 2, zO / 2, nO / 2],
        UO = bO.reduce(((OO, yO, EO) => OO.concat(yO * DO[EO % 3])), []),
        RO = 0 === OO.sideOrientation ? 0 : OO.sideOrientation || gO.b.DEFAULTSIDE,
        KO = OO.faceUV || new Array(6),
        cO = OO.faceColors,
        FO = [];
      for (let gO = 0; gO < 6; gO++) void 0 === KO[gO] && (KO[gO] = new hO.r(0, 0, 1, 1)), cO && void 0 === cO[gO] && (cO[gO] = new VO.e(1, 1, 1, 1));
      for (let hO = 0; hO < 6; hO++)
        if (kO.push(KO[hO].z, wO.e ? 1 - KO[hO].w : KO[hO].w), kO.push(KO[hO].x, wO.e ? 1 - KO[hO].w : KO[hO].w), kO.push(KO[hO].x, wO.e ? 1 - KO[hO].y : KO[hO].y), kO.push(KO[hO].z, wO.e ? 1 - KO[hO].y : KO[hO].y), cO)
          for (let OO = 0; OO < 4; OO++) FO.push(cO[hO].r, cO[hO].g, cO[hO].b, cO[hO].a);
      gO.b._ComputeSides(RO, UO, yO, EO, kO, OO.frontUVs, OO.backUVs);
      const fO = new gO.b;
      if (fO.indices = yO, fO.positions = UO, fO.normals = EO, fO.uvs = kO, cO) {
        const OO = RO === gO.b.DOUBLESIDE ? FO.concat(FO) : FO;
        fO.colors = OO
      }
      return fO
    }

    function DO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kO = new tO.c(OO, EO);
      yO.sideOrientation = tO.c._GetDefaultSideOrientation(yO.sideOrientation), kO._originalBuilderSideOrientation = yO.sideOrientation;
      return bO(yO).applyToMesh(kO, yO.updatable), kO
    }
    let UO = !1;
    UO || (UO = !0, gO.b.CreateBox = bO, tO.c.CreateBox = function(OO, yO) {
      return DO(OO, {
        size: yO,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var RO = EO(42696),
      KO = EO(42406),
      cO = EO(42079);

    function FO(OO) {
      const yO = [],
        EO = [],
        kO = OO.lines,
        LO = OO.colors,
        zO = [];
      let nO = 0;
      for (let BO = 0; BO < kO.length; BO++) {
        const OO = kO[BO];
        for (let kO = 0; kO < OO.length; kO++) {
          const {
            x: dO,
            y: HO,
            z: QO
          } = OO[kO];
          if (EO.push(dO, HO, QO), LO) {
            const OO = LO[BO],
              {
                r: yO,
                g: EO,
                b: nO,
                a: dO
              } = OO[kO];
            zO.push(yO, EO, nO, dO)
          }
          kO > 0 && (yO.push(nO - 1), yO.push(nO)), nO++
        }
      }
      const dO = new gO.b;
      return dO.indices = yO, dO.positions = EO, LO && (dO.colors = zO), dO
    }

    function fO(OO) {
      const yO = OO.dashSize || 3,
        EO = OO.gapSize || 1,
        kO = OO.dashNb || 200,
        LO = OO.points,
        zO = [],
        nO = [],
        dO = hO.p.Zero();
      let BO, HO, QO, VO = 0,
        tO = 0;
      for (QO = 0; QO < LO.length - 1; QO++) LO[QO + 1].subtractToRef(LO[QO], dO), VO += dO.length();
      const wO = VO / kO,
        bO = yO * wO / (yO + EO);
      for (QO = 0; QO < LO.length - 1; QO++) {
        LO[QO + 1].subtractToRef(LO[QO], dO), BO = Math.floor(dO.length() / wO), dO.normalize();
        for (let OO = 0; OO < BO; OO++) HO = wO * OO, zO.push(LO[QO].x + HO * dO.x, LO[QO].y + HO * dO.y, LO[QO].z + HO * dO.z), zO.push(LO[QO].x + (HO + bO) * dO.x, LO[QO].y + (HO + bO) * dO.y, LO[QO].z + (HO + bO) * dO.z), nO.push(tO, tO + 1), tO += 2
      }
      const DO = new gO.b;
      return DO.positions = zO, DO.indices = nO, DO
    }

    function GO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kO = yO.instance,
        LO = yO.lines,
        zO = yO.colors;
      if (kO) {
        const OO = kO.getVerticesData(KO.h.PositionKind);
        let yO, EO;
        zO && (yO = kO.getVerticesData(KO.h.ColorKind));
        let nO = 0,
          dO = 0;
        for (let kO = 0; kO < LO.length; kO++) {
          const BO = LO[kO];
          for (let LO = 0; LO < BO.length; LO++) OO[nO] = BO[LO].x, OO[nO + 1] = BO[LO].y, OO[nO + 2] = BO[LO].z, zO && yO && (EO = zO[kO], yO[dO] = EO[LO].r, yO[dO + 1] = EO[LO].g, yO[dO + 2] = EO[LO].b, yO[dO + 3] = EO[LO].a, dO += 4), nO += 3
        }
        return kO.updateVerticesData(KO.h.PositionKind, OO, !1, !1), zO && yO && kO.updateVerticesData(KO.h.ColorKind, yO, !1, !1), kO.refreshBoundingInfo(), kO
      }
      const nO = !!zO,
        dO = new RO.c(OO, EO, null, void 0, void 0, nO, yO.useVertexAlpha, yO.material);
      return FO(yO).applyToMesh(dO, yO.updatable), dO
    }

    function ZO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kO = yO.colors ? [yO.colors] : null;
      return GO(OO, {
        lines: [yO.points],
        updatable: yO.updatable,
        instance: yO.instance,
        colors: kO,
        useVertexAlpha: yO.useVertexAlpha,
        material: yO.material
      }, EO)
    }

    function vO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const kO = yO.points,
        LO = yO.instance,
        zO = yO.gapSize || 1,
        nO = yO.dashSize || 3;
      if (LO) {
        const OO = OO => {
          const yO = hO.p.Zero(),
            EO = OO.length / 6;
          let zO, nO, dO, BO, HO = 0,
            QO = 0;
          for (dO = 0; dO < kO.length - 1; dO++) kO[dO + 1].subtractToRef(kO[dO], yO), HO += yO.length();
          const VO = HO / EO,
            tO = LO._creationDataStorage.dashSize,
            gO = tO * VO / (tO + LO._creationDataStorage.gapSize);
          for (dO = 0; dO < kO.length - 1; dO++)
            for (kO[dO + 1].subtractToRef(kO[dO], yO), zO = Math.floor(yO.length() / VO), yO.normalize(), BO = 0; BO < zO && QO < OO.length;) nO = VO * BO, OO[QO] = kO[dO].x + nO * yO.x, OO[QO + 1] = kO[dO].y + nO * yO.y, OO[QO + 2] = kO[dO].z + nO * yO.z, OO[QO + 3] = kO[dO].x + (nO + gO) * yO.x, OO[QO + 4] = kO[dO].y + (nO + gO) * yO.y, OO[QO + 5] = kO[dO].z + (nO + gO) * yO.z, QO += 6, BO++;
          for (; QO < OO.length;) OO[QO] = kO[dO].x, OO[QO + 1] = kO[dO].y, OO[QO + 2] = kO[dO].z, QO += 3
        };
        return (yO.dashNb || yO.dashSize || yO.gapSize || yO.useVertexAlpha || yO.material) && cO.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), LO.updateMeshPositions(OO, !1), LO
      }
      const dO = new RO.c(OO, EO, null, void 0, void 0, void 0, yO.useVertexAlpha, yO.material);
      return fO(yO).applyToMesh(dO, yO.updatable), dO._creationDataStorage = new tO.g, dO._creationDataStorage.dashSize = nO, dO._creationDataStorage.gapSize = zO, dO
    }
    let JO = !1;
    JO || (JO = !0, gO.b.CreateLineSystem = FO, gO.b.CreateDashedLines = fO, tO.c.CreateLines = function(OO, yO) {
      return ZO(OO, {
        points: yO,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, tO.c.CreateDashedLines = function(OO, yO, EO, kO, LO) {
      return vO(OO, {
        points: yO,
        dashSize: EO,
        gapSize: kO,
        dashNb: LO,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    EO(42706);
    var pO = EO(393),
      mO = EO(809),
      jO = EO(1358),
      sO = EO(21),
      oO = EO(5309),
      iO = EO(1768),
      lO = EO(1674),
      TO = EO(8934),
      uO = EO(8944),
      qO = EO(42714),
      xO = EO(41423),
      NO = EO(1265);
    const IO = 1.2,
      YO = .2,
      XO = new Set(["Escape", "KeyG"]),
      aO = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      CO = "ArrowUp",
      PO = new Set([...Object.keys(aO), CO, "ArrowDown"]),
      rO = 32,
      WO = 1,
      AO = 10,
      eO = "F4",
      SO = "Period",
      MO = Math.PI / 2 - .001,
      Oy = Math.PI / 6,
      yy = Math.PI / 6,
      Ey = 1.08,
      ky = [{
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
      Ly = 24,
      zy = 7,
      ny = 4,
      dy = .01,
      By = 4;

    function Hy(OO) {
      let {
        heatmap: yO,
        scale: EO,
        fullyOpaqueFrom: hO,
        bounds: VO,
        fitBounds: tO,
        schematic: gO,
        controls: wO,
        onStepTime: bO,
        onShowAllTime: UO,
        onTogglePlaying: RO,
        getReadout: KO = null
      } = OO;
      const {
        t: cO
      } = (0, jO.B)(), {
        clientEscMenuOptions: FO
      } = (0, sO.r)(["clientEscMenuOptions"]), fO = (0, kO.useRef)(null), ZO = (0, kO.useRef)(null), vO = (0, kO.useRef)(null), JO = (0, oO.b)(fO), [WO, Oy] = (0, kO.useState)(!1), [yy, Ey] = (0, kO.useState)(!1), [ky, Ly] = (0, kO.useState)(!0), zy = (0, kO.useRef)(!1), [ny, By] = (0, kO.useState)(!1), Hy = yy || !ky && ny, [Ky, fy] = (0, kO.useState)(!1), [Gy, Zy] = (0, kO.useState)(!0), [vy, Jy] = (0, kO.useState)(null), py = VO.min, [my, jy] = (0, kO.useState)(py);
      my[0] === py[0] && my[1] === py[1] && my[2] === py[2] || (jy(py), null !== vy && Jy({
        ...vy,
        position: cy(vy.position, cy(my, Fy(py, -1)))
      }));
      const sy = (0, kO.useMemo)((() => function(OO) {
          return [OO.max[0] - OO.min[0] + 1, OO.max[1] - OO.min[1] + 1, OO.max[2] - OO.min[2] + 1]
        }(VO)), [VO]),
        oy = (0, kO.useMemo)((() => function(OO, yO) {
          const EO = [],
            kO = [];
          for (const [LO, zO] of Object.entries(OO.frequencies)) {
            const OO = Number(LO);
            for (const [LO, nO] of Object.entries(zO)) {
              const zO = Number(LO);
              for (const [LO, dO] of Object.entries(nO)) dO <= 0 || (EO.push(OO - yO[0], zO - yO[1], Number(LO) - yO[2]), kO.push(dO))
            }
          }
          return {
            positions: Int32Array.from(EO),
            values: Float64Array.from(kO),
            count: kO.length
          }
        }(yO, py)), [yO, py]),
        iy = IO * FO.cameraFOV / 100,
        ly = JO.height > 0 ? JO.width / JO.height : 1,
        Ty = (0, kO.useMemo)((() => function(OO, yO) {
          return {
            min: [OO.min[0] - yO[0], OO.min[1] - yO[1], OO.min[2] - yO[2]],
            max: [OO.max[0] - yO[0] + 1, OO.max[1] - yO[1] + 1, OO.max[2] - yO[2] + 1]
          }
        }(tO, py)), [tO, py]),
        uy = Dy(Ty, ly, iy),
        qy = null !== vy && void 0 !== vy ? vy : uy,
        xy = (0, kO.useRef)({
          fittedView: uy,
          fieldOfView: iy,
          mouseSensitivity: FO.mouseSensitivity,
          canLock: ky
        });
      xy.current = {
        fittedView: uy,
        fieldOfView: iy,
        mouseSensitivity: FO.mouseSensitivity,
        canLock: ky
      };
      const Ny = (0, kO.useMemo)((() => {
          if (!Hy) return null;
          const OO = (OO, EO, kO) => {
              var LO, zO, nO;
              return null !== (LO = null === (zO = yO.frequencies[OO + py[0]]) || void 0 === zO || null === (nO = zO[EO + py[1]]) || void 0 === nO ? void 0 : nO[kO + py[2]]) && void 0 !== LO ? LO : 0
            },
            kO = function(OO, yO, EO, kO) {
              let LO = 0,
                zO = 1 / 0;
              for (const hO of [0, 1, 2]) {
                if (0 === yO[hO]) {
                  if (OO[hO] < 0 || OO[hO] > EO[hO]) return null;
                  continue
                }
                const kO = (0 - OO[hO]) / yO[hO],
                  nO = (EO[hO] - OO[hO]) / yO[hO];
                LO = Math.max(LO, Math.min(kO, nO)), zO = Math.min(zO, Math.max(kO, nO))
              }
              if (LO > zO) return null;
              const nO = [0, 1, 2].map((kO => Math.min(EO[kO] - 1, Math.max(0, Math.floor(OO[kO] + yO[kO] * LO))))),
                dO = [0, 1, 2].map((OO => Math.sign(yO[OO]))),
                BO = [0, 1, 2].map((EO => {
                  if (0 === dO[EO]) return 1 / 0;
                  return ((dO[EO] > 0 ? nO[EO] + 1 : nO[EO]) - OO[EO]) / yO[EO]
                })),
                HO = [0, 1, 2].map((OO => 0 === dO[OO] ? 1 / 0 : Math.abs(1 / yO[OO])));
              let QO = null;
              for (;;) {
                const OO = kO(nO[0], nO[1], nO[2]);
                if (OO >= 1) return nO;
                OO > 0 && (QO = [nO[0], nO[1], nO[2]]);
                const yO = BO[0] < BO[1] ? BO[0] < BO[2] ? 0 : 2 : BO[1] < BO[2] ? 1 : 2;
                if (BO[yO] > zO) return QO;
                if (nO[yO] += dO[yO], BO[yO] += HO[yO], nO[yO] < 0 || nO[yO] >= EO[yO]) return QO
              }
            }(qy.position, wy(qy), sy, ((yO, kO, LO) => (0, TO.r)(OO(yO, kO, LO), EO, hO)));
          return null === kO ? null : {
            x: kO[0] + py[0],
            y: kO[1] + py[1],
            z: kO[2] + py[2],
            value: OO(kO[0], kO[1], kO[2])
          }
        }), [Hy, yO, py, qy, sy, EO, hO]),
        {
          keyHandlers: Iy
        } = (0, uO.h)({
          isEnabled: Hy,
          claimedKeyCodes: PO,
          cg: OO => {
            Jy((yO => function(OO, yO) {
              const EO = [Math.sin(OO.heading), 0, Math.cos(OO.heading)],
                kO = cy(cy(Fy(EO, yO.forward), Fy(by(OO.heading), yO.right)), [0, yO.up, 0]);
              return {
                ...OO,
                position: cy(OO.position, kO)
              }
            }(null !== yO && void 0 !== yO ? yO : xy.current.fittedView, OO)))
          },
          onZoomChange: fy
        });
      (0, kO.useEffect)((() => {
        const OO = ZO.current;
        if (!OO) return;
        let yO;
        try {
          yO = function(OO, yO) {
            const EO = new LO.e(OO, !0, {
                stencil: !1
              }, !0),
              kO = new zO.d(EO),
              [hO, VO, tO] = TO.G;
            kO.clearColor = new HO.f(hO / 255, VO / 255, tO / 255, 1);
            const gO = new nO.c("Heatmap3DCamera", QO.m.Zero(), kO);
            gO.fov = yO, gO.minZ = .05;
            const wO = new dO.c("Heatmap3DLight", new QO.m(.4, 1, -.6), kO);
            wO.diffuse = HO.c.White(), wO.groundColor = HO.c.Black(), wO.specular = HO.c.Black();
            const bO = new BO.e("Heatmap3DCellMaterial", kO);
            bO.diffuseColor = new HO.c(.4, .4, .4), bO.emissiveColor = new HO.c(.62, .62, .62), bO.specularColor = HO.c.Black();
            const UO = DO("Heatmap3DCells", {
              size: 1
            }, kO);
            UO.material = bO, UO.oN = !1, UO.iN = !0, UO.isVisible = !1;
            const RO = DO("Heatmap3DTranslucentCells", {
              size: 1
            }, kO);
            RO.material = bO, RO.hasVertexAlpha = !0, RO.oN = !1, RO.iN = !0, RO.isVisible = !1;
            const KO = new BO.e("Heatmap3DSchematicMaterial", kO);
            KO.diffuseColor = new HO.c(.6, .6, .6), KO.emissiveColor = new HO.c(.4, .4, .4), KO.specularColor = HO.c.Black();
            const cO = DO("Heatmap3DSchematicBlocks", {
              size: 1
            }, kO);
            cO.material = KO, cO.oN = !1, cO.iN = !0, cO.isVisible = !1;
            const FO = GO("Heatmap3DTarget", {
              lines: gy([-.52, -.52, -.52], [.52, .52, .52])
            }, kO);
            return FO.color = new HO.c(.06, .14, .23), FO.renderingGroupId = 1, FO.oN = !1, FO.isVisible = !1, {
              engine: EO,
              TO: kO,
              camera: gO,
              cells: UO,
              translucentCells: RO,
              translucent: {
                Vt: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: cO,
              targetOutline: FO,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: yO,
              needsRender: !0
            }
          }(OO, xy.current.fieldOfView)
        } catch (EO) {
          return console.error("Failed to start the 3D heatmap", EO), void Oy(!0)
        }
        return vO.current = yO, yO.engine.runRenderLoop((() => {
          const OO = yO.camera;
          OO.fov !== yO.targetFieldOfView && (OO.fov += (yO.targetFieldOfView - OO.fov) * (OO.fov > yO.targetFieldOfView ? .3 : .2), Math.abs(yO.targetFieldOfView - OO.fov) < 5e-4 && (OO.fov = yO.targetFieldOfView), yO.needsRender = !0), yO.needsRender && (yO.TO.render(), yO.needsRender = !yO.TO.isReady() || !yO.engine.areAllEffectsReady())
        })), () => {
          vO.current = null, yO.engine.dispose()
        }
      }), []), (0, kO.useEffect)((() => {
        const OO = ZO.current;
        if (!OO) return;
        const yO = () => {
            zy.current = !1, Ey(document.pointerLockElement === OO)
          },
          EO = () => {
            zy.current && (zy.current = !1, Ly(!1))
          },
          kO = yO => {
            const EO = !xy.current.canLock && document.activeElement === OO && 0 !== (1 & yO.buttons);
            if (document.pointerLockElement !== OO && !EO) return;
            const kO = xy.current.mouseSensitivity * xO.f;
            Jy((OO => function(OO, yO, EO) {
              const kO = 2 * Math.PI;
              return {
                ...OO,
                heading: ((OO.heading + yO) % kO + kO) % kO,
                pitch: Math.max(-MO, Math.min(MO, OO.pitch + EO))
              }
            }(null !== OO && void 0 !== OO ? OO : xy.current.fittedView, yO.movementX * kO, yO.movementY * kO)))
          };
        return document.addEventListener("pointerlockchange", yO), document.addEventListener("pointerlockerror", EO), document.addEventListener("pointermove", kO), () => {
          document.removeEventListener("pointerlockchange", yO), document.removeEventListener("pointerlockerror", EO), document.removeEventListener("pointermove", kO), document.pointerLockElement === OO && (0, qO.b)()
        }
      }), []), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && 0 !== JO.width && 0 !== JO.height && (OO.engine.resize(), OO.needsRender = !0)
      }), [JO.width, JO.height]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && (OO.targetFieldOfView = iy * (Ky ? YO : 1))
      }), [iy, Ky]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && function(OO, yO, EO, kO) {
          const LO = [],
            zO = [],
            nO = [],
            dO = [];
          for (let BO = 0; BO < yO.count; BO++) {
            const OO = yO.values[BO],
              HO = (0, TO.r)(OO, EO, kO);
            if (HO <= 0) continue;
            const [QO, hO, VO] = (0, TO.m)((0, TO.A)(OO, EO)), tO = HO >= 1;
            (tO ? LO : nO).push(yO.positions[3 * BO] + .5, yO.positions[3 * BO + 1] + .5, yO.positions[3 * BO + 2] + .5), (tO ? zO : dO).push(QO / 255, hO / 255, VO / 255, HO)
          }
          Vy(OO.cells, Float32Array.from(LO), Float32Array.from(zO), zO.length / 4), OO.translucent = {
            Vt: Float32Array.from(nO),
            colours: Float32Array.from(dO),
            count: dO.length / 4
          }, OO.translucentSortedFrom = null, ty(OO), OO.needsRender = !0
        }(OO, oy, EO, hO)
      }), [oy, EO, hO]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && function(OO, yO) {
          OO.chunkGridOrigin = yO, OO.chunkGridCentre = null, hy(OO)
        }(OO, VO.min)
      }), [VO]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && function(OO, yO, EO) {
          const kO = [],
            LO = [];
          if (null !== yO) {
            const {
              positions: OO,
              colours: zO,
              count: nO
            } = yO.surface;
            for (let yO = 0; yO < nO; yO++) {
              const nO = [OO[3 * yO], OO[3 * yO + 1], OO[3 * yO + 2]];
              [0, 1, 2].every((OO => nO[OO] >= EO.min[OO] - rO && nO[OO] <= EO.max[OO] + rO)) && (kO.push(nO[0] - EO.min[0] + .5, nO[1] - EO.min[1] + .5, nO[2] - EO.min[2] + .5), LO.push(zO[3 * yO] / 255, zO[3 * yO + 1] / 255, zO[3 * yO + 2] / 255, 1))
            }
          }
          Vy(OO.schematicBlocks, Float32Array.from(kO), Float32Array.from(LO), LO.length / 4), OO.needsRender = !0
        }(OO, gO, VO)
      }), [gO, VO]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && null !== OO.chunkGrid && (OO.chunkGrid.isVisible = Gy, OO.needsRender = !0)
      }), [Gy, VO]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && function(OO, yO, EO) {
          const {
            camera: kO
          } = OO;
          kO.position.set(yO.position[0], yO.position[1], yO.position[2]), kO.rotation.set(yO.pitch, yO.heading, 0);
          const LO = (AO + 1) * mO.i.Zh * Math.sqrt(3);
          kO.maxZ = Math.max(LO, Math.hypot(...cy(yO.position, Fy(Ry({
            min: [0, 0, 0],
            max: EO
          }), -1))) + 2 * Math.hypot(...EO)), hy(OO), ty(OO), OO.needsRender = !0
        }(OO, qy, sy)
      }), [qy, sy]), (0, kO.useEffect)((() => {
        const OO = vO.current;
        null !== OO && (OO.targetOutline.isVisible = null !== Ny, null !== Ny && OO.targetOutline.position.set(Ny.x - py[0] + .5, Ny.y - py[1] + .5, Ny.z - py[2] + .5), OO.needsRender = !0)
      }), [Ny, py]);
      return (0, NO.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: fO,
        children: [(0, NO.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: ZO,
          style: {
            width: `${JO.width}px`,
            height: `${JO.height}px`
          },
          tabIndex: 0,
          "aria-label": cO("3D heatmap"),
          onClick: () => {
            const OO = ZO.current;
            if (null === OO) return;
            if (OO.focus({
                preventScroll: !0
              }), yy || !ky) return;
            const yO = OO.requestPointerLock();
            yO instanceof Promise ? yO.catch((OO => {
              OO instanceof DOMException && ("WrongDocumentError" === OO.name || "NotSupportedError" === OO.name) && Ly(!1)
            })) : zy.current = !0
          },
          ...Iy,
          onKeyDown: OO => {
            if (Hy && XO.has(OO.code)) return OO.preventDefault(), void(() => {
              const OO = ZO.current;
              null !== OO && document.pointerLockElement === OO ? (0, qO.b)() : null === OO || void 0 === OO || OO.blur()
            })();
            const yO = aO[OO.code];
            return Hy && void 0 !== yO ? (OO.preventDefault(), void bO(yO)) : Hy && (0, uO.d)("replayPlayPause", OO.code) && !(0, uO.d)("Zoom", OO.code) ? (OO.preventDefault(), void(OO.repeat || RO())) : Hy && OO.code === CO ? (OO.preventDefault(), void UO()) : Hy && OO.code === SO ? (OO.preventDefault(), void Jy(null)) : Hy && OO.code === eO ? (OO.preventDefault(), void Zy((OO => !OO))) : void Iy.onKeyDown(OO)
          },
          onFocus: () => {
            By(!0)
          },
          onBlur: () => {
            By(!1), Iy.onBlur()
          }
        }), WO && (0, NO.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: cO("3D view isn't available in this browser.")
        }), Hy && (0, NO.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, NO.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: qy.position.map(((OO, yO) => (OO + py[yO]).toFixed(2))).join(" ")
        }), Gy && (0, NO.jsx)(Qy, {
          heading: qy.heading,
          pitch: qy.pitch,
          onViewFrom: OO => {
            const yO = Fy(OO, -1),
              EO = 0 === yO[1] ? {
                heading: Math.atan2(yO[0], yO[2]),
                pitch: 0
              } : {
                heading: qy.heading,
                pitch: yO[1] < 0 ? MO : -MO
              };
            Jy(Dy(Ty, ly, iy, EO))
          },
          onTurn: (OO, yO) => {
            Jy((EO => function(OO, yO, EO, kO) {
              return Uy(OO, yO, {
                heading: OO.heading + EO * dy,
                pitch: Math.max(-MO, Math.min(MO, OO.pitch + kO * dy))
              })
            }(null !== EO && void 0 !== EO ? EO : xy.current.fittedView, Ry(Ty), OO, yO)))
          },
          onFlip: () => {
            Jy((OO => function(OO, yO) {
              return Uy(OO, yO, {
                heading: OO.heading + Math.PI,
                pitch: -OO.pitch
              })
            }(null !== OO && void 0 !== OO ? OO : xy.current.fittedView, Ry(Ty))))
          }
        }), null !== Ny && (0, NO.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === KO ? cO("studio:heatmapBlockReadout", {
            x: Ny.x,
            y: Ny.y,
            z: Ny.z,
            count: (0, pO.K)(Ny.value)
          }) : KO(Ny.x, Ny.y, Ny.z, Ny.value)
        }), (0, NO.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [wO, (0, NO.jsx)(iO.X, {
            active: null === vy,
            onClick: () => {
              Jy(null)
            },
            children: (0, NO.jsx)(lO.c, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Qy(OO) {
      let {
        heading: yO,
        pitch: EO,
        onViewFrom: LO,
        onTurn: zO,
        onFlip: nO
      } = OO;
      const {
        t: dO
      } = (0, jO.B)(), BO = (0, kO.useRef)(null), HO = wy({
        heading: yO,
        pitch: EO
      }), QO = by(yO), hO = Gy(HO, QO), VO = Ly + zy + 2, tO = ky.flatMap((OO => [1, -1].map((yO => {
        const EO = Fy(OO.direction, yO);
        return {
          ...OO,
          sign: yO,
          direction: EO,
          endX: VO + fy(EO, QO) * Ly,
          endY: VO - fy(EO, hO) * Ly,
          depth: fy(EO, HO)
        }
      })))).sort(((OO, yO) => yO.depth - OO.depth));
      return (0, NO.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * VO,
        height: 2 * VO,
        "aria-hidden": !0,
        onPointerDown: OO => {
          var yO, EO;
          OO.currentTarget.setPointerCapture(OO.pointerId);
          const kO = OO.target,
            LO = kO.getAttribute("data-end");
          BO.current = {
            pointerId: OO.pointerId,
            x: OO.clientX,
            y: OO.clientY,
            travel: 0,
            side: null === LO ? null : null !== (yO = null === (EO = tO[Number(LO)]) || void 0 === EO ? void 0 : EO.direction) && void 0 !== yO ? yO : null,
            isOnMiddle: kO.hasAttribute("data-middle")
          }
        },
        onPointerMove: OO => {
          const yO = BO.current;
          if (null === yO || yO.pointerId !== OO.pointerId) return;
          const EO = OO.clientX - yO.x,
            kO = OO.clientY - yO.y;
          yO.x = OO.clientX, yO.y = OO.clientY, yO.travel += Math.abs(EO) + Math.abs(kO), yO.travel >= By && zO(EO, kO)
        },
        onPointerUp: OO => {
          const yO = BO.current;
          BO.current = null, null === yO || yO.pointerId !== OO.pointerId || yO.travel >= By || (null !== yO.side ? LO(yO.side) : yO.isOnMiddle && nO())
        },
        onPointerCancel: () => {
          BO.current = null
        },
        children: [tO.map(((OO, yO) => {
          const EO = OO.sign > 0;
          return (0, NO.jsxs)("g", {
            children: [(0, NO.jsx)("line", {
              x1: VO,
              y1: VO,
              x2: OO.endX,
              y2: OO.endY,
              stroke: OO.colour,
              strokeOpacity: EO ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, NO.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": yO,
              cx: OO.endX,
              cy: OO.endY,
              r: EO ? zy : zy - 1,
              fill: OO.colour,
              fillOpacity: EO ? 1 : .3,
              stroke: OO.colour,
              strokeWidth: EO ? 0 : 1.5,
              children: (0, NO.jsx)("title", {
                children: `${dO("View from")} ${EO?"+":"\u2212"}${OO.name}`
              })
            }), EO && (0, NO.jsx)("text", {
              pointerEvents: "none",
              x: OO.endX,
              y: OO.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: OO.name
            })]
          }, `${EO?"+":"-"}${OO.name}`)
        })), (0, NO.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: VO,
          cy: VO,
          r: ny,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, NO.jsx)("title", {
            children: dO("View from the opposite side")
          })
        })]
      })
    }

    function hy(OO) {
      var yO, EO, kO;
      const {
        chunkGridOrigin: LO,
        camera: zO
      } = OO;
      if (null === LO) return;
      const nO = [zO.position.x, zO.position.y, zO.position.z],
        dO = [0, 2].map((OO => Math.floor((nO[OO] + LO[OO]) / mO.i.Zh))),
        BO = OO.chunkGridCentre;
      if (null !== BO && BO.every(((OO, yO) => OO === dO[yO]))) return;
      const hO = null === (yO = null === (EO = OO.chunkGrid) || void 0 === EO ? void 0 : EO.isVisible) || void 0 === yO || yO;
      null === (kO = OO.chunkGrid) || void 0 === kO || kO.dispose();
      const [VO, tO] = [0, 2].map(((OO, yO) => {
        const EO = [];
        for (let kO = dO[yO] - AO; kO <= dO[yO] + AO + 1; kO++) EO.push(kO * mO.i.Zh - LO[OO]);
        return EO
      })), gO = -LO[1], wO = [];
      for (const HO of tO) wO.push([new QO.m(VO[0], gO, HO), new QO.m(VO[VO.length - 1], gO, HO)]);
      for (const HO of VO) wO.push([new QO.m(HO, gO, tO[0]), new QO.m(HO, gO, tO[tO.length - 1])]);
      const bO = GO("Heatmap3DChunkGrid", {
        lines: wO
      }, OO.TO);
      bO.color = new HO.c(.45, .6, .78), bO.oN = !1, bO.isVisible = hO, OO.chunkGrid = bO, OO.chunkGridCentre = dO, OO.needsRender = !0
    }

    function Vy(OO, yO, EO, kO) {
      OO.xI("matrix", function(OO, yO) {
        const EO = new Float32Array(16 * yO);
        for (let kO = 0; kO < yO; kO++) {
          const yO = 16 * kO;
          EO[yO] = 1, EO[yO + 5] = 1, EO[yO + 10] = 1, EO[yO + 12] = OO[3 * kO], EO[yO + 13] = OO[3 * kO + 1], EO[yO + 14] = OO[3 * kO + 2], EO[yO + 15] = 1
        }
        return EO
      }(yO, kO), 16, !0), OO.xI("color", EO, 4, !0), OO.isVisible = kO > 0
    }

    function ty(OO) {
      const {
        camera: yO,
        translucent: EO
      } = OO, kO = [yO.position.x, yO.position.y, yO.position.z], LO = OO.translucentSortedFrom;
      if (null !== LO && Math.hypot(kO[0] - LO[0], kO[1] - LO[1], kO[2] - LO[2]) < WO) return;
      OO.translucentSortedFrom = kO;
      const zO = new Float64Array(EO.count),
        nO = new Uint32Array(EO.count);
      for (let HO = 0; HO < EO.count; HO++) {
        const OO = EO.Vt[3 * HO] - kO[0],
          yO = EO.Vt[3 * HO + 1] - kO[1],
          LO = EO.Vt[3 * HO + 2] - kO[2];
        zO[HO] = OO * OO + yO * yO + LO * LO, nO[HO] = HO
      }
      nO.sort(((OO, yO) => zO[yO] - zO[OO]));
      const dO = new Float32Array(3 * EO.count),
        BO = new Float32Array(4 * EO.count);
      nO.forEach(((OO, yO) => {
        dO.set(EO.Vt.subarray(3 * OO, 3 * OO + 3), 3 * yO), BO.set(EO.colours.subarray(4 * OO, 4 * OO + 4), 4 * yO)
      })), Vy(OO.translucentCells, dO, BO, EO.count), OO.needsRender = !0
    }

    function gy(OO, yO) {
      const EO = (EO, kO, LO) => new QO.m(0 === EO ? OO[0] : yO[0], 0 === kO ? OO[1] : yO[1], 0 === LO ? OO[2] : yO[2]),
        kO = [];
      for (const LO of [0, 1])
        for (const OO of [0, 1]) kO.push([EO(0, LO, OO), EO(1, LO, OO)], [EO(LO, 0, OO), EO(LO, 1, OO)], [EO(LO, OO, 0), EO(LO, OO, 1)]);
      return kO
    }

    function wy(OO) {
      return [Math.sin(OO.heading) * Math.cos(OO.pitch), -Math.sin(OO.pitch), Math.cos(OO.heading) * Math.cos(OO.pitch)]
    }

    function by(OO) {
      return [Math.cos(OO), 0, -Math.sin(OO)]
    }

    function Dy(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Oy,
        pitch: yy
      };
      const LO = [OO.max[0] - OO.min[0], OO.max[1] - OO.min[1], OO.max[2] - OO.min[2]],
        zO = wy(kO),
        nO = by(kO.heading),
        dO = Gy(zO, nO),
        BO = Math.tan(EO / 2),
        HO = BO * yO;
      let QO = 1;
      for (const hO of [-LO[0] / 2, LO[0] / 2])
        for (const OO of [-LO[1] / 2, LO[1] / 2])
          for (const yO of [-LO[2] / 2, LO[2] / 2]) {
            const EO = [hO, OO, yO],
              kO = fy(EO, zO);
            QO = Math.max(QO, Math.abs(fy(EO, nO)) / HO - kO, Math.abs(fy(EO, dO)) / BO - kO)
          }
      return {
        position: cy([OO.min[0] + LO[0] / 2, OO.min[1] + LO[1] / 2, OO.min[2] + LO[2] / 2], Fy(zO, -QO * Ey)),
        heading: kO.heading,
        pitch: kO.pitch
      }
    }

    function Uy(OO, yO, EO) {
      const kO = Ky(OO),
        LO = Ky(EO),
        zO = cy(OO.position, Fy(yO, -1)),
        nO = [0, 1, 2].reduce(((OO, yO) => cy(OO, Fy(LO[yO], fy(zO, kO[yO])))), [0, 0, 0]);
      return {
        position: cy(yO, nO),
        heading: EO.heading,
        pitch: EO.pitch
      }
    }

    function Ry(OO) {
      return Fy(cy(OO.min, OO.max), .5)
    }

    function Ky(OO) {
      const yO = wy(OO),
        EO = by(OO.heading);
      return [yO, EO, Gy(yO, EO)]
    }

    function cy(OO, yO) {
      return [OO[0] + yO[0], OO[1] + yO[1], OO[2] + yO[2]]
    }

    function Fy(OO, yO) {
      return [OO[0] * yO, OO[1] * yO, OO[2] * yO]
    }

    function fy(OO, yO) {
      return OO[0] * yO[0] + OO[1] * yO[1] + OO[2] * yO[2]
    }

    function Gy(OO, yO) {
      return [OO[1] * yO[2] - OO[2] * yO[1], OO[2] * yO[0] - OO[0] * yO[2], OO[0] * yO[1] - OO[1] * yO[0]]
    }
  },
  41423: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => QO,
      c: () => kO,
      f: () => LO,
      j: () => VO,
      k: () => hO,
      o: () => dO,
      r: () => gO,
      t: () => wO,
      v: () => HO,
      z: () => BO
    });
    const kO = Math.PI / 2 - .001,
      LO = .0066 * Math.PI / 180,
      zO = 2 * Math.PI,
      nO = 1e-9;

    function dO(OO, yO) {
      yO.heading = OO.heading, yO.pitch = OO.pitch
    }

    function BO(OO, yO) {
      const EO = yO - OO;
      return EO - zO * Math.floor((EO + Math.PI) / zO)
    }

    function HO(OO) {
      if (!Number.isFinite(OO)) return OO;
      const yO = OO - zO * Math.floor(OO / zO);
      return yO < zO ? yO : 0
    }

    function QO(OO, yO) {
      return OO + BO(OO, yO)
    }

    function hO(OO) {
      return Math.max(-kO, Math.min(kO, OO))
    }

    function VO(OO, yO, EO) {
      const kO = Math.cos(yO);
      return EO[0] = kO * Math.sin(OO), EO[1] = -Math.sin(yO), EO[2] = kO * Math.cos(OO), EO
    }

    function tO(OO, yO, EO, kO) {
      const LO = Math.sqrt(OO * OO + EO * EO);
      return LO < nO && Math.abs(yO) < nO || (LO >= nO && (kO.heading = Math.atan2(OO, EO)), kO.pitch = hO(Math.atan2(-yO, LO) + 0)), kO
    }

    function gO(OO, yO) {
      return tO(OO[0], OO[1], OO[2], yO)
    }

    function wO(OO, yO, EO) {
      return tO(yO[0] - OO[0], yO[1] - OO[1], yO[2] - OO[2], EO)
    }
  },
  42714: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(4041),
      LO = EO(4050);

    function zO() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function nO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : zO;
      (0, LO.u)(kO.j.PointerLock, kO.l.Releasing, 0, 0, 0), OO()
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);