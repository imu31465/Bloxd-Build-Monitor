export const id = 313;
export const ids = [313];
export const modules = {
  42405: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => yQ
    });
    bY(9212);
    var lY = bY(64),
      HY = bY(42412),
      vY = bY(42690),
      qY = bY(42832),
      BY = bY(42880),
      VY = bY(42889),
      yY = bY(42991),
      pY = bY(42996),
      ZY = bY(42582),
      fY = bY(42659),
      CY = bY(43003),
      oY = bY(43015),
      FY = bY(43031);

    function xY(YY) {
      let QY = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const bY = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        lY = [],
        HY = YY.width || YY.size || 1,
        vY = YY.height || YY.size || 1,
        qY = YY.depth || YY.size || 1,
        BY = YY.wrap || !1;
      let VY = void 0 === YY.topBaseAt ? 1 : YY.topBaseAt,
        yY = void 0 === YY.bottomBaseAt ? 0 : YY.bottomBaseAt;
      VY = (VY + 4) % 4, yY = (yY + 4) % 4;
      let pY = [2, 0, 3, 1][VY],
        CY = [2, 0, 1, 3][yY],
        xY = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (BY) {
        QY = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], xY = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let YY = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          bY = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const lY = [17, 18, 19, 16],
          HY = [22, 23, 20, 21];
        for (; pY > 0;) YY.unshift(YY.pop()), lY.unshift(lY.pop()), pY--;
        for (; CY > 0;) bY.unshift(bY.pop()), HY.unshift(HY.pop()), CY--;
        YY = YY.flat(), bY = bY.flat(), xY = xY.concat(YY).concat(bY), QY.push(lY[0], lY[2], lY[3], lY[0], lY[1], lY[2]), QY.push(HY[0], HY[2], HY[3], HY[0], HY[1], HY[2])
      }
      const KY = [HY / 2, vY / 2, qY / 2],
        eY = xY.reduce(((YY, QY, bY) => YY.concat(QY * KY[bY % 3])), []),
        DY = 0 === YY.sideOrientation ? 0 : YY.sideOrientation || oY.b.DEFAULTSIDE,
        GY = YY.faceUV || new Array(6),
        AY = YY.faceColors,
        LY = [];
      for (let oY = 0; oY < 6; oY++) void 0 === GY[oY] && (GY[oY] = new ZY.o(0, 0, 1, 1)), AY && void 0 === AY[oY] && (AY[oY] = new fY.f(1, 1, 1, 1));
      for (let ZY = 0; ZY < 6; ZY++)
        if (lY.push(GY[ZY].z, FY.c ? 1 - GY[ZY].w : GY[ZY].w), lY.push(GY[ZY].x, FY.c ? 1 - GY[ZY].w : GY[ZY].w), lY.push(GY[ZY].x, FY.c ? 1 - GY[ZY].y : GY[ZY].y), lY.push(GY[ZY].z, FY.c ? 1 - GY[ZY].y : GY[ZY].y), AY)
          for (let YY = 0; YY < 4; YY++) LY.push(AY[ZY].r, AY[ZY].g, AY[ZY].b, AY[ZY].a);
      oY.b._ComputeSides(DY, eY, QY, bY, lY, YY.frontUVs, YY.backUVs);
      const mY = new oY.b;
      if (mY.indices = QY, mY.positions = eY, mY.normals = bY, mY.uvs = lY, AY) {
        const YY = DY === oY.b.DOUBLESIDE ? LY.concat(LY) : LY;
        mY.colors = YY
      }
      return mY
    }

    function KY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lY = new CY.d(YY, bY);
      QY.sideOrientation = CY.d._GetDefaultSideOrientation(QY.sideOrientation), lY._originalBuilderSideOrientation = QY.sideOrientation;
      return xY(QY).applyToMesh(lY, QY.updatable), lY
    }
    let eY = !1;
    eY || (eY = !0, oY.b.CreateBox = xY, CY.d.CreateBox = function(YY, QY) {
      return KY(YY, {
        size: QY,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var DY = bY(43045),
      GY = bY(42751),
      AY = bY(42441);

    function LY(YY) {
      const QY = [],
        bY = [],
        lY = YY.lines,
        HY = YY.colors,
        vY = [];
      let qY = 0;
      for (let VY = 0; VY < lY.length; VY++) {
        const YY = lY[VY];
        for (let lY = 0; lY < YY.length; lY++) {
          const {
            x: BY,
            y: yY,
            z: pY
          } = YY[lY];
          if (bY.push(BY, yY, pY), HY) {
            const YY = HY[VY],
              {
                r: QY,
                g: bY,
                b: qY,
                a: BY
              } = YY[lY];
            vY.push(QY, bY, qY, BY)
          }
          lY > 0 && (QY.push(qY - 1), QY.push(qY)), qY++
        }
      }
      const BY = new oY.b;
      return BY.indices = QY, BY.positions = bY, HY && (BY.colors = vY), BY
    }

    function mY(YY) {
      const QY = YY.dashSize || 3,
        bY = YY.gapSize || 1,
        lY = YY.dashNb || 200,
        HY = YY.points,
        vY = [],
        qY = [],
        BY = ZY.l.Zero();
      let VY, yY, pY, fY = 0,
        CY = 0;
      for (pY = 0; pY < HY.length - 1; pY++) HY[pY + 1].subtractToRef(HY[pY], BY), fY += BY.length();
      const FY = fY / lY,
        xY = QY * FY / (QY + bY);
      for (pY = 0; pY < HY.length - 1; pY++) {
        HY[pY + 1].subtractToRef(HY[pY], BY), VY = Math.floor(BY.length() / FY), BY.normalize();
        for (let YY = 0; YY < VY; YY++) yY = FY * YY, vY.push(HY[pY].x + yY * BY.x, HY[pY].y + yY * BY.y, HY[pY].z + yY * BY.z), vY.push(HY[pY].x + (yY + xY) * BY.x, HY[pY].y + (yY + xY) * BY.y, HY[pY].z + (yY + xY) * BY.z), qY.push(CY, CY + 1), CY += 2
      }
      const KY = new oY.b;
      return KY.positions = vY, KY.indices = qY, KY
    }

    function PY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lY = QY.instance,
        HY = QY.lines,
        vY = QY.colors;
      if (lY) {
        const YY = lY.getVerticesData(GY.l.PositionKind);
        let QY, bY;
        vY && (QY = lY.getVerticesData(GY.l.ColorKind));
        let qY = 0,
          BY = 0;
        for (let lY = 0; lY < HY.length; lY++) {
          const VY = HY[lY];
          for (let HY = 0; HY < VY.length; HY++) YY[qY] = VY[HY].x, YY[qY + 1] = VY[HY].y, YY[qY + 2] = VY[HY].z, vY && QY && (bY = vY[lY], QY[BY] = bY[HY].r, QY[BY + 1] = bY[HY].g, QY[BY + 2] = bY[HY].b, QY[BY + 3] = bY[HY].a, BY += 4), qY += 3
        }
        return lY.updateVerticesData(GY.l.PositionKind, YY, !1, !1), vY && QY && lY.updateVerticesData(GY.l.ColorKind, QY, !1, !1), lY.refreshBoundingInfo(), lY
      }
      const qY = !!vY,
        BY = new DY.e(YY, bY, null, void 0, void 0, qY, QY.useVertexAlpha, QY.material);
      return LY(QY).applyToMesh(BY, QY.updatable), BY
    }

    function rY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lY = QY.colors ? [QY.colors] : null;
      return PY(YY, {
        lines: [QY.points],
        updatable: QY.updatable,
        instance: QY.instance,
        colors: lY,
        useVertexAlpha: QY.useVertexAlpha,
        material: QY.material
      }, bY)
    }

    function jY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const lY = QY.points,
        HY = QY.instance,
        vY = QY.gapSize || 1,
        qY = QY.dashSize || 3;
      if (HY) {
        const YY = YY => {
          const QY = ZY.l.Zero(),
            bY = YY.length / 6;
          let vY, qY, BY, VY, yY = 0,
            pY = 0;
          for (BY = 0; BY < lY.length - 1; BY++) lY[BY + 1].subtractToRef(lY[BY], QY), yY += QY.length();
          const fY = yY / bY,
            CY = HY._creationDataStorage.dashSize,
            oY = CY * fY / (CY + HY._creationDataStorage.gapSize);
          for (BY = 0; BY < lY.length - 1; BY++)
            for (lY[BY + 1].subtractToRef(lY[BY], QY), vY = Math.floor(QY.length() / fY), QY.normalize(), VY = 0; VY < vY && pY < YY.length;) qY = fY * VY, YY[pY] = lY[BY].x + qY * QY.x, YY[pY + 1] = lY[BY].y + qY * QY.y, YY[pY + 2] = lY[BY].z + qY * QY.z, YY[pY + 3] = lY[BY].x + (qY + oY) * QY.x, YY[pY + 4] = lY[BY].y + (qY + oY) * QY.y, YY[pY + 5] = lY[BY].z + (qY + oY) * QY.z, pY += 6, VY++;
          for (; pY < YY.length;) YY[pY] = lY[BY].x, YY[pY + 1] = lY[BY].y, YY[pY + 2] = lY[BY].z, pY += 3
        };
        return (QY.dashNb || QY.dashSize || QY.gapSize || QY.useVertexAlpha || QY.material) && AY.e.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), HY.updateMeshPositions(YY, !1), HY
      }
      const BY = new DY.e(YY, bY, null, void 0, void 0, void 0, QY.useVertexAlpha, QY.material);
      return mY(QY).applyToMesh(BY, QY.updatable), BY._creationDataStorage = new CY.h, BY._creationDataStorage.dashSize = qY, BY._creationDataStorage.gapSize = vY, BY
    }
    let cY = !1;
    cY || (cY = !0, oY.b.CreateLineSystem = LY, oY.b.CreateDashedLines = mY, CY.d.CreateLines = function(YY, QY) {
      return rY(YY, {
        points: QY,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, CY.d.CreateDashedLines = function(YY, QY, bY, lY, HY) {
      return jY(YY, {
        points: QY,
        dashSize: bY,
        gapSize: lY,
        dashNb: HY,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    bY(43059);
    var hY = bY(425),
      wY = bY(912),
      dY = bY(1517),
      gY = bY(16),
      zY = bY(5439),
      iY = bY(1900),
      uY = bY(1813),
      OY = bY(9205),
      WY = bY(9221),
      tY = bY(43068),
      EY = bY(41752),
      UY = bY(1418);
    const NY = 1.2,
      IY = .2,
      sY = new Set(["Escape", "KeyG"]),
      nY = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      MY = "ArrowUp",
      aY = new Set([...Object.keys(nY), MY, "ArrowDown"]),
      XY = 32,
      TY = 1,
      RY = 10,
      SY = "F4",
      JY = "Period",
      kY = Math.PI / 2 - .001,
      YQ = Math.PI / 6,
      QQ = Math.PI / 6,
      bQ = 1.08,
      lQ = [{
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
      HQ = 24,
      vQ = 7,
      qQ = 4,
      BQ = .01,
      VQ = 4;

    function yQ(YY) {
      let {
        heatmap: QY,
        scale: bY,
        fullyOpaqueFrom: ZY,
        bounds: fY,
        fitBounds: CY,
        schematic: oY,
        controls: FY,
        onStepTime: xY,
        onShowAllTime: eY,
        onTogglePlaying: DY,
        getReadout: GY = null
      } = YY;
      const {
        t: AY
      } = (0, dY.B)(), {
        clientEscMenuOptions: LY
      } = (0, gY.o)(["clientEscMenuOptions"]), mY = (0, lY.useRef)(null), rY = (0, lY.useRef)(null), jY = (0, lY.useRef)(null), cY = (0, zY.b)(mY), [TY, YQ] = (0, lY.useState)(!1), [QQ, bQ] = (0, lY.useState)(!1), [lQ, HQ] = (0, lY.useState)(!0), vQ = (0, lY.useRef)(!1), [qQ, VQ] = (0, lY.useState)(!1), yQ = QQ || !lQ && qQ, [GQ, mQ] = (0, lY.useState)(!1), [PQ, rQ] = (0, lY.useState)(!0), [jQ, cQ] = (0, lY.useState)(null), hQ = fY.min, [wQ, dQ] = (0, lY.useState)(hQ);
      wQ[0] === hQ[0] && wQ[1] === hQ[1] && wQ[2] === hQ[2] || (dQ(hQ), null !== jQ && cQ({
        ...jQ,
        position: AQ(jQ.position, AQ(wQ, LQ(hQ, -1)))
      }));
      const gQ = (0, lY.useMemo)((() => function(YY) {
          return [YY.max[0] - YY.min[0] + 1, YY.max[1] - YY.min[1] + 1, YY.max[2] - YY.min[2] + 1]
        }(fY)), [fY]),
        zQ = (0, lY.useMemo)((() => function(YY, QY) {
          const bY = [],
            lY = [];
          for (const [HY, vY] of Object.entries(YY.frequencies)) {
            const YY = Number(HY);
            for (const [HY, qY] of Object.entries(vY)) {
              const vY = Number(HY);
              for (const [HY, BY] of Object.entries(qY)) BY <= 0 || (bY.push(YY - QY[0], vY - QY[1], Number(HY) - QY[2]), lY.push(BY))
            }
          }
          return {
            positions: Int32Array.from(bY),
            values: Float64Array.from(lY),
            count: lY.length
          }
        }(QY, hQ)), [QY, hQ]),
        iQ = NY * LY.cameraFOV / 100,
        uQ = cY.height > 0 ? cY.width / cY.height : 1,
        OQ = (0, lY.useMemo)((() => function(YY, QY) {
          return {
            min: [YY.min[0] - QY[0], YY.min[1] - QY[1], YY.min[2] - QY[2]],
            max: [YY.max[0] - QY[0] + 1, YY.max[1] - QY[1] + 1, YY.max[2] - QY[2] + 1]
          }
        }(CY, hQ)), [CY, hQ]),
        WQ = KQ(OQ, uQ, iQ),
        tQ = null !== jQ && void 0 !== jQ ? jQ : WQ,
        EQ = (0, lY.useRef)({
          fittedView: WQ,
          fieldOfView: iQ,
          mouseSensitivity: LY.mouseSensitivity,
          canLock: lQ
        });
      EQ.current = {
        fittedView: WQ,
        fieldOfView: iQ,
        mouseSensitivity: LY.mouseSensitivity,
        canLock: lQ
      };
      const UQ = (0, lY.useMemo)((() => {
          if (!yQ) return null;
          const YY = (YY, bY, lY) => {
              var HY, vY, qY;
              return null !== (HY = null === (vY = QY.frequencies[YY + hQ[0]]) || void 0 === vY || null === (qY = vY[bY + hQ[1]]) || void 0 === qY ? void 0 : qY[lY + hQ[2]]) && void 0 !== HY ? HY : 0
            },
            lY = function(YY, QY, bY, lY) {
              let HY = 0,
                vY = 1 / 0;
              for (const ZY of [0, 1, 2]) {
                if (0 === QY[ZY]) {
                  if (YY[ZY] < 0 || YY[ZY] > bY[ZY]) return null;
                  continue
                }
                const lY = (0 - YY[ZY]) / QY[ZY],
                  qY = (bY[ZY] - YY[ZY]) / QY[ZY];
                HY = Math.max(HY, Math.min(lY, qY)), vY = Math.min(vY, Math.max(lY, qY))
              }
              if (HY > vY) return null;
              const qY = [0, 1, 2].map((lY => Math.min(bY[lY] - 1, Math.max(0, Math.floor(YY[lY] + QY[lY] * HY))))),
                BY = [0, 1, 2].map((YY => Math.sign(QY[YY]))),
                VY = [0, 1, 2].map((bY => {
                  if (0 === BY[bY]) return 1 / 0;
                  return ((BY[bY] > 0 ? qY[bY] + 1 : qY[bY]) - YY[bY]) / QY[bY]
                })),
                yY = [0, 1, 2].map((YY => 0 === BY[YY] ? 1 / 0 : Math.abs(1 / QY[YY])));
              let pY = null;
              for (;;) {
                const YY = lY(qY[0], qY[1], qY[2]);
                if (YY >= 1) return qY;
                YY > 0 && (pY = [qY[0], qY[1], qY[2]]);
                const QY = VY[0] < VY[1] ? VY[0] < VY[2] ? 0 : 2 : VY[1] < VY[2] ? 1 : 2;
                if (VY[QY] > vY) return pY;
                if (qY[QY] += BY[QY], VY[QY] += yY[QY], qY[QY] < 0 || qY[QY] >= bY[QY]) return pY
              }
            }(tQ.position, FQ(tQ), gQ, ((QY, lY, HY) => (0, OY.w)(YY(QY, lY, HY), bY, ZY)));
          return null === lY ? null : {
            x: lY[0] + hQ[0],
            y: lY[1] + hQ[1],
            z: lY[2] + hQ[2],
            value: YY(lY[0], lY[1], lY[2])
          }
        }), [yQ, QY, hQ, tQ, gQ, bY, ZY]),
        {
          keyHandlers: NQ
        } = (0, WY.c)({
          isEnabled: yQ,
          claimedKeyCodes: aY,
          po: YY => {
            cQ((QY => function(YY, QY) {
              const bY = [Math.sin(YY.heading), 0, Math.cos(YY.heading)],
                lY = AQ(AQ(LQ(bY, QY.forward), LQ(xQ(YY.heading), QY.right)), [0, QY.up, 0]);
              return {
                ...YY,
                position: AQ(YY.position, lY)
              }
            }(null !== QY && void 0 !== QY ? QY : EQ.current.fittedView, YY)))
          },
          onZoomChange: mQ
        });
      (0, lY.useEffect)((() => {
        const YY = rY.current;
        if (!YY) return;
        let QY;
        try {
          QY = function(YY, QY) {
            const bY = new HY.c(YY, !0, {
                stencil: !1
              }, !0),
              lY = new vY.e(bY),
              [ZY, fY, CY] = OY.N;
            lY.clearColor = new yY.g(ZY / 255, fY / 255, CY / 255, 1);
            const oY = new qY.e("Heatmap3DCamera", pY.l.Zero(), lY);
            oY.fov = QY, oY.minZ = .05;
            const FY = new BY.c("Heatmap3DLight", new pY.l(.4, 1, -.6), lY);
            FY.diffuse = yY.d.White(), FY.groundColor = yY.d.Black(), FY.specular = yY.d.Black();
            const xY = new VY.c("Heatmap3DCellMaterial", lY);
            xY.diffuseColor = new yY.d(.4, .4, .4), xY.emissiveColor = new yY.d(.62, .62, .62), xY.specularColor = yY.d.Black();
            const eY = KY("Heatmap3DCells", {
              size: 1
            }, lY);
            eY.material = xY, eY.rT = !1, eY.jT = !0, eY.isVisible = !1;
            const DY = KY("Heatmap3DTranslucentCells", {
              size: 1
            }, lY);
            DY.material = xY, DY.hasVertexAlpha = !0, DY.rT = !1, DY.jT = !0, DY.isVisible = !1;
            const GY = new VY.c("Heatmap3DSchematicMaterial", lY);
            GY.diffuseColor = new yY.d(.6, .6, .6), GY.emissiveColor = new yY.d(.4, .4, .4), GY.specularColor = yY.d.Black();
            const AY = KY("Heatmap3DSchematicBlocks", {
              size: 1
            }, lY);
            AY.material = GY, AY.rT = !1, AY.jT = !0, AY.isVisible = !1;
            const LY = PY("Heatmap3DTarget", {
              lines: oQ([-.52, -.52, -.52], [.52, .52, .52])
            }, lY);
            return LY.color = new yY.d(.06, .14, .23), LY.renderingGroupId = 1, LY.rT = !1, LY.isVisible = !1, {
              engine: bY,
              KB: lY,
              camera: oY,
              cells: eY,
              translucentCells: DY,
              translucent: {
                qC: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: AY,
              targetOutline: LY,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: QY,
              needsRender: !0
            }
          }(YY, EQ.current.fieldOfView)
        } catch (bY) {
          return console.error("Failed to start the 3D heatmap", bY), void YQ(!0)
        }
        return jY.current = QY, QY.engine.runRenderLoop((() => {
          const YY = QY.camera;
          YY.fov !== QY.targetFieldOfView && (YY.fov += (QY.targetFieldOfView - YY.fov) * (YY.fov > QY.targetFieldOfView ? .3 : .2), Math.abs(QY.targetFieldOfView - YY.fov) < 5e-4 && (YY.fov = QY.targetFieldOfView), QY.needsRender = !0), QY.needsRender && (QY.KB.render(), QY.needsRender = !QY.KB.isReady() || !QY.engine.areAllEffectsReady())
        })), () => {
          jY.current = null, QY.engine.dispose()
        }
      }), []), (0, lY.useEffect)((() => {
        const YY = rY.current;
        if (!YY) return;
        const QY = () => {
            vQ.current = !1, bQ(document.pointerLockElement === YY)
          },
          bY = () => {
            vQ.current && (vQ.current = !1, HQ(!1))
          },
          lY = QY => {
            const bY = !EQ.current.canLock && document.activeElement === YY && 0 !== (1 & QY.buttons);
            if (document.pointerLockElement !== YY && !bY) return;
            const lY = EQ.current.mouseSensitivity * EY.i;
            cQ((YY => function(YY, QY, bY) {
              const lY = 2 * Math.PI;
              return {
                ...YY,
                heading: ((YY.heading + QY) % lY + lY) % lY,
                pitch: Math.max(-kY, Math.min(kY, YY.pitch + bY))
              }
            }(null !== YY && void 0 !== YY ? YY : EQ.current.fittedView, QY.movementX * lY, QY.movementY * lY)))
          };
        return document.addEventListener("pointerlockchange", QY), document.addEventListener("pointerlockerror", bY), document.addEventListener("pointermove", lY), () => {
          document.removeEventListener("pointerlockchange", QY), document.removeEventListener("pointerlockerror", bY), document.removeEventListener("pointermove", lY), document.pointerLockElement === YY && (0, tY.c)()
        }
      }), []), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && 0 !== cY.width && 0 !== cY.height && (YY.engine.resize(), YY.needsRender = !0)
      }), [cY.width, cY.height]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && (YY.targetFieldOfView = iQ * (GQ ? IY : 1))
      }), [iQ, GQ]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && function(YY, QY, bY, lY) {
          const HY = [],
            vY = [],
            qY = [],
            BY = [];
          for (let VY = 0; VY < QY.count; VY++) {
            const YY = QY.values[VY],
              yY = (0, OY.w)(YY, bY, lY);
            if (yY <= 0) continue;
            const [pY, ZY, fY] = (0, OY.q)((0, OY.E)(YY, bY)), CY = yY >= 1;
            (CY ? HY : qY).push(QY.positions[3 * VY] + .5, QY.positions[3 * VY + 1] + .5, QY.positions[3 * VY + 2] + .5), (CY ? vY : BY).push(pY / 255, ZY / 255, fY / 255, yY)
          }
          fQ(YY.cells, Float32Array.from(HY), Float32Array.from(vY), vY.length / 4), YY.translucent = {
            qC: Float32Array.from(qY),
            colours: Float32Array.from(BY),
            count: BY.length / 4
          }, YY.translucentSortedFrom = null, CQ(YY), YY.needsRender = !0
        }(YY, zQ, bY, ZY)
      }), [zQ, bY, ZY]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && function(YY, QY) {
          YY.chunkGridOrigin = QY, YY.chunkGridCentre = null, ZQ(YY)
        }(YY, fY.min)
      }), [fY]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && function(YY, QY, bY) {
          const lY = [],
            HY = [];
          if (null !== QY) {
            const {
              positions: YY,
              colours: vY,
              count: qY
            } = QY.surface;
            for (let QY = 0; QY < qY; QY++) {
              const qY = [YY[3 * QY], YY[3 * QY + 1], YY[3 * QY + 2]];
              [0, 1, 2].every((YY => qY[YY] >= bY.min[YY] - XY && qY[YY] <= bY.max[YY] + XY)) && (lY.push(qY[0] - bY.min[0] + .5, qY[1] - bY.min[1] + .5, qY[2] - bY.min[2] + .5), HY.push(vY[3 * QY] / 255, vY[3 * QY + 1] / 255, vY[3 * QY + 2] / 255, 1))
            }
          }
          fQ(YY.schematicBlocks, Float32Array.from(lY), Float32Array.from(HY), HY.length / 4), YY.needsRender = !0
        }(YY, oY, fY)
      }), [oY, fY]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && null !== YY.chunkGrid && (YY.chunkGrid.isVisible = PQ, YY.needsRender = !0)
      }), [PQ, fY]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && function(YY, QY, bY) {
          const {
            camera: lY
          } = YY;
          lY.position.set(QY.position[0], QY.position[1], QY.position[2]), lY.rotation.set(QY.pitch, QY.heading, 0);
          const HY = (RY + 1) * wY.f.ZZ * Math.sqrt(3);
          lY.maxZ = Math.max(HY, Math.hypot(...AQ(QY.position, LQ(DQ({
            min: [0, 0, 0],
            max: bY
          }), -1))) + 2 * Math.hypot(...bY)), ZQ(YY), CQ(YY), YY.needsRender = !0
        }(YY, tQ, gQ)
      }), [tQ, gQ]), (0, lY.useEffect)((() => {
        const YY = jY.current;
        null !== YY && (YY.targetOutline.isVisible = null !== UQ, null !== UQ && YY.targetOutline.position.set(UQ.x - hQ[0] + .5, UQ.y - hQ[1] + .5, UQ.z - hQ[2] + .5), YY.needsRender = !0)
      }), [UQ, hQ]);
      return (0, UY.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: mY,
        children: [(0, UY.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: rY,
          style: {
            width: `${cY.width}px`,
            height: `${cY.height}px`
          },
          tabIndex: 0,
          "aria-label": AY("3D heatmap"),
          onClick: () => {
            const YY = rY.current;
            if (null === YY) return;
            if (YY.focus({
                preventScroll: !0
              }), QQ || !lQ) return;
            const QY = YY.requestPointerLock();
            QY instanceof Promise ? QY.catch((YY => {
              YY instanceof DOMException && ("WrongDocumentError" === YY.name || "NotSupportedError" === YY.name) && HQ(!1)
            })) : vQ.current = !0
          },
          ...NQ,
          onKeyDown: YY => {
            if (yQ && sY.has(YY.code)) return YY.preventDefault(), void(() => {
              const YY = rY.current;
              null !== YY && document.pointerLockElement === YY ? (0, tY.c)() : null === YY || void 0 === YY || YY.blur()
            })();
            const QY = nY[YY.code];
            return yQ && void 0 !== QY ? (YY.preventDefault(), void xY(QY)) : yQ && (0, WY.b)("replayPlayPause", YY.code) && !(0, WY.b)("Zoom", YY.code) ? (YY.preventDefault(), void(YY.repeat || DY())) : yQ && YY.code === MY ? (YY.preventDefault(), void eY()) : yQ && YY.code === JY ? (YY.preventDefault(), void cQ(null)) : yQ && YY.code === SY ? (YY.preventDefault(), void rQ((YY => !YY))) : void NQ.onKeyDown(YY)
          },
          onFocus: () => {
            VQ(!0)
          },
          onBlur: () => {
            VQ(!1), NQ.onBlur()
          }
        }), TY && (0, UY.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: AY("3D view isn't available in this browser.")
        }), yQ && (0, UY.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, UY.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: tQ.position.map(((YY, QY) => (YY + hQ[QY]).toFixed(2))).join(" ")
        }), PQ && (0, UY.jsx)(pQ, {
          heading: tQ.heading,
          pitch: tQ.pitch,
          onViewFrom: YY => {
            const QY = LQ(YY, -1),
              bY = 0 === QY[1] ? {
                heading: Math.atan2(QY[0], QY[2]),
                pitch: 0
              } : {
                heading: tQ.heading,
                pitch: QY[1] < 0 ? kY : -kY
              };
            cQ(KQ(OQ, uQ, iQ, bY))
          },
          onTurn: (YY, QY) => {
            cQ((bY => function(YY, QY, bY, lY) {
              return eQ(YY, QY, {
                heading: YY.heading + bY * BQ,
                pitch: Math.max(-kY, Math.min(kY, YY.pitch + lY * BQ))
              })
            }(null !== bY && void 0 !== bY ? bY : EQ.current.fittedView, DQ(OQ), YY, QY)))
          },
          onFlip: () => {
            cQ((YY => function(YY, QY) {
              return eQ(YY, QY, {
                heading: YY.heading + Math.PI,
                pitch: -YY.pitch
              })
            }(null !== YY && void 0 !== YY ? YY : EQ.current.fittedView, DQ(OQ))))
          }
        }), null !== UQ && (0, UY.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === GY ? AY("studio:heatmapBlockReadout", {
            x: UQ.x,
            y: UQ.y,
            z: UQ.z,
            count: (0, hY.J)(UQ.value)
          }) : GY(UQ.x, UQ.y, UQ.z, UQ.value)
        }), (0, UY.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [FY, (0, UY.jsx)(iY.Y, {
            active: null === jQ,
            onClick: () => {
              cQ(null)
            },
            children: (0, UY.jsx)(uY.e, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function pQ(YY) {
      let {
        heading: QY,
        pitch: bY,
        onViewFrom: HY,
        onTurn: vY,
        onFlip: qY
      } = YY;
      const {
        t: BY
      } = (0, dY.B)(), VY = (0, lY.useRef)(null), yY = FQ({
        heading: QY,
        pitch: bY
      }), pY = xQ(QY), ZY = PQ(yY, pY), fY = HQ + vQ + 2, CY = lQ.flatMap((YY => [1, -1].map((QY => {
        const bY = LQ(YY.direction, QY);
        return {
          ...YY,
          sign: QY,
          direction: bY,
          endX: fY + mQ(bY, pY) * HQ,
          endY: fY - mQ(bY, ZY) * HQ,
          depth: mQ(bY, yY)
        }
      })))).sort(((YY, QY) => QY.depth - YY.depth));
      return (0, UY.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * fY,
        height: 2 * fY,
        "aria-hidden": !0,
        onPointerDown: YY => {
          var QY, bY;
          YY.currentTarget.setPointerCapture(YY.pointerId);
          const lY = YY.target,
            HY = lY.getAttribute("data-end");
          VY.current = {
            pointerId: YY.pointerId,
            x: YY.clientX,
            y: YY.clientY,
            travel: 0,
            side: null === HY ? null : null !== (QY = null === (bY = CY[Number(HY)]) || void 0 === bY ? void 0 : bY.direction) && void 0 !== QY ? QY : null,
            isOnMiddle: lY.hasAttribute("data-middle")
          }
        },
        onPointerMove: YY => {
          const QY = VY.current;
          if (null === QY || QY.pointerId !== YY.pointerId) return;
          const bY = YY.clientX - QY.x,
            lY = YY.clientY - QY.y;
          QY.x = YY.clientX, QY.y = YY.clientY, QY.travel += Math.abs(bY) + Math.abs(lY), QY.travel >= VQ && vY(bY, lY)
        },
        onPointerUp: YY => {
          const QY = VY.current;
          VY.current = null, null === QY || QY.pointerId !== YY.pointerId || QY.travel >= VQ || (null !== QY.side ? HY(QY.side) : QY.isOnMiddle && qY())
        },
        onPointerCancel: () => {
          VY.current = null
        },
        children: [CY.map(((YY, QY) => {
          const bY = YY.sign > 0;
          return (0, UY.jsxs)("g", {
            children: [(0, UY.jsx)("line", {
              x1: fY,
              y1: fY,
              x2: YY.endX,
              y2: YY.endY,
              stroke: YY.colour,
              strokeOpacity: bY ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, UY.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": QY,
              cx: YY.endX,
              cy: YY.endY,
              r: bY ? vQ : vQ - 1,
              fill: YY.colour,
              fillOpacity: bY ? 1 : .3,
              stroke: YY.colour,
              strokeWidth: bY ? 0 : 1.5,
              children: (0, UY.jsx)("title", {
                children: `${BY("View from")} ${bY?"+":"\u2212"}${YY.name}`
              })
            }), bY && (0, UY.jsx)("text", {
              pointerEvents: "none",
              x: YY.endX,
              y: YY.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: YY.name
            })]
          }, `${bY?"+":"-"}${YY.name}`)
        })), (0, UY.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: fY,
          cy: fY,
          r: qQ,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, UY.jsx)("title", {
            children: BY("View from the opposite side")
          })
        })]
      })
    }

    function ZQ(YY) {
      var QY, bY, lY;
      const {
        chunkGridOrigin: HY,
        camera: vY
      } = YY;
      if (null === HY) return;
      const qY = [vY.position.x, vY.position.y, vY.position.z],
        BY = [0, 2].map((YY => Math.floor((qY[YY] + HY[YY]) / wY.f.ZZ))),
        VY = YY.chunkGridCentre;
      if (null !== VY && VY.every(((YY, QY) => YY === BY[QY]))) return;
      const ZY = null === (QY = null === (bY = YY.chunkGrid) || void 0 === bY ? void 0 : bY.isVisible) || void 0 === QY || QY;
      null === (lY = YY.chunkGrid) || void 0 === lY || lY.dispose();
      const [fY, CY] = [0, 2].map(((YY, QY) => {
        const bY = [];
        for (let lY = BY[QY] - RY; lY <= BY[QY] + RY + 1; lY++) bY.push(lY * wY.f.ZZ - HY[YY]);
        return bY
      })), oY = -HY[1], FY = [];
      for (const yY of CY) FY.push([new pY.l(fY[0], oY, yY), new pY.l(fY[fY.length - 1], oY, yY)]);
      for (const yY of fY) FY.push([new pY.l(yY, oY, CY[0]), new pY.l(yY, oY, CY[CY.length - 1])]);
      const xY = PY("Heatmap3DChunkGrid", {
        lines: FY
      }, YY.KB);
      xY.color = new yY.d(.45, .6, .78), xY.rT = !1, xY.isVisible = ZY, YY.chunkGrid = xY, YY.chunkGridCentre = BY, YY.needsRender = !0
    }

    function fQ(YY, QY, bY, lY) {
      YY.aT("matrix", function(YY, QY) {
        const bY = new Float32Array(16 * QY);
        for (let lY = 0; lY < QY; lY++) {
          const QY = 16 * lY;
          bY[QY] = 1, bY[QY + 5] = 1, bY[QY + 10] = 1, bY[QY + 12] = YY[3 * lY], bY[QY + 13] = YY[3 * lY + 1], bY[QY + 14] = YY[3 * lY + 2], bY[QY + 15] = 1
        }
        return bY
      }(QY, lY), 16, !0), YY.aT("color", bY, 4, !0), YY.isVisible = lY > 0
    }

    function CQ(YY) {
      const {
        camera: QY,
        translucent: bY
      } = YY, lY = [QY.position.x, QY.position.y, QY.position.z], HY = YY.translucentSortedFrom;
      if (null !== HY && Math.hypot(lY[0] - HY[0], lY[1] - HY[1], lY[2] - HY[2]) < TY) return;
      YY.translucentSortedFrom = lY;
      const vY = new Float64Array(bY.count),
        qY = new Uint32Array(bY.count);
      for (let yY = 0; yY < bY.count; yY++) {
        const YY = bY.qC[3 * yY] - lY[0],
          QY = bY.qC[3 * yY + 1] - lY[1],
          HY = bY.qC[3 * yY + 2] - lY[2];
        vY[yY] = YY * YY + QY * QY + HY * HY, qY[yY] = yY
      }
      qY.sort(((YY, QY) => vY[QY] - vY[YY]));
      const BY = new Float32Array(3 * bY.count),
        VY = new Float32Array(4 * bY.count);
      qY.forEach(((YY, QY) => {
        BY.set(bY.qC.subarray(3 * YY, 3 * YY + 3), 3 * QY), VY.set(bY.colours.subarray(4 * YY, 4 * YY + 4), 4 * QY)
      })), fQ(YY.translucentCells, BY, VY, bY.count), YY.needsRender = !0
    }

    function oQ(YY, QY) {
      const bY = (bY, lY, HY) => new pY.l(0 === bY ? YY[0] : QY[0], 0 === lY ? YY[1] : QY[1], 0 === HY ? YY[2] : QY[2]),
        lY = [];
      for (const HY of [0, 1])
        for (const YY of [0, 1]) lY.push([bY(0, HY, YY), bY(1, HY, YY)], [bY(HY, 0, YY), bY(HY, 1, YY)], [bY(HY, YY, 0), bY(HY, YY, 1)]);
      return lY
    }

    function FQ(YY) {
      return [Math.sin(YY.heading) * Math.cos(YY.pitch), -Math.sin(YY.pitch), Math.cos(YY.heading) * Math.cos(YY.pitch)]
    }

    function xQ(YY) {
      return [Math.cos(YY), 0, -Math.sin(YY)]
    }

    function KQ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: YQ,
        pitch: QQ
      };
      const HY = [YY.max[0] - YY.min[0], YY.max[1] - YY.min[1], YY.max[2] - YY.min[2]],
        vY = FQ(lY),
        qY = xQ(lY.heading),
        BY = PQ(vY, qY),
        VY = Math.tan(bY / 2),
        yY = VY * QY;
      let pY = 1;
      for (const ZY of [-HY[0] / 2, HY[0] / 2])
        for (const YY of [-HY[1] / 2, HY[1] / 2])
          for (const QY of [-HY[2] / 2, HY[2] / 2]) {
            const bY = [ZY, YY, QY],
              lY = mQ(bY, vY);
            pY = Math.max(pY, Math.abs(mQ(bY, qY)) / yY - lY, Math.abs(mQ(bY, BY)) / VY - lY)
          }
      return {
        position: AQ([YY.min[0] + HY[0] / 2, YY.min[1] + HY[1] / 2, YY.min[2] + HY[2] / 2], LQ(vY, -pY * bQ)),
        heading: lY.heading,
        pitch: lY.pitch
      }
    }

    function eQ(YY, QY, bY) {
      const lY = GQ(YY),
        HY = GQ(bY),
        vY = AQ(YY.position, LQ(QY, -1)),
        qY = [0, 1, 2].reduce(((YY, QY) => AQ(YY, LQ(HY[QY], mQ(vY, lY[QY])))), [0, 0, 0]);
      return {
        position: AQ(QY, qY),
        heading: bY.heading,
        pitch: bY.pitch
      }
    }

    function DQ(YY) {
      return LQ(AQ(YY.min, YY.max), .5)
    }

    function GQ(YY) {
      const QY = FQ(YY),
        bY = xQ(YY.heading);
      return [QY, bY, PQ(QY, bY)]
    }

    function AQ(YY, QY) {
      return [YY[0] + QY[0], YY[1] + QY[1], YY[2] + QY[2]]
    }

    function LQ(YY, QY) {
      return [YY[0] * QY, YY[1] * QY, YY[2] * QY]
    }

    function mQ(YY, QY) {
      return YY[0] * QY[0] + YY[1] * QY[1] + YY[2] * QY[2]
    }

    function PQ(YY, QY) {
      return [YY[1] * QY[2] - YY[2] * QY[1], YY[2] * QY[0] - YY[0] * QY[2], YY[0] * QY[1] - YY[1] * QY[0]]
    }
  },
  41752: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => pY,
      e: () => lY,
      i: () => HY,
      l: () => fY,
      m: () => ZY,
      o: () => BY,
      p: () => oY,
      t: () => FY,
      x: () => yY,
      y: () => VY
    });
    const lY = Math.PI / 2 - .001,
      HY = .0066 * Math.PI / 180,
      vY = 2 * Math.PI,
      qY = 1e-9;

    function BY(YY, QY) {
      QY.heading = YY.heading, QY.pitch = YY.pitch
    }

    function VY(YY, QY) {
      const bY = QY - YY;
      return bY - vY * Math.floor((bY + Math.PI) / vY)
    }

    function yY(YY) {
      if (!Number.isFinite(YY)) return YY;
      const QY = YY - vY * Math.floor(YY / vY);
      return QY < vY ? QY : 0
    }

    function pY(YY, QY) {
      return YY + VY(YY, QY)
    }

    function ZY(YY) {
      return Math.max(-lY, Math.min(lY, YY))
    }

    function fY(YY, QY, bY) {
      const lY = Math.cos(QY);
      return bY[0] = lY * Math.sin(YY), bY[1] = -Math.sin(QY), bY[2] = lY * Math.cos(YY), bY
    }

    function CY(YY, QY, bY, lY) {
      const HY = Math.sqrt(YY * YY + bY * bY);
      return HY < qY && Math.abs(QY) < qY || (HY >= qY && (lY.heading = Math.atan2(YY, bY)), lY.pitch = ZY(Math.atan2(-QY, HY) + 0)), lY
    }

    function oY(YY, QY) {
      return CY(YY[0], YY[1], YY[2], QY)
    }

    function FY(YY, QY, bY) {
      return CY(QY[0] - YY[0], QY[1] - YY[1], QY[2] - YY[2], bY)
    }
  },
  43068: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(4127),
      HY = bY(4133);

    function vY() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function qY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vY;
      (0, HY.q)(lY.i.PointerLock, lY.l.Releasing, 0, 0, 0), YY()
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);