export const id = 144;
export const ids = [144];
export const modules = {
  7705: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Ms
    });
    var Ts = fs(1685),
      ws = fs(1713),
      Ds = fs(4296),
      Ks = fs(3115),
      ls = fs(1602),
      Fs = fs(1672),
      vs = fs(1183),
      Us = fs(53),
      Hs = fs(1500),
      as = fs(1357);

    function Bs(ss) {
      let {
        iconName: Qs,
        iconCountPerGroup: fs,
        animation: Ts,
        midShowerStart: ws = !1,
        customClass: Ds
      } = ss;
      const [Ks, ls] = (0, Us.useState)({});
      return (0, Us.useEffect)((() => {
        const ss = {};
        for (const Qs of Array.from(Array(3).keys())) {
          ss[Qs] = [];
          for (let Ts = 0; Ts < fs; Ts++) ss[Qs].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (ws ? -1 : 1) + "s"
          })
        }
        ls(ss)
      }), [fs, ws]), (0, as.jsx)("div", {
        className: `IconShower IconShowerAnimation${Ts} ${null!==Ds&&void 0!==Ds?Ds:""}`,
        children: Object.keys(Ks).map((ss => Ks[ss].map((fs => (0, as.jsx)("div", {
          className: `Icon IconGroup${ss}`,
          style: {
            left: fs.left,
            animationDelay: fs.animationDelay
          },
          children: (0, as.jsx)(Hs.e, {
            name: Qs
          })
        }, fs.left)))))
      })
    }
    var Os = fs(1260),
      As = fs(3108);

    function Ms() {
      var ss;
      const {
        t: Qs
      } = (0, Os.D)(), {
        pack: fs
      } = (0, Ts.B)(), {
        userContext: Us
      } = (0, vs.e)();
      if (fs) {
        const ss = ws.b[fs];
        if (null === ss || void 0 === ss || !ss.purchasable) return (0, as.jsx)(Fs.NavigatePreserveSearch, {
          to: "/"
        })
      }
      const Ms = fs ? ws.b[fs] : null,
        ys = fs ? Ds.l[(0, Ks.h)(fs)] : null,
        es = void 0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.characterSet) || null !== Ms && void 0 !== Ms && Ms.singleItem ? Ms.displayName : `${null!==(ss=null===Ms||void 0===Ms?void 0:Ms.displayName)&&void 0!==ss?ss:fs} Pack`,
        ns = Date.now(),
        Ns = Qs((0, As.v)(ns).nameKey),
        cs = Ms ? `Your ${es} is Ready!` : `Welcome To ${Ns}!`,
        Gs = Ms ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        Cs = Ms ? !Us.getOwnedCosmeticPacks().includes(fs) : !(0, As.m)(Us.getPlayerRanks(), ns),
        ks = Ms ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${Ns} instantly, but it could take up to an hour to apply. If you don't have ${Ns} after an hour, contact help@bloxd.io.`;
      return (0, as.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [ys && (0, as.jsx)(ys, {}), !Ms && (0, as.jsx)(Bs, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, as.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: cs
        }), (0, as.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: Gs
        }), Cs && (0, as.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, as.jsx)(Hs.e, {
            name: "circle-info"
          }), (0, as.jsx)("div", {
            children: ks
          })]
        }), (0, as.jsx)(Fs.LinkPreserveSearch, {
          to: "/",
          children: (0, as.jsx)(ls.o, {
            className: "PurchaseWelcomeContinue",
            children: Qs("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);