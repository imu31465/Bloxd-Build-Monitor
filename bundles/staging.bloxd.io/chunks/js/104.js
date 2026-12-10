export const id = 104;
export const ids = [104];
export const modules = {
  7103: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      e: () => HN,
      i: () => dN,
      m: () => uN,
      p: () => LN,
      s: () => BN
    });
    var tN = eN(1650),
      ON = eN(7106);
    const VN = "skyblock_hub";

    function uN() {
      var NN;
      const nN = (0, tN.b)();
      return nN.gameNameWithVariation !== VN || null === nN.websocketUrl ? null : `${nN.websocketUrl} ${null!==(NN=nN.lobbyName)&&void 0!==NN?NN:""}`
    }
    const KN = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      HN = "other",
      FN = new Map;
    let fN = null,
      rN = new Map;

    function dN() {
      FN.clear(), fN = null
    }

    function LN(NN, nN, eN, tN) {
      var VN, dN;
      const LN = uN();
      if (null === LN) return;
      LN !== fN && (FN.clear(), fN = LN);
      const BN = (0, ON.n)(NN, {}),
        jN = "string" === typeof BN.opts ? BN.opts : null,
        TN = "string" === typeof BN.top ? BN.top : null,
        hN = JSON.stringify(null !== (VN = BN.around) && void 0 !== VN ? VN : null),
        RN = function(NN) {
          var nN;
          const eN = null === (nN = (0, ON.n)(NN, null)) || void 0 === nN ? void 0 : nN.leaderboard;
          return "string" === typeof eN ? eN : ""
        }(jN),
        XN = null !== (dN = KN.get(RN)) && void 0 !== dN ? dN : HN;
      let YN = rN.get(XN);
      void 0 === YN && (YN = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, rN.set(XN, YN)), YN.rasters++, YN.pixels += nN * eN, YN.ms += tN;
      const gN = FN.get(RN);
      void 0 === gN ? YN.first++ : gN.text === NN ? YN.same++ : gN.top !== TN ? YN.top++ : gN.around !== hN ? YN.around++ : YN.opts++, FN.set(RN, {
        text: NN,
        top: TN,
        around: hN
      })
    }

    function BN() {
      const NN = rN;
      return rN = new Map, NN
    }
  },
  39770: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39772: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => lN,
      g: () => yN,
      j: () => DN
    });
    var tN = eN(39877),
      ON = eN(7103),
      VN = eN(2892),
      uN = eN(39777),
      KN = eN(39786),
      HN = eN(39788);

    function FN(NN, nN, eN) {
      const tN = "object" === typeof NN && null !== NN ? NN : {},
        ON = function(NN, nN, eN) {
          if (!Array.isArray(NN) || 0 === NN.length) return [];
          const tN = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const VN of (0, HN.h)(NN, HN.c.DEFAULT_FONT_SIZE, eN)) {
            if ("text" !== VN.kind) {
              tN[tN.length - 1].items.push({
                content: VN,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === VN.text.length) continue;
            const NN = tN[tN.length - 1].items.reduce(((NN, nN) => NN + ("text" === nN.content.kind ? (0, KN.c)(nN.content.text) : nN.chars)), 0);
            (0, KN.g)(VN.text, NN).forEach(((NN, nN) => {
              nN > 0 && tN.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), NN.length > 0 && tN[tN.length - 1].items.push({
                content: {
                  ...VN,
                  text: NN
                },
                chars: NN.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let ON = HN.c.VERTICAL_PADDING / 2;
          for (const VN of tN) {
            if (0 === VN.items.length) continue;
            const {
              width: NN,
              height: tN,
              sizes: uN
            } = (0, HN.f)(VN.items.map((NN => NN.content)), nN, eN);
            VN.items.forEach(((NN, nN) => {
              NN.size = uN[nN]
            })), VN.width = NN, VN.height = tN, VN.y = ON, ON += tN + HN.c.LINE_SPACING
          }
          return tN
        }(tN.content, nN, eN);
      let VN = 0,
        uN = HN.c.VERTICAL_PADDING,
        FN = 0;
      for (const KN of ON) {
        VN = Math.max(VN, KN.width + 2 * HN.c.HORIZONTAL_PADDING), uN += KN.height + HN.c.LINE_SPACING;
        for (const NN of KN.items) FN += NN.chars
      }
      const fN = "string" === typeof tN.backgroundColor ? tN.backgroundColor : "#22283b";
      return {
        width: VN,
        height: uN,
        chars: FN,
        draw: (NN, nN) => {
          const tN = [];
          if (NN.fillStyle = fN, NN.fillRect(0, 0, VN, uN), null === nN)
            for (const VN of ON) VN.items.length > 0 && (0, HN.p)(VN.items.map((NN => NN.content)), 0, VN.y, VN.height, NN, eN, tN);
          else {
            let VN = 0;
            for (const uN of ON)
              for (const ON of uN.items) {
                if (VN >= nN) break;
                const KN = "text" === ON.content.kind ? {
                  ...ON.content,
                  text: ON.content.text.substring(0, nN - VN)
                } : ON.content;
                (0, HN.m)(KN, ON.size.x, uN.y, uN.height, NN, eN, tN, ON.size.width), VN += ON.chars
              }
          }(0, HN.j)(tN, NN)
        }
      }
    }
    var fN = eN(39799),
      rN = eN(39868);
    const dN = 256,
      LN = 1024,
      BN = {
        width: 1,
        height: 7 / 8
      };
    var jN = eN(7106);
    const TN = {
      leaderboard: ""
    };
    var hN = eN(39880),
      RN = eN(39770);
    const XN = 2048,
      YN = 256,
      gN = 10,
      JN = 4,
      iN = 65536,
      wN = new TextDecoder;
    let ZN = hN.r,
      bN = -1;
    const GN = new Map,
      sN = new Map;
    let cN = 0;
    const oN = new TextEncoder;

    function yN(NN, nN) {
      const eN = oN.encode(JSON.stringify(nN)),
        tN = new Uint8Array(eN.length + 1);
      return tN[0] = NN, tN.set(eN, 1), tN
    }
    const CN = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Uu: null,
        hideNameSeed: null
      },
      MN = [yN(RN.b.Nametag, CN), yN(RN.b.Nametag, {
        ...CN,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), yN(RN.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...tN.b.map(((NN, nN) => yN(RN.b.Board, {
        shared: {
          text: "Ag",
          textSize: nN
        },
        w: 0,
        h: 0
      })))];

    function DN(NN) {
      hN.m.load().then((() => {
        if (NN()) return;
        const nN = "undefined" === typeof document ? (0, uN.c)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var eN;
        nN && (eN = nN.canvas, MN.map((NN => lN(NN, eN))))
      }))
    }
    let pN = hN.v;

    function vN() {
      GN.clear(), sN.clear()
    }

    function IN(NN, nN) {
      const eN = NN.get(nN);
      return void 0 !== eN && (NN.delete(nN), NN.set(nN, eN)), eN
    }

    function SN(NN, nN, eN) {
      NN.set(nN, eN), NN.size > YN && NN.delete(NN.keys().next().value)
    }

    function kN(NN, nN, eN) {
      if (NN === RN.b.Nametag) {
        let NN = IN(GN, nN);
        return void 0 === NN && (NN = (0, fN.c)(JSON.parse(nN), eN, ZN), SN(GN, nN, NN)), NN
      }
      if (NN === RN.b.MultilineText) {
        var ON;
        const NN = JSON.parse(nN),
          tN = JSON.stringify(null !== (ON = NN.box) && void 0 !== ON ? ON : null),
          VN = "number" === typeof NN.shown ? NN.shown : null;
        let uN = IN(sN, tN);
        void 0 === uN && (uN = FN(NN.box, eN, ZN), SN(sN, tN, uN));
        const KN = null === VN ? null : Math.min(Math.max(0, Math.floor(VN)), uN.chars),
          HN = uN;
        return {
          width: HN.width,
          height: HN.height,
          draw: NN => {
            HN.draw(NN, KN)
          }
        }
      }
      if (NN === RN.b.Board) return function(NN, nN) {
        var eN;
        if (!nN.canSeePlayerWrittenText) return null;
        const {
          shared: ON,
          w: VN = 0,
          h: uN = 0
        } = NN, KN = !VN;
        let HN;
        if (KN) {
          var FN, fN;
          HN = null !== (FN = null === ON || void 0 === ON || null === (fN = ON.text) || void 0 === fN ? void 0 : fN.toString()) && void 0 !== FN ? FN : ""
        } else {
          if ("string" !== typeof(null === ON || void 0 === ON ? void 0 : ON.text)) return null;
          HN = ON.text
        }
        if ("" === HN.trim()) return null;
        const jN = null !== (eN = null === ON || void 0 === ON ? void 0 : ON.textSize) && void 0 !== eN ? eN : 0,
          TN = tN.b[jN].ingameFontSize;
        let hN = BN,
          RN = dN;
        KN || (HN = (0, tN.m)(HN, jN, VN, uN), hN = (0, tN.r)(VN, uN), RN = Math.min(dN, LN / Math.max(hN.width, hN.height)));
        const XN = Math.round(RN * hN.width),
          YN = Math.round(RN * hN.height),
          gN = RN / dN;
        return {
          width: XN,
          height: YN,
          draw: NN => {
            rN.c.fontSize = TN * gN, rN.c.fontWeight = "bold", rN.c.font = "'Jetbrains Mono', monospace", rN.c.drawText(NN, HN, 0, (-10 - 7 * jN) * gN, XN, YN)
          }
        }
      }(JSON.parse(nN), ZN);
      if (NN === RN.b.Leaderboard) return function(NN, nN, eN) {
        var tN;
        const ON = (0, jN.n)(NN.opts, TN),
          VN = (0, jN.g)(ON, eN),
          uN = {
            top: (0, jN.k)(ON, (0, jN.q)(NN.top)),
            around: null !== (tN = NN.around) && void 0 !== tN ? tN : null,
            showPlayerText: nN.canSeePlayerWrittenText,
            localPlayerDbId: nN.localPlayerDbId
          };
        return {
          width: VN.pixelWidth,
          height: VN.pixelHeight,
          draw: NN => {
            const {
              a: nN,
              d: eN
            } = NN.getTransform();
            (0, jN.e)(NN, Math.round(VN.pixelWidth * nN), Math.round(VN.pixelHeight * eN), VN, ON, uN)
          }
        }
      }(JSON.parse(nN), ZN, XN);
      throw new Error(`unknown text plane kind ${NN}`)
    }

    function UN(NN, nN) {
      cN < gN && (cN++, console.warn(`[bloxd-wasm-client] ${NN}`, nN))
    }
    const QN = 2 ** Math.floor(Math.log2(XN));

    function lN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (NN.length < 2) return [0, 0];
        const HN = (0, uN.b)(nN);
        if (!HN) return [0, 0];
        const FN = pN();
        FN !== bN && (bN = FN, vN());
        const [fN] = NN, rN = wN.decode(NN.subarray(1));
        fN !== RN.b.Board && fN !== RN.b.Leaderboard || (ZN.boardDrawn(rN, fN === RN.b.Leaderboard), ZN.canSeePlayerWrittenText && ZN.glyphsShown(rN));
        const dN = fN === RN.b.Leaderboard && (0, VN.n)("boards") ? performance.now() : null;
        let LN;
        HN.save();
        try {
          LN = kN(fN, rN, HN)
        } finally {
          HN.restore()
        }
        if (null === LN || !(LN.width > 0 && LN.height > 0)) return [0, 0];
        const BN = Math.min(1, XN / LN.width, XN / LN.height),
          jN = NN => tN ? function(NN) {
            const nN = 2 ** Math.ceil(Math.log2(NN));
            return Math.min(QN, nN - NN > NN - nN / 2 ? nN / 2 : nN)
          }(NN) : Math.min(XN, Math.ceil(NN * BN)),
          [TN, hN] = [jN(LN.width), jN(LN.height)];
        ! function(NN, nN, eN, tN, ON) {
          const VN = Math.max(NN.width, eN),
            uN = Math.max(NN.height, tN),
            KN = ON || VN * uN > Math.max(JN * eN * tN, iN),
            [HN, FN] = KN ? [eN, tN] : [VN, uN];
          HN === NN.width && FN === NN.height ? nN.clearRect(0, 0, HN, FN) : (NN.width = HN, NN.height = FN)
        }(nN, HN, TN, hN, eN), HN.save();
        try {
          const [NN, nN] = tN ? [TN / LN.width, hN / LN.height] : [BN, BN];
          1 === NN && 1 === nN || HN.scale(NN, nN), LN.draw(HN)
        } finally {
          HN.restore()
        }
        if (null !== dN) try {
          (0, ON.p)(rN, TN, hN, performance.now() - dN)
        } catch (KN) {
          UN("could not count a leaderboard raster", KN)
        }
        return [TN, hN]
      } catch (KN) {
        UN("could not raster a text plane", KN);
        try {
          nN.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);