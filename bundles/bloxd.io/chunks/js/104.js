export const id = 104;
export const ids = [104];
export const modules = {
  6746: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => lP,
      j: () => jP,
      m: () => SP,
      n: () => vP,
      r: () => yP
    });
    var AP = RP(1637),
      fP = RP(6752);
    const sP = "skyblock_hub";

    function SP() {
      var PP;
      const JP = (0, AP.c)();
      return JP.gameNameWithVariation !== sP || null === JP.websocketUrl ? null : `${JP.websocketUrl} ${null!==(PP=JP.lobbyName)&&void 0!==PP?PP:""}`
    }
    const GP = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      lP = "other",
      wP = new Map;
    let IP = null,
      gP = new Map;

    function jP() {
      wP.clear(), IP = null
    }

    function vP(PP, JP, RP, AP) {
      var sP, jP;
      const vP = SP();
      if (null === vP) return;
      vP !== IP && (wP.clear(), IP = vP);
      const yP = (0, fP.q)(PP, {}),
        zP = "string" === typeof yP.opts ? yP.opts : null,
        pP = "string" === typeof yP.top ? yP.top : null,
        xP = JSON.stringify(null !== (sP = yP.around) && void 0 !== sP ? sP : null),
        LP = function(PP) {
          var JP;
          const RP = null === (JP = (0, fP.q)(PP, null)) || void 0 === JP ? void 0 : JP.leaderboard;
          return "string" === typeof RP ? RP : ""
        }(zP),
        HP = null !== (jP = GP.get(LP)) && void 0 !== jP ? jP : lP;
      let ZP = gP.get(HP);
      void 0 === ZP && (ZP = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, gP.set(HP, ZP)), ZP.rasters++, ZP.pixels += JP * RP, ZP.ms += AP;
      const nP = wP.get(LP);
      void 0 === nP ? ZP.first++ : nP.text === PP ? ZP.same++ : nP.top !== pP ? ZP.top++ : nP.around !== xP ? ZP.around++ : ZP.opts++, wP.set(LP, {
        text: PP,
        top: pP,
        around: xP
      })
    }

    function yP() {
      const PP = gP;
      return gP = new Map, PP
    }
  },
  39520: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39524: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => BP,
      f: () => rP,
      g: () => NP
    });
    var AP = RP(39603),
      fP = RP(6746),
      sP = RP(4492),
      SP = RP(39530),
      GP = RP(39533),
      lP = RP(39541);

    function wP(PP, JP, RP) {
      const AP = "object" === typeof PP && null !== PP ? PP : {},
        fP = function(PP, JP, RP) {
          if (!Array.isArray(PP) || 0 === PP.length) return [];
          const AP = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const sP of (0, lP.f)(PP, lP.c.DEFAULT_FONT_SIZE, RP)) {
            if ("text" !== sP.kind) {
              AP[AP.length - 1].items.push({
                content: sP,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === sP.text.length) continue;
            const PP = AP[AP.length - 1].items.reduce(((PP, JP) => PP + ("text" === JP.content.kind ? (0, GP.c)(JP.content.text) : JP.chars)), 0);
            (0, GP.g)(sP.text, PP).forEach(((PP, JP) => {
              JP > 0 && AP.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), PP.length > 0 && AP[AP.length - 1].items.push({
                content: {
                  ...sP,
                  text: PP
                },
                chars: PP.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let fP = lP.c.VERTICAL_PADDING / 2;
          for (const sP of AP) {
            if (0 === sP.items.length) continue;
            const {
              width: PP,
              height: AP,
              sizes: SP
            } = (0, lP.d)(sP.items.map((PP => PP.content)), JP, RP);
            sP.items.forEach(((PP, JP) => {
              PP.size = SP[JP]
            })), sP.width = PP, sP.height = AP, sP.y = fP, fP += AP + lP.c.LINE_SPACING
          }
          return AP
        }(AP.content, JP, RP);
      let sP = 0,
        SP = lP.c.VERTICAL_PADDING,
        wP = 0;
      for (const GP of fP) {
        sP = Math.max(sP, GP.width + 2 * lP.c.HORIZONTAL_PADDING), SP += GP.height + lP.c.LINE_SPACING;
        for (const PP of GP.items) wP += PP.chars
      }
      const IP = "string" === typeof AP.backgroundColor ? AP.backgroundColor : "#22283b";
      return {
        width: sP,
        height: SP,
        chars: wP,
        draw: (PP, JP) => {
          const AP = [];
          if (PP.fillStyle = IP, PP.fillRect(0, 0, sP, SP), null === JP)
            for (const sP of fP) sP.items.length > 0 && (0, lP.m)(sP.items.map((PP => PP.content)), 0, sP.y, sP.height, PP, RP, AP);
          else {
            let sP = 0;
            for (const SP of fP)
              for (const fP of SP.items) {
                if (sP >= JP) break;
                const GP = "text" === fP.content.kind ? {
                  ...fP.content,
                  text: fP.content.text.substring(0, JP - sP)
                } : fP.content;
                (0, lP.i)(GP, fP.size.x, SP.y, SP.height, PP, RP, AP, fP.size.width), sP += fP.chars
              }
          }(0, lP.h)(AP, PP)
        }
      }
    }
    var IP = RP(39550),
      gP = RP(39599);
    const jP = 256,
      vP = 1024,
      yP = {
        width: 1,
        height: 7 / 8
      };
    var zP = RP(6752);
    const pP = {
      leaderboard: ""
    };
    var xP = RP(39608),
      LP = RP(39520);
    const HP = 2048,
      ZP = 256,
      nP = 10,
      DP = 4,
      TP = 65536,
      hP = new TextDecoder;
    let aP = xP.s,
      YP = -1;
    const iP = new Map,
      WP = new Map;
    let mP = 0;
    const OP = new TextEncoder;

    function rP(PP, JP) {
      const RP = OP.encode(JSON.stringify(JP)),
        AP = new Uint8Array(RP.length + 1);
      return AP[0] = PP, AP.set(RP, 1), AP
    }
    const XP = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        qS: null,
        hideNameSeed: null
      },
      oP = [rP(LP.e.Nametag, XP), rP(LP.e.Nametag, {
        ...XP,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), rP(LP.e.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...AP.c.map(((PP, JP) => rP(LP.e.Board, {
        shared: {
          text: "Ag",
          textSize: JP
        },
        w: 0,
        h: 0
      })))];

    function NP(PP) {
      xP.l.load().then((() => {
        if (PP()) return;
        const JP = (0, SP.d)(1, 1, {
          willReadFrequently: !0
        });
        var RP;
        JP && (RP = JP.canvas, oP.map((PP => BP(PP, RP))))
      }))
    }
    let cP = xP.y;

    function FP() {
      iP.clear(), WP.clear()
    }

    function kP(PP, JP) {
      const RP = PP.get(JP);
      return void 0 !== RP && (PP.delete(JP), PP.set(JP, RP)), RP
    }

    function qP(PP, JP, RP) {
      PP.set(JP, RP), PP.size > ZP && PP.delete(PP.keys().next().value)
    }

    function eP(PP, JP, RP) {
      if (PP === LP.e.Nametag) {
        let PP = kP(iP, JP);
        return void 0 === PP && (PP = (0, IP.c)(JSON.parse(JP), RP, aP), qP(iP, JP, PP)), PP
      }
      if (PP === LP.e.MultilineText) {
        var fP;
        const PP = JSON.parse(JP),
          AP = JSON.stringify(null !== (fP = PP.box) && void 0 !== fP ? fP : null),
          sP = "number" === typeof PP.shown ? PP.shown : null;
        let SP = kP(WP, AP);
        void 0 === SP && (SP = wP(PP.box, RP, aP), qP(WP, AP, SP));
        const GP = null === sP ? null : Math.min(Math.max(0, Math.floor(sP)), SP.chars),
          lP = SP;
        return {
          width: lP.width,
          height: lP.height,
          draw: PP => {
            lP.draw(PP, GP)
          }
        }
      }
      if (PP === LP.e.Board) return function(PP, JP) {
        var RP;
        if (!JP.canSeePlayerWrittenText) return null;
        const {
          shared: fP,
          w: sP = 0,
          h: SP = 0
        } = PP, GP = !sP;
        let lP;
        if (GP) {
          var wP, IP;
          lP = null !== (wP = null === fP || void 0 === fP || null === (IP = fP.text) || void 0 === IP ? void 0 : IP.toString()) && void 0 !== wP ? wP : ""
        } else {
          if ("string" !== typeof(null === fP || void 0 === fP ? void 0 : fP.text)) return null;
          lP = fP.text
        }
        if ("" === lP.trim()) return null;
        const zP = null !== (RP = null === fP || void 0 === fP ? void 0 : fP.textSize) && void 0 !== RP ? RP : 0,
          pP = AP.c[zP].ingameFontSize;
        let xP = yP,
          LP = jP;
        GP || (lP = (0, AP.p)(lP, zP, sP, SP), xP = (0, AP.u)(sP, SP), LP = Math.min(jP, vP / Math.max(xP.width, xP.height)));
        const HP = Math.round(LP * xP.width),
          ZP = Math.round(LP * xP.height),
          nP = LP / jP;
        return {
          width: HP,
          height: ZP,
          draw: PP => {
            gP.e.fontSize = pP * nP, gP.e.fontWeight = "bold", gP.e.font = "'Jetbrains Mono', monospace", gP.e.drawText(PP, lP, 0, (-10 - 7 * zP) * nP, HP, ZP)
          }
        }
      }(JSON.parse(JP), aP);
      if (PP === LP.e.Leaderboard) return function(PP, JP, RP) {
        var AP;
        const fP = (0, zP.q)(PP.opts, pP),
          sP = (0, zP.i)(fP, RP),
          SP = {
            top: (0, zP.m)(fP, (0, zP.t)(PP.top)),
            around: null !== (AP = PP.around) && void 0 !== AP ? AP : null,
            showPlayerText: JP.canSeePlayerWrittenText,
            localPlayerDbId: JP.localPlayerDbId
          };
        return {
          width: sP.pixelWidth,
          height: sP.pixelHeight,
          draw: PP => {
            const {
              a: JP,
              d: RP
            } = PP.getTransform();
            (0, zP.e)(PP, Math.round(sP.pixelWidth * JP), Math.round(sP.pixelHeight * RP), sP, fP, SP)
          }
        }
      }(JSON.parse(JP), aP, HP);
      throw new Error(`unknown text plane kind ${PP}`)
    }

    function dP(PP, JP) {
      mP < nP && (mP++, console.warn(`[bloxd-wasm-client] ${PP}`, JP))
    }
    const KP = 2 ** Math.floor(Math.log2(HP));

    function BP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (PP.length < 2) return [0, 0];
        const lP = (0, SP.b)(JP);
        if (!lP) return [0, 0];
        const wP = cP();
        wP !== YP && (YP = wP, FP());
        const [IP] = PP, gP = hP.decode(PP.subarray(1));
        IP !== LP.e.Board && IP !== LP.e.Leaderboard || (aP.boardDrawn(gP, IP === LP.e.Leaderboard), aP.canSeePlayerWrittenText && aP.glyphsShown(gP));
        const jP = IP === LP.e.Leaderboard && (0, sP.h)("boards") ? performance.now() : null;
        let vP;
        lP.save();
        try {
          vP = eP(IP, gP, lP)
        } finally {
          lP.restore()
        }
        if (null === vP || !(vP.width > 0 && vP.height > 0)) return [0, 0];
        const yP = Math.min(1, HP / vP.width, HP / vP.height),
          zP = PP => AP ? function(PP) {
            const JP = 2 ** Math.ceil(Math.log2(PP));
            return Math.min(KP, JP - PP > PP - JP / 2 ? JP / 2 : JP)
          }(PP) : Math.min(HP, Math.ceil(PP * yP)),
          [pP, xP] = [zP(vP.width), zP(vP.height)];
        ! function(PP, JP, RP, AP, fP) {
          const sP = Math.max(PP.width, RP),
            SP = Math.max(PP.height, AP),
            GP = fP || sP * SP > Math.max(DP * RP * AP, TP),
            [lP, wP] = GP ? [RP, AP] : [sP, SP];
          lP === PP.width && wP === PP.height ? JP.clearRect(0, 0, lP, wP) : (PP.width = lP, PP.height = wP)
        }(JP, lP, pP, xP, RP), lP.save();
        try {
          const [PP, JP] = AP ? [pP / vP.width, xP / vP.height] : [yP, yP];
          1 === PP && 1 === JP || lP.scale(PP, JP), vP.draw(lP)
        } finally {
          lP.restore()
        }
        if (null !== jP) try {
          (0, fP.n)(gP, pP, xP, performance.now() - jP)
        } catch (GP) {
          dP("could not count a leaderboard raster", GP)
        }
        return [pP, xP]
      } catch (GP) {
        dP("could not raster a text plane", GP);
        try {
          JP.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);