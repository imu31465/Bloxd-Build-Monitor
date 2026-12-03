export const id = 101;
export const ids = [101];
export const modules = {
  6324: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => MI,
      j: () => cI,
      l: () => eI,
      p: () => zI,
      r: () => JI
    });
    var WI = sI(1686),
      QI = sI(6326);
    const TI = "skyblock_hub";

    function eI() {
      var II;
      const RI = (0, WI.b)();
      return RI.gameNameWithVariation !== TI || null === RI.websocketUrl ? null : `${RI.websocketUrl} ${null!==(II=RI.lobbyName)&&void 0!==II?II:""}`
    }
    const gI = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      MI = "other",
      OI = new Map;
    let lI = null,
      AI = new Map;

    function cI() {
      OI.clear(), lI = null
    }

    function zI(II, RI, sI, WI) {
      var TI, cI;
      const zI = eI();
      if (null === zI) return;
      zI !== lI && (OI.clear(), lI = zI);
      const JI = (0, QI.l)(II, {}),
        qI = "string" === typeof JI.opts ? JI.opts : null,
        XI = "string" === typeof JI.top ? JI.top : null,
        wI = JSON.stringify(null !== (TI = JI.around) && void 0 !== TI ? TI : null),
        EI = function(II) {
          var RI;
          const sI = null === (RI = (0, QI.l)(II, null)) || void 0 === RI ? void 0 : RI.leaderboard;
          return "string" === typeof sI ? sI : ""
        }(qI),
        kI = null !== (cI = gI.get(EI)) && void 0 !== cI ? cI : MI;
      let bI = AI.get(kI);
      void 0 === bI && (bI = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, AI.set(kI, bI)), bI.rasters++, bI.pixels += RI * sI, bI.ms += WI;
      const xI = OI.get(EI);
      void 0 === xI ? bI.first++ : xI.text === II ? bI.same++ : xI.top !== XI ? bI.top++ : xI.around !== wI ? bI.around++ : bI.opts++, OI.set(EI, {
        text: II,
        top: XI,
        around: wI
      })
    }

    function JI() {
      const II = AI;
      return AI = new Map, II
    }
  },
  38970: (II, RI, sI) => {
    sI.d(RI, {
      e: () => WI
    });
    const WI = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38975: (II, RI, sI) => {
    sI.d(RI, {
      b: () => YI,
      d: () => ZI,
      g: () => FI
    });
    var WI = sI(39070),
      QI = sI(6324),
      TI = sI(4371),
      eI = sI(38984),
      gI = sI(38991),
      MI = sI(38997);

    function OI(II, RI, sI) {
      const WI = "object" === typeof II && null !== II ? II : {},
        QI = function(II, RI, sI) {
          if (!Array.isArray(II) || 0 === II.length) return [];
          const WI = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const TI of (0, MI.i)(II, MI.c.DEFAULT_FONT_SIZE, sI)) {
            if ("text" !== TI.kind) {
              WI[WI.length - 1].items.push({
                content: TI,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === TI.text.length) continue;
            const II = WI[WI.length - 1].items.reduce(((II, RI) => II + ("text" === RI.content.kind ? (0, gI.d)(RI.content.text) : RI.chars)), 0);
            (0, gI.e)(TI.text, II).forEach(((II, RI) => {
              RI > 0 && WI.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), II.length > 0 && WI[WI.length - 1].items.push({
                content: {
                  ...TI,
                  text: II
                },
                chars: II.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let QI = MI.c.VERTICAL_PADDING / 2;
          for (const TI of WI) {
            if (0 === TI.items.length) continue;
            const {
              width: II,
              height: WI,
              sizes: eI
            } = (0, MI.f)(TI.items.map((II => II.content)), RI, sI);
            TI.items.forEach(((II, RI) => {
              II.size = eI[RI]
            })), TI.width = II, TI.height = WI, TI.y = QI, QI += WI + MI.c.LINE_SPACING
          }
          return WI
        }(WI.content, RI, sI);
      let TI = 0,
        eI = MI.c.VERTICAL_PADDING,
        OI = 0;
      for (const gI of QI) {
        TI = Math.max(TI, gI.width + 2 * MI.c.HORIZONTAL_PADDING), eI += gI.height + MI.c.LINE_SPACING;
        for (const II of gI.items) OI += II.chars
      }
      const lI = "string" === typeof WI.backgroundColor ? WI.backgroundColor : "#22283b";
      return {
        width: TI,
        height: eI,
        chars: OI,
        draw: (II, RI) => {
          const WI = [];
          if (II.fillStyle = lI, II.fillRect(0, 0, TI, eI), null === RI)
            for (const TI of QI) TI.items.length > 0 && (0, MI.n)(TI.items.map((II => II.content)), 0, TI.y, TI.height, II, sI, WI);
          else {
            let TI = 0;
            for (const eI of QI)
              for (const QI of eI.items) {
                if (TI >= RI) break;
                const gI = "text" === QI.content.kind ? {
                  ...QI.content,
                  text: QI.content.text.substring(0, RI - TI)
                } : QI.content;
                (0, MI.k)(gI, QI.size.x, eI.y, eI.height, II, sI, WI, QI.size.width), TI += QI.chars
              }
          }(0, MI.j)(WI, II)
        }
      }
    }
    var lI = sI(39001),
      AI = sI(39063);
    const cI = 256,
      zI = 1024,
      JI = {
        width: 1,
        height: 7 / 8
      };
    var qI = sI(6326);
    const XI = {
      leaderboard: ""
    };
    var wI = sI(39074),
      EI = sI(38970);
    const kI = 2048,
      bI = 256,
      xI = 10,
      SI = 4,
      HI = 65536,
      pI = new TextDecoder;
    let vI = wI.s,
      KI = -1;
    const rI = new Map,
      dI = new Map;
    let jI = 0;
    const nI = new TextEncoder;

    function ZI(II, RI) {
      const sI = nI.encode(JSON.stringify(RI)),
        WI = new Uint8Array(sI.length + 1);
      return WI[0] = II, WI.set(sI, 1), WI
    }
    const LI = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        Ge: null,
        hideNameSeed: null
      },
      CI = [ZI(EI.e.Nametag, LI), ZI(EI.e.Nametag, {
        ...LI,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ZI(EI.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...WI.e.map(((II, RI) => ZI(EI.e.Board, {
        shared: {
          text: "Ag",
          textSize: RI
        },
        w: 0,
        h: 0
      })))];

    function FI(II) {
      wI.k.load().then((() => {
        if (II()) return;
        const RI = (0, eI.f)(1, 1, {
          willReadFrequently: !0
        });
        var sI;
        RI && (sI = RI.canvas, CI.map((II => YI(II, sI))))
      }))
    }
    let iI = wI.u;

    function mI() {
      rI.clear(), dI.clear()
    }

    function VI(II, RI) {
      const sI = II.get(RI);
      return void 0 !== sI && (II.delete(RI), II.set(RI, sI)), sI
    }

    function DI(II, RI, sI) {
      II.set(RI, sI), II.size > bI && II.delete(II.keys().next().value)
    }

    function BI(II, RI, sI) {
      if (II === EI.e.Nametag) {
        let II = VI(rI, RI);
        return void 0 === II && (II = (0, lI.b)(JSON.parse(RI), sI, vI), DI(rI, RI, II)), II
      }
      if (II === EI.e.MultilineText) {
        var QI;
        const II = JSON.parse(RI),
          WI = JSON.stringify(null !== (QI = II.box) && void 0 !== QI ? QI : null),
          TI = "number" === typeof II.shown ? II.shown : null;
        let eI = VI(dI, WI);
        void 0 === eI && (eI = OI(II.box, sI, vI), DI(dI, WI, eI));
        const gI = null === TI ? null : Math.min(Math.max(0, Math.floor(TI)), eI.chars),
          MI = eI;
        return {
          width: MI.width,
          height: MI.height,
          draw: II => {
            MI.draw(II, gI)
          }
        }
      }
      if (II === EI.e.Board) return function(II, RI) {
        var sI;
        if (!RI.canSeePlayerWrittenText) return null;
        const {
          shared: QI,
          w: TI = 0,
          h: eI = 0
        } = II, gI = !TI;
        let MI;
        if (gI) {
          var OI, lI;
          MI = null !== (OI = null === QI || void 0 === QI || null === (lI = QI.text) || void 0 === lI ? void 0 : lI.toString()) && void 0 !== OI ? OI : ""
        } else {
          if ("string" !== typeof(null === QI || void 0 === QI ? void 0 : QI.text)) return null;
          MI = QI.text
        }
        if ("" === MI.trim()) return null;
        const qI = null !== (sI = null === QI || void 0 === QI ? void 0 : QI.textSize) && void 0 !== sI ? sI : 0,
          XI = WI.e[qI].ingameFontSize;
        let wI = JI,
          EI = cI;
        gI || (MI = (0, WI.q)(MI, qI, TI, eI), wI = (0, WI.w)(TI, eI), EI = Math.min(cI, zI / Math.max(wI.width, wI.height)));
        const kI = Math.round(EI * wI.width),
          bI = Math.round(EI * wI.height),
          xI = EI / cI;
        return {
          width: kI,
          height: bI,
          draw: II => {
            AI.d.fontSize = XI * xI, AI.d.fontWeight = "bold", AI.d.font = "'Jetbrains Mono', monospace", AI.d.drawText(II, MI, 0, (-10 - 7 * qI) * xI, kI, bI)
          }
        }
      }(JSON.parse(RI), vI);
      if (II === EI.e.Leaderboard) return function(II, RI, sI) {
        var WI;
        const QI = (0, qI.l)(II.opts, XI),
          TI = (0, qI.f)(QI, sI),
          eI = {
            top: (0, qI.j)(QI, (0, qI.m)(II.top)),
            around: null !== (WI = II.around) && void 0 !== WI ? WI : null,
            showPlayerText: RI.canSeePlayerWrittenText,
            localPlayerDbId: RI.localPlayerDbId
          };
        return {
          width: TI.pixelWidth,
          height: TI.pixelHeight,
          draw: II => {
            const {
              a: RI,
              d: sI
            } = II.getTransform();
            (0, qI.b)(II, Math.round(TI.pixelWidth * RI), Math.round(TI.pixelHeight * sI), TI, QI, eI)
          }
        }
      }(JSON.parse(RI), vI, kI);
      throw new Error(`unknown text plane kind ${II}`)
    }

    function tI(II, RI) {
      jI < xI && (jI++, console.warn(`[bloxd-wasm-client] ${II}`, RI))
    }
    const fI = 2 ** Math.floor(Math.log2(kI));

    function YI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (II.length < 2) return [0, 0];
        const MI = (0, eI.d)(RI);
        if (!MI) return [0, 0];
        const OI = iI();
        OI !== KI && (KI = OI, mI());
        const [lI] = II, AI = pI.decode(II.subarray(1));
        lI !== EI.e.Board && lI !== EI.e.Leaderboard || (vI.boardDrawn(AI, lI === EI.e.Leaderboard), vI.canSeePlayerWrittenText && vI.glyphsShown(AI));
        const cI = lI === EI.e.Leaderboard && (0, TI.w)("boards") ? performance.now() : null;
        let zI;
        MI.save();
        try {
          zI = BI(lI, AI, MI)
        } finally {
          MI.restore()
        }
        if (null === zI || !(zI.width > 0 && zI.height > 0)) return [0, 0];
        const JI = Math.min(1, kI / zI.width, kI / zI.height),
          qI = II => WI ? function(II) {
            const RI = 2 ** Math.ceil(Math.log2(II));
            return Math.min(fI, RI - II > II - RI / 2 ? RI / 2 : RI)
          }(II) : Math.min(kI, Math.ceil(II * JI)),
          [XI, wI] = [qI(zI.width), qI(zI.height)];
        ! function(II, RI, sI, WI, QI) {
          const TI = Math.max(II.width, sI),
            eI = Math.max(II.height, WI),
            gI = QI || TI * eI > Math.max(SI * sI * WI, HI),
            [MI, OI] = gI ? [sI, WI] : [TI, eI];
          MI === II.width && OI === II.height ? RI.clearRect(0, 0, MI, OI) : (II.width = MI, II.height = OI)
        }(RI, MI, XI, wI, sI), MI.save();
        try {
          const [II, RI] = WI ? [XI / zI.width, wI / zI.height] : [JI, JI];
          1 === II && 1 === RI || MI.scale(II, RI), zI.draw(MI)
        } finally {
          MI.restore()
        }
        if (null !== cI) try {
          (0, QI.p)(AI, XI, wI, performance.now() - cI)
        } catch (gI) {
          tI("could not count a leaderboard raster", gI)
        }
        return [XI, wI]
      } catch (gI) {
        tI("could not raster a text plane", gI);
        try {
          RI.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);