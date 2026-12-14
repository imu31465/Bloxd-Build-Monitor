export const id = 306;
export const ids = [306];
export const modules = {
  41127: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => ow
    });
    NT(8803);
    var dT = NT(78),
      yT = NT(41129),
      rT = NT(41395),
      xT = NT(41528),
      YT = NT(41576),
      GT = NT(41588),
      oT = NT(41695),
      VT = NT(41699),
      hT = NT(41278),
      mT = NT(41349),
      WT = NT(41708),
      BT = NT(41720),
      FT = NT(41736);

    function RT(TT) {
      let wT = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
      const NT = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
        dT = [],
        yT = TT.width || TT.size || 1,
        rT = TT.height || TT.size || 1,
        xT = TT.depth || TT.size || 1,
        YT = TT.wrap || !1;
      let GT = void 0 === TT.topBaseAt ? 1 : TT.topBaseAt,
        oT = void 0 === TT.bottomBaseAt ? 0 : TT.bottomBaseAt;
      GT = (GT + 4) % 4, oT = (oT + 4) % 4;
      let VT = [2, 0, 3, 1][GT],
        WT = [2, 0, 1, 3][oT],
        RT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
      if (YT) {
        wT = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], RT = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
        let TT = [
            [1, 1, 1],
            [-1, 1, 1],
            [-1, 1, -1],
            [1, 1, -1]
          ],
          NT = [
            [-1, -1, 1],
            [1, -1, 1],
            [1, -1, -1],
            [-1, -1, -1]
          ];
        const dT = [17, 18, 19, 16],
          yT = [22, 23, 20, 21];
        for (; VT > 0;) TT.unshift(TT.pop()), dT.unshift(dT.pop()), VT--;
        for (; WT > 0;) NT.unshift(NT.pop()), yT.unshift(yT.pop()), WT--;
        TT = TT.flat(), NT = NT.flat(), RT = RT.concat(TT).concat(NT), wT.push(dT[0], dT[2], dT[3], dT[0], dT[1], dT[2]), wT.push(yT[0], yT[2], yT[3], yT[0], yT[1], yT[2])
      }
      const ST = [yT / 2, rT / 2, xT / 2],
        AT = RT.reduce(((TT, wT, NT) => TT.concat(wT * ST[NT % 3])), []),
        DT = 0 === TT.sideOrientation ? 0 : TT.sideOrientation || BT.c.DEFAULTSIDE,
        MT = TT.faceUV || new Array(6),
        uT = TT.faceColors,
        fT = [];
      for (let BT = 0; BT < 6; BT++) void 0 === MT[BT] && (MT[BT] = new hT.r(0, 0, 1, 1)), uT && void 0 === uT[BT] && (uT[BT] = new mT.f(1, 1, 1, 1));
      for (let hT = 0; hT < 6; hT++)
        if (dT.push(MT[hT].z, FT.c ? 1 - MT[hT].w : MT[hT].w), dT.push(MT[hT].x, FT.c ? 1 - MT[hT].w : MT[hT].w), dT.push(MT[hT].x, FT.c ? 1 - MT[hT].y : MT[hT].y), dT.push(MT[hT].z, FT.c ? 1 - MT[hT].y : MT[hT].y), uT)
          for (let TT = 0; TT < 4; TT++) fT.push(uT[hT].r, uT[hT].g, uT[hT].b, uT[hT].a);
      BT.c._ComputeSides(DT, AT, wT, NT, dT, TT.frontUVs, TT.backUVs);
      const kT = new BT.c;
      if (kT.indices = wT, kT.positions = AT, kT.normals = NT, kT.uvs = dT, uT) {
        const TT = DT === BT.c.DOUBLESIDE ? fT.concat(fT) : fT;
        kT.colors = TT
      }
      return kT
    }

    function ST(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dT = new WT.e(TT, NT);
      wT.sideOrientation = WT.e._GetDefaultSideOrientation(wT.sideOrientation), dT._originalBuilderSideOrientation = wT.sideOrientation;
      return RT(wT).applyToMesh(dT, wT.updatable), dT
    }
    let AT = !1;
    AT || (AT = !0, BT.c.CreateBox = RT, WT.e.CreateBox = function(TT, wT) {
      return ST(TT, {
        size: wT,
        sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
        updatable: arguments.length > 3 ? arguments[3] : void 0
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    });
    var DT = NT(41745),
      MT = NT(41460),
      uT = NT(41165);

    function fT(TT) {
      const wT = [],
        NT = [],
        dT = TT.lines,
        yT = TT.colors,
        rT = [];
      let xT = 0;
      for (let GT = 0; GT < dT.length; GT++) {
        const TT = dT[GT];
        for (let dT = 0; dT < TT.length; dT++) {
          const {
            x: YT,
            y: oT,
            z: VT
          } = TT[dT];
          if (NT.push(YT, oT, VT), yT) {
            const TT = yT[GT],
              {
                r: wT,
                g: NT,
                b: xT,
                a: YT
              } = TT[dT];
            rT.push(wT, NT, xT, YT)
          }
          dT > 0 && (wT.push(xT - 1), wT.push(xT)), xT++
        }
      }
      const YT = new BT.c;
      return YT.indices = wT, YT.positions = NT, yT && (YT.colors = rT), YT
    }

    function kT(TT) {
      const wT = TT.dashSize || 3,
        NT = TT.gapSize || 1,
        dT = TT.dashNb || 200,
        yT = TT.points,
        rT = [],
        xT = [],
        YT = hT.p.Zero();
      let GT, oT, VT, mT = 0,
        WT = 0;
      for (VT = 0; VT < yT.length - 1; VT++) yT[VT + 1].subtractToRef(yT[VT], YT), mT += YT.length();
      const FT = mT / dT,
        RT = wT * FT / (wT + NT);
      for (VT = 0; VT < yT.length - 1; VT++) {
        yT[VT + 1].subtractToRef(yT[VT], YT), GT = Math.floor(YT.length() / FT), YT.normalize();
        for (let TT = 0; TT < GT; TT++) oT = FT * TT, rT.push(yT[VT].x + oT * YT.x, yT[VT].y + oT * YT.y, yT[VT].z + oT * YT.z), rT.push(yT[VT].x + (oT + RT) * YT.x, yT[VT].y + (oT + RT) * YT.y, yT[VT].z + (oT + RT) * YT.z), xT.push(WT, WT + 1), WT += 2
      }
      const ST = new BT.c;
      return ST.positions = rT, ST.indices = xT, ST
    }

    function XT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dT = wT.instance,
        yT = wT.lines,
        rT = wT.colors;
      if (dT) {
        const TT = dT.getVerticesData(MT.j.PositionKind);
        let wT, NT;
        rT && (wT = dT.getVerticesData(MT.j.ColorKind));
        let xT = 0,
          YT = 0;
        for (let dT = 0; dT < yT.length; dT++) {
          const GT = yT[dT];
          for (let yT = 0; yT < GT.length; yT++) TT[xT] = GT[yT].x, TT[xT + 1] = GT[yT].y, TT[xT + 2] = GT[yT].z, rT && wT && (NT = rT[dT], wT[YT] = NT[yT].r, wT[YT + 1] = NT[yT].g, wT[YT + 2] = NT[yT].b, wT[YT + 3] = NT[yT].a, YT += 4), xT += 3
        }
        return dT.updateVerticesData(MT.j.PositionKind, TT, !1, !1), rT && wT && dT.updateVerticesData(MT.j.ColorKind, wT, !1, !1), dT.refreshBoundingInfo(), dT
      }
      const xT = !!rT,
        YT = new DT.e(TT, NT, null, void 0, void 0, xT, wT.useVertexAlpha, wT.material);
      return fT(wT).applyToMesh(YT, wT.updatable), YT
    }

    function UT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dT = wT.colors ? [wT.colors] : null;
      return XT(TT, {
        lines: [wT.points],
        updatable: wT.updatable,
        instance: wT.instance,
        colors: dT,
        useVertexAlpha: wT.useVertexAlpha,
        material: wT.material
      }, NT)
    }

    function lT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const dT = wT.points,
        yT = wT.instance,
        rT = wT.gapSize || 1,
        xT = wT.dashSize || 3;
      if (yT) {
        const TT = TT => {
          const wT = hT.p.Zero(),
            NT = TT.length / 6;
          let rT, xT, YT, GT, oT = 0,
            VT = 0;
          for (YT = 0; YT < dT.length - 1; YT++) dT[YT + 1].subtractToRef(dT[YT], wT), oT += wT.length();
          const mT = oT / NT,
            WT = yT._creationDataStorage.dashSize,
            BT = WT * mT / (WT + yT._creationDataStorage.gapSize);
          for (YT = 0; YT < dT.length - 1; YT++)
            for (dT[YT + 1].subtractToRef(dT[YT], wT), rT = Math.floor(wT.length() / mT), wT.normalize(), GT = 0; GT < rT && VT < TT.length;) xT = mT * GT, TT[VT] = dT[YT].x + xT * wT.x, TT[VT + 1] = dT[YT].y + xT * wT.y, TT[VT + 2] = dT[YT].z + xT * wT.z, TT[VT + 3] = dT[YT].x + (xT + BT) * wT.x, TT[VT + 4] = dT[YT].y + (xT + BT) * wT.y, TT[VT + 5] = dT[YT].z + (xT + BT) * wT.z, VT += 6, GT++;
          for (; VT < TT.length;) TT[VT] = dT[YT].x, TT[VT + 1] = dT[YT].y, TT[VT + 2] = dT[YT].z, VT += 3
        };
        return (wT.dashNb || wT.dashSize || wT.gapSize || wT.useVertexAlpha || wT.material) && uT.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), yT.updateMeshPositions(TT, !1), yT
      }
      const YT = new DT.e(TT, NT, null, void 0, void 0, void 0, wT.useVertexAlpha, wT.material);
      return kT(wT).applyToMesh(YT, wT.updatable), YT._creationDataStorage = new WT.k, YT._creationDataStorage.dashSize = xT, YT._creationDataStorage.gapSize = rT, YT
    }
    let bT = !1;
    bT || (bT = !0, BT.c.CreateLineSystem = fT, BT.c.CreateDashedLines = kT, WT.e.CreateLines = function(TT, wT) {
      return UT(TT, {
        points: wT,
        updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
      }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
    }, WT.e.CreateDashedLines = function(TT, wT, NT, dT, yT) {
      return lT(TT, {
        points: wT,
        dashSize: NT,
        gapSize: dT,
        dashNb: yT,
        updatable: arguments.length > 6 ? arguments[6] : void 0,
        instance: arguments.length > 7 ? arguments[7] : void 0
      }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
    });
    NT(41753);
    var gT = NT(414),
      eT = NT(884),
      LT = NT(1414),
      ET = NT(26),
      iT = NT(5331),
      cT = NT(1828),
      KT = NT(1763),
      jT = NT(8800),
      PT = NT(8806),
      qT = NT(41755),
      zT = NT(40524),
      sT = NT(1513);
    const aT = 1.2,
      pT = .2,
      nT = new Set(["Escape", "KeyG"]),
      vT = {
        ArrowLeft: -1,
        ArrowRight: 1
      },
      JT = "ArrowUp",
      OT = new Set([...Object.keys(vT), JT, "ArrowDown"]),
      CT = 32,
      ZT = 1,
      IT = 10,
      tT = "F4",
      QT = "Period",
      HT = Math.PI / 2 - .001,
      Tw = Math.PI / 6,
      ww = Math.PI / 6,
      Nw = 1.08,
      dw = [{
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
      yw = 24,
      rw = 7,
      xw = 4,
      Yw = .01,
      Gw = 4;

    function ow(TT) {
      let {
        heatmap: wT,
        scale: NT,
        fullyOpaqueFrom: hT,
        bounds: mT,
        fitBounds: WT,
        schematic: BT,
        controls: FT,
        onStepTime: RT,
        onShowAllTime: AT,
        onTogglePlaying: DT,
        getReadout: MT = null
      } = TT;
      const {
        t: uT
      } = (0, LT.G)(), {
        clientEscMenuOptions: fT
      } = (0, ET.i)(["clientEscMenuOptions"]), kT = (0, dT.useRef)(null), UT = (0, dT.useRef)(null), lT = (0, dT.useRef)(null), bT = (0, iT.d)(kT), [ZT, Tw] = (0, dT.useState)(!1), [ww, Nw] = (0, dT.useState)(!1), [dw, yw] = (0, dT.useState)(!0), rw = (0, dT.useRef)(!1), [xw, Gw] = (0, dT.useState)(!1), ow = ww || !dw && xw, [Mw, kw] = (0, dT.useState)(!1), [Xw, Uw] = (0, dT.useState)(!0), [lw, bw] = (0, dT.useState)(null), gw = mT.min, [ew, Lw] = (0, dT.useState)(gw);
      ew[0] === gw[0] && ew[1] === gw[1] && ew[2] === gw[2] || (Lw(gw), null !== lw && bw({
        ...lw,
        position: uw(lw.position, uw(ew, fw(gw, -1)))
      }));
      const Ew = (0, dT.useMemo)((() => function(TT) {
          return [TT.max[0] - TT.min[0] + 1, TT.max[1] - TT.min[1] + 1, TT.max[2] - TT.min[2] + 1]
        }(mT)), [mT]),
        iw = (0, dT.useMemo)((() => function(TT, wT) {
          const NT = [],
            dT = [];
          for (const [yT, rT] of Object.entries(TT.frequencies)) {
            const TT = Number(yT);
            for (const [yT, xT] of Object.entries(rT)) {
              const rT = Number(yT);
              for (const [yT, YT] of Object.entries(xT)) YT <= 0 || (NT.push(TT - wT[0], rT - wT[1], Number(yT) - wT[2]), dT.push(YT))
            }
          }
          return {
            positions: Int32Array.from(NT),
            values: Float64Array.from(dT),
            count: dT.length
          }
        }(wT, gw)), [wT, gw]),
        Kw = aT * fT.cameraFOV / 100,
        jw = bT.height > 0 ? bT.width / bT.height : 1,
        Pw = (0, dT.useMemo)((() => function(TT, wT) {
          return {
            min: [TT.min[0] - wT[0], TT.min[1] - wT[1], TT.min[2] - wT[2]],
            max: [TT.max[0] - wT[0] + 1, TT.max[1] - wT[1] + 1, TT.max[2] - wT[2] + 1]
          }
        }(WT, gw)), [WT, gw]),
        qw = Sw(Pw, jw, Kw),
        zw = null !== lw && void 0 !== lw ? lw : qw,
        sw = (0, dT.useRef)({
          fittedView: qw,
          fieldOfView: Kw,
          mouseSensitivity: fT.mouseSensitivity,
          canLock: dw
        });
      sw.current = {
        fittedView: qw,
        fieldOfView: Kw,
        mouseSensitivity: fT.mouseSensitivity,
        canLock: dw
      };
      const aw = (0, dT.useMemo)((() => {
          if (!ow) return null;
          const TT = (TT, NT, dT) => {
              var yT, rT, xT;
              return null !== (yT = null === (rT = wT.frequencies[TT + gw[0]]) || void 0 === rT || null === (xT = rT[NT + gw[1]]) || void 0 === xT ? void 0 : xT[dT + gw[2]]) && void 0 !== yT ? yT : 0
            },
            dT = function(TT, wT, NT, dT) {
              let yT = 0,
                rT = 1 / 0;
              for (const hT of [0, 1, 2]) {
                if (0 === wT[hT]) {
                  if (TT[hT] < 0 || TT[hT] > NT[hT]) return null;
                  continue
                }
                const dT = (0 - TT[hT]) / wT[hT],
                  xT = (NT[hT] - TT[hT]) / wT[hT];
                yT = Math.max(yT, Math.min(dT, xT)), rT = Math.min(rT, Math.max(dT, xT))
              }
              if (yT > rT) return null;
              const xT = [0, 1, 2].map((dT => Math.min(NT[dT] - 1, Math.max(0, Math.floor(TT[dT] + wT[dT] * yT))))),
                YT = [0, 1, 2].map((TT => Math.sign(wT[TT]))),
                GT = [0, 1, 2].map((NT => {
                  if (0 === YT[NT]) return 1 / 0;
                  return ((YT[NT] > 0 ? xT[NT] + 1 : xT[NT]) - TT[NT]) / wT[NT]
                })),
                oT = [0, 1, 2].map((TT => 0 === YT[TT] ? 1 / 0 : Math.abs(1 / wT[TT])));
              let VT = null;
              for (;;) {
                const TT = dT(xT[0], xT[1], xT[2]);
                if (TT >= 1) return xT;
                TT > 0 && (VT = [xT[0], xT[1], xT[2]]);
                const wT = GT[0] < GT[1] ? GT[0] < GT[2] ? 0 : 2 : GT[1] < GT[2] ? 1 : 2;
                if (GT[wT] > rT) return VT;
                if (xT[wT] += YT[wT], GT[wT] += oT[wT], xT[wT] < 0 || xT[wT] >= NT[wT]) return VT
              }
            }(zw.position, Fw(zw), Ew, ((wT, dT, yT) => (0, jT.A)(TT(wT, dT, yT), NT, hT)));
          return null === dT ? null : {
            x: dT[0] + gw[0],
            y: dT[1] + gw[1],
            z: dT[2] + gw[2],
            value: TT(dT[0], dT[1], dT[2])
          }
        }), [ow, wT, gw, zw, Ew, NT, hT]),
        {
          keyHandlers: pw
        } = (0, PT.f)({
          isEnabled: ow,
          claimedKeyCodes: OT,
          EB: TT => {
            bw((wT => function(TT, wT) {
              const NT = [Math.sin(TT.heading), 0, Math.cos(TT.heading)],
                dT = uw(uw(fw(NT, wT.forward), fw(Rw(TT.heading), wT.right)), [0, wT.up, 0]);
              return {
                ...TT,
                position: uw(TT.position, dT)
              }
            }(null !== wT && void 0 !== wT ? wT : sw.current.fittedView, TT)))
          },
          onZoomChange: kw
        });
      (0, dT.useEffect)((() => {
        const TT = UT.current;
        if (!TT) return;
        let wT;
        try {
          wT = function(TT, wT) {
            const NT = new yT.d(TT, !0, {
                stencil: !1
              }, !0),
              dT = new rT.b(NT),
              [hT, mT, WT] = jT.S;
            dT.clearColor = new oT.h(hT / 255, mT / 255, WT / 255, 1);
            const BT = new xT.e("Heatmap3DCamera", VT.m.Zero(), dT);
            BT.fov = wT, BT.minZ = .05;
            const FT = new YT.c("Heatmap3DLight", new VT.m(.4, 1, -.6), dT);
            FT.diffuse = oT.e.White(), FT.groundColor = oT.e.Black(), FT.specular = oT.e.Black();
            const RT = new GT.d("Heatmap3DCellMaterial", dT);
            RT.diffuseColor = new oT.e(.4, .4, .4), RT.emissiveColor = new oT.e(.62, .62, .62), RT.specularColor = oT.e.Black();
            const AT = ST("Heatmap3DCells", {
              size: 1
            }, dT);
            AT.material = RT, AT.WH = !1, AT.RH = !0, AT.isVisible = !1;
            const DT = ST("Heatmap3DTranslucentCells", {
              size: 1
            }, dT);
            DT.material = RT, DT.hasVertexAlpha = !0, DT.WH = !1, DT.RH = !0, DT.isVisible = !1;
            const MT = new GT.d("Heatmap3DSchematicMaterial", dT);
            MT.diffuseColor = new oT.e(.6, .6, .6), MT.emissiveColor = new oT.e(.4, .4, .4), MT.specularColor = oT.e.Black();
            const uT = ST("Heatmap3DSchematicBlocks", {
              size: 1
            }, dT);
            uT.material = MT, uT.WH = !1, uT.RH = !0, uT.isVisible = !1;
            const fT = XT("Heatmap3DTarget", {
              lines: Bw([-.52, -.52, -.52], [.52, .52, .52])
            }, dT);
            return fT.color = new oT.e(.06, .14, .23), fT.renderingGroupId = 1, fT.WH = !1, fT.isVisible = !1, {
              engine: NT,
              AN: dT,
              camera: BT,
              cells: AT,
              translucentCells: DT,
              translucent: {
                gW: new Float32Array(0),
                colours: new Float32Array(0),
                count: 0
              },
              translucentSortedFrom: null,
              schematicBlocks: uT,
              targetOutline: fT,
              chunkGrid: null,
              chunkGridCentre: null,
              chunkGridOrigin: null,
              targetFieldOfView: wT,
              needsRender: !0
            }
          }(TT, sw.current.fieldOfView)
        } catch (NT) {
          return console.error("Failed to start the 3D heatmap", NT), void Tw(!0)
        }
        return lT.current = wT, wT.engine.runRenderLoop((() => {
          const TT = wT.camera;
          TT.fov !== wT.targetFieldOfView && (TT.fov += (wT.targetFieldOfView - TT.fov) * (TT.fov > wT.targetFieldOfView ? .3 : .2), Math.abs(wT.targetFieldOfView - TT.fov) < 5e-4 && (TT.fov = wT.targetFieldOfView), wT.needsRender = !0), wT.needsRender && (wT.AN.render(), wT.needsRender = !wT.AN.isReady() || !wT.engine.areAllEffectsReady())
        })), () => {
          lT.current = null, wT.engine.dispose()
        }
      }), []), (0, dT.useEffect)((() => {
        const TT = UT.current;
        if (!TT) return;
        const wT = () => {
            rw.current = !1, Nw(document.pointerLockElement === TT)
          },
          NT = () => {
            rw.current && (rw.current = !1, yw(!1))
          },
          dT = wT => {
            const NT = !sw.current.canLock && document.activeElement === TT && 0 !== (1 & wT.buttons);
            if (document.pointerLockElement !== TT && !NT) return;
            const dT = sw.current.mouseSensitivity * zT.g;
            bw((TT => function(TT, wT, NT) {
              const dT = 2 * Math.PI;
              return {
                ...TT,
                heading: ((TT.heading + wT) % dT + dT) % dT,
                pitch: Math.max(-HT, Math.min(HT, TT.pitch + NT))
              }
            }(null !== TT && void 0 !== TT ? TT : sw.current.fittedView, wT.movementX * dT, wT.movementY * dT)))
          };
        return document.addEventListener("pointerlockchange", wT), document.addEventListener("pointerlockerror", NT), document.addEventListener("pointermove", dT), () => {
          document.removeEventListener("pointerlockchange", wT), document.removeEventListener("pointerlockerror", NT), document.removeEventListener("pointermove", dT), document.pointerLockElement === TT && (0, qT.e)()
        }
      }), []), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && 0 !== bT.width && 0 !== bT.height && (TT.engine.resize(), TT.needsRender = !0)
      }), [bT.width, bT.height]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && (TT.targetFieldOfView = Kw * (Mw ? pT : 1))
      }), [Kw, Mw]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && function(TT, wT, NT, dT) {
          const yT = [],
            rT = [],
            xT = [],
            YT = [];
          for (let GT = 0; GT < wT.count; GT++) {
            const TT = wT.values[GT],
              oT = (0, jT.A)(TT, NT, dT);
            if (oT <= 0) continue;
            const [VT, hT, mT] = (0, jT.s)((0, jT.N)(TT, NT)), WT = oT >= 1;
            (WT ? yT : xT).push(wT.positions[3 * GT] + .5, wT.positions[3 * GT + 1] + .5, wT.positions[3 * GT + 2] + .5), (WT ? rT : YT).push(VT / 255, hT / 255, mT / 255, oT)
          }
          mw(TT.cells, Float32Array.from(yT), Float32Array.from(rT), rT.length / 4), TT.translucent = {
            gW: Float32Array.from(xT),
            colours: Float32Array.from(YT),
            count: YT.length / 4
          }, TT.translucentSortedFrom = null, Ww(TT), TT.needsRender = !0
        }(TT, iw, NT, hT)
      }), [iw, NT, hT]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && function(TT, wT) {
          TT.chunkGridOrigin = wT, TT.chunkGridCentre = null, hw(TT)
        }(TT, mT.min)
      }), [mT]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && function(TT, wT, NT) {
          const dT = [],
            yT = [];
          if (null !== wT) {
            const {
              positions: TT,
              colours: rT,
              count: xT
            } = wT.surface;
            for (let wT = 0; wT < xT; wT++) {
              const xT = [TT[3 * wT], TT[3 * wT + 1], TT[3 * wT + 2]];
              [0, 1, 2].every((TT => xT[TT] >= NT.min[TT] - CT && xT[TT] <= NT.max[TT] + CT)) && (dT.push(xT[0] - NT.min[0] + .5, xT[1] - NT.min[1] + .5, xT[2] - NT.min[2] + .5), yT.push(rT[3 * wT] / 255, rT[3 * wT + 1] / 255, rT[3 * wT + 2] / 255, 1))
            }
          }
          mw(TT.schematicBlocks, Float32Array.from(dT), Float32Array.from(yT), yT.length / 4), TT.needsRender = !0
        }(TT, BT, mT)
      }), [BT, mT]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && null !== TT.chunkGrid && (TT.chunkGrid.isVisible = Xw, TT.needsRender = !0)
      }), [Xw, mT]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && function(TT, wT, NT) {
          const {
            camera: dT
          } = TT;
          dT.position.set(wT.position[0], wT.position[1], wT.position[2]), dT.rotation.set(wT.pitch, wT.heading, 0);
          const yT = (IT + 1) * eT.e.ph * Math.sqrt(3);
          dT.maxZ = Math.max(yT, Math.hypot(...uw(wT.position, fw(Dw({
            min: [0, 0, 0],
            max: NT
          }), -1))) + 2 * Math.hypot(...NT)), hw(TT), Ww(TT), TT.needsRender = !0
        }(TT, zw, Ew)
      }), [zw, Ew]), (0, dT.useEffect)((() => {
        const TT = lT.current;
        null !== TT && (TT.targetOutline.isVisible = null !== aw, null !== aw && TT.targetOutline.position.set(aw.x - gw[0] + .5, aw.y - gw[1] + .5, aw.z - gw[2] + .5), TT.needsRender = !0)
      }), [aw, gw]);
      return (0, sT.jsxs)("div", {
        className: "StudioHeatmapMap StudioHeatmap3D",
        ref: kT,
        children: [(0, sT.jsx)("canvas", {
          className: "StudioHeatmapMapCanvas",
          ref: UT,
          style: {
            width: `${bT.width}px`,
            height: `${bT.height}px`
          },
          tabIndex: 0,
          "aria-label": uT("3D heatmap"),
          onClick: () => {
            const TT = UT.current;
            if (null === TT) return;
            if (TT.focus({
                preventScroll: !0
              }), ww || !dw) return;
            const wT = TT.requestPointerLock();
            wT instanceof Promise ? wT.catch((TT => {
              TT instanceof DOMException && ("WrongDocumentError" === TT.name || "NotSupportedError" === TT.name) && yw(!1)
            })) : rw.current = !0
          },
          ...pw,
          onKeyDown: TT => {
            if (ow && nT.has(TT.code)) return TT.preventDefault(), void(() => {
              const TT = UT.current;
              null !== TT && document.pointerLockElement === TT ? (0, qT.e)() : null === TT || void 0 === TT || TT.blur()
            })();
            const wT = vT[TT.code];
            return ow && void 0 !== wT ? (TT.preventDefault(), void RT(wT)) : ow && (0, PT.e)("replayPlayPause", TT.code) && !(0, PT.e)("Zoom", TT.code) ? (TT.preventDefault(), void(TT.repeat || DT())) : ow && TT.code === JT ? (TT.preventDefault(), void AT()) : ow && TT.code === QT ? (TT.preventDefault(), void bw(null)) : ow && TT.code === tT ? (TT.preventDefault(), void Uw((TT => !TT))) : void pw.onKeyDown(TT)
          },
          onFocus: () => {
            Gw(!0)
          },
          onBlur: () => {
            Gw(!1), pw.onBlur()
          }
        }), ZT && (0, sT.jsx)("div", {
          className: "StudioHeatmap3DUnavailable SmallTextLight",
          children: uT("3D view isn't available in this browser.")
        }), ow && (0, sT.jsx)("div", {
          className: "StudioHeatmap3DCrosshair"
        }), (0, sT.jsx)("div", {
          className: "StudioHeatmap3DCoordinates SmallTextLight",
          children: zw.position.map(((TT, wT) => (TT + gw[wT]).toFixed(2))).join(" ")
        }), Xw && (0, sT.jsx)(Vw, {
          heading: zw.heading,
          pitch: zw.pitch,
          onViewFrom: TT => {
            const wT = fw(TT, -1),
              NT = 0 === wT[1] ? {
                heading: Math.atan2(wT[0], wT[2]),
                pitch: 0
              } : {
                heading: zw.heading,
                pitch: wT[1] < 0 ? HT : -HT
              };
            bw(Sw(Pw, jw, Kw, NT))
          },
          onTurn: (TT, wT) => {
            bw((NT => function(TT, wT, NT, dT) {
              return Aw(TT, wT, {
                heading: TT.heading + NT * Yw,
                pitch: Math.max(-HT, Math.min(HT, TT.pitch + dT * Yw))
              })
            }(null !== NT && void 0 !== NT ? NT : sw.current.fittedView, Dw(Pw), TT, wT)))
          },
          onFlip: () => {
            bw((TT => function(TT, wT) {
              return Aw(TT, wT, {
                heading: TT.heading + Math.PI,
                pitch: -TT.pitch
              })
            }(null !== TT && void 0 !== TT ? TT : sw.current.fittedView, Dw(Pw))))
          }
        }), null !== aw && (0, sT.jsx)("div", {
          className: "StudioHeatmapMapReadout SmallTextLight",
          children: null === MT ? uT("studio:heatmapBlockReadout", {
            x: aw.x,
            y: aw.y,
            z: aw.z,
            count: (0, gT.G)(aw.value)
          }) : MT(aw.x, aw.y, aw.z, aw.value)
        }), (0, sT.jsxs)("div", {
          className: "StudioHeatmapMapControls",
          children: [FT, (0, sT.jsx)(cT.W, {
            active: null === lw,
            onClick: () => {
              bw(null)
            },
            children: (0, sT.jsx)(KT.d, {
              name: "eye"
            })
          })]
        })]
      })
    }

    function Vw(TT) {
      let {
        heading: wT,
        pitch: NT,
        onViewFrom: yT,
        onTurn: rT,
        onFlip: xT
      } = TT;
      const {
        t: YT
      } = (0, LT.G)(), GT = (0, dT.useRef)(null), oT = Fw({
        heading: wT,
        pitch: NT
      }), VT = Rw(wT), hT = Xw(oT, VT), mT = yw + rw + 2, WT = dw.flatMap((TT => [1, -1].map((wT => {
        const NT = fw(TT.direction, wT);
        return {
          ...TT,
          sign: wT,
          direction: NT,
          endX: mT + kw(NT, VT) * yw,
          endY: mT - kw(NT, hT) * yw,
          depth: kw(NT, oT)
        }
      })))).sort(((TT, wT) => wT.depth - TT.depth));
      return (0, sT.jsxs)("svg", {
        className: "StudioHeatmap3DGizmo",
        width: 2 * mT,
        height: 2 * mT,
        "aria-hidden": !0,
        onPointerDown: TT => {
          var wT, NT;
          TT.currentTarget.setPointerCapture(TT.pointerId);
          const dT = TT.target,
            yT = dT.getAttribute("data-end");
          GT.current = {
            pointerId: TT.pointerId,
            x: TT.clientX,
            y: TT.clientY,
            travel: 0,
            side: null === yT ? null : null !== (wT = null === (NT = WT[Number(yT)]) || void 0 === NT ? void 0 : NT.direction) && void 0 !== wT ? wT : null,
            isOnMiddle: dT.hasAttribute("data-middle")
          }
        },
        onPointerMove: TT => {
          const wT = GT.current;
          if (null === wT || wT.pointerId !== TT.pointerId) return;
          const NT = TT.clientX - wT.x,
            dT = TT.clientY - wT.y;
          wT.x = TT.clientX, wT.y = TT.clientY, wT.travel += Math.abs(NT) + Math.abs(dT), wT.travel >= Gw && rT(NT, dT)
        },
        onPointerUp: TT => {
          const wT = GT.current;
          GT.current = null, null === wT || wT.pointerId !== TT.pointerId || wT.travel >= Gw || (null !== wT.side ? yT(wT.side) : wT.isOnMiddle && xT())
        },
        onPointerCancel: () => {
          GT.current = null
        },
        children: [WT.map(((TT, wT) => {
          const NT = TT.sign > 0;
          return (0, sT.jsxs)("g", {
            children: [(0, sT.jsx)("line", {
              x1: mT,
              y1: mT,
              x2: TT.endX,
              y2: TT.endY,
              stroke: TT.colour,
              strokeOpacity: NT ? 1 : .5,
              strokeWidth: 2,
              strokeLinecap: "round"
            }), (0, sT.jsx)("circle", {
              className: "StudioHeatmap3DGizmoEnd",
              "data-end": wT,
              cx: TT.endX,
              cy: TT.endY,
              r: NT ? rw : rw - 1,
              fill: TT.colour,
              fillOpacity: NT ? 1 : .3,
              stroke: TT.colour,
              strokeWidth: NT ? 0 : 1.5,
              children: (0, sT.jsx)("title", {
                children: `${YT("View from")} ${NT?"+":"\u2212"}${TT.name}`
              })
            }), NT && (0, sT.jsx)("text", {
              pointerEvents: "none",
              x: TT.endX,
              y: TT.endY,
              fill: "#151515",
              fontSize: 9,
              fontWeight: "bold",
              textAnchor: "middle",
              dominantBaseline: "central",
              children: TT.name
            })]
          }, `${NT?"+":"-"}${TT.name}`)
        })), (0, sT.jsx)("circle", {
          className: "StudioHeatmap3DGizmoEnd",
          "data-middle": !0,
          cx: mT,
          cy: mT,
          r: xw,
          fill: "#d0d0d0",
          fillOpacity: .85,
          children: (0, sT.jsx)("title", {
            children: YT("View from the opposite side")
          })
        })]
      })
    }

    function hw(TT) {
      var wT, NT, dT;
      const {
        chunkGridOrigin: yT,
        camera: rT
      } = TT;
      if (null === yT) return;
      const xT = [rT.position.x, rT.position.y, rT.position.z],
        YT = [0, 2].map((TT => Math.floor((xT[TT] + yT[TT]) / eT.e.ph))),
        GT = TT.chunkGridCentre;
      if (null !== GT && GT.every(((TT, wT) => TT === YT[wT]))) return;
      const hT = null === (wT = null === (NT = TT.chunkGrid) || void 0 === NT ? void 0 : NT.isVisible) || void 0 === wT || wT;
      null === (dT = TT.chunkGrid) || void 0 === dT || dT.dispose();
      const [mT, WT] = [0, 2].map(((TT, wT) => {
        const NT = [];
        for (let dT = YT[wT] - IT; dT <= YT[wT] + IT + 1; dT++) NT.push(dT * eT.e.ph - yT[TT]);
        return NT
      })), BT = -yT[1], FT = [];
      for (const oT of WT) FT.push([new VT.m(mT[0], BT, oT), new VT.m(mT[mT.length - 1], BT, oT)]);
      for (const oT of mT) FT.push([new VT.m(oT, BT, WT[0]), new VT.m(oT, BT, WT[WT.length - 1])]);
      const RT = XT("Heatmap3DChunkGrid", {
        lines: FT
      }, TT.AN);
      RT.color = new oT.e(.45, .6, .78), RT.WH = !1, RT.isVisible = hT, TT.chunkGrid = RT, TT.chunkGridCentre = YT, TT.needsRender = !0
    }

    function mw(TT, wT, NT, dT) {
      TT.DH("matrix", function(TT, wT) {
        const NT = new Float32Array(16 * wT);
        for (let dT = 0; dT < wT; dT++) {
          const wT = 16 * dT;
          NT[wT] = 1, NT[wT + 5] = 1, NT[wT + 10] = 1, NT[wT + 12] = TT[3 * dT], NT[wT + 13] = TT[3 * dT + 1], NT[wT + 14] = TT[3 * dT + 2], NT[wT + 15] = 1
        }
        return NT
      }(wT, dT), 16, !0), TT.DH("color", NT, 4, !0), TT.isVisible = dT > 0
    }

    function Ww(TT) {
      const {
        camera: wT,
        translucent: NT
      } = TT, dT = [wT.position.x, wT.position.y, wT.position.z], yT = TT.translucentSortedFrom;
      if (null !== yT && Math.hypot(dT[0] - yT[0], dT[1] - yT[1], dT[2] - yT[2]) < ZT) return;
      TT.translucentSortedFrom = dT;
      const rT = new Float64Array(NT.count),
        xT = new Uint32Array(NT.count);
      for (let oT = 0; oT < NT.count; oT++) {
        const TT = NT.gW[3 * oT] - dT[0],
          wT = NT.gW[3 * oT + 1] - dT[1],
          yT = NT.gW[3 * oT + 2] - dT[2];
        rT[oT] = TT * TT + wT * wT + yT * yT, xT[oT] = oT
      }
      xT.sort(((TT, wT) => rT[wT] - rT[TT]));
      const YT = new Float32Array(3 * NT.count),
        GT = new Float32Array(4 * NT.count);
      xT.forEach(((TT, wT) => {
        YT.set(NT.gW.subarray(3 * TT, 3 * TT + 3), 3 * wT), GT.set(NT.colours.subarray(4 * TT, 4 * TT + 4), 4 * wT)
      })), mw(TT.translucentCells, YT, GT, NT.count), TT.needsRender = !0
    }

    function Bw(TT, wT) {
      const NT = (NT, dT, yT) => new VT.m(0 === NT ? TT[0] : wT[0], 0 === dT ? TT[1] : wT[1], 0 === yT ? TT[2] : wT[2]),
        dT = [];
      for (const yT of [0, 1])
        for (const TT of [0, 1]) dT.push([NT(0, yT, TT), NT(1, yT, TT)], [NT(yT, 0, TT), NT(yT, 1, TT)], [NT(yT, TT, 0), NT(yT, TT, 1)]);
      return dT
    }

    function Fw(TT) {
      return [Math.sin(TT.heading) * Math.cos(TT.pitch), -Math.sin(TT.pitch), Math.cos(TT.heading) * Math.cos(TT.pitch)]
    }

    function Rw(TT) {
      return [Math.cos(TT), 0, -Math.sin(TT)]
    }

    function Sw(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        heading: Tw,
        pitch: ww
      };
      const yT = [TT.max[0] - TT.min[0], TT.max[1] - TT.min[1], TT.max[2] - TT.min[2]],
        rT = Fw(dT),
        xT = Rw(dT.heading),
        YT = Xw(rT, xT),
        GT = Math.tan(NT / 2),
        oT = GT * wT;
      let VT = 1;
      for (const hT of [-yT[0] / 2, yT[0] / 2])
        for (const TT of [-yT[1] / 2, yT[1] / 2])
          for (const wT of [-yT[2] / 2, yT[2] / 2]) {
            const NT = [hT, TT, wT],
              dT = kw(NT, rT);
            VT = Math.max(VT, Math.abs(kw(NT, xT)) / oT - dT, Math.abs(kw(NT, YT)) / GT - dT)
          }
      return {
        position: uw([TT.min[0] + yT[0] / 2, TT.min[1] + yT[1] / 2, TT.min[2] + yT[2] / 2], fw(rT, -VT * Nw)),
        heading: dT.heading,
        pitch: dT.pitch
      }
    }

    function Aw(TT, wT, NT) {
      const dT = Mw(TT),
        yT = Mw(NT),
        rT = uw(TT.position, fw(wT, -1)),
        xT = [0, 1, 2].reduce(((TT, wT) => uw(TT, fw(yT[wT], kw(rT, dT[wT])))), [0, 0, 0]);
      return {
        position: uw(wT, xT),
        heading: NT.heading,
        pitch: NT.pitch
      }
    }

    function Dw(TT) {
      return fw(uw(TT.min, TT.max), .5)
    }

    function Mw(TT) {
      const wT = Fw(TT),
        NT = Rw(TT.heading);
      return [wT, NT, Xw(wT, NT)]
    }

    function uw(TT, wT) {
      return [TT[0] + wT[0], TT[1] + wT[1], TT[2] + wT[2]]
    }

    function fw(TT, wT) {
      return [TT[0] * wT, TT[1] * wT, TT[2] * wT]
    }

    function kw(TT, wT) {
      return TT[0] * wT[0] + TT[1] * wT[1] + TT[2] * wT[2]
    }

    function Xw(TT, wT) {
      return [TT[1] * wT[2] - TT[2] * wT[1], TT[2] * wT[0] - TT[0] * wT[2], TT[0] * wT[1] - TT[1] * wT[0]]
    }
  },
  40524: (TT, wT, NT) => {
    NT.d(wT, {
      C: () => GT,
      D: () => VT,
      d: () => dT,
      g: () => yT,
      j: () => mT,
      n: () => hT,
      r: () => YT,
      u: () => BT,
      x: () => FT,
      y: () => oT
    });
    const dT = Math.PI / 2 - .001,
      yT = .0066 * Math.PI / 180,
      rT = 2 * Math.PI,
      xT = 1e-9;

    function YT(TT, wT) {
      wT.heading = TT.heading, wT.pitch = TT.pitch
    }

    function GT(TT, wT) {
      const NT = wT - TT;
      return NT - rT * Math.floor((NT + Math.PI) / rT)
    }

    function oT(TT) {
      if (!Number.isFinite(TT)) return TT;
      const wT = TT - rT * Math.floor(TT / rT);
      return wT < rT ? wT : 0
    }

    function VT(TT, wT) {
      return TT + GT(TT, wT)
    }

    function hT(TT) {
      return Math.max(-dT, Math.min(dT, TT))
    }

    function mT(TT, wT, NT) {
      const dT = Math.cos(wT);
      return NT[0] = dT * Math.sin(TT), NT[1] = -Math.sin(wT), NT[2] = dT * Math.cos(TT), NT
    }

    function WT(TT, wT, NT, dT) {
      const yT = Math.sqrt(TT * TT + NT * NT);
      return yT < xT && Math.abs(wT) < xT || (yT >= xT && (dT.heading = Math.atan2(TT, NT)), dT.pitch = hT(Math.atan2(-wT, yT) + 0)), dT
    }

    function BT(TT, wT) {
      return WT(TT[0], TT[1], TT[2], wT)
    }

    function FT(TT, wT, NT) {
      return WT(wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2], NT)
    }
  },
  41755: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT
    });
    var dT = NT(4046),
      yT = NT(4050);

    function rT() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function xT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
      (0, yT.u)(dT.f.PointerLock, dT.h.Releasing, 0, 0, 0), TT()
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);