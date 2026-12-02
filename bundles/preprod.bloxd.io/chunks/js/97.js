export const id = 97;
export const ids = [97];
export const modules = {
  6116: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      c: () => gV,
      e: () => bV,
      f: () => IV,
      g: () => kV,
      k: () => LV
    });
    var tV = PV(1559),
      pV = PV(6122);
    const fV = "skyblock_hub";

    function IV() {
      var VV;
      const XV = (0, tV.d)();
      return XV.gameNameWithVariation !== fV || null === XV.websocketUrl ? null : `${XV.websocketUrl} ${null!==(VV=XV.lobbyName)&&void 0!==VV?VV:""}`
    }
    const SV = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      gV = "other",
      jV = new Map;
    let ZV = null,
      cV = new Map;

    function bV() {
      jV.clear(), ZV = null
    }

    function kV(VV, XV, PV, tV) {
      var fV, bV;
      const kV = IV();
      if (null === kV) return;
      kV !== ZV && (jV.clear(), ZV = kV);
      const LV = (0, pV.m)(VV, {}),
        TV = "string" === typeof LV.opts ? LV.opts : null,
        wV = "string" === typeof LV.top ? LV.top : null,
        nV = JSON.stringify(null !== (fV = LV.around) && void 0 !== fV ? fV : null),
        eV = function(VV) {
          var XV;
          const PV = null === (XV = (0, pV.m)(VV, null)) || void 0 === XV ? void 0 : XV.leaderboard;
          return "string" === typeof PV ? PV : ""
        }(TV),
        sV = null !== (bV = SV.get(eV)) && void 0 !== bV ? bV : gV;
      let YV = cV.get(sV);
      void 0 === YV && (YV = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, cV.set(sV, YV)), YV.rasters++, YV.pixels += XV * PV, YV.ms += tV;
      const UV = jV.get(eV);
      void 0 === UV ? YV.first++ : UV.text === VV ? YV.same++ : UV.top !== wV ? YV.top++ : UV.around !== nV ? YV.around++ : YV.opts++, jV.set(eV, {
        text: VV,
        top: wV,
        around: nV
      })
    }

    function LV() {
      const VV = cV;
      return cV = new Map, VV
    }
  },
  38776: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    const tV = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38781: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => GV,
      d: () => aV,
      g: () => uV
    });
    var tV = PV(38882),
      pV = PV(6116),
      fV = PV(4265),
      IV = PV(38789),
      SV = PV(38795),
      gV = PV(38804);

    function jV(VV, XV, PV) {
      const tV = "object" === typeof VV && null !== VV ? VV : {},
        pV = function(VV, XV, PV) {
          if (!Array.isArray(VV) || 0 === VV.length) return [];
          const tV = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const fV of (0, gV.h)(VV, gV.b.DEFAULT_FONT_SIZE, PV)) {
            if ("text" !== fV.kind) {
              tV[tV.length - 1].items.push({
                content: fV,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === fV.text.length) continue;
            const VV = tV[tV.length - 1].items.reduce(((VV, XV) => VV + ("text" === XV.content.kind ? (0, SV.b)(XV.content.text) : XV.chars)), 0);
            (0, SV.d)(fV.text, VV).forEach(((VV, XV) => {
              XV > 0 && tV.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), VV.length > 0 && tV[tV.length - 1].items.push({
                content: {
                  ...fV,
                  text: VV
                },
                chars: VV.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let pV = gV.b.VERTICAL_PADDING / 2;
          for (const fV of tV) {
            if (0 === fV.items.length) continue;
            const {
              width: VV,
              height: tV,
              sizes: IV
            } = (0, gV.f)(fV.items.map((VV => VV.content)), XV, PV);
            fV.items.forEach(((VV, XV) => {
              VV.size = IV[XV]
            })), fV.width = VV, fV.height = tV, fV.y = pV, pV += tV + gV.b.LINE_SPACING
          }
          return tV
        }(tV.content, XV, PV);
      let fV = 0,
        IV = gV.b.VERTICAL_PADDING,
        jV = 0;
      for (const SV of pV) {
        fV = Math.max(fV, SV.width + 2 * gV.b.HORIZONTAL_PADDING), IV += SV.height + gV.b.LINE_SPACING;
        for (const VV of SV.items) jV += VV.chars
      }
      const ZV = "string" === typeof tV.backgroundColor ? tV.backgroundColor : "#22283b";
      return {
        width: fV,
        height: IV,
        chars: jV,
        draw: (VV, XV) => {
          const tV = [];
          if (VV.fillStyle = ZV, VV.fillRect(0, 0, fV, IV), null === XV)
            for (const fV of pV) fV.items.length > 0 && (0, gV.r)(fV.items.map((VV => VV.content)), 0, fV.y, fV.height, VV, PV, tV);
          else {
            let fV = 0;
            for (const IV of pV)
              for (const pV of IV.items) {
                if (fV >= XV) break;
                const SV = "text" === pV.content.kind ? {
                  ...pV.content,
                  text: pV.content.text.substring(0, XV - fV)
                } : pV.content;
                (0, gV.n)(SV, pV.size.x, IV.y, IV.height, VV, PV, tV, pV.size.width), fV += pV.chars
              }
          }(0, gV.l)(tV, VV)
        }
      }
    }
    var ZV = PV(38815),
      cV = PV(38873);
    const bV = 256,
      kV = 1024,
      LV = {
        width: 1,
        height: 7 / 8
      };
    var TV = PV(6122);
    const wV = {
      leaderboard: ""
    };
    var nV = PV(38888),
      eV = PV(38776);
    const sV = 2048,
      YV = 256,
      UV = 10,
      CV = 4,
      lV = 65536,
      EV = new TextDecoder;
    let OV = nV.s,
      FV = -1;
    const KV = new Map,
      rV = new Map;
    let WV = 0;
    const dV = new TextEncoder;

    function aV(VV, XV) {
      const PV = dV.encode(JSON.stringify(XV)),
        tV = new Uint8Array(PV.length + 1);
      return tV[0] = VV, tV.set(PV, 1), tV
    }
    const iV = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        FI: null,
        hideNameSeed: null
      },
      zV = [aV(eV.b.Nametag, iV), aV(eV.b.Nametag, {
        ...iV,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), aV(eV.b.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...tV.d.map(((VV, XV) => aV(eV.b.Board, {
        shared: {
          text: "Ag",
          textSize: XV
        },
        w: 0,
        h: 0
      })))];

    function uV(VV) {
      nV.l.load().then((() => {
        if (VV()) return;
        const XV = (0, IV.d)(1, 1, {
          willReadFrequently: !0
        });
        var PV;
        XV && (PV = XV.canvas, zV.map((VV => GV(VV, PV))))
      }))
    }
    let vV = nV.w;

    function DV() {
      KV.clear(), rV.clear()
    }

    function BV(VV, XV) {
      const PV = VV.get(XV);
      return void 0 !== PV && (VV.delete(XV), VV.set(XV, PV)), PV
    }

    function QV(VV, XV, PV) {
      VV.set(XV, PV), VV.size > YV && VV.delete(VV.keys().next().value)
    }

    function oV(VV, XV, PV) {
      if (VV === eV.b.Nametag) {
        let VV = BV(KV, XV);
        return void 0 === VV && (VV = (0, ZV.b)(JSON.parse(XV), PV, OV), QV(KV, XV, VV)), VV
      }
      if (VV === eV.b.MultilineText) {
        var pV;
        const VV = JSON.parse(XV),
          tV = JSON.stringify(null !== (pV = VV.box) && void 0 !== pV ? pV : null),
          fV = "number" === typeof VV.shown ? VV.shown : null;
        let IV = BV(rV, tV);
        void 0 === IV && (IV = jV(VV.box, PV, OV), QV(rV, tV, IV));
        const SV = null === fV ? null : Math.min(Math.max(0, Math.floor(fV)), IV.chars),
          gV = IV;
        return {
          width: gV.width,
          height: gV.height,
          draw: VV => {
            gV.draw(VV, SV)
          }
        }
      }
      if (VV === eV.b.Board) return function(VV, XV) {
        var PV;
        if (!XV.canSeePlayerWrittenText) return null;
        const {
          shared: pV,
          w: fV = 0,
          h: IV = 0
        } = VV, SV = !fV;
        let gV;
        if (SV) {
          var jV, ZV;
          gV = null !== (jV = null === pV || void 0 === pV || null === (ZV = pV.text) || void 0 === ZV ? void 0 : ZV.toString()) && void 0 !== jV ? jV : ""
        } else {
          if ("string" !== typeof(null === pV || void 0 === pV ? void 0 : pV.text)) return null;
          gV = pV.text
        }
        if ("" === gV.trim()) return null;
        const TV = null !== (PV = null === pV || void 0 === pV ? void 0 : pV.textSize) && void 0 !== PV ? PV : 0,
          wV = tV.d[TV].ingameFontSize;
        let nV = LV,
          eV = bV;
        SV || (gV = (0, tV.p)(gV, TV, fV, IV), nV = (0, tV.v)(fV, IV), eV = Math.min(bV, kV / Math.max(nV.width, nV.height)));
        const sV = Math.round(eV * nV.width),
          YV = Math.round(eV * nV.height),
          UV = eV / bV;
        return {
          width: sV,
          height: YV,
          draw: VV => {
            cV.e.fontSize = wV * UV, cV.e.fontWeight = "bold", cV.e.font = "'Jetbrains Mono', monospace", cV.e.drawText(VV, gV, 0, (-10 - 7 * TV) * UV, sV, YV)
          }
        }
      }(JSON.parse(XV), OV);
      if (VV === eV.b.Leaderboard) return function(VV, XV, PV) {
        var tV;
        const pV = (0, TV.m)(VV.opts, wV),
          fV = (0, TV.g)(pV, PV),
          IV = {
            top: (0, TV.j)(pV, (0, TV.p)(VV.top)),
            around: null !== (tV = VV.around) && void 0 !== tV ? tV : null,
            showPlayerText: XV.canSeePlayerWrittenText,
            localPlayerDbId: XV.localPlayerDbId
          };
        return {
          width: fV.pixelWidth,
          height: fV.pixelHeight,
          draw: VV => {
            const {
              a: XV,
              d: PV
            } = VV.getTransform();
            (0, TV.d)(VV, Math.round(fV.pixelWidth * XV), Math.round(fV.pixelHeight * PV), fV, pV, IV)
          }
        }
      }(JSON.parse(XV), OV, sV);
      throw new Error(`unknown text plane kind ${VV}`)
    }

    function hV(VV, XV) {
      WV < UV && (WV++, console.warn(`[bloxd-wasm-client] ${VV}`, XV))
    }
    const qV = 2 ** Math.floor(Math.log2(sV));

    function GV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (VV.length < 2) return [0, 0];
        const gV = (0, IV.c)(XV);
        if (!gV) return [0, 0];
        const jV = vV();
        jV !== FV && (FV = jV, DV());
        const [ZV] = VV, cV = EV.decode(VV.subarray(1));
        ZV !== eV.b.Board && ZV !== eV.b.Leaderboard || (OV.boardDrawn(cV, ZV === eV.b.Leaderboard), OV.canSeePlayerWrittenText && OV.glyphsShown(cV));
        const bV = ZV === eV.b.Leaderboard && (0, fV.o)("boards") ? performance.now() : null;
        let kV;
        gV.save();
        try {
          kV = oV(ZV, cV, gV)
        } finally {
          gV.restore()
        }
        if (null === kV || !(kV.width > 0 && kV.height > 0)) return [0, 0];
        const LV = Math.min(1, sV / kV.width, sV / kV.height),
          TV = VV => tV ? function(VV) {
            const XV = 2 ** Math.ceil(Math.log2(VV));
            return Math.min(qV, XV - VV > VV - XV / 2 ? XV / 2 : XV)
          }(VV) : Math.min(sV, Math.ceil(VV * LV)),
          [wV, nV] = [TV(kV.width), TV(kV.height)];
        ! function(VV, XV, PV, tV, pV) {
          const fV = Math.max(VV.width, PV),
            IV = Math.max(VV.height, tV),
            SV = pV || fV * IV > Math.max(CV * PV * tV, lV),
            [gV, jV] = SV ? [PV, tV] : [fV, IV];
          gV === VV.width && jV === VV.height ? XV.clearRect(0, 0, gV, jV) : (VV.width = gV, VV.height = jV)
        }(XV, gV, wV, nV, PV), gV.save();
        try {
          const [VV, XV] = tV ? [wV / kV.width, nV / kV.height] : [LV, LV];
          1 === VV && 1 === XV || gV.scale(VV, XV), kV.draw(gV)
        } finally {
          gV.restore()
        }
        if (null !== bV) try {
          (0, pV.g)(cV, wV, nV, performance.now() - bV)
        } catch (SV) {
          hV("could not count a leaderboard raster", SV)
        }
        return [wV, nV]
      } catch (SV) {
        hV("could not raster a text plane", SV);
        try {
          XV.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);