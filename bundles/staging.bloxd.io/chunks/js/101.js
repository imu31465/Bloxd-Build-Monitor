export const id = 101;
export const ids = [101];
export const modules = {
  6396: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      c: () => bF,
      e: () => kF,
      g: () => uF,
      i: () => QF,
      k: () => YF
    });
    var KF = IF(1582),
      sF = IF(6404);
    const AF = "skyblock_hub";

    function uF() {
      var FF;
      const cF = (0, KF.e)();
      return cF.gameNameWithVariation !== AF || null === cF.websocketUrl ? null : `${cF.websocketUrl} ${null!==(FF=cF.lobbyName)&&void 0!==FF?FF:""}`
    }
    const iF = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      bF = "other",
      oF = new Map;
    let rF = null,
      GF = new Map;

    function kF() {
      oF.clear(), rF = null
    }

    function QF(FF, cF, IF, KF) {
      var AF, kF;
      const QF = uF();
      if (null === QF) return;
      QF !== rF && (oF.clear(), rF = QF);
      const YF = (0, sF.n)(FF, {}),
        zF = "string" === typeof YF.opts ? YF.opts : null,
        BF = "string" === typeof YF.top ? YF.top : null,
        JF = JSON.stringify(null !== (AF = YF.around) && void 0 !== AF ? AF : null),
        SF = function(FF) {
          var cF;
          const IF = null === (cF = (0, sF.n)(FF, null)) || void 0 === cF ? void 0 : cF.leaderboard;
          return "string" === typeof IF ? IF : ""
        }(zF),
        VF = null !== (kF = iF.get(SF)) && void 0 !== kF ? kF : bF;
      let tF = GF.get(VF);
      void 0 === tF && (tF = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, GF.set(VF, tF)), tF.rasters++, tF.pixels += cF * IF, tF.ms += KF;
      const RF = oF.get(SF);
      void 0 === RF ? tF.first++ : RF.text === FF ? tF.same++ : RF.top !== BF ? tF.top++ : RF.around !== JF ? tF.around++ : tF.opts++, oF.set(SF, {
        text: FF,
        top: BF,
        around: JF
      })
    }

    function YF() {
      const FF = GF;
      return GF = new Map, FF
    }
  },
  38803: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    const KF = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38807: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => mF,
      f: () => qF,
      j: () => dF
    });
    var KF = IF(38905),
      sF = IF(6396),
      AF = IF(4290),
      uF = IF(38813),
      iF = IF(38817),
      bF = IF(38820);

    function oF(FF, cF, IF) {
      const KF = "object" === typeof FF && null !== FF ? FF : {},
        sF = function(FF, cF, IF) {
          if (!Array.isArray(FF) || 0 === FF.length) return [];
          const KF = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const AF of (0, bF.i)(FF, bF.e.DEFAULT_FONT_SIZE, IF)) {
            if ("text" !== AF.kind) {
              KF[KF.length - 1].items.push({
                content: AF,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === AF.text.length) continue;
            const FF = KF[KF.length - 1].items.reduce(((FF, cF) => FF + ("text" === cF.content.kind ? (0, iF.e)(cF.content.text) : cF.chars)), 0);
            (0, iF.i)(AF.text, FF).forEach(((FF, cF) => {
              cF > 0 && KF.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), FF.length > 0 && KF[KF.length - 1].items.push({
                content: {
                  ...AF,
                  text: FF
                },
                chars: FF.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let sF = bF.e.VERTICAL_PADDING / 2;
          for (const AF of KF) {
            if (0 === AF.items.length) continue;
            const {
              width: FF,
              height: KF,
              sizes: uF
            } = (0, bF.g)(AF.items.map((FF => FF.content)), cF, IF);
            AF.items.forEach(((FF, cF) => {
              FF.size = uF[cF]
            })), AF.width = FF, AF.height = KF, AF.y = sF, sF += KF + bF.e.LINE_SPACING
          }
          return KF
        }(KF.content, cF, IF);
      let AF = 0,
        uF = bF.e.VERTICAL_PADDING,
        oF = 0;
      for (const iF of sF) {
        AF = Math.max(AF, iF.width + 2 * bF.e.HORIZONTAL_PADDING), uF += iF.height + bF.e.LINE_SPACING;
        for (const FF of iF.items) oF += FF.chars
      }
      const rF = "string" === typeof KF.backgroundColor ? KF.backgroundColor : "#22283b";
      return {
        width: AF,
        height: uF,
        chars: oF,
        draw: (FF, cF) => {
          const KF = [];
          if (FF.fillStyle = rF, FF.fillRect(0, 0, AF, uF), null === cF)
            for (const AF of sF) AF.items.length > 0 && (0, bF.u)(AF.items.map((FF => FF.content)), 0, AF.y, AF.height, FF, IF, KF);
          else {
            let AF = 0;
            for (const uF of sF)
              for (const sF of uF.items) {
                if (AF >= cF) break;
                const iF = "text" === sF.content.kind ? {
                  ...sF.content,
                  text: sF.content.text.substring(0, cF - AF)
                } : sF.content;
                (0, bF.q)(iF, sF.size.x, uF.y, uF.height, FF, IF, KF, sF.size.width), AF += sF.chars
              }
          }(0, bF.m)(KF, FF)
        }
      }
    }
    var rF = IF(38834),
      GF = IF(38896);
    const kF = 256,
      QF = 1024,
      YF = {
        width: 1,
        height: 7 / 8
      };
    var zF = IF(6404);
    const BF = {
      leaderboard: ""
    };
    var JF = IF(38910),
      SF = IF(38803);
    const VF = 2048,
      tF = 256,
      RF = 10,
      pF = 4,
      fF = 65536,
      MF = new TextDecoder;
    let eF = JF.o,
      DF = -1;
    const LF = new Map,
      CF = new Map;
    let xF = 0;
    const aF = new TextEncoder;

    function qF(FF, cF) {
      const IF = aF.encode(JSON.stringify(cF)),
        KF = new Uint8Array(IF.length + 1);
      return KF[0] = FF, KF.set(IF, 1), KF
    }
    const PF = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        wr: null,
        hideNameSeed: null
      },
      TF = [qF(SF.d.Nametag, PF), qF(SF.d.Nametag, {
        ...PF,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), qF(SF.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...KF.d.map(((FF, cF) => qF(SF.d.Board, {
        shared: {
          text: "Ag",
          textSize: cF
        },
        w: 0,
        h: 0
      })))];

    function dF(FF) {
      JF.f.load().then((() => {
        if (FF()) return;
        const cF = (0, uF.g)(1, 1, {
          willReadFrequently: !0
        });
        var IF;
        cF && (IF = cF.canvas, TF.map((FF => mF(FF, IF))))
      }))
    }
    let XF = JF.u;

    function yF() {
      LF.clear(), CF.clear()
    }

    function lF(FF, cF) {
      const IF = FF.get(cF);
      return void 0 !== IF && (FF.delete(cF), FF.set(cF, IF)), IF
    }

    function HF(FF, cF, IF) {
      FF.set(cF, IF), FF.size > tF && FF.delete(FF.keys().next().value)
    }

    function OF(FF, cF, IF) {
      if (FF === SF.d.Nametag) {
        let FF = lF(LF, cF);
        return void 0 === FF && (FF = (0, rF.e)(JSON.parse(cF), IF, eF), HF(LF, cF, FF)), FF
      }
      if (FF === SF.d.MultilineText) {
        var sF;
        const FF = JSON.parse(cF),
          KF = JSON.stringify(null !== (sF = FF.box) && void 0 !== sF ? sF : null),
          AF = "number" === typeof FF.shown ? FF.shown : null;
        let uF = lF(CF, KF);
        void 0 === uF && (uF = oF(FF.box, IF, eF), HF(CF, KF, uF));
        const iF = null === AF ? null : Math.min(Math.max(0, Math.floor(AF)), uF.chars),
          bF = uF;
        return {
          width: bF.width,
          height: bF.height,
          draw: FF => {
            bF.draw(FF, iF)
          }
        }
      }
      if (FF === SF.d.Board) return function(FF, cF) {
        var IF;
        if (!cF.canSeePlayerWrittenText) return null;
        const {
          shared: sF,
          w: AF = 0,
          h: uF = 0
        } = FF, iF = !AF;
        let bF;
        if (iF) {
          var oF, rF;
          bF = null !== (oF = null === sF || void 0 === sF || null === (rF = sF.text) || void 0 === rF ? void 0 : rF.toString()) && void 0 !== oF ? oF : ""
        } else {
          if ("string" !== typeof(null === sF || void 0 === sF ? void 0 : sF.text)) return null;
          bF = sF.text
        }
        if ("" === bF.trim()) return null;
        const zF = null !== (IF = null === sF || void 0 === sF ? void 0 : sF.textSize) && void 0 !== IF ? IF : 0,
          BF = KF.d[zF].ingameFontSize;
        let JF = YF,
          SF = kF;
        iF || (bF = (0, KF.n)(bF, zF, AF, uF), JF = (0, KF.u)(AF, uF), SF = Math.min(kF, QF / Math.max(JF.width, JF.height)));
        const VF = Math.round(SF * JF.width),
          tF = Math.round(SF * JF.height),
          RF = SF / kF;
        return {
          width: VF,
          height: tF,
          draw: FF => {
            GF.d.fontSize = BF * RF, GF.d.fontWeight = "bold", GF.d.font = "'Jetbrains Mono', monospace", GF.d.drawText(FF, bF, 0, (-10 - 7 * zF) * RF, VF, tF)
          }
        }
      }(JSON.parse(cF), eF);
      if (FF === SF.d.Leaderboard) return function(FF, cF, IF) {
        var KF;
        const sF = (0, zF.n)(FF.opts, BF),
          AF = (0, zF.i)(sF, IF),
          uF = {
            top: (0, zF.k)(sF, (0, zF.r)(FF.top)),
            around: null !== (KF = FF.around) && void 0 !== KF ? KF : null,
            showPlayerText: cF.canSeePlayerWrittenText,
            localPlayerDbId: cF.localPlayerDbId
          };
        return {
          width: AF.pixelWidth,
          height: AF.pixelHeight,
          draw: FF => {
            const {
              a: cF,
              d: IF
            } = FF.getTransform();
            (0, zF.e)(FF, Math.round(AF.pixelWidth * cF), Math.round(AF.pixelHeight * IF), AF, sF, uF)
          }
        }
      }(JSON.parse(cF), eF, VF);
      throw new Error(`unknown text plane kind ${FF}`)
    }

    function UF(FF, cF) {
      xF < RF && (xF++, console.warn(`[bloxd-wasm-client] ${FF}`, cF))
    }
    const hF = 2 ** Math.floor(Math.log2(VF));

    function mF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (FF.length < 2) return [0, 0];
        const bF = (0, uF.e)(cF);
        if (!bF) return [0, 0];
        const oF = XF();
        oF !== DF && (DF = oF, yF());
        const [rF] = FF, GF = MF.decode(FF.subarray(1));
        rF !== SF.d.Board && rF !== SF.d.Leaderboard || (eF.boardDrawn(GF, rF === SF.d.Leaderboard), eF.canSeePlayerWrittenText && eF.glyphsShown(GF));
        const kF = rF === SF.d.Leaderboard && (0, AF.o)("boards") ? performance.now() : null;
        let QF;
        bF.save();
        try {
          QF = OF(rF, GF, bF)
        } finally {
          bF.restore()
        }
        if (null === QF || !(QF.width > 0 && QF.height > 0)) return [0, 0];
        const YF = Math.min(1, VF / QF.width, VF / QF.height),
          zF = FF => KF ? function(FF) {
            const cF = 2 ** Math.ceil(Math.log2(FF));
            return Math.min(hF, cF - FF > FF - cF / 2 ? cF / 2 : cF)
          }(FF) : Math.min(VF, Math.ceil(FF * YF)),
          [BF, JF] = [zF(QF.width), zF(QF.height)];
        ! function(FF, cF, IF, KF, sF) {
          const AF = Math.max(FF.width, IF),
            uF = Math.max(FF.height, KF),
            iF = sF || AF * uF > Math.max(pF * IF * KF, fF),
            [bF, oF] = iF ? [IF, KF] : [AF, uF];
          bF === FF.width && oF === FF.height ? cF.clearRect(0, 0, bF, oF) : (FF.width = bF, FF.height = oF)
        }(cF, bF, BF, JF, IF), bF.save();
        try {
          const [FF, cF] = KF ? [BF / QF.width, JF / QF.height] : [YF, YF];
          1 === FF && 1 === cF || bF.scale(FF, cF), QF.draw(bF)
        } finally {
          bF.restore()
        }
        if (null !== kF) try {
          (0, sF.i)(GF, BF, JF, performance.now() - kF)
        } catch (iF) {
          UF("could not count a leaderboard raster", iF)
        }
        return [BF, JF]
      } catch (iF) {
        UF("could not raster a text plane", iF);
        try {
          cF.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);