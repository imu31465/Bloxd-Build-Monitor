export const id = 104;
export const ids = [104];
export const modules = {
  6742: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      f: () => Ye,
      h: () => ie,
      l: () => Re,
      n: () => Ae,
      o: () => we
    });
    var le = je(1624),
      Me = je(6749);
    const ae = "skyblock_hub";

    function Re() {
      var ee;
      const Qe = (0, le.d)();
      return Qe.gameNameWithVariation !== ae || null === Qe.websocketUrl ? null : `${Qe.websocketUrl} ${null!==(ee=Qe.lobbyName)&&void 0!==ee?ee:""}`
    }
    const ne = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Ye = "other",
      re = new Map;
    let oe = null,
      Ke = new Map;

    function ie() {
      re.clear(), oe = null
    }

    function Ae(ee, Qe, je, le) {
      var ae, ie;
      const Ae = Re();
      if (null === Ae) return;
      Ae !== oe && (re.clear(), oe = Ae);
      const we = (0, Me.i)(ee, {}),
        fe = "string" === typeof we.opts ? we.opts : null,
        Ne = "string" === typeof we.top ? we.top : null,
        Pe = JSON.stringify(null !== (ae = we.around) && void 0 !== ae ? ae : null),
        me = function(ee) {
          var Qe;
          const je = null === (Qe = (0, Me.i)(ee, null)) || void 0 === Qe ? void 0 : Qe.leaderboard;
          return "string" === typeof je ? je : ""
        }(fe),
        pe = null !== (ie = ne.get(me)) && void 0 !== ie ? ie : Ye;
      let ce = Ke.get(pe);
      void 0 === ce && (ce = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ke.set(pe, ce)), ce.rasters++, ce.pixels += Qe * je, ce.ms += le;
      const ve = re.get(me);
      void 0 === ve ? ce.first++ : ve.text === ee ? ce.same++ : ve.top !== Ne ? ce.top++ : ve.around !== Pe ? ce.around++ : ce.opts++, re.set(me, {
        text: ee,
        top: Ne,
        around: Pe
      })
    }

    function we() {
      const ee = Ke;
      return Ke = new Map, ee
    }
  },
  39455: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  39457: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => de,
      f: () => Te,
      g: () => Je
    });
    var le = je(39544),
      Me = je(6742),
      ae = je(4462),
      Re = je(39464),
      ne = je(39467),
      Ye = je(39475);

    function re(ee, Qe, je) {
      const le = "object" === typeof ee && null !== ee ? ee : {},
        Me = function(ee, Qe, je) {
          if (!Array.isArray(ee) || 0 === ee.length) return [];
          const le = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const ae of (0, Ye.i)(ee, Ye.c.DEFAULT_FONT_SIZE, je)) {
            if ("text" !== ae.kind) {
              le[le.length - 1].items.push({
                content: ae,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === ae.text.length) continue;
            const ee = le[le.length - 1].items.reduce(((ee, Qe) => ee + ("text" === Qe.content.kind ? (0, ne.d)(Qe.content.text) : Qe.chars)), 0);
            (0, ne.g)(ae.text, ee).forEach(((ee, Qe) => {
              Qe > 0 && le.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ee.length > 0 && le[le.length - 1].items.push({
                content: {
                  ...ae,
                  text: ee
                },
                chars: ee.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let Me = Ye.c.VERTICAL_PADDING / 2;
          for (const ae of le) {
            if (0 === ae.items.length) continue;
            const {
              width: ee,
              height: le,
              sizes: Re
            } = (0, Ye.f)(ae.items.map((ee => ee.content)), Qe, je);
            ae.items.forEach(((ee, Qe) => {
              ee.size = Re[Qe]
            })), ae.width = ee, ae.height = le, ae.y = Me, Me += le + Ye.c.LINE_SPACING
          }
          return le
        }(le.content, Qe, je);
      let ae = 0,
        Re = Ye.c.VERTICAL_PADDING,
        re = 0;
      for (const ne of Me) {
        ae = Math.max(ae, ne.width + 2 * Ye.c.HORIZONTAL_PADDING), Re += ne.height + Ye.c.LINE_SPACING;
        for (const ee of ne.items) re += ee.chars
      }
      const oe = "string" === typeof le.backgroundColor ? le.backgroundColor : "#22283b";
      return {
        width: ae,
        height: Re,
        chars: re,
        draw: (ee, Qe) => {
          const le = [];
          if (ee.fillStyle = oe, ee.fillRect(0, 0, ae, Re), null === Qe)
            for (const ae of Me) ae.items.length > 0 && (0, Ye.n)(ae.items.map((ee => ee.content)), 0, ae.y, ae.height, ee, je, le);
          else {
            let ae = 0;
            for (const Re of Me)
              for (const Me of Re.items) {
                if (ae >= Qe) break;
                const ne = "text" === Me.content.kind ? {
                  ...Me.content,
                  text: Me.content.text.substring(0, Qe - ae)
                } : Me.content;
                (0, Ye.m)(ne, Me.size.x, Re.y, Re.height, ee, je, le, Me.size.width), ae += Me.chars
              }
          }(0, Ye.k)(le, ee)
        }
      }
    }
    var oe = je(39491),
      Ke = je(39542);
    const ie = 256,
      Ae = 1024,
      we = {
        width: 1,
        height: 7 / 8
      };
    var fe = je(6749);
    const Ne = {
      leaderboard: ""
    };
    var Pe = je(39552),
      me = je(39455);
    const pe = 2048,
      ce = 256,
      ve = 10,
      Se = 4,
      he = 65536,
      Ge = new TextDecoder;
    let Fe = Pe.q,
      ge = -1;
    const te = new Map,
      Be = new Map;
    let ze = 0;
    const Le = new TextEncoder;

    function Te(ee, Qe) {
      const je = Le.encode(JSON.stringify(Qe)),
        le = new Uint8Array(je.length + 1);
      return le[0] = ee, le.set(je, 1), le
    }
    const Ue = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        gR: null,
        hideNameSeed: null
      },
      qe = [Te(me.c.Nametag, Ue), Te(me.c.Nametag, {
        ...Ue,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Te(me.c.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...le.c.map(((ee, Qe) => Te(me.c.Board, {
        shared: {
          text: "Ag",
          textSize: Qe
        },
        w: 0,
        h: 0
      })))];

    function Je(ee) {
      Pe.h.load().then((() => {
        if (ee()) return;
        const Qe = "undefined" === typeof document ? (0, Re.f)(1, 1, {
          willReadFrequently: !0
        }) : document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        });
        var je;
        Qe && (je = Qe.canvas, qe.map((ee => de(ee, je))))
      }))
    }
    let We = Pe.w;

    function Ce() {
      te.clear(), Be.clear()
    }

    function ye(ee, Qe) {
      const je = ee.get(Qe);
      return void 0 !== je && (ee.delete(Qe), ee.set(Qe, je)), je
    }

    function Ie(ee, Qe, je) {
      ee.set(Qe, je), ee.size > ce && ee.delete(ee.keys().next().value)
    }

    function He(ee, Qe, je) {
      if (ee === me.c.Nametag) {
        let ee = ye(te, Qe);
        return void 0 === ee && (ee = (0, oe.b)(JSON.parse(Qe), je, Fe), Ie(te, Qe, ee)), ee
      }
      if (ee === me.c.MultilineText) {
        var Me;
        const ee = JSON.parse(Qe),
          le = JSON.stringify(null !== (Me = ee.box) && void 0 !== Me ? Me : null),
          ae = "number" === typeof ee.shown ? ee.shown : null;
        let Re = ye(Be, le);
        void 0 === Re && (Re = re(ee.box, je, Fe), Ie(Be, le, Re));
        const ne = null === ae ? null : Math.min(Math.max(0, Math.floor(ae)), Re.chars),
          Ye = Re;
        return {
          width: Ye.width,
          height: Ye.height,
          draw: ee => {
            Ye.draw(ee, ne)
          }
        }
      }
      if (ee === me.c.Board) return function(ee, Qe) {
        var je;
        if (!Qe.canSeePlayerWrittenText) return null;
        const {
          shared: Me,
          w: ae = 0,
          h: Re = 0
        } = ee, ne = !ae;
        let Ye;
        if (ne) {
          var re, oe;
          Ye = null !== (re = null === Me || void 0 === Me || null === (oe = Me.text) || void 0 === oe ? void 0 : oe.toString()) && void 0 !== re ? re : ""
        } else {
          if ("string" !== typeof(null === Me || void 0 === Me ? void 0 : Me.text)) return null;
          Ye = Me.text
        }
        if ("" === Ye.trim()) return null;
        const fe = null !== (je = null === Me || void 0 === Me ? void 0 : Me.textSize) && void 0 !== je ? je : 0,
          Ne = le.c[fe].ingameFontSize;
        let Pe = we,
          me = ie;
        ne || (Ye = (0, le.q)(Ye, fe, ae, Re), Pe = (0, le.w)(ae, Re), me = Math.min(ie, Ae / Math.max(Pe.width, Pe.height)));
        const pe = Math.round(me * Pe.width),
          ce = Math.round(me * Pe.height),
          ve = me / ie;
        return {
          width: pe,
          height: ce,
          draw: ee => {
            Ke.d.fontSize = Ne * ve, Ke.d.fontWeight = "bold", Ke.d.font = "'Jetbrains Mono', monospace", Ke.d.drawText(ee, Ye, 0, (-10 - 7 * fe) * ve, pe, ce)
          }
        }
      }(JSON.parse(Qe), Fe);
      if (ee === me.c.Leaderboard) return function(ee, Qe, je) {
        var le;
        const Me = (0, fe.i)(ee.opts, Ne),
          ae = (0, fe.f)(Me, je),
          Re = {
            top: (0, fe.g)(Me, (0, fe.k)(ee.top)),
            around: null !== (le = ee.around) && void 0 !== le ? le : null,
            showPlayerText: Qe.canSeePlayerWrittenText,
            localPlayerDbId: Qe.localPlayerDbId
          };
        return {
          width: ae.pixelWidth,
          height: ae.pixelHeight,
          draw: ee => {
            const {
              a: Qe,
              d: je
            } = ee.getTransform();
            (0, fe.b)(ee, Math.round(ae.pixelWidth * Qe), Math.round(ae.pixelHeight * je), ae, Me, Re)
          }
        }
      }(JSON.parse(Qe), Fe, pe);
      throw new Error(`unknown text plane kind ${ee}`)
    }

    function se(ee, Qe) {
      ze < ve && (ze++, console.warn(`[bloxd-wasm-client] ${ee}`, Qe))
    }
    const be = 2 ** Math.floor(Math.log2(pe));

    function de(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ee.length < 2) return [0, 0];
        const Ye = (0, Re.e)(Qe);
        if (!Ye) return [0, 0];
        const re = We();
        re !== ge && (ge = re, Ce());
        const [oe] = ee, Ke = Ge.decode(ee.subarray(1));
        oe !== me.c.Board && oe !== me.c.Leaderboard || (Fe.boardDrawn(Ke, oe === me.c.Leaderboard), Fe.canSeePlayerWrittenText && Fe.glyphsShown(Ke));
        const ie = oe === me.c.Leaderboard && (0, ae.v)("boards") ? performance.now() : null;
        let Ae;
        Ye.save();
        try {
          Ae = He(oe, Ke, Ye)
        } finally {
          Ye.restore()
        }
        if (null === Ae || !(Ae.width > 0 && Ae.height > 0)) return [0, 0];
        const we = Math.min(1, pe / Ae.width, pe / Ae.height),
          fe = ee => le ? function(ee) {
            const Qe = 2 ** Math.ceil(Math.log2(ee));
            return Math.min(be, Qe - ee > ee - Qe / 2 ? Qe / 2 : Qe)
          }(ee) : Math.min(pe, Math.ceil(ee * we)),
          [Ne, Pe] = [fe(Ae.width), fe(Ae.height)];
        ! function(ee, Qe, je, le, Me) {
          const ae = Math.max(ee.width, je),
            Re = Math.max(ee.height, le),
            ne = Me || ae * Re > Math.max(Se * je * le, he),
            [Ye, re] = ne ? [je, le] : [ae, Re];
          Ye === ee.width && re === ee.height ? Qe.clearRect(0, 0, Ye, re) : (ee.width = Ye, ee.height = re)
        }(Qe, Ye, Ne, Pe, je), Ye.save();
        try {
          const [ee, Qe] = le ? [Ne / Ae.width, Pe / Ae.height] : [we, we];
          1 === ee && 1 === Qe || Ye.scale(ee, Qe), Ae.draw(Ye)
        } finally {
          Ye.restore()
        }
        if (null !== ie) try {
          (0, Me.n)(Ke, Ne, Pe, performance.now() - ie)
        } catch (ne) {
          se("could not count a leaderboard raster", ne)
        }
        return [Ne, Pe]
      } catch (ne) {
        se("could not raster a text plane", ne);
        try {
          Qe.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);