export const id = 149;
export const ids = [149];
export const modules = {
  7505: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => ot
    });
    var dt = bt(1616),
      qt = bt(1649),
      Kt = bt(4115),
      Wt = bt(3163),
      Dt = bt(1545),
      Qt = bt(1600),
      Ct = bt(1136),
      Jt = bt(44),
      Vt = bt(1434),
      pt = bt(1317);

    function It(tt) {
      let {
        iconName: jt,
        iconCountPerGroup: bt,
        animation: dt,
        midShowerStart: qt = !1,
        customClass: Kt
      } = tt;
      const [Wt, Dt] = (0, Jt.useState)({});
      return (0, Jt.useEffect)((() => {
        const tt = {};
        for (const jt of Array.from(Array(3).keys())) {
          tt[jt] = [];
          for (let dt = 0; dt < bt; dt++) tt[jt].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (qt ? -1 : 1) + "s"
          })
        }
        Dt(tt)
      }), [bt, qt]), (0, pt.jsx)("div", {
        className: `IconShower IconShowerAnimation${dt} ${null!==Kt&&void 0!==Kt?Kt:""}`,
        children: Object.keys(Wt).map((tt => Wt[tt].map((bt => (0, pt.jsx)("div", {
          className: `Icon IconGroup${tt}`,
          style: {
            left: bt.left,
            animationDelay: bt.animationDelay
          },
          children: (0, pt.jsx)(Vt.d, {
            name: jt
          })
        }, bt.left)))))
      })
    }
    var Tt = bt(1204),
      nt = bt(3223);

    function ot() {
      var tt;
      const {
        t: jt
      } = (0, Tt.J)(), {
        pack: bt
      } = (0, dt.C)(), {
        userContext: Jt
      } = (0, Ct.d)();
      if (bt) {
        const tt = qt.d[bt];
        if (null === tt || void 0 === tt || !tt.purchasable) return (0, pt.jsx)(Qt.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const ot = bt ? qt.d[bt] : null,
        rt = bt ? Kt.i[(0, Wt.l)(bt)] : null,
        it = void 0 !== (null === ot || void 0 === ot ? void 0 : ot.characterSet) || null !== ot && void 0 !== ot && ot.singleItem ? ot.displayName : `${null!==(tt=null===ot||void 0===ot?void 0:ot.displayName)&&void 0!==tt?tt:bt} Pack`,
        Rt = Date.now(),
        zt = jt((0, nt.p)(Rt).nameKey),
        lt = ot ? `Your ${it} is Ready!` : `Welcome To ${zt}!`,
        Bt = ot ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        Yt = ot ? !Jt.getOwnedCosmeticPacks().includes(bt) : !(0, nt.i)(Jt.getPlayerRanks(), Rt),
        Nt = ot ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${zt} instantly, but it could take up to an hour to apply. If you don't have ${zt} after an hour, contact help@bloxd.io.`;
      return (0, pt.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [rt && (0, pt.jsx)(rt, {}), !ot && (0, pt.jsx)(It, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, pt.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: lt
        }), (0, pt.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: Bt
        }), Yt && (0, pt.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, pt.jsx)(Vt.d, {
            name: "circle-info"
          }), (0, pt.jsx)("div", {
            children: Nt
          })]
        }), (0, pt.jsx)(Qt.LinkPreserveSearch, {
          to: "/",
          children: (0, pt.jsx)(Dt.q, {
            className: "PurchaseWelcomeContinue",
            children: jt("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);