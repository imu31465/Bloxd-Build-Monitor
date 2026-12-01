export const id = 145;
export const ids = [145, 146];
export const modules = {
  7816: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => er
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(646),
      Cr = tr(1317),
      br = tr(1678),
      kr = tr(2369),
      Sr = tr(1735),
      Rr = tr(1239),
      Nr = tr(1231),
      yr = tr(1554),
      qr = tr(7820),
      Br = tr(3489),
      ar = tr(1423);

    function er() {
      const {
        t: rr
      } = (0, Cr.z)(), {
        userContext: Lr
      } = (0, Rr.b)(), tr = (0, Nr.g)(), pr = rr((0, Br.l)(Kr.f.id).nameKey), er = Lr.getPlayerRanks().includes(Kr.f.rank);
      return (0, ar.jsx)("div", {
        className: sr()("HyperRankWelcome AnimFadeInScaleUp", {
          StorePortrait: tr
        }),
        children: (0, ar.jsxs)("div", {
          className: "HyperRankWelcomeBody",
          children: [(0, ar.jsx)(kr.c, {
            className: "HyperRankWelcomeLogo"
          }), (0, ar.jsx)("div", {
            className: "HyperRankWelcomeTitle FullyFancyText",
            children: rr("hyperRankWelcome:title", {
              rank: pr
            })
          }), !er && (0, ar.jsxs)("div", {
            className: "HyperRankWelcomeWarning",
            children: [(0, ar.jsx)(yr.d, {
              name: "circle-info"
            }), (0, ar.jsx)("div", {
              children: rr("hyperRankWelcome:pending", {
                rank: pr
              })
            })]
          }), (0, ar.jsx)(qr.c, {}), (0, ar.jsx)(Sr.LinkPreserveSearch, {
            to: "/",
            children: (0, ar.jsx)(br.r, {
              className: "HyperRankWelcomeContinue",
              children: rr("general:continue")
            })
          })]
        })
      })
    }
  },
  7812: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => wr
    });
    var pr = tr(1746),
      sr = tr(1789),
      Kr = tr(646),
      Cr = tr(1773),
      br = tr(4439),
      kr = tr(3241),
      Sr = tr(1678),
      Rr = tr(1735),
      Nr = tr(1239),
      yr = tr(72),
      qr = tr(1554),
      Br = tr(1423);

    function ar(rr) {
      let {
        iconName: Lr,
        iconCountPerGroup: tr,
        animation: pr,
        midShowerStart: sr = !1,
        customClass: Kr
      } = rr;
      const [Cr, br] = (0, yr.useState)({});
      return (0, yr.useEffect)((() => {
        const rr = {};
        for (const Lr of Array.from(Array(3).keys())) {
          rr[Lr] = [];
          for (let pr = 0; pr < tr; pr++) rr[Lr].push({
            left: 100 * Math.random() + "%",
            animationDelay: 20 * Math.random() * (sr ? -1 : 1) + "s"
          })
        }
        br(rr)
      }), [tr, sr]), (0, Br.jsx)("div", {
        className: `IconShower IconShowerAnimation${pr} ${null!==Kr&&void 0!==Kr?Kr:""}`,
        children: Object.keys(Cr).map((rr => Cr[rr].map((tr => (0, Br.jsx)("div", {
          className: `Icon IconGroup${rr}`,
          style: {
            left: tr.left,
            animationDelay: tr.animationDelay
          },
          children: (0, Br.jsx)(qr.d, {
            name: Lr
          })
        }, tr.left)))))
      })
    }
    var er = tr(1317),
      Zr = tr(3489),
      vr = tr(7816);

    function wr() {
      var rr;
      const {
        t: Lr
      } = (0, er.z)(), {
        pack: tr
      } = (0, pr.x)(), {
        userContext: yr
      } = (0, Nr.b)();
      if (tr) {
        const rr = Cr.b[tr];
        if (null === rr || void 0 === rr || !rr.purchasable) return (0, Br.jsx)(Rr.NavigatePreserveSearch, {
          to: "/"
        })
      } else if ((0, sr.o)(Date.now()) !== Kr.r) return (0, Br.jsx)(vr.default, {});
      const wr = tr ? Cr.b[tr] : null,
        xr = tr ? br.j[(0, kr.l)(tr)] : null,
        jr = void 0 !== (null === wr || void 0 === wr ? void 0 : wr.characterSet) || null !== wr && void 0 !== wr && wr.singleItem ? wr.displayName : `${null!==(rr=null===wr||void 0===wr?void 0:wr.displayName)&&void 0!==rr?rr:tr} Pack`,
        gr = Lr((0, Zr.l)(Kr.r.id).nameKey),
        cr = wr ? `Your ${jr} is Ready!` : `Welcome To ${gr}!`,
        lr = wr ? "Equip your new cosmetics in the character customisation menu!" : "You can change you name color and cape in the customization menu in game!",
        fr = wr ? !yr.getOwnedCosmeticPacks().includes(tr) : !(0, Kr.b)(yr.getPlayerRanks()),
        ur = wr ? "You should get your cosmetics instantly, but it could take up to an hour to apply. If you don't have them after an hour, contact help@bloxd.io." : `You should get ${gr} instantly, but it could take up to an hour to apply. If you don't have ${gr} after an hour, contact help@bloxd.io.`;
      return (0, Br.jsxs)("div", {
        className: "PurchaseWelcome AnimFadeInScaleUp",
        children: [xr && (0, Br.jsx)(xr, {}), !wr && (0, Br.jsx)(ar, {
          iconName: "bolt",
          iconCountPerGroup: 10,
          animation: "Fall",
          midShowerStart: !0,
          customClass: "SuperRankWelcomeIconShower"
        }), (0, Br.jsx)("div", {
          className: "PurchaseWelcomeTitle FullyFancyText",
          children: cr
        }), (0, Br.jsx)("div", {
          className: "PurchaseWelcomeText",
          children: lr
        }), fr && (0, Br.jsxs)("div", {
          className: "PurchaseWelcomeWarning",
          children: [(0, Br.jsx)(qr.d, {
            name: "circle-info"
          }), (0, Br.jsx)("div", {
            children: ur
          })]
        }), (0, Br.jsx)(Rr.LinkPreserveSearch, {
          to: "/",
          children: (0, Br.jsx)(Sr.j, {
            className: "PurchaseWelcomeContinue",
            children: Lr("general:continue")
          })
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);