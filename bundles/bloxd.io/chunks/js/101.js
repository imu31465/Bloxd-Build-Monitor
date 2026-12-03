export const id = 101;
export const ids = [101];
export const modules = {
  6327: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => NU,
      i: () => WU,
      k: () => pU,
      n: () => KU,
      o: () => xU
    });
    var tU = FU(1646),
      aU = FU(6330);
    const gU = "skyblock_hub";

    function pU() {
      var UU;
      const uU = (0, tU.c)();
      return uU.gameNameWithVariation !== gU || null === uU.websocketUrl ? null : `${uU.websocketUrl} ${null!==(UU=uU.lobbyName)&&void 0!==UU?UU:""}`
    }
    const nU = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      NU = "other",
      dU = new Map;
    let AU = null,
      oU = new Map;

    function WU() {
      dU.clear(), AU = null
    }

    function KU(UU, uU, FU, tU) {
      var gU, WU;
      const KU = pU();
      if (null === KU) return;
      KU !== AU && (dU.clear(), AU = KU);
      const xU = (0, aU.f)(UU, {}),
        LU = "string" === typeof xU.opts ? xU.opts : null,
        eU = "string" === typeof xU.top ? xU.top : null,
        bU = JSON.stringify(null !== (gU = xU.around) && void 0 !== gU ? gU : null),
        qU = function(UU) {
          var uU;
          const FU = null === (uU = (0, aU.f)(UU, null)) || void 0 === uU ? void 0 : uU.leaderboard;
          return "string" === typeof FU ? FU : ""
        }(LU),
        CU = null !== (WU = nU.get(qU)) && void 0 !== WU ? WU : NU;
      let vU = oU.get(CU);
      void 0 === vU && (vU = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, oU.set(CU, vU)), vU.rasters++, vU.pixels += uU * FU, vU.ms += tU;
      const iU = dU.get(qU);
      void 0 === iU ? vU.first++ : iU.text === UU ? vU.same++ : iU.top !== eU ? vU.top++ : iU.around !== bU ? vU.around++ : vU.opts++, dU.set(qU, {
        text: UU,
        top: eU,
        around: bU
      })
    }

    function xU() {
      const UU = oU;
      return oU = new Map, UU
    }
  },
  39105: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    const tU = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39114: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => fU,
      f: () => SU,
      i: () => QU
    });
    var tU = FU(39198),
      aU = FU(6327),
      gU = FU(4437),
      pU = FU(39118),
      nU = FU(39120),
      NU = FU(39129);

    function dU(UU, uU, FU) {
      const tU = "object" === typeof UU && null !== UU ? UU : {},
        aU = function(UU, uU, FU) {
          if (!Array.isArray(UU) || 0 === UU.length) return [];
          const tU = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const gU of (0, NU.h)(UU, NU.b.DEFAULT_FONT_SIZE, FU)) {
            if ("text" !== gU.kind) {
              tU[tU.length - 1].items.push({
                content: gU,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === gU.text.length) continue;
            const UU = tU[tU.length - 1].items.reduce(((UU, uU) => UU + ("text" === uU.content.kind ? (0, nU.d)(uU.content.text) : uU.chars)), 0);
            (0, nU.g)(gU.text, UU).forEach(((UU, uU) => {
              uU > 0 && tU.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), UU.length > 0 && tU[tU.length - 1].items.push({
                content: {
                  ...gU,
                  text: UU
                },
                chars: UU.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let aU = NU.b.VERTICAL_PADDING / 2;
          for (const gU of tU) {
            if (0 === gU.items.length) continue;
            const {
              width: UU,
              height: tU,
              sizes: pU
            } = (0, NU.e)(gU.items.map((UU => UU.content)), uU, FU);
            gU.items.forEach(((UU, uU) => {
              UU.size = pU[uU]
            })), gU.width = UU, gU.height = tU, gU.y = aU, aU += tU + NU.b.LINE_SPACING
          }
          return tU
        }(tU.content, uU, FU);
      let gU = 0,
        pU = NU.b.VERTICAL_PADDING,
        dU = 0;
      for (const nU of aU) {
        gU = Math.max(gU, nU.width + 2 * NU.b.HORIZONTAL_PADDING), pU += nU.height + NU.b.LINE_SPACING;
        for (const UU of nU.items) dU += UU.chars
      }
      const AU = "string" === typeof tU.backgroundColor ? tU.backgroundColor : "#22283b";
      return {
        width: gU,
        height: pU,
        chars: dU,
        draw: (UU, uU) => {
          const tU = [];
          if (UU.fillStyle = AU, UU.fillRect(0, 0, gU, pU), null === uU)
            for (const gU of aU) gU.items.length > 0 && (0, NU.p)(gU.items.map((UU => UU.content)), 0, gU.y, gU.height, UU, FU, tU);
          else {
            let gU = 0;
            for (const pU of aU)
              for (const aU of pU.items) {
                if (gU >= uU) break;
                const nU = "text" === aU.content.kind ? {
                  ...aU.content,
                  text: aU.content.text.substring(0, uU - gU)
                } : aU.content;
                (0, NU.l)(nU, aU.size.x, pU.y, pU.height, UU, FU, tU, aU.size.width), gU += aU.chars
              }
          }(0, NU.j)(tU, UU)
        }
      }
    }
    var AU = FU(39137),
      oU = FU(39193);
    const WU = 256,
      KU = 1024,
      xU = {
        width: 1,
        height: 7 / 8
      };
    var LU = FU(6330);
    const eU = {
      leaderboard: ""
    };
    var bU = FU(39200),
      qU = FU(39105);
    const CU = 2048,
      vU = 256,
      iU = 10,
      sU = 4,
      GU = 65536,
      PU = new TextDecoder;
    let hU = bU.p,
      EU = -1;
    const yU = new Map,
      cU = new Map;
    let zU = 0;
    const JU = new TextEncoder;

    function SU(UU, uU) {
      const FU = JU.encode(JSON.stringify(uU)),
        tU = new Uint8Array(FU.length + 1);
      return tU[0] = UU, tU.set(FU, 1), tU
    }
    const ZU = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Zp: null,
        hideNameSeed: null
      },
      jU = [SU(qU.e.Nametag, ZU), SU(qU.e.Nametag, {
        ...ZU,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), SU(qU.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...tU.e.map(((UU, uU) => SU(qU.e.Board, {
        shared: {
          text: "Ag",
          textSize: uU
        },
        w: 0,
        h: 0
      })))];

    function QU(UU) {
      bU.j.load().then((() => {
        if (UU()) return;
        const uU = (0, pU.d)(1, 1, {
          willReadFrequently: !0
        });
        var FU;
        uU && (FU = uU.canvas, jU.map((UU => fU(UU, FU))))
      }))
    }
    let rU = bU.x;

    function IU() {
      yU.clear(), cU.clear()
    }

    function kU(UU, uU) {
      const FU = UU.get(uU);
      return void 0 !== FU && (UU.delete(uU), UU.set(uU, FU)), FU
    }

    function BU(UU, uU, FU) {
      UU.set(uU, FU), UU.size > vU && UU.delete(UU.keys().next().value)
    }

    function MU(UU, uU, FU) {
      if (UU === qU.e.Nametag) {
        let UU = kU(yU, uU);
        return void 0 === UU && (UU = (0, AU.e)(JSON.parse(uU), FU, hU), BU(yU, uU, UU)), UU
      }
      if (UU === qU.e.MultilineText) {
        var aU;
        const UU = JSON.parse(uU),
          tU = JSON.stringify(null !== (aU = UU.box) && void 0 !== aU ? aU : null),
          gU = "number" === typeof UU.shown ? UU.shown : null;
        let pU = kU(cU, tU);
        void 0 === pU && (pU = dU(UU.box, FU, hU), BU(cU, tU, pU));
        const nU = null === gU ? null : Math.min(Math.max(0, Math.floor(gU)), pU.chars),
          NU = pU;
        return {
          width: NU.width,
          height: NU.height,
          draw: UU => {
            NU.draw(UU, nU)
          }
        }
      }
      if (UU === qU.e.Board) return function(UU, uU) {
        var FU;
        if (!uU.canSeePlayerWrittenText) return null;
        const {
          shared: aU,
          w: gU = 0,
          h: pU = 0
        } = UU, nU = !gU;
        let NU;
        if (nU) {
          var dU, AU;
          NU = null !== (dU = null === aU || void 0 === aU || null === (AU = aU.text) || void 0 === AU ? void 0 : AU.toString()) && void 0 !== dU ? dU : ""
        } else {
          if ("string" !== typeof(null === aU || void 0 === aU ? void 0 : aU.text)) return null;
          NU = aU.text
        }
        if ("" === NU.trim()) return null;
        const LU = null !== (FU = null === aU || void 0 === aU ? void 0 : aU.textSize) && void 0 !== FU ? FU : 0,
          eU = tU.e[LU].ingameFontSize;
        let bU = xU,
          qU = WU;
        nU || (NU = (0, tU.p)(NU, LU, gU, pU), bU = (0, tU.w)(gU, pU), qU = Math.min(WU, KU / Math.max(bU.width, bU.height)));
        const CU = Math.round(qU * bU.width),
          vU = Math.round(qU * bU.height),
          iU = qU / WU;
        return {
          width: CU,
          height: vU,
          draw: UU => {
            oU.c.fontSize = eU * iU, oU.c.fontWeight = "bold", oU.c.font = "'Jetbrains Mono', monospace", oU.c.drawText(UU, NU, 0, (-10 - 7 * LU) * iU, CU, vU)
          }
        }
      }(JSON.parse(uU), hU);
      if (UU === qU.e.Leaderboard) return function(UU, uU, FU) {
        var tU;
        const aU = (0, LU.f)(UU.opts, eU),
          gU = (0, LU.d)(aU, FU),
          pU = {
            top: (0, LU.e)(aU, (0, LU.i)(UU.top)),
            around: null !== (tU = UU.around) && void 0 !== tU ? tU : null,
            showPlayerText: uU.canSeePlayerWrittenText,
            localPlayerDbId: uU.localPlayerDbId
          };
        return {
          width: gU.pixelWidth,
          height: gU.pixelHeight,
          draw: UU => {
            const {
              a: uU,
              d: FU
            } = UU.getTransform();
            (0, LU.c)(UU, Math.round(gU.pixelWidth * uU), Math.round(gU.pixelHeight * FU), gU, aU, pU)
          }
        }
      }(JSON.parse(uU), hU, CU);
      throw new Error(`unknown text plane kind ${UU}`)
    }

    function XU(UU, uU) {
      zU < iU && (zU++, console.warn(`[bloxd-wasm-client] ${UU}`, uU))
    }
    const RU = 2 ** Math.floor(Math.log2(CU));

    function fU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (UU.length < 2) return [0, 0];
        const NU = (0, pU.b)(uU);
        if (!NU) return [0, 0];
        const dU = rU();
        dU !== EU && (EU = dU, IU());
        const [AU] = UU, oU = PU.decode(UU.subarray(1));
        AU !== qU.e.Board && AU !== qU.e.Leaderboard || (hU.boardDrawn(oU, AU === qU.e.Leaderboard), hU.canSeePlayerWrittenText && hU.glyphsShown(oU));
        const WU = AU === qU.e.Leaderboard && (0, gU.q)("boards") ? performance.now() : null;
        let KU;
        NU.save();
        try {
          KU = MU(AU, oU, NU)
        } finally {
          NU.restore()
        }
        if (null === KU || !(KU.width > 0 && KU.height > 0)) return [0, 0];
        const xU = Math.min(1, CU / KU.width, CU / KU.height),
          LU = UU => tU ? function(UU) {
            const uU = 2 ** Math.ceil(Math.log2(UU));
            return Math.min(RU, uU - UU > UU - uU / 2 ? uU / 2 : uU)
          }(UU) : Math.min(CU, Math.ceil(UU * xU)),
          [eU, bU] = [LU(KU.width), LU(KU.height)];
        ! function(UU, uU, FU, tU, aU) {
          const gU = Math.max(UU.width, FU),
            pU = Math.max(UU.height, tU),
            nU = aU || gU * pU > Math.max(sU * FU * tU, GU),
            [NU, dU] = nU ? [FU, tU] : [gU, pU];
          NU === UU.width && dU === UU.height ? uU.clearRect(0, 0, NU, dU) : (UU.width = NU, UU.height = dU)
        }(uU, NU, eU, bU, FU), NU.save();
        try {
          const [UU, uU] = tU ? [eU / KU.width, bU / KU.height] : [xU, xU];
          1 === UU && 1 === uU || NU.scale(UU, uU), KU.draw(NU)
        } finally {
          NU.restore()
        }
        if (null !== WU) try {
          (0, aU.n)(oU, eU, bU, performance.now() - WU)
        } catch (nU) {
          XU("could not count a leaderboard raster", nU)
        }
        return [eU, bU]
      } catch (nU) {
        XU("could not raster a text plane", nU);
        try {
          uU.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);