export const id = 104;
export const ids = [104];
export const modules = {
  7046: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => Gt,
      g: () => Tt,
      j: () => bt,
      n: () => Ot,
      o: () => rt
    });
    var Lt = ht(1613),
      Rt = ht(7054);
    const At = "skyblock_hub";

    function bt() {
      var tt;
      const pt = (0, Lt.d)();
      return pt.gameNameWithVariation !== At || null === pt.websocketUrl ? null : `${pt.websocketUrl} ${null!==(tt=pt.lobbyName)&&void 0!==tt?tt:""}`
    }
    const Ut = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Gt = "other",
      et = new Map;
    let kt = null,
      mt = new Map;

    function Tt() {
      et.clear(), kt = null
    }

    function Ot(tt, pt, ht, Lt) {
      var At, Tt;
      const Ot = bt();
      if (null === Ot) return;
      Ot !== kt && (et.clear(), kt = Ot);
      const rt = (0, Rt.h)(tt, {}),
        ft = "string" === typeof rt.opts ? rt.opts : null,
        Kt = "string" === typeof rt.top ? rt.top : null,
        it = JSON.stringify(null !== (At = rt.around) && void 0 !== At ? At : null),
        qt = function(tt) {
          var pt;
          const ht = null === (pt = (0, Rt.h)(tt, null)) || void 0 === pt ? void 0 : pt.leaderboard;
          return "string" === typeof ht ? ht : ""
        }(ft),
        ot = null !== (Tt = Ut.get(qt)) && void 0 !== Tt ? Tt : Gt;
      let It = mt.get(ot);
      void 0 === It && (It = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, mt.set(ot, It)), It.rasters++, It.pixels += pt * ht, It.ms += Lt;
      const Qt = et.get(qt);
      void 0 === Qt ? It.first++ : Qt.text === tt ? It.same++ : Qt.top !== Kt ? It.top++ : Qt.around !== it ? It.around++ : It.opts++, et.set(qt, {
        text: tt,
        top: Kt,
        around: it
      })
    }

    function rt() {
      const tt = mt;
      return mt = new Map, tt
    }
  },
  39795: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39801: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => wt,
      f: () => dt,
      h: () => Pt
    });
    var Lt = ht(39899),
      Rt = ht(7046),
      At = ht(2792),
      bt = ht(39804),
      Ut = ht(39812),
      Gt = ht(39814);

    function et(tt, pt, ht) {
      const Lt = "object" === typeof tt && null !== tt ? tt : {},
        Rt = function(tt, pt, ht) {
          if (!Array.isArray(tt) || 0 === tt.length) return [];
          const Lt = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const At of (0, Gt.h)(tt, Gt.b.DEFAULT_FONT_SIZE, ht)) {
            if ("text" !== At.kind) {
              Lt[Lt.length - 1].items.push({
                content: At,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === At.text.length) continue;
            const tt = Lt[Lt.length - 1].items.reduce(((tt, pt) => tt + ("text" === pt.content.kind ? (0, Ut.c)(pt.content.text) : pt.chars)), 0);
            (0, Ut.d)(At.text, tt).forEach(((tt, pt) => {
              pt > 0 && Lt.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), tt.length > 0 && Lt[Lt.length - 1].items.push({
                content: {
                  ...At,
                  text: tt
                },
                chars: tt.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Rt = Gt.b.VERTICAL_PADDING / 2;
          for (const At of Lt) {
            if (0 === At.items.length) continue;
            const {
              width: tt,
              height: Lt,
              sizes: bt
            } = (0, Gt.f)(At.items.map((tt => tt.content)), pt, ht);
            At.items.forEach(((tt, pt) => {
              tt.size = bt[pt]
            })), At.width = tt, At.height = Lt, At.y = Rt, Rt += Lt + Gt.b.LINE_SPACING
          }
          return Lt
        }(Lt.content, pt, ht);
      let At = 0,
        bt = Gt.b.VERTICAL_PADDING,
        et = 0;
      for (const Ut of Rt) {
        At = Math.max(At, Ut.width + 2 * Gt.b.HORIZONTAL_PADDING), bt += Ut.height + Gt.b.LINE_SPACING;
        for (const tt of Ut.items) et += tt.chars
      }
      const kt = "string" === typeof Lt.backgroundColor ? Lt.backgroundColor : "#22283b";
      return {
        width: At,
        height: bt,
        chars: et,
        draw: (tt, pt) => {
          const Lt = [];
          if (tt.fillStyle = kt, tt.fillRect(0, 0, At, bt), null === pt)
            for (const At of Rt) At.items.length > 0 && (0, Gt.n)(At.items.map((tt => tt.content)), 0, At.y, At.height, tt, ht, Lt);
          else {
            let At = 0;
            for (const bt of Rt)
              for (const Rt of bt.items) {
                if (At >= pt) break;
                const Ut = "text" === Rt.content.kind ? {
                  ...Rt.content,
                  text: Rt.content.text.substring(0, pt - At)
                } : Rt.content;
                (0, Gt.l)(Ut, Rt.size.x, bt.y, bt.height, tt, ht, Lt, Rt.size.width), At += Rt.chars
              }
          }(0, Gt.k)(Lt, tt)
        }
      }
    }
    var kt = ht(39824),
      mt = ht(39890);
    const Tt = 256,
      Ot = 1024,
      rt = {
        width: 1,
        height: 7 / 8
      };
    var ft = ht(7054);
    const Kt = {
      leaderboard: ""
    };
    var it = ht(39902),
      qt = ht(39795);
    const ot = 2048,
      It = 256,
      Qt = 10,
      Yt = 4,
      Bt = 65536,
      Dt = new TextDecoder;
    let Mt = it.o,
      Ct = -1;
    const jt = new Map,
      lt = new Map;
    let Xt = 0;
    const st = new TextEncoder;

    function dt(tt, pt) {
      const ht = st.encode(JSON.stringify(pt)),
        Lt = new Uint8Array(ht.length + 1);
      return Lt[0] = tt, Lt.set(ht, 1), Lt
    }
    const Wt = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        ub: null,
        hideNameSeed: null
      },
      ut = [dt(qt.d.Nametag, Wt), dt(qt.d.Nametag, {
        ...Wt,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), dt(qt.d.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Lt.b.map(((tt, pt) => dt(qt.d.Board, {
        shared: {
          text: "Ag",
          textSize: pt
        },
        w: 0,
        h: 0
      })))];

    function Pt(tt) {
      it.i.load().then((() => {
        if (tt()) return;
        const pt = "undefined" === typeof document ? (0, bt.d)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var ht;
        pt && (ht = pt.canvas, ut.map((tt => wt(tt, ht))))
      }))
    }
    let gt = it.r;

    function Ft() {
      jt.clear(), lt.clear()
    }

    function nt(tt, pt) {
      const ht = tt.get(pt);
      return void 0 !== ht && (tt.delete(pt), tt.set(pt, ht)), ht
    }

    function vt(tt, pt, ht) {
      tt.set(pt, ht), tt.size > It && tt.delete(tt.keys().next().value)
    }

    function Zt(tt, pt, ht) {
      if (tt === qt.d.Nametag) {
        let tt = nt(jt, pt);
        return void 0 === tt && (tt = (0, kt.d)(JSON.parse(pt), ht, Mt), vt(jt, pt, tt)), tt
      }
      if (tt === qt.d.MultilineText) {
        var Rt;
        const tt = JSON.parse(pt),
          Lt = JSON.stringify(null !== (Rt = tt.box) && void 0 !== Rt ? Rt : null),
          At = "number" === typeof tt.shown ? tt.shown : null;
        let bt = nt(lt, Lt);
        void 0 === bt && (bt = et(tt.box, ht, Mt), vt(lt, Lt, bt));
        const Ut = null === At ? null : Math.min(Math.max(0, Math.floor(At)), bt.chars),
          Gt = bt;
        return {
          width: Gt.width,
          height: Gt.height,
          draw: tt => {
            Gt.draw(tt, Ut)
          }
        }
      }
      if (tt === qt.d.Board) return function(tt, pt) {
        var ht;
        if (!pt.canSeePlayerWrittenText) return null;
        const {
          shared: Rt,
          w: At = 0,
          h: bt = 0
        } = tt, Ut = !At;
        let Gt;
        if (Ut) {
          var et, kt;
          Gt = null !== (et = null === Rt || void 0 === Rt || null === (kt = Rt.text) || void 0 === kt ? void 0 : kt.toString()) && void 0 !== et ? et : ""
        } else {
          if ("string" !== typeof(null === Rt || void 0 === Rt ? void 0 : Rt.text)) return null;
          Gt = Rt.text
        }
        if ("" === Gt.trim()) return null;
        const ft = null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.textSize) && void 0 !== ht ? ht : 0,
          Kt = Lt.b[ft].ingameFontSize;
        let it = rt,
          qt = Tt;
        Ut || (Gt = (0, Lt.q)(Gt, ft, At, bt), it = (0, Lt.v)(At, bt), qt = Math.min(Tt, Ot / Math.max(it.width, it.height)));
        const ot = Math.round(qt * it.width),
          It = Math.round(qt * it.height),
          Qt = qt / Tt;
        return {
          width: ot,
          height: It,
          draw: tt => {
            mt.c.fontSize = Kt * Qt, mt.c.fontWeight = "bold", mt.c.font = "'Jetbrains Mono', monospace", mt.c.drawText(tt, Gt, 0, (-10 - 7 * ft) * Qt, ot, It)
          }
        }
      }(JSON.parse(pt), Mt);
      if (tt === qt.d.Leaderboard) return function(tt, pt, ht) {
        var Lt;
        const Rt = (0, ft.h)(tt.opts, Kt),
          At = (0, ft.c)(Rt, ht),
          bt = {
            top: (0, ft.d)(Rt, (0, ft.l)(tt.top)),
            around: null !== (Lt = tt.around) && void 0 !== Lt ? Lt : null,
            showPlayerText: pt.canSeePlayerWrittenText,
            localPlayerDbId: pt.localPlayerDbId
          };
        return {
          width: At.pixelWidth,
          height: At.pixelHeight,
          draw: tt => {
            const {
              a: pt,
              d: ht
            } = tt.getTransform();
            (0, ft.b)(tt, Math.round(At.pixelWidth * pt), Math.round(At.pixelHeight * ht), At, Rt, bt)
          }
        }
      }(JSON.parse(pt), Mt, ot);
      throw new Error(`unknown text plane kind ${tt}`)
    }

    function yt(tt, pt) {
      Xt < Qt && (Xt++, console.warn(`[bloxd-wasm-client] ${tt}`, pt))
    }
    const Nt = 2 ** Math.floor(Math.log2(ot));

    function wt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (tt.length < 2) return [0, 0];
        const Gt = (0, bt.b)(pt);
        if (!Gt) return [0, 0];
        const et = gt();
        et !== Ct && (Ct = et, Ft());
        const [kt] = tt, mt = Dt.decode(tt.subarray(1));
        kt !== qt.d.Board && kt !== qt.d.Leaderboard || (Mt.boardDrawn(mt, kt === qt.d.Leaderboard), Mt.canSeePlayerWrittenText && Mt.glyphsShown(mt));
        const Tt = kt === qt.d.Leaderboard && (0, At.m)("boards") ? performance.now() : null;
        let Ot;
        Gt.save();
        try {
          Ot = Zt(kt, mt, Gt)
        } finally {
          Gt.restore()
        }
        if (null === Ot || !(Ot.width > 0 && Ot.height > 0)) return [0, 0];
        const rt = Math.min(1, ot / Ot.width, ot / Ot.height),
          ft = tt => Lt ? function(tt) {
            const pt = 2 ** Math.ceil(Math.log2(tt));
            return Math.min(Nt, pt - tt > tt - pt / 2 ? pt / 2 : pt)
          }(tt) : Math.min(ot, Math.ceil(tt * rt)),
          [Kt, it] = [ft(Ot.width), ft(Ot.height)];
        ! function(tt, pt, ht, Lt, Rt) {
          const At = Math.max(tt.width, ht),
            bt = Math.max(tt.height, Lt),
            Ut = Rt || At * bt > Math.max(Yt * ht * Lt, Bt),
            [Gt, et] = Ut ? [ht, Lt] : [At, bt];
          Gt === tt.width && et === tt.height ? pt.clearRect(0, 0, Gt, et) : (tt.width = Gt, tt.height = et)
        }(pt, Gt, Kt, it, ht), Gt.save();
        try {
          const [tt, pt] = Lt ? [Kt / Ot.width, it / Ot.height] : [rt, rt];
          1 === tt && 1 === pt || Gt.scale(tt, pt), Ot.draw(Gt)
        } finally {
          Gt.restore()
        }
        if (null !== Tt) try {
          (0, Rt.n)(mt, Kt, it, performance.now() - Tt)
        } catch (Ut) {
          yt("could not count a leaderboard raster", Ut)
        }
        return [Kt, it]
      } catch (Ut) {
        yt("could not raster a text plane", Ut);
        try {
          pt.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);